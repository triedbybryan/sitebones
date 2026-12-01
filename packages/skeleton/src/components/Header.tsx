import { useI18n } from '../i18n'
import type { TranslationKey } from '../schema'
import { LanguageSwitcher } from './LanguageSwitcher'

/**
 * One navigation entry: a target plus the translation key that names
 * it (e.g. `nav.services`). Apps declare hrefs; the skeleton resolves
 * labels through `t()` so no display text is hardcoded (Req 2.2, 8.2).
 */
export interface NavLink {
  href: string
  labelKey: TranslationKey
}

export interface HeaderProps {
  /** Business name from BusinessData.siteName — not localized. */
  siteName: string
  navLinks: NavLink[]
}

/**
 * Site header with semantic landmarks (Requirements 2.1, 2.2, 8.2).
 *
 * - `<header>` wraps the whole bar; a `<nav>` (named via
 *   `t('nav.ariaLabel')`) holds the primary links.
 * - Links are native anchors, so navigation is keyboard-focusable with
 *   default tab order and visible focus rings (Requirement 8.2).
 * - Every visible string other than `siteName` comes from `t()`.
 * - Colors/fonts reference the token slots in tailwind.config
 *   (`bg-header-bg`, `text-body`, `font-display`), so theme swaps
 *   re-skin the header with zero component edits (Req 2.3).
 */
export function Header({ siteName, navLinks }: HeaderProps): JSX.Element {
  const { t } = useI18n()

  return (
    <header className="bg-header-bg text-body font-body shadow-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <a
          href="#main-content"
          className="rounded-md font-display text-xl font-semibold text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          {siteName}
        </a>

        <nav aria-label={t('nav.ariaLabel')}>
          <ul className="flex flex-wrap items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-sm px-1 py-0.5 text-sm text-body transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  {t(link.labelKey)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <LanguageSwitcher />
      </div>
    </header>
  )
}
