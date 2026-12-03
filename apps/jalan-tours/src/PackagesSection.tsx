import { useI18n } from '@sitebones/skeleton'
import type { TourPackage, TranslationKey } from '@sitebones/skeleton'

export interface PackagesSectionProps {
  packages: TourPackage[]
  enquireHref: string
}

/** Tour package cards with localized itineraries. Copy uses `app.packages.*`. */
export function PackagesSection({ packages, enquireHref }: PackagesSectionProps): JSX.Element {
  const { t, lang } = useI18n()
  const k = (key: string): string => t(key as TranslationKey)

  return (
    <section id="packages" className="bg-accent font-body text-body">
      <div className="mx-auto max-w-6xl px-4 py-section-y">
        <h2 className="font-display text-3xl font-bold text-primary">{k('app.packages.title')}</h2>
        <p className="mt-2 text-base">{k('app.packages.subtitle')}</p>

        <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {packages.map((pkg) => (
            <li
              key={pkg.id}
              className="flex flex-col overflow-hidden rounded-lg border border-primary bg-surface"
            >
              {pkg.image && (
                <img
                  src={pkg.image.src}
                  alt={pkg.image.alt[lang]}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />
              )}
              <div className="flex flex-1 flex-col p-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
                  {pkg.duration}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-primary">{pkg.title[lang]}</h3>
                <p className="mt-3 text-sm font-semibold">{k('app.packages.itinerary')}</p>
                <ul className="mt-1 flex-1 list-disc space-y-1 pl-5 text-sm">
                  {pkg.itinerary[lang].map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
                <p className="mt-4 text-sm">
                  {k('app.packages.from')}{' '}
                  <span className="font-display text-xl font-bold text-primary">{pkg.priceFrom}</span>
                </p>
                <a
                  href={enquireHref}
                  className="mt-3 inline-flex justify-center rounded-md bg-secondary px-4 py-2 text-sm font-bold uppercase tracking-wide text-surface hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {k('app.packages.enquire')}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
