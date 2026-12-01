import { useState } from 'react'
import type { FormEvent } from 'react'
import type { ContactInfo } from '../schema'
import { useI18n } from '../i18n'

export interface ContactSectionProps {
  /** BusinessData.contact — phone, whatsapp, email, address, hours, map. */
  contact: ContactInfo
  /** Optional id for the section anchor; defaults to 'contact'. */
  sectionId?: string
}

interface FormState {
  name: string
  email: string
  message: string
}

const EMPTY_FORM: FormState = { name: '', email: '', message: '' }

/**
 * Contact / CTA section with a booking/enquiry form
 * (Requirements 2.1, 2.4, 7.5, 8.2).
 *
 * Contact details (phone, whatsapp, email, address, hours, optional map
 * link) come straight from `BusinessData.contact`; address and hours are
 * `Record<Lang, string>` resolved for the Active_Language. Every form
 * label, placeholder, submit button, validation and confirmation string
 * is resolved via `t()` — no hardcoded display text (Req 2.2, 7.5).
 * Submit is client-side only: required-field validation shows
 * `contact.required` per missing field, and a successful submit clears
 * the form and shows `contact.success` in the Active_Language. The
 * confirmation region is `aria-live` so screen readers announce it.
 * Form semantics: native `<label htmlFor>`, `required` inputs, submit
 * `<button type="submit">` — keyboard reachable and operable (Req 8.2).
 * Tailwind utilities reference token slots (`bg-surface`, `text-body`,
 * `bg-primary`, `rounded-md`) so theme swaps re-skin with zero edits
 * (Req 2.3).
 */
export function ContactSection({ contact, sectionId = 'contact' }: ContactSectionProps): JSX.Element {
  const { t, lang } = useI18n()
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)

  const setField = (field: keyof FormState) => (
    event: { target: { value: string } },
  ): void => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: false }))
    setSubmitted(false)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const nextErrors = {
      name: form.name.trim() === '',
      email: form.email.trim() === '',
      message: form.message.trim() === '',
    }
    setErrors(nextErrors)
    if (nextErrors.name || nextErrors.email || nextErrors.message) {
      setSubmitted(false)
      return
    }
    // Client-side success (Req 7.5): confirmation in Active_Language.
    setSubmitted(true)
    setForm(EMPTY_FORM)
  }

  return (
    <section id={sectionId} className="bg-surface font-body text-body">
      <div className="mx-auto max-w-6xl px-4 py-section-y">
        <h2 className="font-display text-3xl font-bold text-primary">
          {t('contact.title')}
        </h2>
        <p className="mt-2 text-base text-body">{t('contact.subtitle')}</p>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Contact details from BusinessData.contact (Req 2.4). */}
          <div>
            <dl className="space-y-4">
              <div className="flex flex-col gap-1">
                <dt className="text-sm font-semibold text-secondary">
                  {t('contact.phone')}
                </dt>
                <dd>
                  <a
                    href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}
                    className="rounded-sm text-base text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    {contact.phone}
                  </a>
                </dd>
              </div>

              {contact.whatsapp && (
                <div className="flex flex-col gap-1">
                  <dt className="text-sm font-semibold text-secondary">
                    {t('contact.whatsapp')}
                  </dt>
                  <dd>
                    <a
                      href={`https://wa.me/${contact.whatsapp.replace(/[^\d]/g, '')}`}
                      className="rounded-sm text-base text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      {contact.whatsapp}
                    </a>
                  </dd>
                </div>
              )}

              <div className="flex flex-col gap-1">
                <dt className="text-sm font-semibold text-secondary">
                  {t('contact.email')}
                </dt>
                <dd>
                  <a
                    href={`mailto:${contact.email}`}
                    className="rounded-sm break-all text-base text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    {contact.email}
                  </a>
                </dd>
              </div>

              <div className="flex flex-col gap-1">
                <dt className="text-sm font-semibold text-secondary">
                  {t('contact.address')}
                </dt>
                <dd className="text-base text-body">{contact.address[lang]}</dd>
              </div>

              <div className="flex flex-col gap-1">
                <dt className="text-sm font-semibold text-secondary">
                  {t('contact.hours')}
                </dt>
                <dd className="text-base text-body">{contact.hours[lang]}</dd>
              </div>
            </dl>

            {contact.mapUrl && (
              <a
                href={contact.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block rounded-lg border border-secondary px-4 py-2 text-sm font-semibold text-secondary transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                {t('contact.map')}
              </a>
            )}
          </div>

          {/* Booking / enquiry form — all strings via t() (Req 7.5, 8.2). */}
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="enquiry-name"
                className="text-sm font-semibold text-secondary"
              >
                {t('contact.name')}
              </label>
              <input
                id="enquiry-name"
                type="text"
                value={form.name}
                onChange={setField('name')}
                placeholder={t('contact.namePlaceholder')}
                autoComplete="name"
                required
                aria-invalid={errors.name === true}
                aria-describedby={errors.name === true ? 'enquiry-name-error' : undefined}
                className="rounded-md border border-accent bg-surface px-3 py-2 text-base text-body placeholder:text-body/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              />
              {errors.name && (
                <p id="enquiry-name-error" role="alert" className="text-sm font-medium text-primary">
                  {t('contact.required')}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="enquiry-email"
                className="text-sm font-semibold text-secondary"
              >
                {t('contact.email')}
              </label>
              <input
                id="enquiry-email"
                type="email"
                value={form.email}
                onChange={setField('email')}
                placeholder={t('contact.emailPlaceholder')}
                autoComplete="email"
                required
                aria-invalid={errors.email === true}
                aria-describedby={errors.email === true ? 'enquiry-email-error' : undefined}
                className="rounded-md border border-accent bg-surface px-3 py-2 text-base text-body placeholder:text-body/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              />
              {errors.email && (
                <p id="enquiry-email-error" role="alert" className="text-sm font-medium text-primary">
                  {t('contact.required')}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="enquiry-message"
                className="text-sm font-semibold text-secondary"
              >
                {t('contact.message')}
              </label>
              <textarea
                id="enquiry-message"
                value={form.message}
                onChange={setField('message')}
                placeholder={t('contact.messagePlaceholder')}
                rows={5}
                required
                aria-invalid={errors.message === true}
                aria-describedby={errors.message === true ? 'enquiry-message-error' : undefined}
                className="rounded-md border border-accent bg-surface px-3 py-2 text-base text-body placeholder:text-body/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              />
              {errors.message && (
                <p id="enquiry-message-error" role="alert" className="text-sm font-medium text-primary">
                  {t('contact.required')}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex justify-center rounded-lg bg-primary px-6 py-3 font-display text-base font-semibold text-surface transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              {t('contact.send')}
            </button>

            <p aria-live="polite" className="min-h-6 text-sm font-semibold text-secondary">
              {submitted ? t('contact.success') : ''}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
