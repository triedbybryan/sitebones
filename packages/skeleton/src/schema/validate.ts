/**
 * Runtime schema validation (Requirements 10.1, 8.3).
 *
 * A hand-rolled walk over the config shapes declared in `types.ts`. All
 * violations are collected into a single `ConfigValidationError` so a
 * malformed config reports every failed field at once, at startup —
 * never mid-render (Requirement 10.1).
 */

import type { Lang } from './types'

const LANGS: readonly Lang[] = ['en', 'zh', 'ms']

const FLEET_CATEGORIES: readonly string[] = ['economy', 'suv', 'van', 'luxury']

/** One reported violation: which field failed and why. */
export interface ValidationIssue {
  field: string
  message: string
}

/** Error carrying every config violation, keyed per field (Requirement 10.1). */
export class ConfigValidationError extends Error {
  readonly issues: readonly ValidationIssue[]

  constructor(issues: ValidationIssue[]) {
    const details = issues
      .map((i) => `  - ${i.field}: ${i.message}`)
      .join('\n')
    super(
      `Invalid site configuration (${issues.length} problem${
        issues.length === 1 ? '' : 's'
      }):\n${details}`,
    )
    this.name = 'ConfigValidationError'
    this.issues = issues
  }
}

class Collector {
  readonly issues: ValidationIssue[] = []

  add(field: string, message: string): void {
    this.issues.push({ field, message })
  }

  fail(): boolean {
    return this.issues.length > 0
  }
}

// ---- primitive helpers -----------------------------------------------------

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v)
}

function isNonEmptyString(v: unknown): v is string {
  return typeof v === 'string' && v.trim().length > 0
}

function isHttpUrl(v: string): boolean {
  try {
    const u = new URL(v)
    return u.protocol === 'http:' || u.protocol === 'https:'
  } catch {
    return false
  }
}

/** Image source: http(s) URL or an in-repo path. */
function isImageSrc(v: string): boolean {
  return isHttpUrl(v) || v.startsWith('/') || v.startsWith('./') || v.startsWith('../')
}

// ---- localized field checks -------------------------------------------------

/** Record<Lang, string>: object with a non-empty string per language. */
function checkLocalized(
  c: Collector,
  field: string,
  v: unknown,
): void {
  if (!isObject(v)) {
    c.add(field, 'must be an object keyed by language (en, zh, ms)')
    return
  }
  for (const lang of LANGS) {
    if (!isNonEmptyString(v[lang])) {
      c.add(`${field}.${lang}`, 'must be a non-empty string')
    }
  }
}

/** Record<Lang, string[]>: object with a non-empty string array per language. */
function checkLocalizedList(
  c: Collector,
  field: string,
  v: unknown,
): void {
  if (!isObject(v)) {
    c.add(field, 'must be an object keyed by language (en, zh, ms)')
    return
  }
  for (const lang of LANGS) {
    const list = v[lang]
    if (
      !Array.isArray(list) ||
      list.length === 0 ||
      !list.every((s) => isNonEmptyString(s))
    ) {
      c.add(
        `${field}.${lang}`,
        'must be a non-empty array of non-empty strings',
      )
    }
  }
}

// ---- shared sub-shapes -------------------------------------------------------

function checkImageRef(c: Collector, field: string, v: unknown): void {
  if (!isObject(v)) {
    c.add(field, 'must be an image object with src and alt')
    return
  }
  const src = v.src
  if (typeof src !== 'string' || !isImageSrc(src)) {
    c.add(
      `${field}.src`,
      'must be an http(s) URL or a path starting with /, ./ or ../',
    )
  }
  // Alt text in all three languages (Requirement 8.3).
  checkLocalized(c, `${field}.alt`, v.alt)
}

function checkMapUrl(c: Collector, field: string, v: unknown): void {
  if (v === undefined) return
  if (typeof v !== 'string' || !isHttpUrl(v)) {
    c.add(field, 'must be an http(s) URL')
  }
}

function checkContact(c: Collector, contactField: string, contact: unknown): void {
  if (!isObject(contact)) {
    c.add(contactField, 'must be an object')
    return
  }
  if (!isNonEmptyString(contact.phone)) {
    c.add(`${contactField}.phone`, 'must be a non-empty string')
  }
  if (contact.whatsapp !== undefined && !isNonEmptyString(contact.whatsapp)) {
    c.add(`${contactField}.whatsapp`, 'must be a non-empty string when present')
  }
  const email = contact.email
  if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    c.add(`${contactField}.email`, 'must be a valid email address')
  }
  checkLocalized(c, `${contactField}.address`, contact.address)
  checkLocalized(c, `${contactField}.hours`, contact.hours)
  checkMapUrl(c, `${contactField}.mapUrl`, contact.mapUrl)

  if (contact.socials !== undefined) {
    const socials = contact.socials
    if (!Array.isArray(socials)) {
      c.add(`${contactField}.socials`, 'must be an array')
    } else {
      socials.forEach((s, i) => {
        const f = `${contactField}.socials[${i}]`
        if (!isObject(s)) {
          c.add(f, 'must be an object with label and url')
          return
        }
        if (!isNonEmptyString(s.label)) {
          c.add(`${f}.label`, 'must be a non-empty string')
        }
        if (typeof s.url !== 'string' || !isHttpUrl(s.url)) {
          c.add(`${f}.url`, 'must be an http(s) URL')
        }
      })
    }
  }
}

