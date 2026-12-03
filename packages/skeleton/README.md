# @sitebones/skeleton

The shared foundation of SiteBones. It supplies the page layout, the three-language (`en`, `zh`, `ms`) i18n system, the theming layer and the AI chat widget. A new site is created by supplying **configuration**, not by rewriting components:

| You supply | File in your app | Type from the skeleton |
| --- | --- | --- |
| Business_Data (name, services, contact, gallery...) | `config/business.ts` | `BusinessData` |
| Theme_Tokens (colors, fonts, radii, spacing) | `config/theme.ts` | `ThemeTokens` |
| Translations (`en`, `zh`, `ms`) | `i18n/en.ts`, `i18n/zh.ts`, `i18n/ms.ts` | `TranslationDict` |
| Chat config (mock replies, assistant persona) | `config/chat.ts` | `ChatConfig` |

All of these are combined by `defineConfig()` in your app's `src/main.tsx`.

## Create a new site

The steps below create an app called `my-shop`. Replace the name with your own (lowercase, hyphens). All commands run from the repository root.

### 1. Copy an existing app

`apps/seroja-beauty` is the simplest starting point (`apps/jalan-tours` is a good one if you need fleet or package sections).

```bash
mkdir apps/my-shop
cp -r apps/seroja-beauty/. apps/my-shop/
rm -rf apps/my-shop/node_modules apps/my-shop/dist
```

Then rename the package in `apps/my-shop/package.json`:

```json
{
  "name": "@sitebones/my-shop",
  "description": "My Shop: a site built on the SiteBones skeleton."
}
```

Also update the `<title>`, `<meta name="description">` and `<meta name="theme-color">` in `apps/my-shop/index.html`. Install so npm links the new workspace:

```bash
npm install
```

The root `package.json` already includes `apps/*` as workspaces, so no root change is needed.

Layout of an app (each app owns these files):

```text
apps/my-shop/
  api/chat.ts          # Vercel serverless function wrapping the shared chat handler
  config/business.ts   # Business_Data
  config/theme.ts      # Theme_Tokens
  config/chat.ts       # chat persona and mock replies
  i18n/en.ts zh.ts ms.ts
  public/images/       # your images
  src/main.tsx         # assembles the page
  src/index.css        # Tailwind directives and app-specific CSS
  index.html  vite.config.ts  tailwind.config.ts  tsconfig.json  vercel.json
```

### 2. Edit Business_Data (`config/business.ts`)

Export a `business` object of type `BusinessData`. Everything visitors read about the business comes from here.

```ts
import type { BusinessData } from '@sitebones/skeleton'

export const business: BusinessData = {
  siteName: 'My Shop',
  tagline: { en: '...', zh: '...', ms: '...' },
  contact: {
    phone: '+60 7-000 0000',
    email: 'hello@my-shop.example',
    address: { en: '...', zh: '...', ms: '...' },
    hours: { en: '...', zh: '...', ms: '...' },
    socials: [{ label: 'Instagram', url: 'https://www.instagram.com/' }],
  },
  services: [
    {
      id: 'first-service',
      name: { en: '...', zh: '...', ms: '...' },
      description: { en: '...', zh: '...', ms: '...' },
      priceFrom: 'RM 50',
      duration: '30 min',
      image: {
        src: '/images/service-one.svg',
        alt: { en: '...', zh: '...', ms: '...' },
      },
    },
  ],
  gallery: [/* images with trilingual alt text */],
}
```

Rules:

- Every localized field is an object with all three languages: `{ en, zh, ms }`.
- Images live in `public/images/` and are referenced as `/images/<file>`. Every image needs alt text in all three languages.
- Look at `apps/seroja-beauty/config/business.ts` (services, team, gallery) and `apps/jalan-tours/config/business.ts` (fleet, tour packages) for the optional fields.
- Use only fictional or public information. Never put real customer data or secrets here. The chat assistant may use this data.

`defineConfig()` validates the object when the app starts and reports **every** problem at once (missing language, empty field, bad image path), so a mistake fails at startup, not in the middle of a page render.

### 3. Edit Theme_Tokens (`config/theme.ts`)

Export a `theme` object of type `ThemeTokens`. The skeleton turns it into CSS variables (`--color-primary`, `--font-display`, `--radius-sm`, ...) that Tailwind utilities such as `bg-primary` read, so changing tokens re-skins every component with no component edits.

