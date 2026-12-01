# Design Document — SiteBones Platform

## Overview

SiteBones is a lean, reusable website skeleton built with Vite + React + TypeScript, organized as npm workspaces. A new industry website is produced by supplying three configuration inputs — Business_Data, Theme_Tokens, and Translations — rather than writing components. The skeleton provides:

- Layout primitives (header, footer, hero, services/catalog, about, gallery, contact/CTA) that render entirely from configuration.
- A trilingual i18n system (en/zh/ms) with localStorage persistence and English fallback.
- A theming layer where Site_Apps inject design tokens consumed by Tailwind CSS.
- An AI chat widget that runs in Mock_Mode (multilingual canned replies built from Public_Business_Info) and upgrades to live LLM answers via a serverless function when an `LLM_API_Key` is configured server-side.
- A content/config schema with runtime validation so malformed configuration fails fast with descriptive errors.

Two demo apps prove reusability: `apps/seroja-beauty` (soft, elegant salon) and `apps/jalan-tours` (bold, outdoor car rental and tours). Both consume the skeleton purely through configuration.

**Design decisions and rationale:**

| Decision | Rationale |
|---|---|
| npm workspaces over a monorepo tool (Turborepo, Nx) | Zero extra tooling; a beginner runs `npm install` and `npm run build` at the root and everything works. |
| Tailwind CSS with CSS-variable-backed theme tokens | Each app's tokens are injected as CSS custom properties at runtime; skeleton components reference token names (`bg-surface`, `text-body`) and never hardcode colors. |
| Runtime schema validation (lightweight, hand-rolled) over a full validation library | Keeps the skeleton lean; the schema is small and the error messages are ours to shape. |
| Serverless chat function per app (`/api/chat`) | Vercel-native, keeps the LLM key server-side, and absent-key deployments degrade to mock behavior with no code change. |
| localStorage for language persistence | Simplest persistence with no backend; guarded so private-mode/unavailable storage falls back to `en`. |

## Architecture

### Workspace Layout

```
sitebones/
├── package.json                 # npm workspaces root, shared scripts
├── tsconfig.base.json           # shared TS config
├── README.md                    # run, deploy, and new-site instructions
├── LICENSE                      # MIT
├── packages/
│   └── skeleton/                # the reusable foundation
│       ├── package.json
│       ├── tsconfig.json
│       ├── README.md            # "create a new site" guide (Requirement 1.3)
│       ├── src/
│       │   ├── index.ts         # public exports
│       │   ├── schema/          # Business_Data types + runtime validation
│       │   ├── i18n/            # I18nProvider, useTranslate, persistence
│       │   ├── theme/           # ThemeProvider, token->CSS-var mapping
│       │   ├── components/      # layout primitives, Language_Switcher
│       │   ├── chat/             # ChatWidget, mock engine, API client
│       │   └── config.ts         # SiteConfig assembly (data + tokens + i18n)
│       └── tests/               # unit + property tests (Vitest)
└── apps/
    ├── seroja-beauty/
    │   ├── package.json
    │   ├── vite.config.ts        # root: app dir; /api aliased to serverless
    │   ├── vercel.json           # deployment; /api/chat function
    │   ├── api/chat.ts           # serverless Chat_Function (shared shape)
    │   ├── src/
    │   │   ├── main.tsx
    │   │   ├── config/
    │   │   │   ├── business.ts   # Business_Data
    │   │   │   ├── theme.ts      # Theme_Tokens (pastel, elegant)
    │   │   │   └── chat.ts       # mock replies, public info for LLM prompt
    │   │   └── i18n/
    │   │       ├── en.ts
    │   │       ├── zh.ts
    │   │       └── ms.ts
    │   └── tests/                # app-level integrity tests
    └── jalan-tours/
        └── ...                   # same shape; fleet/packages data, bold theme
```

### Component Architecture

