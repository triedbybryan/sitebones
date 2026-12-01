import type { SiteConfig } from './schema'
import type { Lang, TranslationKey } from './schema'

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
 * Runtime-validates a SiteConfig and returns the validated config.
 * Scaffolding placeholder — full validation lands in task 2.2; for now the
 * input is passed through under the validated type.
 */
export function defineConfig(input: SiteConfig): ValidatedSiteConfig {
  return input as ValidatedSiteConfig
}
