/**
 * Shared `/api/chat` handler logic (Requirements 5.1 to 5.5).
 *
 * - `LLM_API_Key` is read from the server environment only (5.2).
 * - No key: `{ mode: "mock", reply }` with a canned reply for `lang` (5.5).
 * - Key present: prompt from Public_Business_Info, LLM call with a 12s
 *   timeout, `{ mode: "live", reply }` (5.1).
 * - Any LLM failure: a graceful reply in the visitor's language, well
 *   inside the 15s budget (5.4).
 * - Every response string is redacted and nothing key-bearing is logged (5.3).
 *
 * The module imports nothing from React, so it is safe in a serverless bundle.
 */
import type { IncomingMessage, ServerResponse } from 'node:http'
import type { BusinessData, ChatConfig, Lang } from '../schema'
import { mockReply } from '../chat/mockEngine'
import { createGeminiClient, type LlmClient } from './llm'
import { buildPrompt, type PromptTurn } from './prompt'
import { containsSecret, redact } from './redact'

export const LLM_TIMEOUT_MS = 12_000
export const MAX_QUESTION_CHARS = 1_000
const MAX_BODY_BYTES = 64 * 1024
const LANGS: readonly Lang[] = ['en', 'zh', 'ms']

export type ChatMode = 'mock' | 'live'

export interface ChatResponseBody {
  mode: ChatMode
  reply: string
}

export interface ChatHandlerResult {
  status: number
  body: ChatResponseBody | { error: string }
}

export interface ChatHandlerOptions {
  /** Public business data embedded at build time by the app. */
  business: BusinessData
  chat?: ChatConfig
  /** Defaults to `process.env`. The key is read from here on each request. */
  env?: Record<string, string | undefined>
  /** Builds the provider client; defaults to the Gemini adapter. */
  createLlm?: (apiKey: string) => LlmClient
  /** Defaults to 12s. */
  llmTimeoutMs?: number
  /** Receives short, redacted diagnostics. Defaults to console.error. */
  log?: (message: string) => void
}

/** Apology prefix for the failure fallback, per language. */
const FALLBACK_NOTICE: Record<Lang, string> = {
  en: 'Sorry, I could not reach our assistant just now.',
  zh: '抱歉，智能助手暂时无法回应。',
  ms: 'Maaf, pembantu kami tidak dapat dihubungi buat masa ini.',
}

/** Last-resort text if even the mock engine throws. */
const STATIC_FALLBACK: Record<Lang, string> = {
  en: 'Sorry, something went wrong. Please contact us directly and we will be happy to help.',
  zh: '抱歉，出了点问题。请直接联系我们，我们乐意为您提供帮助。',
  ms: 'Maaf, berlaku ralat. Sila hubungi kami secara terus dan kami sedia membantu.',
}

interface ParsedRequest {
  question: string
  lang: Lang
  history: PromptTurn[]
}

/** Validate the wire payload `{ question, lang, history }`. */
export function parseChatRequest(body: unknown): ParsedRequest | undefined {
  if (typeof body !== 'object' || body === null) return undefined
  const { question, lang, history } = body as Record<string, unknown>
  if (typeof question !== 'string') return undefined
  const trimmed = question.trim().slice(0, MAX_QUESTION_CHARS)
  if (trimmed.length === 0) return undefined

  const safeLang: Lang = LANGS.includes(lang as Lang) ? (lang as Lang) : 'en'
  const turns: PromptTurn[] = []
  if (Array.isArray(history)) {
    for (const item of history) {
      const turn = item as { role?: unknown; text?: unknown }
      if (
        (turn?.role === 'visitor' || turn?.role === 'assistant') &&
        typeof turn.text === 'string'
      ) {
        turns.push({ role: turn.role, text: turn.text })
      }
    }
  }
  return { question: trimmed, lang: safeLang, history: turns }
}

/** Canned reply for `lang`, assembled from public business info. */
function cannedReply(opts: ChatHandlerOptions, req: ParsedRequest): string {
  try {
    const reply = mockReply(opts.business, req.lang, req.question, opts.chat)
    return reply.length > 0 ? reply : STATIC_FALLBACK[req.lang]
  } catch {
    return STATIC_FALLBACK[req.lang]
  }
}

