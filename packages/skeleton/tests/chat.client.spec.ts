import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import fc from 'fast-check'
import {
  getReply,
  resolveEndpoint,
  sendChatMessage,
} from '../src/chat/client'
import type { ChatMessage, Lang, MockReplyFn } from '../src/chat/client'
import type { BusinessData } from '../src/schema'

/* ------------------------------------------------------------------ *
 * Fixtures
 * ------------------------------------------------------------------ */

const business: BusinessData = {
  siteName: 'Seroja Beauty',
  tagline: { en: 'Glow', zh: '焕发', ms: 'Berseri' },
  contact: {
    phone: '+60 3 000 0000',
    email: 'hi@example.com',
    address: { en: 'KL', zh: '吉隆坡', ms: 'KL' },
    hours: { en: '9-18', zh: '9-18', ms: '9-18' },
  },
  services: [
    {
      id: 'facial',
      name: { en: 'Facial', zh: '面部护理', ms: 'Rawatan muka' },
      description: { en: 'Deep cleanse', zh: '深层清洁', ms: 'Pembersihan' },
    },
  ],
}

const mockReply: MockReplyFn = (_bd, lang, trigger) =>
  `[mock:${lang}] answer to "${trigger}"`

const history: ChatMessage[] = [
  { role: 'visitor', text: 'hello' },
  { role: 'assistant', text: 'hi' },
]

type FetchCall = { url: string; init: RequestInit }

let calls: FetchCall[]
let fetchImpl: ReturnType<typeof vi.fn>

function jsonResponse(status: number, body: unknown): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
  } as unknown as Response
}

beforeEach(() => {
  calls = []
  fetchImpl = vi.fn(async (url: string, init: RequestInit) => {
    calls.push({ url, init })
    return jsonResponse(200, { mode: 'live', reply: 'server reply' })
  })
})

afterEach(() => {
  vi.unstubAllGlobals()
})

function stubBrowserWindow(endpoint?: string): void {
  vi.stubGlobal(
    'window',
    endpoint === undefined ? {} : { SITEBONES_CHAT_ENDPOINT: endpoint },
  )
}

/* ------------------------------------------------------------------ *
 * Mode detection
 * ------------------------------------------------------------------ */

