import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { I18nApi } from '../config'
import type { Lang, TranslationKey } from '../schema'
import type { Translations } from './lookup'
import { translate } from './lookup'
import { readInitialLang, saveLang } from './persist'

/**
 * `t` accepts any skeleton `TranslationKey`; the `string & {}` union
 * keeps autocomplete for skeleton keys while still allowing apps to
 * pass their own keys.
 */
export type TranslateKey = TranslationKey | (string & {})

export interface I18nProviderProps {
  /** The app's translation dictionaries for all three languages. */
  translations: Translations
  children: ReactNode
}

const I18nContext = createContext<I18nApi | null>(null)

/**
 * Holds Active_Language and exposes `t(key, params?)` via context
 * (Requirements 3.1, 3.2). The initial language is read synchronously
 * from localStorage during the first render (before first paint),
 * defaulting to 'en' (Requirement 3.3).
 */
export function I18nProvider({ translations, children }: I18nProviderProps): JSX.Element {
  const [lang, setLangState] = useState<Lang>(() => readInitialLang())

  // Language change: guarded persistence write, then a synchronous
  // context re-render via React state (Requirements 3.2, 3.6).
  const setLang = useCallback((next: Lang) => {
    saveLang(next)
    setLangState(next)
  }, [])

  const t = useCallback(
    (key: TranslateKey, params?: Record<string, string>) =>
      translate(translations, lang, key, params),
    [translations, lang],
  )

  const api = useMemo<I18nApi>(() => ({ lang, t, setLang }), [lang, t, setLang])

  return <I18nContext.Provider value={api}>{children}</I18nContext.Provider>
}

/** Access the i18n API: `lang`, `t(key, params?)`, `setLang(lang)`. */
export function useI18n(): I18nApi {
  const ctx = useContext(I18nContext)
  if (!ctx) {
    throw new Error('useI18n must be used within an <I18nProvider>')
  }
  return ctx
}
