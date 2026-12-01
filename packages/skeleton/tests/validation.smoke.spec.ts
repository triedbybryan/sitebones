import { describe, expect, it } from 'vitest'
import {
  ConfigValidationError,
  defineConfig,
  validateBusinessData,
} from '../src/index'
import type { SiteConfig } from '../src/index'

const loc = (s: string) => ({ en: s, zh: s, ms: s })

const validBusiness = {
  siteName: 'Seroja Beauty',
  tagline: loc('Soft, elegant salon'),
  contact: {
    phone: '+60 12-345 6789',
    email: 'hello@seroja.test',
    address: loc('12 Jalan Melati, Kuala Lumpur'),
    hours: loc('Mon–Sat, 9am–7pm'),
    mapUrl: 'https://maps.example.com/seroja',
    socials: [{ label: 'Instagram', url: 'https://instagram.com/seroja' }],
  },
  services: [
    {
      id: 's1',
      name: loc('Signature Facial'),
      description: loc('A 60-minute treatment'),
      priceFrom: 'RM 80',
    },
  ],
  team: [{ id: 't1', name: 'Ana', role: loc('Senior stylist') }],
  gallery: [{ src: '/img/hero.jpg', alt: loc('Salon interior') }],
}

const validConfig: SiteConfig = {
  business: validBusiness,
  theme: {
    colors: {
      primary: '#b76e79',
      secondary: '#9caf88',
      surface: '#fffaf5',
      body: '#3d322f',
      accent: '#e8c4c4',
      headerBg: '#fffaf5',
      footerBg: '#f3e8e0',
    },
    fonts: { display: 'serif', body: 'sans-serif' },
    radii: { sm: '8px', md: '16px', lg: '24px' },
  },
  translations: {
    en: { 'nav.home': 'Home' },
    zh: { 'nav.home': '首页' },
    ms: { 'nav.home': 'Utama' },
  },
}

describe('config validation smoke', () => {
  it('passes a valid config through defineConfig', () => {
    const validated = defineConfig(validConfig)
    expect(validated).toBe(validConfig)
  })

  it('reports every failed field in one ConfigValidationError', () => {
    const bad = JSON.parse(JSON.stringify(validConfig)) as SiteConfig
    bad.business.siteName = ''
    bad.business.contact.email = 'not-an-email'
    bad.business.contact.mapUrl = 'ftp://nope'
    bad.business.tagline.zh = ''
    bad.business.gallery![0]!.alt = { en: 'only english' } as never
    const errors = validateBusinessData(bad.business)
    expect(errors.length).toBeGreaterThan(0)
    const fields = errors.map((e) => e.field)
    expect(fields).toContain('business.siteName')
    expect(fields).toContain('business.contact.email')
    expect(fields).toContain('business.contact.mapUrl')
    expect(fields).toContain('business.tagline.zh')
    expect(fields).toContain('business.gallery[0].alt.zh')

    expect(() => defineConfig(bad)).toThrow(ConfigValidationError)
    try {
      defineConfig(bad)
    } catch (err) {
      const message = (err as Error).message
      expect(message).toContain('business.siteName')
      expect(message).toContain('business.gallery[0].alt.zh')
    }
  })
})