describe('sendChatMessage mode detection', () => {
  it('signals mock mode and makes no network call when no endpoint is configured', async () => {
    // No window at all (non-browser env).
    const result = await sendChatMessage({ question: 'q', lang: 'en', history })
    expect(result).toEqual({ source: 'mock' })
    expect(fetchImpl).not.toHaveBeenCalled()

    // Browser window without the global, no config endpoint either.
    stubBrowserWindow()
    expect(await sendChatMessage({ question: 'q', lang: 'en', history })).toEqual({ source: 'mock' })
  })

  it('signals mock mode when the server responds with mode "mock"', async () => {
    stubBrowserWindow('/api/chat')
    fetchImpl.mockImplementation(async (url: string, init: RequestInit) => {
      calls.push({ url, init })
      return jsonResponse(200, { mode: 'mock', reply: 'ignored server canned' })
    })
    const result = await sendChatMessage(
      { question: 'q', lang: 'ms', history: [] },
      { fetchImpl: fetchImpl as unknown as typeof fetch },
    )
    expect(result).toEqual({ source: 'mock' })
    expect(calls).toHaveLength(1)
  })

  it('returns the server reply when mode is "live"', async () => {
    stubBrowserWindow('/api/chat')
    const result = await sendChatMessage(
      { question: 'price?', lang: 'zh', history },
      { fetchImpl: fetchImpl as unknown as typeof fetch },
    )
    expect(result).toEqual({ source: 'live', reply: 'server reply' })
    expect(calls[0]?.url).toBe('/api/chat')
    expect(calls[0]?.init.method).toBe('POST')
  })

  it('falls back locally with a note when fetch rejects', async () => {
    stubBrowserWindow('/api/chat')
    fetchImpl.mockRejectedValue(new TypeError('network down'))
    const result = await sendChatMessage(
      { question: 'q', lang: 'en', history },
      { fetchImpl: fetchImpl as unknown as typeof fetch },
    )
    expect(result).toEqual({ source: 'local-fallback', note: true })
  })

  it('falls back locally on a non-200 status', async () => {
    stubBrowserWindow('/api/chat')
    fetchImpl.mockResolvedValue(jsonResponse(502, { mode: 'live', reply: 'x' }))
    expect(
      await sendChatMessage(
        { question: 'q', lang: 'en', history: [] },
        { fetchImpl: fetchImpl as unknown as typeof fetch },
      ),
    ).toEqual({ source: 'local-fallback', note: true })
  })

  it('falls back locally on a malformed response body', async () => {
    stubBrowserWindow('/api/chat')
    const badJson = {
      ok: true,
      status: 200,
      json: () => Promise.reject(new Error('not json')),
    } as unknown as Response
    fetchImpl.mockResolvedValue(badJson)
    expect(
      await sendChatMessage(
        { question: 'q', lang: 'en', history: [] },
        { fetchImpl: fetchImpl as unknown as typeof fetch },
      ),
    ).toEqual({ source: 'local-fallback', note: true })

    fetchImpl.mockResolvedValue(jsonResponse(200, { unexpected: true }))
    expect(
      await sendChatMessage(
        { question: 'q', lang: 'en', history: [] },
        { fetchImpl: fetchImpl as unknown as typeof fetch },
      ),
    ).toEqual({ source: 'local-fallback', note: true })

    fetchImpl.mockResolvedValue(jsonResponse(200, { mode: 'live', reply: '' }))
    expect(
      await sendChatMessage(
        { question: 'q', lang: 'en', history: [] },
        { fetchImpl: fetchImpl as unknown as typeof fetch },
      ),
    ).toEqual({ source: 'local-fallback', note: true })
  })

  it('aborts and falls back locally when the request exceeds the timeout', async () => {
    stubBrowserWindow('/api/chat')
    // A fetch that never resolves but honors the abort signal.
    const hangingFetch = vi.fn(
      (_url: string, init: RequestInit) =>
        new Promise<Response>((_resolve, reject) => {
          init.signal?.addEventListener('abort', () =>
            reject(new DOMException('Aborted', 'AbortError')),
          )
        }),
    )
    const result = await sendChatMessage(
      { question: 'q', lang: 'en', history: [] },
      {
        fetchImpl: hangingFetch as unknown as typeof fetch,
        timeoutMs: 20,
      },
    )
    expect(result).toEqual({ source: 'local-fallback', note: true })
  })
})

/* ------------------------------------------------------------------ *
 * Endpoint resolution
 * ------------------------------------------------------------------ */

describe('resolveEndpoint', () => {
  it('prefers the window global over the configured endpoint', () => {
    stubBrowserWindow('/from-window')
    expect(resolveEndpoint('/from-config')).toBe('/from-window')
    expect(resolveEndpoint()).toBe('/from-window')
  })

  it('uses the configured endpoint when the global is unset', () => {
    stubBrowserWindow()
    expect(resolveEndpoint('/from-config')).toBe('/from-config')
    expect(resolveEndpoint()).toBeUndefined()
  })
})

/* ------------------------------------------------------------------ *
 * Secret hygiene — Requirements 4.1, 5.6
 * ------------------------------------------------------------------ */

describe('request body secret hygiene', () => {
  it('sends only { question, lang, history } — never any key-like field', async () => {
    stubBrowserWindow('/api/chat')
    // Plant key-like material everywhere the client could pick it up.
    vi.stubGlobal('SITEBONES_LLM_API_KEY', 'sk-live-SECRET')
    vi.stubGlobal('LLM_API_KEY', 'sk-live-SECRET')
    const plantedWindow = window as unknown as Record<string, unknown>
    plantedWindow.LLM_API_KEY = 'sk-live-SECRET'

    await sendChatMessage(
      { question: 'do you leak keys?', lang: 'ms', history },
      { fetchImpl: fetchImpl as unknown as typeof fetch },
    )

    expect(calls).toHaveLength(1)
    const body = JSON.parse(String(calls[0]?.init.body)) as Record<string, unknown>
    expect(Object.keys(body).sort()).toEqual(['history', 'lang', 'question'])
    expect(body.question).toBe('do you leak keys?')
    expect(body.lang).toBe('ms')
    expect(JSON.stringify(body)).not.toContain('sk-live-SECRET')
    expect(JSON.stringify(body)).not.toContain('API_KEY')
  })
})

