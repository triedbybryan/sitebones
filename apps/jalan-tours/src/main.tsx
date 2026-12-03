import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ChatWidget,
  ContactSection,
  Gallery,
  Hero,
  I18nProvider,
  PageShell,
  ServicesSection,
  ThemeProvider,
  defineConfig,
  useI18n,
} from '@sitebones/skeleton'
import type { NavLink, TranslationKey } from '@sitebones/skeleton'
import { business } from '../config/business'
import { chat } from '../config/chat'
import { theme } from '../config/theme'
import { en } from '../i18n/en'
import { ms } from '../i18n/ms'
import { zh } from '../i18n/zh'
import { FleetSection } from './FleetSection'
import { PackagesSection } from './PackagesSection'
import './index.css'

/** Validated at startup so a bad config fails loudly, never mid-render. */
const config = defineConfig({
  business,
  theme,
  translations: { en, zh, ms },
  chat,
})

/** App-specific `app.*` keys sit outside the skeleton's key union. */
const appKey = (key: string): TranslationKey => key as TranslationKey

const navLinks: NavLink[] = [
  { href: '#fleet', labelKey: appKey('app.fleet.title') },
  { href: '#packages', labelKey: appKey('app.packages.title') },
  { href: '#services', labelKey: 'nav.services' },
  { href: '#contact', labelKey: 'nav.contact' },
]

function Eyebrow(): JSX.Element {
  const { t } = useI18n()
  return (
    <p className="bg-surface px-4 pt-8 text-center text-xs font-semibold uppercase tracking-[0.25em] text-secondary">
      {t(appKey('app.hero.eyebrow'))}
    </p>
  )
}

function EnquiryNote(): JSX.Element {
  const { t } = useI18n()
  return (
    <p className="mx-auto max-w-6xl px-4 pb-6 text-center text-sm italic text-body">
      {t(appKey('app.enquiry.note'))}
    </p>
  )
}

function App(): JSX.Element {
  const { siteName, tagline, contact, services, fleet, packages, gallery } = config.business
  return (
    <PageShell siteName={siteName} navLinks={navLinks} socials={contact.socials}>
      <Eyebrow />
      <Hero
        siteName={siteName}
        tagline={tagline}
        ctaHref="#contact"
        secondaryCtaHref="#fleet"
      />
      <FleetSection fleet={fleet ?? []} reserveHref="#contact" />
      <PackagesSection packages={packages ?? []} enquireHref="#contact" />
      <ServicesSection services={services} bookHref="#contact" />
      <Gallery images={gallery ?? []} />
      <ContactSection contact={contact} />
      <EnquiryNote />
    </PageShell>
  )
}

const rootElement = document.getElementById('root')
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <I18nProvider translations={config.translations}>
        <ThemeProvider tokens={config.theme}>
          <App />
          <ChatWidget
            business={config.business}
            chat={config.chat}
            endpoint="/api/chat"
          />
        </ThemeProvider>
      </I18nProvider>
    </StrictMode>,
  )
}
