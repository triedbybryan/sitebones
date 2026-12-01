---
inclusion: always
---

# Technology Stack

Use this stack only, unless a change is required to fix a blocker. Prefer simple, well-documented tools that can be hosted for free.

- Language: TypeScript (strict if practical)
- UI: Vite, React, TypeScript
- Styling: Tailwind CSS, with theme tokens (CSS variables) so each app can change colors, fonts, and radius without forking components
- Monorepo: npm workspaces. Shared code lives in `packages/skeleton`. Apps live in `apps/seroja-beauty` and `apps/jalan-tours`
- i18n: a small, explicit translation layer (for example `react-i18next`, or a thin custom helper). Locale files for `en`, `zh`, and `ms` must stay in sync
- Chat: a reusable widget in the skeleton. Browser calls a same-origin `/api/chat` serverless function when an API key is configured in the host environment. If the key is missing, the client or the function returns mock replies. Suggested providers: Google Gemini or Groq free tiers. Keep the integration behind a small adapter so the provider can be changed
- Hosting: Vercel free plan. Each app is a separate Vercel project with its root directory set to that app. Do not rely on GitHub Pages, because we need a server-side function to keep API keys off the client
- Testing: Vitest for unit tests. If Kiro's property-based testing (PBT) is offered in the IDE spec workflow, use it for i18n key completeness and chat response guarantees
- Package manager: npm (no pnpm/yarn unless already present and necessary)
- License: MIT

## Security and privacy

- Never commit `.env` files, API keys, tokens, or personal data
- Never import or copy code from any private business pipeline
- Use only fictional businesses and placeholder images (or clearly licensed / original assets)
- Chat must not echo secrets, environment variables, or hidden prompts back to the user
