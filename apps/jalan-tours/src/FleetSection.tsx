import { useI18n } from '@sitebones/skeleton'
import type { FleetItem, TranslationKey } from '@sitebones/skeleton'

export interface FleetSectionProps {
  fleet: FleetItem[]
  reserveHref: string
}

/** Vehicle fleet cards. App-specific copy uses `app.fleet.*` keys. */
export function FleetSection({ fleet, reserveHref }: FleetSectionProps): JSX.Element {
  const { t, lang } = useI18n()
  const k = (key: string): string => t(key as TranslationKey)

  return (
    <section id="fleet" className="bg-surface font-body text-body">
      <div className="mx-auto max-w-6xl px-4 py-section-y">
        <h2 className="font-display text-3xl font-bold text-primary">{k('app.fleet.title')}</h2>
        <p className="mt-2 text-base">{k('app.fleet.subtitle')}</p>

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {fleet.map((car) => (
            <li
              key={car.id}
              className="flex flex-col overflow-hidden rounded-lg border border-primary bg-surface"
            >
              {car.image && (
                <img
                  src={car.image.src}
                  alt={car.image.alt[lang]}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              )}
              <div className="flex flex-1 flex-col p-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
                  {k(`app.fleet.category.${car.category}`)}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-primary">{car.model}</h3>
                <dl className="mt-3 space-y-1 text-sm">
                  <div className="flex justify-between gap-2">
                    <dt>{k('app.fleet.seats')}</dt>
                    <dd className="font-semibold">{car.seats}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>{k('app.fleet.perDay')}</dt>
                    <dd className="font-semibold text-primary">{car.dailyRate}</dd>
                  </div>
                </dl>
                <ul className="mt-3 flex-1 list-disc space-y-1 pl-5 text-sm">
                  {car.features[lang].map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a
                  href={reserveHref}
                  className="mt-4 inline-flex justify-center rounded-md bg-primary px-4 py-2 text-sm font-bold uppercase tracking-wide text-surface hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {k('app.fleet.reserve')}
                </a>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm italic">{k('app.fleet.note')}</p>
      </div>
    </section>
  )
}
