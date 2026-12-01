import type { Lang } from '../schema'

/** Storage key for the persisted active language (Requirement 3.3). */
export const LANG_STORAGE_KEY = 'sitebones.lang'

const SUPPORTED: readonly Lang[] = ['en', 'zh', 'ms']

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (SUPPORTED as readonly string[]).includes(value)
}

/**
 * Guarded synchronous read of `sitebones.lang` from localStorage.
 * Defaults to 'en' when storage is unavailable or holds an unknown
 * value, and never throws (Requirement 3.6).
 */
export function readInitialLang(): Lang {
  try {
    if (typeof localStorage === 'undefined') return 'en'
    const stored = localStorage.getItem(LANG_STORAGE_KEY)
    return isLang(stored) ? stored : 'en'
  } catch {
    return 'en'
  }
}

// Module-level synchronous read: available before first paint (Requirement 3.3).
const INITIAL_LANG: Lang = readInitialLang()

/** The language captured at module load, before React renders anything. */
export function initialLang(): Lang {
  return INITIAL_LANG
}

/**
 * Guarded write of the active language to localStorage. Private-mode or
 * otherwise unavailable storage is silently ignored — never throws
 * (Requirement 3.6).
 */
export function saveLang(lang: Lang): void {
  try {
    if (typeof localStorage === 'undefined') return
    localStorage.setItem(LANG_STORAGE_KEY, lang)
  } catch {
    // Storage unavailable — language still applies for this session.
  }
}
