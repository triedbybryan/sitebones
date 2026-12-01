import type { ContactInfo, TeamMember } from '../schema'
import { useI18n } from '../i18n'

export interface AboutSectionProps {
  /** BusinessData.contact — address and hours are localized records. */
  contact: ContactInfo
  /** BusinessData.team — optional; the team grid renders only if present. */
  team?: TeamMember[]
}

/**
 * About section built from contact-derived data plus the optional
 * team roster (Requirements 2.1, 2.4, 10.2).
 *
 * `contact.address` / `contact.hours` are localized BusinessData records
 * resolved for the active language; team members' `name` is not
 * localized while `role` / `bio` are. Section and field labels
 * (`about.title`, `about.address`, `about.hours`, `about.meetTeam`)
 * come from `t()` so no display text is hardcoded. Tailwind utilities
 * reference the token slots (`bg-surface`, `text-body`, `font-display`,
 * `rounded-lg`) so theme swaps re-skin the section with zero edits
 * (Req 2.3).
 */
export function AboutSection({ contact, team }: AboutSectionProps): JSX.Element {
  const { t, lang } = useI18n()

  return (
    <section id="about" className="bg-surface font-body text-body">
      <div className="mx-auto max-w-6xl px-4 py-section-y">
        <h2 className="font-display text-3xl font-bold text-primary">
          {t('about.title')}
        </h2>
        <p className="mt-2 text-base text-body">{t('about.subtitle')}</p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-lg border border-accent p-6">
            <h3 className="font-display text-lg font-semibold text-secondary">
              {t('about.address')}
            </h3>
            <p className="mt-2 whitespace-pre-line text-sm">{contact.address[lang]}</p>
          </div>
          <div className="rounded-lg border border-accent p-6">
            <h3 className="font-display text-lg font-semibold text-secondary">
              {t('about.hours')}
            </h3>
            <p className="mt-2 whitespace-pre-line text-sm">{contact.hours[lang]}</p>
          </div>
        </div>

        {team && team.length > 0 && (
          <div className="mt-10">
            <h3 className="font-display text-2xl font-semibold text-primary">
              {t('about.meetTeam')}
            </h3>
            <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((member) => (
                <li
                  key={member.id}
                  className="rounded-lg border border-accent bg-surface p-6 shadow-sm"
                >
                  <h4 className="font-display text-lg font-semibold text-secondary">
                    {member.name}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-primary">
                    {member.role[lang]}
                  </p>
                  {member.bio && (
                    <p className="mt-3 text-sm text-body">{member.bio[lang]}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
