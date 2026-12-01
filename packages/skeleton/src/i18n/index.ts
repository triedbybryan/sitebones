import { createContext, useContext } from 'react'
import type { ReactNode } from 'react'
import type { I18nApi } from '../config'
import type { Lang, TranslationDict, TranslationKey } from '../schema'

export type { Lang, TranslationDict }

/** Storage key for the persisted active language (Requirement 3.3). */
export const LANG_STORAGE_KEY = 'sitebones.lang'

/**
 * Placeholder I18n context. The real provider (task 3.1) holds
 * Active_Language, persists changes, and re-renders synchronously.
 */
const I18nContext = createContext<I18nApi | null>(null)

export function I18nProvider(_props: { children: ReactNode }): JSX.Element | null {
  return null
}

export function useI18n(): I18nApi {
  const ctx = useContext(I18nContext)
  if (ctx) return ctx
  // Fallback while the provider is a scaffold: key-as-last-resort lookup.
  return {
    lang: 'en',
    t: (key: TranslationKey) => key as string,
    setLang: (_lang: Lang) => undefined,
  }
}
