/**
 * SiteBones data model types (Requirements 1.1, 10.2).
 *
 * Follows the Data Models section of the design doc exactly: localized
 * fields are `Record<Lang, string>`, salon-only / tours-only collections
 * are optional, and shared fields are required.
 */

export type Lang = 'en' | 'zh' | 'ms'

/** Localized string: complete across every supported language. */
export type LocalizedText = Record<Lang, string>

/** Localized string list (e.g. itinerary steps, feature bullets). */
export type LocalizedTextList = Record<Lang, string[]>

/** An image reference: path plus alt text in all three languages (Req 8.3). */
export interface ImageRef {
  src: string
  alt: LocalizedText
}

export interface ServiceItem {
  id: string
  name: LocalizedText
  description: LocalizedText
  /** Display price hint, e.g. 'RM 80起' — free-form string, optional. */
  priceFrom?: string
  duration?: string
  image?: ImageRef
}

export interface TeamMember {
  id: string
  /** Person names are not localized. */
  name: string
  role: LocalizedText
  bio?: LocalizedText
  image?: ImageRef
}

export type FleetCategory = 'economy' | 'suv' | 'van' | 'luxury'

export interface FleetItem {
  id: string
  model: string
  category: FleetCategory
  seats: number
  /** Free-form daily rate string, e.g. 'RM 150/day'. */
  dailyRate: string
  features: LocalizedTextList
  image?: ImageRef
}

export interface TourPackage {
  id: string
  title: LocalizedText
  /** Free-form duration, e.g. '3D2N'. */
  duration: string
  itinerary: LocalizedTextList
  priceFrom: string
  image?: ImageRef
}

export interface ContactInfo {
  phone: string
  whatsapp?: string
  email: string
  address: LocalizedText
  hours: LocalizedText
  mapUrl?: string
  socials?: { label: string; url: string }[]
}

export interface GalleryImage {
  src: string
  alt: LocalizedText
}

export interface BusinessData {
  siteName: string
  tagline: LocalizedText
  contact: ContactInfo
  /** Salon: treatments. Tours: catalog; tour packages use `packages`. */
  services: ServiceItem[]
  team?: TeamMember[]
  fleet?: FleetItem[]
  packages?: TourPackage[]
  gallery?: GalleryImage[]
}

export interface ThemeTokens {
  colors: {
    primary: string
    secondary: string
    surface: string
    body: string
    accent: string
    headerBg: string
    footerBg: string
  }
  fonts: {
    display: string
    body: string
  }
  radii: {
    sm: string
    md: string
    lg: string
  }
  spacing?: {
    sectionY: string
  }
}

export type TranslationDict = Record<string, string>

export interface ChatConfig {
  /** Mock-mode replies keyed by language, then by trigger keyword. */
  mockReplies: Record<Lang, Record<string, string>>
  /** Public_Business_Info excerpt embedded into the live-LLM prompt. */
  publicInfoPrompt?: string
}

export interface SiteConfig {
  business: BusinessData
  theme: ThemeTokens
  translations: Record<Lang, TranslationDict>
  chat?: ChatConfig
}

/**
 * Every translation key the skeleton's layout primitives and chat widget
 * reference. Components call `t('…')` with members of this union only;
 * apps must provide these keys in en/zh/ms (Requirement 3.5, 10.4).
 */
export const TRANSLATION_KEYS = [
  // Header / navigation
  'nav.home',
  'nav.services',
  'nav.about',
  'nav.gallery',
  'nav.contact',
  'nav.ariaLabel',
  'nav.footerAriaLabel',
  // Page shell
  'shell.skipToContent',
  // Hero
  'hero.cta',
  'hero.secondaryCta',
  // Services section
  'services.title',
  'services.subtitle',
  'services.priceFrom',
  'services.duration',
  'services.bookNow',
  // About section
  'about.title',
  'about.subtitle',
  'about.address',
  'about.hours',
  'about.meetTeam',
  'about.readMore',
  // Gallery
  'gallery.title',
  'gallery.subtitle',
  'gallery.ariaLabel',
  // Contact section / enquiry form
  'contact.title',
  'contact.subtitle',
  'contact.name',
  'contact.namePlaceholder',
  'contact.email',
  'contact.emailPlaceholder',
  'contact.message',
  'contact.messagePlaceholder',
  'contact.send',
  'contact.sending',
  'contact.success',
  'contact.error',
  'contact.phone',
  'contact.whatsapp',
  'contact.address',
  'contact.hours',
  'contact.map',
  'contact.required',
  // Footer
  'footer.copyright',
  'footer.followUs',
  'footer.madeWith',
  // Chat widget
  'chat.title',
  'chat.open',
  'chat.close',
  'chat.placeholder',
  'chat.send',
  'chat.welcome',
  'chat.mockNote',
  'chat.offlineNote',
  'chat.ariaLabel',
  'chat.logAriaLabel',
  // Language switcher
  'language.label',
  'language.ariaLabel',
] as const

export type TranslationKey = (typeof TRANSLATION_KEYS)[number]
