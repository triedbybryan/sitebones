import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * App root is this directory (the config's own location), so `vite` runs
 * correctly from the workspace root via `npm run dev --workspace=...`.
 *
 * `/api` is aliased to the local `api/` folder so app code can import the
 * serverless chat handler directly during local development.
 */
export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  plugins: [react()],
  resolve: {
    alias: {
      '/api': fileURLToPath(new URL('./api', import.meta.url)),
    },
  },
})