```mermaid
flowchart TD
    subgraph Site_App [apps/seroja-beauty · apps/jalan-tours]
        BD[Business_Data] --> CFG[SiteConfig]
        TT[Theme_Tokens] --> CFG
        TR[Translations en/zh/ms] --> CFG
    end
    CFG --> SK
    subgraph SK [packages/skeleton]
        SCHEMA[schema: validate Business_Data] --> RENDER[Layout Primitives]
        THEME[ThemeProvider: tokens -> CSS vars] --> RENDER
        I18N[I18nProvider: language, lookup, persistence] --> RENDER
        RENDER --> CHAT[ChatWidget]
        CHAT -->|mock or POST /api/chat| API
    end
    API[api/chat.ts serverless] -->|LLM_API_Key env only| LLM[(LLM provider)]
    CHAT -.->|no key: Mock_Mode| CHAT
```

The skeleton is a React component library plus a small runtime. Site_Apps never import skeleton internals beyond the public `index.ts` exports; all app specificity lives in the app's `config/` and `i18n/` directories (Requirements 1.1, 1.2, 6.1, 7.1).

### Build and Deployment

- Root scripts: `npm run dev` (any app via `--workspace`), `npm run build` (all workspaces, `tsc --noEmit` + Vite build), `npm test` (Vitest across workspaces).
- Each app has `vercel.json` mapping `/api/chat` to the serverless function; the function is deployed even when no key is set — it self-detects absence and returns mock-equivalent replies (Requirement 5.5).

## Components and Interfaces

### Public API of `packages/skeleton`

```ts
// src/index.ts
export type { BusinessData, ServiceItem, TeamMember, FleetItem, TourPackage,
              ThemeTokens, TranslationDict, Lang, SiteConfig } from './schema';
export { defineConfig } from './config';
export { I18nProvider, useI18n } from './i18n';
export { ThemeProvider, buildCssVars } from './theme';
export { Header, Footer, Hero, ServicesSection, AboutSection,
         Gallery, ContactSection, LanguageSwitcher } from './components';
export { ChatWidget } from './chat';
```

`defineConfig(input: SiteConfig): ValidatedSiteConfig` runs schema validation at startup and throws a descriptive `ConfigValidationError` listing every failed field (Requirement 10.1). Each layout component takes only data props plus `useI18n()`/`useTheme()`; none accept app-specific props.

### I18n System

- `I18nProvider` holds `Active_Language`, exposes `t(key, params?)`.
- Lookup order: Active_Language dictionary → `en` dictionary → key itself as last resort (Requirement 3.4).
- On language change: writes `sitebones.lang` to localStorage (guarded by try/catch, Requirement 3.6) and re-renders synchronously via React context, well under the 500ms budget (Requirement 3.2).
- On startup: reads `sitebones.lang` before first paint (module-level sync read, Requirement 3.3), defaulting to `en`.
- `LanguageSwitcher` renders a labeled `<select>` (keyboard operable, `aria-label` from translations, Requirement 4.4).

### Theme System

`ThemeProvider` maps `ThemeTokens` to CSS custom properties on `:root` via `buildCssVars(tokens)`, e.g. `--color-primary`, `--font-display`, `--radius`. The skeleton ships a Tailwind config whose utilities reference these variables (`bg-primary` → `background-color: var(--color-primary)`), so swapping tokens re-skins every component with zero component edits (Requirement 2.3).

Distinct visual character between demos comes from palette, fonts, radii, and imagery in each app's `theme.ts` (Requirements 6.3, 7.3):

| Token dimension | Seroja Beauty | Jalan Tours |
|---|---|---|
| Palette | Pastel rose/sage, warm white surfaces | Deep teal/orange, high contrast |
| Typography | Serif display, light weights | Condensed bold display, uppercase headings |
| Radii | Large (16–24px) | Small (2–6px) |
| Spacing/density | Airy | Compact, action-oriented |

### Chat Widget and Chat_Function

