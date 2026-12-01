import { describe, expect, it } from 'vitest'
import * as api from '../src/index'

/**
 * Smoke test: the skeleton's public API surface is importable and every
 * named export resolves (Requirement 9.2). Validates the scaffold only —
 * behavior is covered by later task tests.
 */
describe('skeleton public API', () => {
  it('exports the runtime API as named values', () => {
    expect(typeof api.defineConfig).toBe('function')
    expect(typeof api.I18nProvider).toBe('function')
    expect(typeof api.useI18n).toBe('function')
    expect(typeof api.ThemeProvider).toBe('function')
    expect(typeof api.buildCssVars).toBe('function')
    expect(typeof api.Header).toBe('function')
    expect(typeof api.Footer).toBe('function')
    expect(typeof api.Hero).toBe('function')
    expect(typeof api.ServicesSection).toBe('function')
    expect(typeof api.AboutSection).toBe('function')
    expect(typeof api.Gallery).toBe('function')
    expect(typeof api.ContactSection).toBe('function')
    expect(typeof api.LanguageSwitcher).toBe('function')
    expect(typeof api.ChatWidget).toBe('function')
  })

  it('exports the theme token mapping contract', () => {
    const vars = api.buildCssVars({
      colors: {
        primary: '#111111',
        secondary: '#222222',
        surface: '#333333',
        body: '#444444',
        accent: '#555555',
        headerBg: '#666666',
        footerBg: '#777777',
      },
      fonts: { display: 'serif', body: 'sans-serif' },
      radii: { sm: '2px', md: '8px', lg: '16px' },
    })
    expect(vars['--color-primary']).toBe('#111111')
    expect(vars['--font-display']).toBe('serif')
    expect(vars['--radius-lg']).toBe('16px')
  })
})