// ---- collection item validators ----------------------------------------------

function checkService(c: Collector, field: string, v: unknown): void {
  if (!isObject(v)) {
    c.add(field, 'must be an object')
    return
  }
  if (!isNonEmptyString(v.id)) c.add(`${field}.id`, 'must be a non-empty string')
  checkLocalized(c, `${field}.name`, v.name)
  checkLocalized(c, `${field}.description`, v.description)
  if (v.priceFrom !== undefined && !isNonEmptyString(v.priceFrom)) {
    c.add(`${field}.priceFrom`, 'must be a non-empty string when present')
  }
  if (v.duration !== undefined && !isNonEmptyString(v.duration)) {
    c.add(`${field}.duration`, 'must be a non-empty string when present')
  }
  if (v.image !== undefined) checkImageRef(c, `${field}.image`, v.image)
}

function checkTeamMember(c: Collector, field: string, v: unknown): void {
  if (!isObject(v)) {
    c.add(field, 'must be an object')
    return
  }
  if (!isNonEmptyString(v.id)) c.add(`${field}.id`, 'must be a non-empty string')
  if (!isNonEmptyString(v.name)) c.add(`${field}.name`, 'must be a non-empty string')
  checkLocalized(c, `${field}.role`, v.role)
  if (v.bio !== undefined) checkLocalized(c, `${field}.bio`, v.bio)
  if (v.image !== undefined) checkImageRef(c, `${field}.image`, v.image)
}

function checkFleetItem(c: Collector, field: string, v: unknown): void {
  if (!isObject(v)) {
    c.add(field, 'must be an object')
    return
  }
  if (!isNonEmptyString(v.id)) c.add(`${field}.id`, 'must be a non-empty string')
  if (!isNonEmptyString(v.model)) c.add(`${field}.model`, 'must be a non-empty string')
  if (
    typeof v.category !== 'string' ||
    !FLEET_CATEGORIES.includes(v.category)
  ) {
    c.add(
      `${field}.category`,
      `must be one of ${FLEET_CATEGORIES.join(', ')}`,
    )
  }
  if (typeof v.seats !== 'number' || !Number.isInteger(v.seats) || v.seats < 1) {
    c.add(`${field}.seats`, 'must be an integer >= 1')
  }
  if (!isNonEmptyString(v.dailyRate)) {
    c.add(`${field}.dailyRate`, 'must be a non-empty string')
  }
  checkLocalizedList(c, `${field}.features`, v.features)
  if (v.image !== undefined) checkImageRef(c, `${field}.image`, v.image)
}

function checkTourPackage(c: Collector, field: string, v: unknown): void {
  if (!isObject(v)) {
    c.add(field, 'must be an object')
    return
  }
  if (!isNonEmptyString(v.id)) c.add(`${field}.id`, 'must be a non-empty string')
  checkLocalized(c, `${field}.title`, v.title)
  if (!isNonEmptyString(v.duration)) {
    c.add(`${field}.duration`, 'must be a non-empty string')
  }
  checkLocalizedList(c, `${field}.itinerary`, v.itinerary)
  if (!isNonEmptyString(v.priceFrom)) {
    c.add(`${field}.priceFrom`, 'must be a non-empty string')
  }
  if (v.image !== undefined) checkImageRef(c, `${field}.image`, v.image)
}

function checkGalleryImage(c: Collector, field: string, v: unknown): void {
  if (!isObject(v)) {
    c.add(field, 'must be an object with src and alt')
    return
  }
  if (typeof v.src !== 'string' || !isImageSrc(v.src)) {
    c.add(
      `${field}.src`,
      'must be an http(s) URL or a path starting with /, ./ or ../',
    )
  }
  // Alt text in all three languages (Requirement 8.3).
  checkLocalized(c, `${field}.alt`, v.alt)
}

/**
 * Validates a BusinessData value. Returns the list of issues; empty means
 * valid. Never throws on invalid input — all violations are reported.
 */
