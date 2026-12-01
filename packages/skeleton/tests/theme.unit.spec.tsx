// @vitest-environment jsdom
import { act, cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { ThemeProvider, buildCssVars, useTheme } from '../src/index'
import type { ThemeTokens } from '../src/index'

const tokens: ThemeTokens = {
  colors: {
    primary: '#5b21b6',
    secondary: '#f59e0b',
    surface: '#ffffff',
    body: '#1f2937',
    accent: '#10b981',
    headerBg: '#111827',
    footerBg: '#111827',
  },
  fonts: {
    display: "'Playfair Display', serif",
    body: "'Inter', sans-serif",
  },
  radii: {
    sm: '0.25rem',
    md: '0.5rem',
    lg: '1rem',
  },
  spacing: {
    sectionY: '4rem',
  },
}

const tokensB: ThemeTokens = {
  ...tokens,
  colors: { ...tokens.colors, primary: '#0ea5e9' },
}

afterEach(() => {
  cleanup()
  document.documentElement.removeAttribute('style')
})

describe('buildCssVars (Requirement 2.3)', () => {
  it('emits a CSS custom property for every token slot', () => {
    const vars = buildCssVars(tokens)
    expect(vars).toEqual({
      '--color-primary': '#5b21b6',
      '--color-secondary': '#f59e0b',
      '--color-surface': '#ffffff',
      '--color-body': '#1f2937',
      '--color-accent': '#10b981',
      '--color-header-bg': '#111827',
      '--color-footer-bg': '#111827',
      '--font-display': "'Playfair Display', serif",
      '--font-body': "'Inter', sans-serif",
      '--radius-sm': '0.25rem',
      '--radius-md': '0.5rem',
      '--radius-lg': '1rem',
      '--spacing-section-y': '4rem',
    })
  })

  it('omits the spacing var when spacing is not provided', () => {
    const { spacing: _omit, ...withoutSpacing } = tokens
    const vars = buildCssVars(withoutSpacing)
    expect(vars).not.toHaveProperty('--spacing-section-y')
    expect(Object.keys(vars)).toHaveLength(12)
  })
})

describe('ThemeProvider (Requirement 2.3)', () => {
  it('injects every CSS variable onto :root', () => {
    render(<ThemeProvider tokens={tokens}>x</ThemeProvider>)
    const style = document.documentElement.style
    expect(style.getPropertyValue('--color-primary')).toBe('#5b21b6')
    expect(style.getPropertyValue('--color-header-bg')).toBe('#111827')
    expect(style.getPropertyValue('--font-body')).toBe("'Inter', sans-serif")
    expect(style.getPropertyValue('--radius-lg')).toBe('1rem')
    expect(style.getPropertyValue('--spacing-section-y')).toBe('4rem')
  })

  it('re-skins when tokens change (zero component edits)', () => {
    const { rerender } = render(<ThemeProvider tokens={tokens}>x</ThemeProvider>)
    rerender(<ThemeProvider tokens={tokensB}>x</ThemeProvider>)
    expect(document.documentElement.style.getPropertyValue('--color-primary')).toBe('#0ea5e9')
  })

  it('exposes tokens via useTheme context', () => {
    let seen: ThemeTokens | undefined
    function Probe(): JSX.Element | null {
      const { tokens: ctxTokens } = useTheme()
      seen = ctxTokens
      return null
    }
    render(
      <ThemeProvider tokens={tokens}>
        <Probe />
      </ThemeProvider>,
    )
    expect(seen).toEqual(tokens)
  })

  it('throws when useTheme is used outside a provider', () => {
    expect(() =>
      render(
        <div>
          <BadProbe />
        </div>,
      ),
    ).toThrow(/useTheme must be used within/)
  })

  it('removes injected variables on unmount', () => {
    const { unmount } = render(<ThemeProvider tokens={tokens}>x</ThemeProvider>)
    unmount()
    expect(document.documentElement.style.getPropertyValue('--color-primary')).toBe('')
  })

  function BadProbe(): JSX.Element | null {
    useTheme()
    return null
  }
})