/** Reject after `ms`, aborting the in-flight LLM call. */
async function callWithTimeout(
  llm: LlmClient,
  prompt: string,
  ms: number,
): Promise<string> {
  const controller = new AbortController()
  let timer: ReturnType<typeof setTimeout> | undefined
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      controller.abort()
      reject(new Error('llm_timeout'))
    }, ms)
  })
  try {
    return await Promise.race([llm.generate(prompt, controller.signal), timeout])
  } finally {
    clearTimeout(timer)
  }
}

/**
 * Transport-independent core: takes the parsed JSON body, returns the
 * status and response body. Never throws.
 */
export async function handleChat(
  rawBody: unknown,
  options: ChatHandlerOptions,
): Promise<ChatHandlerResult> {
  const env = options.env ?? (typeof process !== 'undefined' ? process.env : {})
  const apiKey = env['LLM_API_Key']?.trim() || undefined
  const secrets = [apiKey]
  const log = options.log ?? ((m: string) => console.error(m))

  const req = parseChatRequest(rawBody)
  if (!req) return { status: 400, body: { error: 'bad_request' } }

  const respond = (mode: ChatMode, reply: string): ChatHandlerResult => {
    let safe = redact(reply, secrets)
    // Final guard on the serialized form: never ship a body containing the key.
    if (containsSecret(JSON.stringify({ mode, reply: safe }), secrets)) {
      safe = redact(STATIC_FALLBACK[req.lang], secrets)
    }
    return { status: 200, body: { mode, reply: safe } }
  }

  // No key: mock mode (5.5).
  if (!apiKey) return respond('mock', cannedReply(options, req))

  // Live mode (5.1) with graceful fallback (5.4).
  try {
    const llm = (options.createLlm ?? ((k) => createGeminiClient({ apiKey: k })))(apiKey)
    const prompt = buildPrompt({
      business: options.business,
      lang: req.lang,
      question: req.question,
      history: req.history,
      publicInfoPrompt: options.chat?.publicInfoPrompt,
      secrets,
    })
    const text = await callWithTimeout(llm, prompt, options.llmTimeoutMs ?? LLM_TIMEOUT_MS)
    const reply = typeof text === 'string' ? text.trim() : ''
    if (reply.length === 0) throw new Error('llm_malformed')
    return respond('live', reply)
  } catch (err) {
    // Log only a short reason, redacted; never the raw error object.
    const reason = err instanceof Error ? err.message.slice(0, 60) : 'unknown'
    log(redact(`chat: llm failure (${reason})`, secrets))
    return respond('live', `${FALLBACK_NOTICE[req.lang]} ${cannedReply(options, req)}`)
  }
}

/** Read and parse a JSON body from a Node request (or Vercel's `req.body`). */
async function readJsonBody(req: IncomingMessage & { body?: unknown }): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      try {
        return JSON.parse(req.body)
      } catch {
        return undefined
      }
    }
    return req.body
  }
  const chunks: Buffer[] = []
  let size = 0
  for await (const chunk of req) {
    const buf = typeof chunk === 'string' ? Buffer.from(chunk) : (chunk as Buffer)
    size += buf.length
    if (size > MAX_BODY_BYTES) return undefined
    chunks.push(buf)
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    return undefined
  }
}

function send(res: ServerResponse, status: number, body: unknown, extra?: Record<string, string>): void {
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  for (const [k, v] of Object.entries(extra ?? {})) res.setHeader(k, v)
  res.end(JSON.stringify(body))
}

/**
 * Create the `(req, res)` function each app exports from `api/chat.ts`.
 * Only POST is accepted.
 */
export function createChatHandler(options: ChatHandlerOptions) {
  return async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
    if (req.method !== 'POST') {
      send(res, 405, { error: 'method_not_allowed' }, { allow: 'POST' })
      return
    }
    const result = await handleChat(await readJsonBody(req), options)
    send(res, result.status, result.body)
  }
}
