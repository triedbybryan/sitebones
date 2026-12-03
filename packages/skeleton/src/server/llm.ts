/**
 * LLM provider adapter (Requirement 5.1).
 *
 * The handler only depends on the small `LlmClient` interface, so the
 * provider can be swapped (Gemini here; Groq or others would implement the
 * same one method). The API key is sent in a request header, never in the
 * URL, so it cannot show up in URL logs.
 */

export interface LlmClient {
  /**
   * Return the model's reply text for `prompt`. Must reject on any
   * failure (network, non-200, malformed body) and honour `signal`.
   */
  generate(prompt: string, signal: AbortSignal): Promise<string>
}

export interface GeminiOptions {
  apiKey: string
  /** Defaults to a free-tier model. */
  model?: string
  /** Injectable for tests; defaults to global fetch. */
  fetchImpl?: typeof fetch
}

const DEFAULT_GEMINI_MODEL = 'gemini-2.0-flash'

export function createGeminiClient(options: GeminiOptions): LlmClient {
  const model = options.model ?? DEFAULT_GEMINI_MODEL
  const doFetch = options.fetchImpl ?? fetch
  return {
    async generate(prompt, signal) {
      const res = await doFetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
        {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            'x-goog-api-key': options.apiKey,
          },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: { maxOutputTokens: 400, temperature: 0.4 },
          }),
          signal,
        },
      )
      if (res.status !== 200) throw new Error(`llm_status_${res.status}`)

      let data: unknown
      try {
        data = await res.json()
      } catch {
        throw new Error('llm_malformed')
      }
      const text = extractGeminiText(data)
      if (!text) throw new Error('llm_malformed')
      return text
    },
  }
}

/** Pull the first candidate's text out of a Gemini response, or undefined. */
export function extractGeminiText(data: unknown): string | undefined {
  if (typeof data !== 'object' || data === null) return undefined
  const candidates = (data as { candidates?: unknown }).candidates
  if (!Array.isArray(candidates)) return undefined
  const content = (candidates[0] as { content?: { parts?: unknown } } | undefined)?.content
  const parts = content?.parts
  if (!Array.isArray(parts)) return undefined
  const text = parts
    .map((p) => (typeof (p as { text?: unknown })?.text === 'string' ? (p as { text: string }).text : ''))
    .join('')
    .trim()
  return text.length > 0 ? text : undefined
}
