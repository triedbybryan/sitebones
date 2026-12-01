import type { ReactNode } from 'react'
import type { ThemeTokens } from '../schema'

export interface ThemeContextValue {
  tokens: ThemeTokens
}

/**
 * Placeholder ThemeProvider — the real implementation (theme task) writes
 * buildCssVars output onto document.documentElement.style.
 */
export function ThemeProvider(_props: {
  tokens: ThemeTokens
  children: ReactNode
}): JSX.Element | null {
  return null
}

export function useTheme(): ThemeContextValue | null {
  return null
}
