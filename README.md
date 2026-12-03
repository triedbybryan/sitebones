# SiteBones

SiteBones is a lean website skeleton for local small businesses, such as shops and service businesses in Johor Bahru, Malaysia. A new site is created by supplying business data, theme tokens, and translations. You do not rewrite components.

The repository holds a shared skeleton and two demo sites built from it:

| Path | What it is |
| --- | --- |
| `packages/skeleton` | Shared foundation: layout components (PageShell, Header, Footer, Hero, ServicesSection, AboutSection, Gallery, ContactSection, LanguageSwitcher, ChatWidget), i18n helper, theme provider, chat client and server handler, config types. |
| `apps/seroja-beauty` | Demo 1: a trilingual beauty salon site with a soft, elegant look. |
| `apps/jalan-tours` | Demo 2: a car rental and day-tour site with a bold, outdoor look. |

Features:

- Three languages: English (`en`), Simplified Chinese (`zh`), Bahasa Malaysia (`ms`). The chosen language is saved in `localStorage`.
- An AI customer-support chat widget on every site. It works without any API key (see [Mock chat mode](#mock-chat-mode)).
- Responsive, accessible layout. Theme colors, fonts, and radius come from CSS variables, so each app can restyle the shared components.


## Live demos

These are the two sites built from the same skeleton. They are public, need no login, and the chat works in mock mode with no API key.

| Site | Live URL |
| --- | --- |
| Seroja Beauty | https://sitebones.vercel.app |
| Jalan Tours | https://sitebones-vayn.vercel.app |

Built with TypeScript, Vite, React, Tailwind CSS, npm workspaces, and Vitest.

This project was created for **Kiroween 2026** (Skeleton Crew). All businesses, people, prices, and images in the demos are **fictional** or placeholders. No real customer data, leads, or private code is included.

## Install

Requires Node.js 18 or newer and npm.

```bash
npm install
```

Run this once at the repository root. It installs every workspace.

## Develop

```bash
npm run dev           # Seroja Beauty (same as dev:seroja)
npm run dev:seroja    # Seroja Beauty
npm run dev:jalan     # Jalan Tours
```

Vite prints the local URL. The dev server does not run the `/api/chat` serverless function, so chat uses its local mock replies (see below).

## Build

```bash
npm run build        # builds every workspace that has a build script
npm run typecheck    # TypeScript check in every workspace
```

Each app builds to its own `dist/` folder.

## Test

```bash
npm test             # vitest run, from the repository root
```

## Create a new site from the skeleton

Copy one of the apps in `apps/`, then edit its `config/` (business data, theme tokens, chat persona), its `i18n/` locale files (keep `en`, `zh`, and `ms` in sync), and its `public/images/`. The full walkthrough is in [`packages/skeleton/README.md`](packages/skeleton/README.md).

## Mock chat mode

The chat widget calls a same-origin `/api/chat` endpoint. That endpoint works in two modes:

- **Live mode:** the server environment variable `LLM_API_Key` is set. The function builds a prompt from the site's public business info (name, hours, services, locations) and asks the LLM provider. The default adapter uses Google Gemini, and it sits behind a small interface so another provider can replace it.
- **Mock mode:** `LLM_API_Key` is missing or empty, or the provider fails or times out. The widget shows canned, helpful replies in the visitor's current language (`en`, `zh`, or `ms`).

Judges and developers can try the chat with no credentials. The key is only read on the server. It is never sent to the browser, and the function redacts it from any output.

## Deploy to Vercel

Each app is a separate Vercel project on the free plan. GitHub Pages is not suitable because the chat function needs a server.

Repeat these steps once for each app:

1. Push this repository to GitHub and choose **Add New... > Project** in Vercel, then import it.
2. Set **Root Directory** to `apps/seroja-beauty` for the first project, and to `apps/jalan-tours` for the second. Leave "Include source files outside of the Root Directory" enabled, because the apps depend on `packages/skeleton` through npm workspaces.
3. Framework preset: **Vite**. Each app's `vercel.json` sets the build command, the output directory (`dist`), and a rewrite that sends non-API routes to `index.html`. On Vercel the build command first bundles `api/chat.ts` (including `@sitebones/skeleton/server`) into `api/chat.bundle.js` so the serverless function can run, then runs `vite build`. That temporary rewrite of `api/chat.ts` happens only during the Vercel build. The file in git stays the real handler.
4. Deploy. The app's `api/chat.ts` becomes the serverless function at `/api/chat`.

### Optional: enable live chat

The site works without this step, using mock replies. To turn on the LLM:

1. Get a free API key from Google AI Studio (Gemini).
2. In the Vercel project, open **Settings > Environment Variables** and add `LLM_API_Key` with the key as its value, for the Production environment (and Preview if wanted).
3. Redeploy so the function picks up the variable.

Do this in both projects if you want live chat on both sites. For local testing of the live function, copy `.env.example` to `.env` and fill in `LLM_API_Key`. `.env` is gitignored. Never commit a real key.

## Security notes

- `.env` files are gitignored. `.env.example` contains empty values only.
- Chat prompts contain only public demo business information.
- If a key is ever committed by accident, remove it, rotate it, and make sure it is not in the history.

## License

[MIT](LICENSE)
