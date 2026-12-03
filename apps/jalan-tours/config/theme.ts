import type { ThemeTokens } from '@sitebones/skeleton'

/**
 * Theme_Tokens for Jalan Tours: deep teal and burnt orange on a cool white
 * surface, high contrast text, a condensed bold display face, small radii
 * and compact section spacing (Requirement 7.3). Deliberately the opposite
 * of Seroja Beauty's soft, rounded, airy look. Headings are meant to be
 * uppercase; the app stylesheet applies `text-transform` to headings.
 */
export const theme: ThemeTokens = {
  colors: {
    primary: '#0b4a50', // deep teal: headings, buttons (≈9:1 on surface)
    secondary: '#b83a07', // burnt orange: accents, links (≈5.5:1 on surface)
    surface: '#f6f8f8', // cool white
    body: '#16262a', // near-black teal text
    accent: '#ffe3cf', // light orange tint for highlights
    headerBg: '#0b4a50', // solid teal bar
    footerBg: '#0a2f33', // darker teal
  },
  fonts: {
    display: '"Barlow Condensed", "Oswald", "Arial Narrow", Impact, sans-serif',
    body: '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif',
  },
  radii: {
    sm: '2px',
    md: '4px',
    lg: '6px',
  },
  spacing: {
    sectionY: '3rem',
  },
}
