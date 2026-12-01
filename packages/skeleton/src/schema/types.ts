/**
 * SiteBones data model types (Requirement 1.1, 10.2).
 *
 * Scaffolding placeholder: full field coverage and runtime validation are
 * implemented in tasks 2.1 / 2.2. These declarations define the shapes the
 * skeleton's public export surface compiles against.
 */

export type Lang = 'en' | 'zh' | 'ms'

/** Localized string: complete across every supported language. */
export type LocalizedText = Record<Lang, string>

export interface ServiceItem {
  id: string
  name: LocalizedText
  description: LocalizedText
  image?: string
}

export interface TeamMember {
  id: string
  name: LocalizedText
  role: LocalizedText
  image?: string
}

export interface FleetItem {
  id: string
  name: LocalizedText
  capacity: number
  image?: string
}

export interface TourPackage {
  id: string
  name: LocalizedText
  description: LocalizedText
  price?: string
  image?: string
}

export interface ContactInfo {
  phone?: string
  email?: string
  address?: LocalizedText
  hours?: LocalizedText
}

export interface GalleryImage {
  src: string
  alt: LocalizedText
}

export interface BusinessData {
  businessName: string
  tagline: LocalizedText
  services: ServiceItem[]
  team?: TeamMember[]
  fleet?: FleetItem[]
  packages?: TourPackage[]
  gallery: GalleryImage[]
  contact: ContactInfo
}

/** Theme token slots referenced by tailwind.config.ts utilities. */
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
}

export type TranslationDict = Record<string, string>

export interface SiteConfig {
  business: BusinessData
  theme: ThemeTokens
  translations: Record<Lang, TranslationDict>
}

/**
 * Union of translation keys the skeleton components reference.
 * Extended as components are implemented (task 2.1).
 */
export type TranslationKey =
  | 'nav.services'
  | 'nav.about'
  | 'nav.gallery'
  | 'nav.contact'
  | 'chat.title'
  | 'contact.send'
  | 'language.label'
