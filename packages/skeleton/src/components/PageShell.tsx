import type { ReactNode } from 'react'
import { useI18n } from '../i18n'
import { Footer } from './Footer'
import { Header } from './Header'
import type { NavLink } from './Header'
import type { SocialLink } from './Footer'

export interface PageShellProps {
  siteName: string
  navLinks: NavLink[]
  /** Secondary navigation repeated in the footer; defaults to navLinks. */
  footerNavLinks?: NavLink[]
  socials?: SocialLink[]
  /** Page content rendered inside the `<main>` landmark. */
  children: ReactNode
}

/**
 * Semantic page shell (Requirements 2.1, 8.2): skip link, `<header>`,
 * `<main id="main-content">`, `<footer>`. The main landmark is the
 * target of the header brand link and the skip link, giving keyboard
 * users a one-keystroke path past the header (Requirement 8.2). The
 * shell takes only data props plus the i18n context supplied by
 * `I18nProvider` — no app-specific props.
 */
export function PageShell({
  siteName,
  navLinks,
  footerNavLinks,
  socials,
  children,
}: PageShellProps): JSX.Element {
  const { t } = useI18n()

  return (
    <div className="flex min-h-screen flex-col bg-surface font-body text-body">
      <a
        href="#main-content"
        className="sr-only rounded-md bg-primary px-4 py-2 text-surface focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50"
      >
        {t('shell.skipToContent')}
      </a>

      <Header siteName={siteName} navLinks={navLinks} />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer
        siteName={siteName}
        navLinks={footerNavLinks ?? navLinks}
        socials={socials}
      />
    </div>
  )
}
