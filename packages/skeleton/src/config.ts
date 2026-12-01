import type { SiteConfig } from './schema'
import type { Lang, TranslationKey } from './schema'
import { assertValidSiteConfig } from './schema/validate'

/**
 * A SiteConfig that has passed runtime validation (Requirement 10.1).
 * Branded so apps cannot construct one without going through defineConfig.
 */
export type ValidatedSiteConfig = SiteConfig & {
  readonly __validated: unique symbol
}

export interface I18nApi {
  lang: Lang
  t: (key: TranslationKey, params?: Record<string, string>) => string
  setLang: (lang: Lang) => void
}

/**
 * Runtime-validates a SiteConfig (business data, translations, theme
 * tokens) and returns the validated config. Throws a descriptive
 * `ConfigValidationError` listing every failed field, so malformed
 * configuration fails at startup — never mid-render (Requirement 10.1).
 */
export function defineConfig(input: SiteConfig): ValidatedSiteConfig {
  assertValidSiteConfig(input)
  return input as ValidatedSiteConfig
}
