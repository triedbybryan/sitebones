import type { Config } from 'tailwindcss'
import skeletonPreset from '../../packages/skeleton/tailwind.config'

/**
 * Reuses the skeleton's token-driven preset and scans both this app and the
 * skeleton sources for class names.
 */
const config: Config = {
  presets: [skeletonPreset],
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
    '../../packages/skeleton/src/**/*.{ts,tsx}',
  ],
}

export default config
