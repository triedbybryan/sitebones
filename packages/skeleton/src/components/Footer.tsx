import { useI18n } from '../i18n'
import type { NavLink } from './Header'

/** An outbound social link; labels are brand names, not localized text. */
export interface SocialLink {
  label: string
  url: string
}

export interface FooterProps {
  siteName: string
  /** Optional secondary navigation repeated above the copyright line. */
  navLinks?: NavLink[]
  /** Optional social links from BusinessData.contact.socials. */
  socials?: SocialLink[]
}

/**
 * Site footer with a semantic `<footer>` landmark (Requirements 2.1, 2.2).
 * All display text is resolved via `t()`; the copyright template receives
 * `{year}` and `{site}` interpolation params. Colors reference the
 * `footer-bg` / `body` token slots from tailwind.config (Req 2.3).
 */
export function Footer({ siteName, navLinks, socials }: FooterProps): JSX.Element {
  const { t } = useI18n()
  const year = String(new Date().getFullYear())

  return (
    <footer className="bg-footer-bg font-body text-body">
      <div className="mx-auto max-w-6xl px-4 py-10">
        {navLinks && navLinks.length > 0 && (
          <nav aria-label={t('nav.footerAriaLabel')}>
            <ul className="mb-6 flex flex-wrap gap-6">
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
        )}

        {socials && socials.length > 0 && (
          <div className="mb-6">
            <p className="mb-2 text-sm font-semibold">{t('footer.followUs')}</p>
            <ul className="flex flex-wrap gap-4">
              {socials.map((social) => (
                <li key={social.url}>
                  <a
                    href={social.url}
                    className="rounded-sm text-sm text-secondary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="text-sm">
          {t('footer.copyright', { year, site: siteName })}
        </p>
        <p className="mt-1 text-xs">{t('footer.madeWith')}</p>
      </div>
    </footer>
  )
}