/** Validates: Requirements 5.6 */
describe('property: request body carries only question, lang, history', () => {
  it('for any question, lang, and history, the serialized body has exactly those keys and no planted secret', async () => {
    stubBrowserWindow('/api/chat')
    const secret = 'sk-live-PBTSECRET'
    vi.stubGlobal('LLM_API_KEY', secret)

    const langArb = fc.constantFrom<Lang>('en', 'zh', 'ms')
    const msgArb = fc.record({
      role: fc.constantFrom('visitor', 'assistant') as fc.Arbitrary<'visitor' | 'assistant'>,
      text: fc.string({ minLength: 0, maxLength: 40 }),
    })
    const inputArb = fc.record({
      question: fc.string({ minLength: 0, maxLength: 60 }),
      lang: langArb,
      history: fc.array(msgArb, { maxLength: 6 }),
    })

    await fc.assert(
      fc.asyncProperty(inputArb, async (input) => {
        calls = []
        await sendChatMessage(input, {
          fetchImpl: fetchImpl as unknown as typeof fetch,
        })
        expect(calls).toHaveLength(1)
        const body = JSON.parse(String(calls[0]?.init.body)) as Record<string, unknown>
        expect(new Set(Object.keys(body))).toEqual(new Set(['question', 'lang', 'history']))
        expect(body.lang).toBe(input.lang)
        expect(JSON.stringify(body)).not.toContain(secret)
      }),
      { numRuns: 100 },
    )
  })
})

/* ------------------------------------------------------------------ *
 * getReply integration seam
 * ------------------------------------------------------------------ */

describe('getReply', () => {
  it('returns the local mock reply when no endpoint is configured (Mock_Mode)', async () => {
    const result = await getReply({
      business,
      lang: 'zh',
      question: 'hours?',
      mockReply,
    })
    expect(result).toEqual({
      source: 'mock',
      reply: '[mock:zh] answer to "hours?"',
    })
  })

  it('wires the real mock engine by default (no endpoint configured)', async () => {
    const result = await getReply({
      business,
      lang: 'en',
      question: 'what are your opening hours?',
    })
    expect(result.source).toBe('mock')
    if (result.source !== 'live') {
      expect(result.reply).toContain('9-18') // hours fact from business data
    }
  })

  it('returns the local mock reply (no note) when the server signals mock mode', async () => {
    stubBrowserWindow('/api/chat')
    fetchImpl.mockResolvedValue(jsonResponse(200, { mode: 'mock', reply: 'server canned' }))
    const result = await getReply({
      business,
      lang: 'ms',
      question: 'services?',
      mockReply,
      fetchImpl: fetchImpl as unknown as typeof fetch,
    })
    expect(result).toEqual({
      source: 'mock',
      reply: '[mock:ms] answer to "services?"',
    })
  })

  it('returns the live server reply when mode is live', async () => {
    stubBrowserWindow('/api/chat')
    const result = await getReply({
      business,
      lang: 'en',
      question: 'book a facial',
      mockReply,
      fetchImpl: fetchImpl as unknown as typeof fetch,
    })
    expect(result).toEqual({ source: 'live', reply: 'server reply' })
  })

  it('falls back to the local mock reply with a note when the network fails', async () => {
    stubBrowserWindow('/api/chat')
    fetchImpl.mockRejectedValue(new TypeError('offline'))
    const result = await getReply({
      business,
      lang: 'en',
      question: 'anything',
      mockReply,
      fetchImpl: fetchImpl as unknown as typeof fetch,
    })
    expect(result).toEqual({
      source: 'local-fallback',
      reply: '[mock:en] answer to "anything"',
      note: true,
    })
  })
})
