import type { ServiceItem } from '../schema'
import { useI18n } from '../i18n'

export interface ServicesSectionProps {
  /** BusinessData.services — the catalog to render. */
  services: ServiceItem[]
  /** Where the per-service 'book now' link points; omitted hides it. */
  bookHref?: string
}

/**
 * Services listing fed solely by BusinessData.services and translations
 * (Requirements 2.1, 2.4, 10.2).
 *
 * Each `ServiceItem`'s `name` / `description` are localized BusinessData
 * records resolved for the active language; `priceFrom` / `duration` are
 * free-form data strings interpolated into translated templates via
 * `{price}` / `{duration}` params. Section labels come from `t()`.
 * Tailwind utilities reference the token slots (`bg-surface`,
 * `text-body`, `font-display`, `rounded-lg`) so theme swaps re-skin the
 * section with zero component edits (Req 2.3).
 */
export function ServicesSection({ services, bookHref }: ServicesSectionProps): JSX.Element {
  const { t, lang } = useI18n()

  return (
    <section id="services" className="bg-surface font-body text-body">
      <div className="mx-auto max-w-6xl px-4 py-section-y">
        <h2 className="font-display text-3xl font-bold text-primary">
          {t('services.title')}
        </h2>
        <p className="mt-2 text-base text-body">{t('services.subtitle')}</p>

        <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li
              key={service.id}
              className="flex flex-col rounded-lg border border-accent bg-surface p-6 shadow-sm"
            >
              <h3 className="font-display text-xl font-semibold text-secondary">
                {service.name[lang]}
              </h3>
              <p className="mt-2 flex-1 text-sm text-body">
                {service.description[lang]}
              </p>

              <dl className="mt-4 space-y-1 text-sm">
                {service.priceFrom && (
                  <div className="flex items-baseline justify-between gap-2">
                    <dt className="font-semibold">{t('services.priceFrom')}</dt>
                    <dd className="text-primary">{service.priceFrom}</dd>
                  </div>
                )}
                {service.duration && (
                  <div className="flex items-baseline justify-between gap-2">
                    <dt>{t('services.duration')}</dt>
                    <dd>{service.duration}</dd>
                  </div>
                )}
              </dl>

              {bookHref && (
                <a
                  href={bookHref}
                  className="mt-4 inline-flex justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-surface transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  {t('services.bookNow')}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
