/**
 * Public i18n surface re-exported from packages/skeleton/src/index.ts.
 */
export { I18nProvider, useI18n } from './I18nProvider'
export type { I18nProviderProps, TranslateKey } from './I18nProvider'
export { initialLang, readInitialLang, saveLang, LANG_STORAGE_KEY } from './persist'
export { translate, lookup, interpolate } from './lookup'
export type { Translations } from './lookup'
// Keep backward-compat type re-exports for modules that imported them here.
export type { Lang, TranslationDict } from '../schema'
