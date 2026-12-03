import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ChatWidget, I18nProvider, ThemeProvider } from '@sitebones/skeleton'
import { App, config } from './App'
import './index.css'

const rootElement = document.getElementById('root')
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <I18nProvider translations={config.translations}>
        <ThemeProvider tokens={config.theme}>
          <App />
          <ChatWidget
            business={config.business}
            chat={config.chat}
            endpoint="/api/chat"
          />
        </ThemeProvider>
      </I18nProvider>
    </StrictMode>,
  )
}
