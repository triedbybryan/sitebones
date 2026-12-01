/**
 * @sitebones/skeleton public export surface (Requirements 1.1, 9.2).
 * Apps import only from this module — never from skeleton internals.
 */
export type {
  BusinessData,
  ServiceItem,
  TeamMember,
  FleetItem,
  TourPackage,
  ContactInfo,
  GalleryImage,
  ImageRef,
  ThemeTokens,
  TranslationDict,
  ChatConfig,
  TranslationKey,
  Lang,
  SiteConfig,
} from './schema'
export { TRANSLATION_KEYS } from './schema'
export {
  validateBusinessData,
  validateSiteConfig,
  ConfigValidationError,
} from './schema'
export type { ValidationIssue } from './schema'
export { defineConfig } from './config'
export type { ValidatedSiteConfig, I18nApi } from './config'
export { I18nProvider, useI18n, LANG_STORAGE_KEY, initialLang, readInitialLang, saveLang } from './i18n'
export type { I18nProviderProps, TranslateKey, Translations } from './i18n'
export { ThemeProvider, useTheme, buildCssVars } from './theme'
export {
  Header,
  Footer,
  PageShell,
  Hero,
  ServicesSection,
  AboutSection,
  Gallery,
  ContactSection,
  LanguageSwitcher,
} from './components'
export type {
  NavLink,
  HeaderProps,
  FooterProps,
  SocialLink,
  PageShellProps,
  HeroProps,
  ServicesSectionProps,
  AboutSectionProps,
  GalleryProps,
  ContactSectionProps,
} from './components'
export { ChatWidget } from './chat'
export { mockReply, classifyTrigger } from './chat'
export type { MockTriggerCategory } from './chat'
export type { ChatWidgetProps } from './chat'
export {
  getReply,
  sendChatMessage,
  resolveEndpoint,
  REQUEST_TIMEOUT_MS,
} from './chat'
export type {
  ChatMessage,
  ChatReply,
  ChatRequest,
  MockReplyFn,
  GetReplyDeps,
} from './chat'
