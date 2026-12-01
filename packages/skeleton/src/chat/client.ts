/**
 * Chat API client and mode detection (Requirements 4.1, 5.5, 5.6).
 *
 * SECURITY: this client must never read, store, or transmit the
 * LLM_API_Key. It only ever sends `{ question, lang, history }` in the
 * request body (Requirement 5.6); the key lives exclusively in the
 * serverless function's environment (Requirement 5.2).
 */
import type { BusinessData, ChatConfig, Lang } from '../schema'
import { mockReply as defaultMockReply } from './mockEngine'

export type { Lang } from '../schema'

/** A single prior conversation turn, as rendered in the widget log. */
export interface ChatMessage {
  role: 'visitor' | 'assistant'
  text: string
}

/** The exact wire payload — nothing else is ever added. */
export interface ChatRequestBody {
  question: string
  lang: Lang
  history: ChatMessage[]
}

export interface ChatRequest {
  question: string
  lang: Lang
  history: ChatMessage[]
}

declare global {
  interface Window {
    /**
     * Optional global set by a Site_App (e.g. `<script>` in index.html)
     * pointing at the serverless Chat_Function, e.g. '/api/chat'.
     */
    SITEBONES_CHAT_ENDPOINT?: string
  }
}

/** Abort deadline for the POST; the server budget is 15s (Requirement 5.4). */
export const REQUEST_TIMEOUT_MS = 14_000

/**
 * Discriminated reply result consumed by the ChatWidget:
 * - `mock`        — no endpoint configured, or the server signalled mock
 *                   mode; render the local mock reply (Requirement 4.1).
 * - `live`        — the server answered with a real LLM reply.
 * - `local-fallback` — the network call failed (fetch throw, non-200,
 *                   malformed body, timeout); render the local mock reply
 *                   with an unobtrusive "offline assistant" note.
 */
export type ChatReply =
  | { source: 'mock'; reply: string }
  | { source: 'live'; reply: string }
  | { source: 'local-fallback'; reply: string; note: boolean }

/** Raw transport outcome before the mock engine is consulted. */
export type ChatTransportResult =
  | { source: 'mock' }
  | { source: 'live'; reply: string }
  | { source: 'local-fallback'; note: true }

export interface SendChatMessageOptions {
  /** Config-provided endpoint; the window global takes precedence. */
  endpoint?: string
  /** Overrides REQUEST_TIMEOUT_MS (tests use small values). */
  timeoutMs?: number
  /** Injectable fetch for tests; defaults to the global fetch. */
  fetchImpl?: typeof fetch
}

/**
 * Endpoint resolution (Requirement 5.5 dev path): the window global wins,
 * then the config-provided string. Returns undefined when nothing is
 * configured, meaning Mock_Mode.
 */
export function resolveEndpoint(configured?: string): string | undefined {
  if (typeof window !== 'undefined' && typeof window.SITEBONES_CHAT_ENDPOINT === 'string' && window.SITEBONES_CHAT_ENDPOINT.length > 0) {
    return window.SITEBONES_CHAT_ENDPOINT
  }
  return configured
}

/**
 * Sends `{ question, lang, history }` to the configured chat endpoint.
 * Makes NO network call when the endpoint is unset or we are not in a
 * browser — instead it signals mock mode (Requirement 4.1).
 *
 * The request body is exactly the ChatRequestBody above; no credential,
 * key, or extra field is ever attached (Requirement 5.6).
 */
export async function sendChatMessage(
  request: ChatRequest,
  options: SendChatMessageOptions = {},
): Promise<ChatTransportResult> {
  const endpoint = resolveEndpoint(options.endpoint)
  // No endpoint, or non-browser (SSR / Node): Mock_Mode, no network call.
  if (!endpoint || typeof window === 'undefined') {
    return { source: 'mock' }
  }

  const fetchImpl = options.fetchImpl ?? fetch
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? REQUEST_TIMEOUT_MS)

  try {
    const body: ChatRequestBody = {
      question: request.question,
      lang: request.lang,
      history: request.history,
    }
    const res = await fetchImpl(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    })

    if (!res.ok) {
      return { source: 'local-fallback', note: true }
    }

    let parsed: unknown
    try {
      parsed = await res.json()
    } catch {
      return { source: 'local-fallback', note: true }
    }

    if (parsed === null || typeof parsed !== 'object' || !('mode' in parsed)) {
      return { source: 'local-fallback', note: true }
    }
    const mode = (parsed as { mode: unknown }).mode

    if (mode === 'mock') {
      // Server has no LLM_API_Key (Requirement 5.5): caller renders the
      // local mock reply in the Active_Language.
      return { source: 'mock' }
    }
    if (mode === 'live') {
      const reply = (parsed as { reply?: unknown }).reply
      if (typeof reply === 'string' && reply.length > 0) {
        return { source: 'live', reply }
      }
    }
    return { source: 'local-fallback', note: true }
  } catch {
    // fetch rejection (network error, CORS, abort/timeout) — local fallback.
    return { source: 'local-fallback', note: true }
  } finally {
    clearTimeout(timer)
  }
}

/**
 * Planned signature of the mock engine (task 6.2, `mockEngine.ts`):
 * selects a canned multilingual reply assembled from Public_Business_Info.
 */
export type MockReplyFn = (
  businessData: BusinessData,
  lang: Lang,
  trigger: string,
  chatConfig?: ChatConfig,
) => string

export interface GetReplyDeps {
  business: BusinessData
  lang: Lang
  question: string
  history?: ChatMessage[]
  /**
   * The mock engine (task 6.2). Defaults to the real engine; injectable
   * for tests.
   */
  mockReply?: MockReplyFn
  chatConfig?: ChatConfig
  /** Optional per-site overrides forwarded to sendChatMessage. */
  endpoint?: string
  fetchImpl?: typeof fetch
  timeoutMs?: number
}

/**
 * Integration seam wiring the API client and the mock engine. The
 * ChatWidget calls this on every send and renders whatever source comes
 * back:
 * - live          → the server reply string.
 * - mock          → the local canned reply (from the injected engine).
 * - local-fallback→ the local canned reply plus `note: true`, so the
 *                   widget can show a subtle "offline assistant" hint.
 */
export async function getReply(deps: GetReplyDeps): Promise<ChatReply> {
  const transport = await sendChatMessage(
    { question: deps.question, lang: deps.lang, history: deps.history ?? [] },
    { endpoint: deps.endpoint, fetchImpl: deps.fetchImpl, timeoutMs: deps.timeoutMs },
  )

  if (transport.source === 'live') {
    return { source: 'live', reply: transport.reply }
  }

  // Mock and local-fallback both render the local engine's reply; only
  // the fallback carries the offline note.
  const engine = deps.mockReply ?? defaultMockReply
  const reply = engine(deps.business, deps.lang, deps.question, deps.chatConfig)
  if (transport.source === 'mock') {
    return { source: 'mock', reply }
  }
  return { source: 'local-fallback', reply, note: true }
}
