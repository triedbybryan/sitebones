import type { LocalizedText } from '../schema'
import { useI18n } from '../i18n'

export interface HeroProps {
  /** Business name from BusinessData.siteName — not localized. */
  siteName: string
  /** Localized tagline from BusinessData.tagline. */
  tagline: LocalizedText
  /** Where the primary CTA button links (app-declared, e.g. '#contact'). */
  ctaHref: string
  /** Where the optional secondary CTA links; omitted hides the button. */
  secondaryCtaHref?: string
}

/**
 * Hero band: business name, localized tagline and CTAs
 * (Requirements 2.1, 2.4, 10.2).
 *
 * `siteName` and `tagline[lang]` come from BusinessData; every other
 * visible string (CTA labels) is resolved via `t()` so nothing is
 * hardcoded (Requirement 2.2). Colors/fonts reference the token slots
 * in tailwind.config (`bg-surface`, `text-body`, `font-display`),
 * so theme swaps re-skin the hero with zero component edits (Req 2.3).
 */
export function Hero({ siteName, tagline, ctaHref, secondaryCtaHref }: HeroProps): JSX.Element {
  const { t, lang } = useI18n()

  return (
    <section className="bg-surface font-body text-body">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-section-y text-center">
        <h1 className="font-display text-4xl font-bold text-primary sm:text-5xl">
          {siteName}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-body">{tagline[lang]}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={ctaHref}
            className="rounded-lg bg-primary px-6 py-3 font-display text-base font-semibold text-surface transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            {t('hero.cta')}
          </a>
          {secondaryCtaHref && (
            <a
              href={secondaryCtaHref}
              className="rounded-lg border border-secondary px-6 py-3 text-base text-secondary transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              {t('hero.secondaryCta')}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
