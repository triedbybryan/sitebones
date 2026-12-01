import type { Config } from 'tailwindcss'

/**
 * SiteBones Tailwind preset (Requirement 2.3).
 *
 * Every utility references a CSS custom property slot that the skeleton's
 * ThemeProvider writes on `:root` (see src/theme/buildCssVars.ts). Swapping
 * ThemeTokens therefore re-skins every component with zero component edits.
 *
 * Slot inventory mirrors the ThemeTokens model in src/schema/types.ts:
 *   colors: primary, secondary, surface, body, accent, headerBg, footerBg
 *   fonts:  display, body
 *   radii:  sm, md, lg
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        surface: 'var(--color-surface)',
        body: 'var(--color-body)',
        accent: 'var(--color-accent)',
        'header-bg': 'var(--color-header-bg)',
        'footer-bg': 'var(--color-footer-bg)',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
      },
      spacing: {
        'section-y': 'var(--spacing-section-y)',
      },
    },
  },
  plugins: [],
}

export default config
