import { createContext, useContext, useEffect, useMemo } from 'react'
import type { ReactNode } from 'react'
import type { ThemeTokens } from '../schema'
import { buildCssVars } from './buildCssVars'

export interface ThemeContextValue {
  tokens: ThemeTokens
}

export interface ThemeProviderProps {
  /** Design tokens mapped to CSS custom properties on `:root`. */
  tokens: ThemeTokens
  children: ReactNode
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

/**
 * Writes every token slot as a CSS custom property onto `:root`
 * (document.documentElement.style) and exposes the tokens via context
 * (Requirement 2.3). Tailwind utilities reference the same slots, so
 * swapping `tokens` re-skins all components with zero component edits.
 */
export function ThemeProvider({ tokens, children }: ThemeProviderProps): JSX.Element {
  const value = useMemo<ThemeContextValue>(() => ({ tokens }), [tokens])

  useEffect(() => {
    if (typeof document === 'undefined') return
    const rootStyle = document.documentElement.style
    const vars = buildCssVars(tokens)
    for (const [property, val] of Object.entries(vars)) {
      rootStyle.setProperty(property, val)
    }
    return () => {
      for (const property of Object.keys(vars)) {
        rootStyle.removeProperty(property)
      }
    }
  }, [tokens])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

/** Access the active theme tokens. Must be used within a `<ThemeProvider>`. */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme must be used within a <ThemeProvider>')
  }
  return ctx
}
