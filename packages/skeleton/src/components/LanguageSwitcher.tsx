import { useId } from 'react'
import { useI18n } from '../i18n'
import type { Lang } from '../schema'

/**
 * The three supported languages with their endonyms. Endonyms are
 * language names in their own language (not translatable site content),
 * so they are constant data rather than translation keys.
 */
const LANGUAGES: ReadonlyArray<{ value: Lang; endonym: string }> = [
  { value: 'en', endonym: 'English' },
  { value: 'zh', endonym: '简体中文' },
  { value: 'ms', endonym: 'Bahasa Melayu' },
]

/**
 * Language_Switcher: a labeled native `<select>` that switches the
 * Active_Language and persists the choice (Requirements 2.2, 4.4, 8.2).
 *
 * - Visible label and accessible name come from `t('language.label')` /
 *   `t('language.ariaLabel')` — no hardcoded display strings.
 * - Uses only the native `<select>` change event, so it is fully
 *   keyboard operable (Requirement 8.2): Tab focuses, arrows/Enter
 *   change the value, and no mouse-only handlers exist.
 * - Selecting an option calls `useI18n().setLang`, which persists to
 *   localStorage and re-renders synchronously (Requirement 3.2).
 */
export function LanguageSwitcher(): JSX.Element {
  const { lang, t, setLang } = useI18n()
  const id = useId()

  return (
    <div className="inline-flex items-center gap-2">
      <label htmlFor={id} className="text-sm">
        {t('language.label')}
      </label>
      <select
        id={id}
        aria-label={t('language.ariaLabel')}
        value={lang}
        onChange={(event) => {
          const next = event.target.value as Lang
          if (next === 'en' || next === 'zh' || next === 'ms') {
            setLang(next)
          }
        }}
      >
        {LANGUAGES.map(({ value, endonym }) => (
          <option key={value} value={value}>
            {endonym}
          </option>
        ))}
      </select>
    </div>
  )
}
