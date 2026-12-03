import type { ThemeTokens } from '@sitebones/skeleton'

/**
 * Theme_Tokens for Seroja Beauty: pastel rose and sage on warm white
 * surfaces, a serif display face, large radii and airy section spacing
 * (Requirement 6.3). Text colors keep readable contrast on `surface`.
 */
export const theme: ThemeTokens = {
  colors: {
    primary: '#9a4d5f', // deep dusty rose: buttons, headings
    secondary: '#566f5b', // sage green: secondary actions, links
    surface: '#fffaf6', // warm white
    body: '#4a3f40', // soft brown-grey text
    accent: '#f6e4e2', // pastel rose tint for hover/highlights
    headerBg: '#fff4ef', // blush-tinted white
    footerBg: '#eef2ea', // pale sage
  },
  fonts: {
    display: '"Cormorant Garamond", "Playfair Display", Georgia, serif',
    body: '"Nunito Sans", system-ui, -apple-system, "Segoe UI", sans-serif',
  },
  radii: {
    sm: '16px',
    md: '20px',
    lg: '24px',
  },
  spacing: {
    sectionY: '6rem',
  },
}