```ts
import type { ThemeTokens } from '@sitebones/skeleton'

export const theme: ThemeTokens = {
  colors: {
    primary: '#9a4d5f',
    secondary: '#566f5b',
    surface: '#fffaf6',
    body: '#4a3f40',
    accent: '#f6e4e2',
    headerBg: '#fff4ef',
    footerBg: '#eef2ea',
  },
  fonts: {
    display: 'Georgia, serif',
    body: 'system-ui, sans-serif',
  },
  radii: { sm: '16px', md: '20px', lg: '24px' },
  spacing: { sectionY: '6rem' },
}
```

Keep text readable: `body` text must have enough contrast against `surface`, and button text against `primary`. Compare the soft Seroja Beauty tokens with the bold Jalan Tours tokens to see how far the same components can be pushed.

Optional app-only CSS (weights, letter spacing, etc.) goes in `src/index.css`. Keep the three `@tailwind` lines at the top.

### 4. Edit Translations (`i18n/en.ts`, `zh.ts`, `ms.ts`)

Each file exports a flat dictionary (`en`, `zh` or `ms`) of dotted keys to strings. Each dictionary has two kinds of keys:

- **Skeleton keys**: every key in the skeleton's `TranslationKey` union (for example `nav.services`, `hero.cta`, `services.title`, `contact.send`, `chat.title`). Components display these, so each must be present.
- **App keys**: your own keys, prefixed `app.` (for example `app.hero.eyebrow`). Read them with `t('app.my.key' as TranslationKey)`, as `apps/seroja-beauty/src/main.tsx` does.

```ts
// i18n/en.ts
import type { TranslationDict, TranslationKey } from '@sitebones/skeleton'

export const en = {
  'nav.services': 'Services',
  'hero.cta': 'Book now',
  'app.hero.eyebrow': 'Welcome',
  // ...
} satisfies Record<TranslationKey, string> & TranslationDict

// i18n/zh.ts and ms.ts use:
//   import { en } from './en'
//   } satisfies Record<keyof typeof en, string> & TranslationDict
// so TypeScript reports a missing or extra key in any language.
```

Start from the copied files and replace the text. Rules:

