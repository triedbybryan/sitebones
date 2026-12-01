import type { ThemeTokens } from '../schema'

/**
 * Maps ThemeTokens to the CSS custom properties consumed by the skeleton's
 * Tailwind utilities (tailwind.config.ts, Requirement 2.3).
 */
export function buildCssVars(tokens: ThemeTokens): Record<string, string> {
  return {
    '--color-primary': tokens.colors.primary,
    '--color-secondary': tokens.colors.secondary,
    '--color-surface': tokens.colors.surface,
    '--color-body': tokens.colors.body,
    '--color-accent': tokens.colors.accent,
    '--color-header-bg': tokens.colors.headerBg,
    '--color-footer-bg': tokens.colors.footerBg,
    '--font-display': tokens.fonts.display,
    '--font-body': tokens.fonts.body,
    '--radius-sm': tokens.radii.sm,
    '--radius-md': tokens.radii.md,
    '--radius-lg': tokens.radii.lg,
    ...(tokens.spacing?.sectionY !== undefined
      ? { '--spacing-section-y': tokens.spacing.sectionY }
      : {}),
  }
}
