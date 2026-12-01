import type { GalleryImage } from '../schema'
import { useI18n } from '../i18n'

export interface GalleryProps {
  /** BusinessData.gallery — the images/feature tiles to render. */
  images: GalleryImage[]
  /** Optional id for the section anchor; defaults to 'gallery'. */
  sectionId?: string
}

/**
 * Gallery / feature grid (Requirements 2.1, 2.4, 8.3).
 *
 * Renders `BusinessData.gallery` as a responsive grid. Each image's alt
 * text is a `Record<Lang, string>` resolved for the Active_Language, so
 * switching language re-renders meaningful alt text (Req 8.3). Section
 * title, subtitle and the grid's aria-label come from `t()` — no
 * hardcoded display strings (Req 2.2). Tailwind utilities reference
 * token slots (`bg-surface`, `text-body`, `font-display`,
 * `rounded-lg`) so theme swaps re-skin the grid with zero component
 * edits (Req 2.3).
 */
export function Gallery({ images, sectionId = 'gallery' }: GalleryProps): JSX.Element | null {
  const { t, lang } = useI18n()

  if (images.length === 0) return null

  return (
    <section id={sectionId} className="bg-surface font-body text-body">
      <div className="mx-auto max-w-6xl px-4 py-section-y">
        <h2 className="font-display text-3xl font-bold text-primary">
          {t('gallery.title')}
        </h2>
        <p className="mt-2 text-base text-body">{t('gallery.subtitle')}</p>

        <ul
          aria-label={t('gallery.ariaLabel')}
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {images.map((image) => (
            <li key={image.src}>
              <figure className="overflow-hidden rounded-lg border border-accent bg-surface shadow-sm">
                <img
                  src={image.src}
                  alt={image.alt[lang]}
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