- **Keep the key sets identical in all three files.** If you add `'app.promo.title'` to `en.ts`, add it to `zh.ts` and `ms.ts` too.
- Translate every value. Do not leave English text in `zh.ts` or `ms.ts`.
- Placeholders such as `{name}` must be kept unchanged in every language.
- A missing key falls back to English and then to the key itself at runtime, but the completeness test (see [Tests](#8-run-the-tests)) fails, so fix it before deploying.

The chosen language is saved in `localStorage` (`sitebones.lang`) and restored on the next visit. The skeleton's `LanguageSwitcher` (in the header) changes it.

### 5. Edit the chat config (`config/chat.ts`)

Export a `chat` object of type `ChatConfig`:

- `mockReplies`: for each language, a map of **keyword to reply**. A keyword is matched case-insensitively inside the visitor's message; the longest match wins. Replies may use `{hours}`, `{phone}`, `{address}` and `{siteName}`, which are filled from your Business_Data.
- `publicInfoPrompt`: the assistant persona and rules, sent to the LLM in live mode.

Put only public information here. Never put API keys, customer data or internal URLs in prompts or replies. Write keywords for every language (Chinese keywords such as `预约`, Malay such as `tempah`), and test that common questions about hours, location, booking and prices get an answer.

### 6. Update `api/chat.ts`

For most sites this file needs **no change**. It only wires your config to the shared handler:

```ts
import { createChatHandler } from '@sitebones/skeleton/server'
import { business } from '../config/business'
import { chat } from '../config/chat'

export default createChatHandler({ business, chat })
```

The handler reads the LLM key from the server environment (`LLM_API_Key`). If the key is missing, or the LLM fails or times out, it returns a mock reply in the visitor's language, so the chat always works. The key is never sent to the browser.

### 7. Assemble the page and run locally

`src/main.tsx` is the only place where components are composed. In outline:

```tsx
import {
  ChatWidget, I18nProvider, PageShell, Hero, ServicesSection,
  AboutSection, Gallery, ContactSection, ThemeProvider, defineConfig,
} from '@sitebones/skeleton'
import { business } from '../config/business'
import { chat } from '../config/chat'
import { theme } from '../config/theme'
import { en } from '../i18n/en'
import { ms } from '../i18n/ms'
import { zh } from '../i18n/zh'

const config = defineConfig({ business, theme, translations: { en, zh, ms }, chat })

createRoot(document.getElementById('root')!).render(
  <I18nProvider translations={config.translations}>
    <ThemeProvider tokens={config.theme}>
      <PageShell siteName={config.business.siteName} navLinks={navLinks} socials={config.business.contact.socials}>
        <Hero siteName={...} tagline={config.business.tagline} ctaHref="#contact" />
        <ServicesSection services={config.business.services} bookHref="#contact" />
        {/* AboutSection, Gallery, ContactSection ... */}
      </PageShell>
      <ChatWidget business={config.business} chat={config.chat} endpoint="/api/chat" />
    </ThemeProvider>
  </I18nProvider>,
)
```

Remove sections you do not need, and reorder or add sections to suit the business (see `apps/jalan-tours/src/` for app-specific `FleetSection` and `PackagesSection`). Each `navLinks` entry's `labelKey` must be a translation key.

Run it:

```bash
npm install
npm run dev --workspace apps/my-shop
```

Open the URL Vite prints (usually http://localhost:5173). Check on a 360px-wide window as well, then:

- switch between English, 中文 and Bahasa Malaysia, reload, and confirm the choice persists;
- open the chat widget and ask about opening hours and booking in each language.

Locally, Vite does not run `api/chat.ts`, so the widget falls back to its built-in mock replies. This is the same behavior as production without a key. To try live mode, deploy with a key set (step 9).

Other useful commands:

```bash
npm run typecheck --workspace apps/my-shop   # tsc --noEmit
npm run build --workspace apps/my-shop       # production build to apps/my-shop/dist
```

### 8. Run the tests

From the repository root:

```bash
npm test          # runs Vitest once (vitest run) across the repo
```

The skeleton's tests live in `packages/skeleton/tests/`. `i18n.completeness.spec.ts` checks that both demo apps define every skeleton key in `en`, `zh` and `ms`. It lists the apps explicitly, so **add your app to it** by importing your three dictionaries and adding an entry to its `apps` array:

```ts
import { en as msEn } from '../../../apps/my-shop/i18n/en'
// ...zh and ms likewise...
const apps = [
  // existing entries...
  { name: 'my-shop', dicts: { en: msEn, zh: msZh, ms: msMs } },
] as const
```

### 9. Deploy to Vercel

Each app is its own Vercel project on the free plan.

1. Push the repository to GitHub. Make sure no `.env` file or key is committed (`.env` is gitignored).
2. In Vercel choose **Add New... > Project** and import the repository.
3. Set **Root Directory** to `apps/my-shop`. Vercel detects Vite. The app's `vercel.json` sets the build command (`vite build`), output directory (`dist`), and a rewrite that sends every non-`/api` path to `index.html`.
4. Keep the install step at the default so Vercel runs `npm install` at the repository root (needed to link `@sitebones/skeleton`). If the root directory setting hides files outside the app, enable **Include source files outside of the Root Directory in the Build Step**.
5. Deploy. The function in `api/chat.ts` is served at `/api/chat` on the same origin.
6. Optional, for live AI replies: in **Project Settings > Environment Variables** add `LLM_API_Key` with your provider's key (a free Gemini or Groq key works), then redeploy. Do not put it in code, `config/chat.ts` or a committed file. Without it the chat runs in mock mode.

For local testing of the key, copy `.env.example` (repo root) to `.env` and fill it in. Never commit `.env`.

## Public API at a glance

Imported from `@sitebones/skeleton`:

- **Config**: `defineConfig`, types `BusinessData`, `ThemeTokens`, `TranslationDict`, `TranslationKey`, `ChatConfig`, `SiteConfig`, `Lang`, `NavLink`
- **i18n**: `I18nProvider`, `useI18n` (gives `t`, `lang`, `setLang`), `LanguageSwitcher`
- **Theme**: `ThemeProvider`, `buildCssVars`
- **Layout**: `PageShell` (header, footer, skip link), `Hero`, `ServicesSection`, `AboutSection`, `Gallery`, `ContactSection`
- **Chat**: `ChatWidget`

Imported from `@sitebones/skeleton/server`:

- `createChatHandler` (serverless `/api/chat` handler)

The full export list is in `packages/skeleton/src/index.ts`.

## Checklist before you ship

- [ ] `config/business.ts`: every localized field has `en`, `zh` and `ms`; images exist in `public/images/`
- [ ] `i18n/*.ts`: the same keys in all three files, all values translated
- [ ] `config/theme.ts`: text is readable on its background
- [ ] `config/chat.ts`: keywords for each language; public information only
- [ ] `npm run typecheck --workspace apps/my-shop` and `npm test` pass
- [ ] No `.env`, API keys, tokens or real customer data in the repository
