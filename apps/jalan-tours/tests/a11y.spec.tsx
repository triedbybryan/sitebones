// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import axe from 'axe-core'
import { afterEach, describe, expect, it } from 'vitest'
import { ChatWidget, I18nProvider, ThemeProvider } from '@sitebones/skeleton'
import { App, config } from '../src/App'
import { theme } from '../config/theme'

/**
 * Accessibility verification (Requirements 8.1, 8.2, 8.3) for the mounted
 * Jalan Tours page. jsdom has no layout engine, so axe's color-contrast
 * rule is disabled and contrast is checked from the Theme_Tokens instead.
 */
function mount(): void {
  render(
    <I18nProvider translations={config.translations}>
      <ThemeProvider tokens={config.theme}>
        <App />
        <ChatWidget business={config.business} chat={config.chat} endpoint="/api/chat" />
      </ThemeProvider>
    </I18nProvider>,
  )
}

async function runAxe(): Promise<axe.AxeResults> {
  return axe.run(document.body, {
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] },
    rules: { 'color-contrast': { enabled: false }, region: { enabled: true } },
  })
}

function luminance(hex: string): number {
  const channel = (i: number): number => {
    const c = parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(0) + 0.7152 * channel(1) + 0.0722 * channel(2)
}
function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

afterEach(() => {
  cleanup()
  localStorage.clear()
})

describe('jalan-tours accessibility', () => {
  it('has no axe violations on the mounted page, in every language', async () => {
    mount()
    for (const lang of ['en', 'zh', 'ms']) {
      fireEvent.change(screen.getByRole('combobox'), { target: { value: lang } })
      const results = await runAxe()
      expect(results.violations.map((v) => `${lang}: ${v.id} ${v.nodes.map((n) => n.html).join(' | ')}`)).toEqual([])
    }
  })

  it('has no axe violations with the chat panel open', async () => {
    mount()
    fireEvent.click(screen.getByRole('button', { name: /chat/i }))
    const results = await runAxe()
    expect(results.violations.map((v) => v.id)).toEqual([])
  })

  it('exposes header, nav, main and footer landmarks and alt text on every image', () => {
    mount()
    expect(document.querySelector('header')).not.toBeNull()
    expect(document.querySelector('nav')).not.toBeNull()
    expect(document.querySelectorAll('main')).toHaveLength(1)
    expect(document.querySelector('footer')).not.toBeNull()
    const images = Array.from(document.querySelectorAll('img'))
    expect(images.length).toBeGreaterThan(0)
    for (const img of images) {
      expect(img.getAttribute('alt')?.trim(), img.outerHTML).toBeTruthy()
    }
  })

  it('keeps language switcher, navigation, forms and chat keyboard reachable', () => {
    mount()
    const interactive = Array.from(
      document.querySelectorAll<HTMLElement>('a[href], button, select, input, textarea'),
    )
    expect(interactive.length).toBeGreaterThan(0)
    for (const el of interactive) {
      expect(el.tabIndex, el.outerHTML).toBeGreaterThanOrEqual(0)
    }
    const switcher = screen.getByRole('combobox')
    switcher.focus()
    expect(document.activeElement).toBe(switcher)
    const toggle = screen.getByRole('button', { name: /chat/i })
    toggle.focus()
    expect(document.activeElement).toBe(toggle)
    fireEvent.click(toggle)
    expect(document.activeElement?.tagName).toBe('INPUT')
    fireEvent.keyDown(document.activeElement as Element, { key: 'Escape' })
    expect(document.activeElement).toBe(toggle)
    for (const field of document.querySelectorAll<HTMLElement>('input, textarea, select')) {
      expect(field.id || field.closest('label'), field.outerHTML).toBeTruthy()
    }
  })

  it('meets WCAG AA (4.5:1) for body text against its Theme_Tokens backgrounds', () => {
    const { primary, secondary, surface, body, headerBg, footerBg } = theme.colors
    // Header/footer text colors are overridden in src/index.css (dark bars).
    const pairs: Array<[string, string, string]> = [
      ['body on surface', body, surface],
      ['header text on header', '#f6f8f8', headerBg],
      ['language select text on its field', '#0b4a50', '#f6f8f8'],
      ['footer text on footer', '#e3ecec', footerBg],
      ['footer links on footer', '#ffc9a3', footerBg],
      ['primary on surface', primary, surface],
      ['surface on primary (buttons)', surface, primary],
      ['secondary on surface', secondary, surface],
    ]
    for (const [name, fg, bg] of pairs) {
      expect(contrast(fg, bg), name).toBeGreaterThanOrEqual(4.5)
    }
  })
})