export function validateBusinessData(input: unknown): ValidationIssue[] {
  const c = new Collector()

  if (!isObject(input)) {
    c.add('business', 'must be an object')
    return c.issues
  }

  if (!isNonEmptyString(input.siteName)) {
    c.add('business.siteName', 'must be a non-empty string')
  }
  checkLocalized(c, 'business.tagline', input.tagline)
  checkContact(c, 'business.contact', input.contact)

  if (!Array.isArray(input.services) || input.services.length === 0) {
    c.add('business.services', 'must be a non-empty array')
  } else {
    input.services.forEach((s, i) =>
      checkService(c, `business.services[${i}]`, s),
    )
  }

  if (input.team !== undefined) {
    if (!Array.isArray(input.team)) {
      c.add('business.team', 'must be an array when present')
    } else {
      input.team.forEach((m, i) => checkTeamMember(c, `business.team[${i}]`, m))
    }
  }

  if (input.fleet !== undefined) {
    if (!Array.isArray(input.fleet)) {
      c.add('business.fleet', 'must be an array when present')
    } else {
      input.fleet.forEach((f, i) => checkFleetItem(c, `business.fleet[${i}]`, f))
    }
  }

  if (input.packages !== undefined) {
    if (!Array.isArray(input.packages)) {
      c.add('business.packages', 'must be an array when present')
    } else {
      input.packages.forEach((p, i) =>
        checkTourPackage(c, `business.packages[${i}]`, p),
      )
    }
  }

  if (input.gallery !== undefined) {
    if (!Array.isArray(input.gallery)) {
      c.add('business.gallery', 'must be an array when present')
    } else {
      input.gallery.forEach((g, i) =>
        checkGalleryImage(c, `business.gallery[${i}]`, g),
      )
    }
  }

  return c.issues
}

/**
 * Throws a `ConfigValidationError` when `issues` is non-empty.
 * Internal helper for the startup-time checks below.
 */
function assertNoIssues(issues: ValidationIssue[]): void {
  if (issues.length > 0) throw new ConfigValidationError(issues)
}

// ---- theme / translations sanity checks (minimal) ---------------------------

const COLOR_SLOTS = [
  'primary',
  'secondary',
  'surface',
  'body',
  'accent',
  'headerBg',
  'footerBg',
] as const

const TOKEN_STRING_SLOTS = {
  'fonts.display': (t: Record<string, unknown>) =>
    isObject(t.fonts) ? t.fonts.display : undefined,
  'fonts.body': (t: Record<string, unknown>) =>
    isObject(t.fonts) ? t.fonts.body : undefined,
  'radii.sm': (t: Record<string, unknown>) =>
    isObject(t.radii) ? t.radii.sm : undefined,
  'radii.md': (t: Record<string, unknown>) =>
    isObject(t.radii) ? t.radii.md : undefined,
  'radii.lg': (t: Record<string, unknown>) =>
    isObject(t.radii) ? t.radii.lg : undefined,
} as const

function validateThemeTokens(theme: unknown): ValidationIssue[] {
  const c = new Collector()
  if (!isObject(theme)) {
    c.add('theme', 'must be an object')
    return c.issues
  }
  const colors = theme.colors
  if (!isObject(colors)) {
    c.add('theme.colors', 'must be an object')
  } else {
    for (const slot of COLOR_SLOTS) {
      const v = colors[slot]
      if (typeof v !== 'string' || !v.trim()) {
        c.add(`theme.colors.${slot}`, 'must be a non-empty string')
      }
    }
  }
  for (const [field, get] of Object.entries(TOKEN_STRING_SLOTS)) {
    const v = get(theme)
    if (typeof v !== 'string' || !v.trim()) {
      c.add(`theme.${field}`, 'must be a non-empty string')
    }
  }
  return c.issues
}

function validateTranslations(translations: unknown): ValidationIssue[] {
  const c = new Collector()
  if (!isObject(translations)) {
    c.add('translations', 'must be an object keyed by language')
    return c.issues
  }
  for (const lang of LANGS) {
    const dict = translations[lang]
    if (!isObject(dict) || Object.keys(dict).length === 0) {
      c.add(
        `translations.${lang}`,
        'must be a non-empty dictionary of translation strings',
      )
    } else if (!Object.values(dict).every((v) => isNonEmptyString(v))) {
      c.add(`translations.${lang}`, 'every value must be a non-empty string')
    }
  }
  return c.issues
}

/**
 * Full startup-time validation of a SiteConfig: business data, translations,
 * and theme tokens. Collects every violation across all three sections
 * before throwing (Requirement 10.1).
 */
export function validateSiteConfig(input: unknown): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  if (!isObject(input)) {
    return [{ field: 'config', message: 'must be an object' }]
  }
  issues.push(...validateBusinessData(input.business))
  issues.push(...validateTranslations(input.translations))
  issues.push(...validateThemeTokens(input.theme))
  return issues
}

/** Re-exported for defineConfig; throws on any site-config violation. */
export function assertValidSiteConfig(input: unknown): void {
  assertNoIssues(validateSiteConfig(input))
}
