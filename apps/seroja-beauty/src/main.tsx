import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  AboutSection,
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
import './index.css'

/** Validated at startup so a bad config fails loudly, never mid-render. */
const config = defineConfig({
  business,
  theme,
  translations: { en, zh, ms },
  chat,
})

const navLinks: NavLink[] = [
  { href: '#services', labelKey: 'nav.services' },
  { href: '#about', labelKey: 'nav.about' },
  { href: '#gallery', labelKey: 'nav.gallery' },
  { href: '#contact', labelKey: 'nav.contact' },
]

/** App-specific copy lives under `app.*` keys, outside the skeleton union. */
function Note({ k }: { k: string }): JSX.Element {
  const { t } = useI18n()
  return (
    <p className="mx-auto max-w-6xl px-4 pb-6 text-center text-sm italic text-body">
      {t(k as TranslationKey)}
    </p>
  )
}

function Eyebrow(): JSX.Element {
  const { t } = useI18n()
  return (
    <p className="bg-surface px-4 pt-10 text-center text-xs uppercase tracking-[0.3em] text-secondary">
      {t('app.hero.eyebrow' as TranslationKey)}
    </p>
  )
}

function App(): JSX.Element {
  const { siteName, contact, services, team, gallery } = config.business
  return (
    <PageShell
      siteName={siteName}
      navLinks={navLinks}
      socials={contact.socials}
    >
      <Eyebrow />
      <Hero
        siteName={siteName}
        tagline={config.business.tagline}
        ctaHref="#contact"
        secondaryCtaHref="#services"
      />
      <ServicesSection services={services} bookHref="#contact" />
      <Note k="app.services.note" />
      <AboutSection contact={contact} team={team} />
      <Gallery images={gallery ?? []} />
      <ContactSection contact={contact} />
      <Note k="app.booking.note" />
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
