import type { Lang, TranslationDict } from '../schema'

export type Translations = Record<Lang, TranslationDict>

/**
 * Replaces `{param}` placeholders in a template with the given values.
 * Unknown placeholders are left intact so missing params are visible.
 */
export function interpolate(template: string, params?: Record<string, string>): string {
  if (!params) return template
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in params ? params[name]! : match,
  )
}

/**
 * Dictionary lookup with the design's fallback order (Requirement 3.4):
 * active-language dictionary → `en` dictionary → undefined.
 */
export function lookup(translations: Translations, lang: Lang, key: string): string | undefined {
  return translations[lang]?.[key] ?? translations.en?.[key]
}

/**
 * Full translation lookup: active dictionary → `en` dictionary →
 * the key string itself as a last resort, then `{param}` interpolation.
 */
export function translate(
  translations: Translations,
  lang: Lang,
  key: string,
  params?: Record<string, string>,
): string {
  const value = lookup(translations, lang, key)
  return interpolate(value ?? key, params)
}
