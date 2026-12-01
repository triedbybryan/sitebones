import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

/**
 * Placeholder bootstrap. The skeleton is not imported yet because it is being
 * scaffolded in parallel (Task 1.2).
 *
 * TODO (Tasks 9.2 / 10.2): wire the real app — load Business_Data,
 * Theme_Tokens, and Translations from `config/` and `i18n/`, call
 * `defineConfig`, and render the skeleton's providers and layout under
 * this root element.
 */
const rootElement = document.getElementById('root')
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <main style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
        <h1>Seroja Beauty</h1>
        <p>SiteBones app scaffold — skeleton wiring pending (Task 9.2).</p>
      </main>
    </StrictMode>,
  )
}