**Client (`ChatWidget`):**
- Floating button (keyboard reachable, `aria-live="polite"` message log) opening a panel with message history, input, and send.
- On send: if `window.SITEBONES_CHAT_ENDPOINT` is unset (dev mock) or the endpoint replies `mode: "mock"`, render mock reply; otherwise render the server reply.
- Mock engine: keyed by `Active_Language`, replies assembled from Public_Business_Info templates (Requirement 4.3) — e.g. hours, service lists, fleet — returned within 1s via a short delay (Requirement 4.2). Language switches apply to the *next* reply (Requirement 10.5).

**Server (`/api/chat`):**
1. Read `LLM_API_Key` from `process.env` only (Requirement 5.2).
2. If absent → return `{ mode: "mock", reply }` where the reply is a canned multilingual answer selected by the request's `lang` (Requirement 5.5).
3. If present → build a prompt from Public_Business_Info (fetched from the app's static config embedded at build time) plus the visitor question and `lang`, call the LLM with a 12s timeout, return `{ mode: "live", reply }`.
4. On LLM failure/timeout → graceful fallback reply in the visitor's language, total response under 15s (Requirement 5.4).
5. All responses pass through a redaction step that strips the key pattern from body and nothing is logged containing it (Requirement 5.3).

The client never reads, stores, or transmits the key (Requirement 5.6); it only sends `{ question, lang, history }`.

## Data Models

```ts
// schema/types.ts
export type Lang = 'en' | 'zh' | 'ms';

export interface ServiceItem { id: string; name: Record<Lang, string>;
  description: Record<Lang, string>; priceFrom?: string; duration?: string; }

export interface TeamMember { id: string; name: string; role: Record<Lang, string>;
  bio?: Record<Lang, string>; image?: ImageRef; }

export interface FleetItem { id: string; model: string; category: 'economy'|'suv'|'van'|'luxury';
  seats: number; dailyRate: string; features: Record<Lang, string[]>; image?: ImageRef; }

export interface TourPackage { id: string; title: Record<Lang, string>;
  duration: string; itinerary: Record<Lang, string[]>; priceFrom: string; image?: ImageRef; }

export interface ContactInfo { phone: string; whatsapp?: string; email: string;
  address: Record<Lang, string>; hours: Record<Lang, string>;
  mapUrl?: string; socials?: { label: string; url: string }[]; }

export interface GalleryImage { src: string; alt: Record<Lang, string>; }

export interface BusinessData {
  siteName: string; tagline: Record<Lang, string>;
  contact: ContactInfo;
  services: ServiceItem[];          // salon: treatments; tours: also used for tour packages
  team?: TeamMember[];             // salon
  fleet?: FleetItem[];             // tours
  packages?: TourPackage[];        // tours
  gallery?: GalleryImage[];
}

export interface ThemeTokens {
  colors: { primary: string; secondary: string; surface: string;
            body: string; accent: string; headerBg: string; footerBg: string; };
  fonts: { display: string; body: string; };
  radii: { sm: string; md: string; lg: string; };
  spacing?: { sectionY: string; };
}

export type TranslationDict = Record<string, string>; // flat keys, e.g. 'nav.services'

export interface SiteConfig {
  business: BusinessData;
  theme: ThemeTokens;
  translations: Record<Lang, TranslationDict>;
  chat?: { mockReplies: Record<Lang, Record<string, string>>; publicInfoPrompt?: string };
}
```

**Runtime validation** (`schema/validate.ts`): a `validateBusinessData(input)` walk that checks required fields, `Record<Lang, string>` completeness per field, URL/image path shapes, and array contents, collecting *all* violations into one error. Site apps call `defineConfig` in `main.tsx` so bad config fails at startup, never mid-render (Requirement 10.1).

**Translation key referencing** is static: skeleton components use a typed `TranslationKey` union exported from the skeleton; apps must provide those keys plus their own. A test (Requirement 10.4) walks component source for `t('...')` calls and asserts presence in all three languages.

## Error Handling

| Failure | Handling | Requirement |
|---|---|---|
| Malformed Business_Data | `ConfigValidationError` at `defineConfig` with per-field messages | 10.1 |
| Missing translation key | Fallback to `en`, then key string; build-time key-completeness test blocks deploy | 3.4, 10.4 |
| localStorage unavailable | try/catch around read/write; default `en`, continue | 3.6 |
| No LLM key | Mock_Mode canned replies in Active_Language | 4.1, 5.5 |
| LLM failure/timeout | Fallback reply within 15s; client shows it as a normal assistant message | 5.4 |
| Key leakage | Response redaction pass; key read from env only; never in client bundle | 5.2, 5.3, 5.6 |
| Image alt missing | Schema validation requires alt in all three languages | 8.3 |
| Network offline (chat POST fails) | Client falls back to local mock reply with an unobtrusive note | — |

Every user-facing error message is sourced from Translations, never hardcoded (Requirement 2.4).

## Correctness Properties

*(PBT applies: the i18n layer, schema validation, mock engine, and redaction step are pure or mock-friendly logic with large input spaces.)*

### Prework analysis (recorded)

Acceptance Criteria Testing Prework:

3.5 / 10.3 / 10.4 i18n key completeness across en/zh/ms
  Thoughts: Pure data check over three dictionaries plus the referenced key set. Universally quantifiable over any key set and any dictionaries. Round-trip: every referenced key exists in all three.
  Testable: yes — property

3.2 / 3.3 / 3.6 language persistence round-trip
  Thoughts: For any Lang value, set → persist → load returns the same value; when storage is unavailable, defaults to en without throwing. Mock localStorage.
  Testable: yes — property

3.4 fallback lookup
  Thoughts: For any key set where en is complete and the active language lacks a key, t() returns the en value. Pure function.
  Testable: yes — property

5.3 secret non-leakage
  Thoughts: For any question/lang/key value, the chat handler's response body, headers, and logs never contain the key. Redaction is pure and generatable over random keys.
  Testable: yes — property

5.4 / 5.5 fallback within deadline
  Thoughts: For any failure mode of the LLM (throw, timeout, non-200), the handler returns a reply in the visitor's language. Mock the LLM with a failure-injecting fake.
  Testable: yes — property

10.1 / schema validation round-trip
  Thoughts: For any valid BusinessData, validate passes and serializing/deserializing (JSON round-trip) yields an equally valid object; for mutated-invalid objects, validation reports the mutated field. Generate valid configs, apply structured mutations.
  Testable: yes — property

4.2 / 4.3 / 10.5 mock reply language
  Thoughts: For any Lang and any valid business data, mockReply produces a string referencing business content (hours or a service name) in that language; switching lang changes the reply. Generators over business data + langs.
  Testable: yes — property

4.4 / 8.2 / 8.3 accessibility
  Thoughts: Keyboard operability, contrast, landmarks — external/browser-level, not pure logic.
  Testable: no (verified via manual + automated axe integration tests)

6.x / 7.x demo app presentation
  Thoughts: Visual outcomes (soft vs bold, sections present). Section presence is example-based; visual character is not property-testable.
  Testable: no (example/snapshot checks)

9.x build and deployment
  Thoughts: One-time infrastructure checks.
  Testable: no (smoke: clean `npm ci && npm run build` passes)

Redundancy reflection: the "mock reply language" property subsumes 4.2's timing aspect (timing is asserted as a bound in the same test); 3.2/3.3/3.6 collapse into one storage round-trip property; 10.3 and 10.4 collapse into one key-completeness property referenced by both requirements.

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Translation key completeness

For any set of translation keys K referenced by the skeleton and an app, and any Translations bundle for en, zh, and ms: every key in K exists in all three dictionaries.

**Validates: Requirements 3.5, 10.3, 10.4**

### Property 2: Language persistence round-trip

For any Active_Language L, persisting L and then loading it returns L; if storage is unavailable, loading returns `en` and no exception escapes.

**Validates: Requirements 3.2, 3.3, 3.6**

### Property 3: English fallback lookup

For any key set where en defines key k and the Active_Language's dictionary omits k, `t(k)` returns the en value of k.

**Validates: Requirements 3.4**

### Property 4: No secret leakage from the chat handler

For any visitor question, language, and LLM_API_Key value, the chat handler's response body, headers, and log output contain no occurrence of the key.

**Validates: Requirements 5.3, 5.6**

### Property 5: Graceful LLM failure fallback

For any failure mode of the LLM client (throw, timeout, non-200, malformed body) and any Lang, the chat handler returns a non-empty reply string in that Lang within the 15s budget.

**Validates: Requirements 5.4, 5.5**

### Property 6: Schema validation round-trip

For any valid BusinessData value, validation succeeds and `validate(JSON.parse(JSON.stringify(v)))` also succeeds; for any single-field invalid mutation, validation fails and the error message names that field.

**Validates: Requirements 10.1, 10.2**

### Property 7: Mock replies are business-aware and language-switched

For any valid BusinessData, any Lang, and any mock trigger, the mock reply is non-empty, in the Active_Language, and references at least one fact from Public_Business_Info (a service name or the hours string); replies for different Langs differ. The reply is produced within the 1s bound.

**Validates: Requirements 4.2, 4.3, 10.5**

### Property 8: Theme tokens map to CSS variables

For any valid ThemeTokens, `buildCssVars(tokens)` emits a CSS variable for every defined token slot, and the values reflect the input tokens.

**Validates: Requirements 2.3**

### Property 9: Live-mode prompt contains language directive and business facts

For any valid BusinessData, any Lang, and any visitor question, the prompt built for the LLM instructs answering in that Lang and contains the business's Public_Business_Info (at least one service name or the hours string) while never containing the LLM_API_Key.

**Validates: Requirements 5.1, 5.3**

## Testing Strategy

**Runner:** Vitest (workspace-aware, `vitest --run`), with `fast-check` as the property-based testing library.

**Property tests** (100+ iterations each, per property above, each tagged `Feature: sitebones-platform, Property N: <text>`):
- `i18n.completeness.spec.ts` — Properties 1, 3
- `i18n.persistence.spec.ts` — Property 2 (mocked localStorage)
- `chat.handler.spec.ts` — Properties 4, 5 (failure-injecting fake LLM)
- `schema.roundtrip.spec.ts` — Property 6 (valid generator + structured mutation)
- `chat.mock.spec.ts` — Property 7
- `theme.tokens.spec.ts` — Property 8
- `chat.prompt.spec.ts` — Property 9

**Unit tests (example-based):**
- Each layout primitive renders required fields from sample config (Requirement 2.1, 2.2).
- LanguageSwitcher emits change events; ChatWidget keyboard operability and `aria-live` presence (Requirements 4.4, 8.2).
- Enquiry form validation and confirmation message per language (Requirement 7.5).
- `buildCssVars` output for the two demo token sets (distinct values, Requirement 7.3).

**App integrity tests (per app):** every `t('…')` key in app source resolves in en/zh/ms; Business_Data passes validation; no console errors on render (Requirement 8.4, via jsdom mount).

**Integration/smoke:**
- `npm ci && npm run build` from a clean checkout — type-checks and builds all workspaces (Requirement 9.2).
- Local dev servers for both apps load and language switching re-renders (manual + Playwright optional).
- Deploy preview of `/api/chat` without a key returns mock replies (Requirement 5.5).

**Accessibility:** manual keyboard walkthrough plus a `jest-axe`/axe pass on mounted demo pages for landmarks, contrast on body text, and alt text (Requirement 8.1, 8.2, 8.3).

**Not property-tested (with reason):** visual theme distinctiveness, WCAG contrast checks against live tokens (deterministic per token pair — covered by example tests), and Vercel deployment configuration (smoke only).
