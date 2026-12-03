/**
 * Response redaction (Requirement 5.3).
 *
 * Every string that leaves the Chat_Function passes through `redact`. It
 * removes the configured LLM_API_Key (raw and JSON-escaped forms) plus
 * a few well-known provider key shapes, as defence in depth.
 */

export const REDACTED = '[redacted]'

/** Well-known provider key shapes (Google AI, Groq, OpenAI-style). */
const KEY_SHAPES: RegExp[] = [
  /AIza[0-9A-Za-z_-]{20,}/g,
  /gsk_[0-9A-Za-z]{20,}/g,
  /sk-[0-9A-Za-z_-]{20,}/g,
]

/** Replace every occurrence of `needle` in `text` (no regex semantics). */
function replaceAllLiteral(text: string, needle: string): string {
  return needle.length === 0 ? text : text.split(needle).join(REDACTED)
}

/**
 * Strip each secret (and its JSON-escaped form) from `text`, then known
 * key shapes. Empty secrets are ignored.
 */
export function redact(text: string, secrets: readonly (string | undefined)[] = []): string {
  let out = text
  for (const secret of secrets) {
    if (!secret) continue
    out = replaceAllLiteral(out, secret)
    const escaped = JSON.stringify(secret).slice(1, -1)
    if (escaped !== secret) out = replaceAllLiteral(out, escaped)
  }
  for (const shape of KEY_SHAPES) out = out.replace(shape, REDACTED)
  return out
}

/** True when `text` still contains any of the secrets (raw or escaped). */
export function containsSecret(text: string, secrets: readonly (string | undefined)[]): boolean {
  return secrets.some((s) => {
    if (!s) return false
    return text.includes(s) || text.includes(JSON.stringify(s).slice(1, -1))
  })
}
