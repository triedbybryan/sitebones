# Implementation Plan: SiteBones Platform

## Overview

Build the SiteBones monorepo from scratch: an npm-workspaces repository with a reusable React + TypeScript + Tailwind site foundation (`packages/skeleton`) and two demo apps (`apps/seroja-beauty`, `apps/jalan-tours`) that are configured purely through Business_Data, Theme_Tokens, and Translations. The skeleton supplies layout primitives, a trilingual i18n system with localStorage persistence, a theming layer over CSS custom properties, and an AI chat widget with a multilingual canned-reply mock mode and a serverless live mode (Vercel `/api/chat`) that keeps the LLM API key server-side. Testing uses Vitest with `fast-check` property-based tests tied to the nine correctness properties in design.md, plus unit, integrity, and accessibility tests. All work happens in `/home/bryan/sitebones` (TypeScript throughout — the design's data models and public API are TypeScript).

## Tasks

- [x] 1. Scaffold workspace, tooling, and shared configuration
  - [x] 1.1 Create npm workspaces root
    - Create root `package.json` with `"workspaces": ["packages/*", "apps/*"]`
    - Add root scripts: `dev` (per-workspace via `--workspace`), `build` (all workspaces: `tsc --noEmit` + Vite build), `test` (Vitest `--run` across workspaces)
    - Create `tsconfig.base.json` with shared strict TS settings (React JSX, ES2022, bundler module resolution)
    - Add `vitest.workspace.ts` registering all workspace test projects
    - _Requirements: 9.1, 9.2_

  - [x] 1.2 Scaffold `packages/skeleton` package
    - Create `packages/skeleton/package.json` (name `@sitebones/skeleton`, peer deps react/react-dom, deps tailwind, dev deps typescript/vitest/fast-check/@vitejs/plugin-react)
    - Create `tsconfig.json` extending base, and `tailwind.config.ts` whose utilities reference CSS-variable token slots (`bg-primary` → `var(--color-primary)`, etc.)
    - Create `src/index.ts` public export surface per design (schema types, `defineConfig`, `I18nProvider`/`useI18n`, `ThemeProvider`/`buildCssVars`, layout components, `LanguageSwitcher`, `ChatWidget`)
    - Create `tests/` directory with a smoke test that imports the public API
    - _Requirements: 1.1, 9.2_

  - [x] 1.3 Scaffold both app workspaces
    - Create `apps/seroja-beauty` and `apps/jalan-tours` Vite React TS apps with `package.json` depending on `@sitebones/skeleton`
    - Create `vite.config.ts` for each (root: app dir, `/api` aliased for local dev of the serverless chat function)
    - Create `vercel.json` for each mapping `/api/chat` to the serverless function
    - Create empty `api/chat.ts` placeholder, `src/main.tsx`, and `config/` + `i18n/` directories
    - _Requirements: 9.1, 9.3_

- [x] 2. Skeleton schema and config assembly
  - [x] 2.1 Implement `schema/types.ts`
    - Implement all data model types from design: `Lang`, `ServiceItem`, `TeamMember`, `FleetItem`, `TourPackage`, `ContactInfo`, `GalleryImage`, `BusinessData`, `ThemeTokens`, `TranslationDict`, `SiteConfig`
    - Export a `TranslationKey` union for every key skeleton components reference (e.g. `nav.services`, `chat.title`, `contact.send`)
    - _Requirements: 1.1, 10.2_

  - [x] 2.2 Implement `schema/validate.ts` runtime validation
    - Implement `validateBusinessData(input)` walking all fields: required fields present, `Record<Lang, string>` completeness (en/zh/ms) per localized field, array contents, URL/image path shapes, alt text present in all three languages
    - Collect *all* violations into one `ConfigValidationError` with per-field messages
    - Implement `defineConfig(input: SiteConfig): ValidatedSiteConfig` running validation at startup, throwing descriptive errors (never mid-render)
    - _Requirements: 10.1, 8.3_

  - [ ]* 2.3 Write property test for schema validation round-trip
    - **Property 6: Schema validation round-trip**
    - **Validates: Requirements 10.1, 10.2**
    - `schema.roundtrip.spec.ts`: fast-check generator for valid `BusinessData`; assert validation passes and `validate(JSON.parse(JSON.stringify(v)))` passes; apply structured single-field mutations (delete, empty, wrong shape) and assert failure naming the mutated field

  - [ ]* 2.4 Write unit tests for validation error reporting
    - Test that a malformed config produces an error listing every failed field, and a valid one passes silently
    - _Requirements: 10.1_

- [x] 3. Skeleton i18n system
  - [x] 3.1 Implement `I18nProvider` and translation lookup
    - `I18nProvider` holds `Active_Language`, exposes `t(key, params?)` with param interpolation
    - Lookup order: active-language dictionary → `en` dictionary → key string as last resort
    - Module-level synchronous read of `sitebones.lang` from localStorage before first paint, defaulting to `en`
    - On language change: guarded (try/catch) write to localStorage and synchronous context re-render
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.6_

  - [x] 3.2 Implement `LanguageSwitcher`
    - Labeled `<select>` wired to `useI18n().setLang`, `aria-label` from translations, keyboard operable
    - _Requirements: 2.2, 4.4, 8.2_

  - [ ]* 3.3 Write property test for language persistence round-trip
    - **Property 2: Language persistence round-trip**
    - **Validates: Requirements 3.2, 3.3, 3.6**
    - `i18n.persistence.spec.ts`: for any Lang, set → persist → load returns same value; with mocked storage that throws, loading returns `en` and no exception escapes

  - [ ]* 3.4 Write property test for English fallback lookup
    - **Property 3: English fallback lookup**
    - **Validates: Requirements 3.4**
    - `i18n.lookup.spec.ts`: for any key set where en defines k and the active dictionary omits k, `t(k)` returns the en value

- [x] 4. Skeleton theming layer
  - [x] 4.1 Implement `ThemeProvider` and `buildCssVars`
    - `buildCssVars(tokens)` emits a CSS custom property for every token slot (`--color-primary`, `--font-display`, `--radius-sm`, …) with values reflecting the input tokens
    - `ThemeProvider` injects the vars onto `:root` and exposes tokens via context
    - Tailwind utilities reference the vars so token swaps re-skin all components with zero component edits
    - _Requirements: 2.3_

  - [ ]* 4.2 Write property test for token-to-CSS-variable mapping
    - **Property 8: Theme tokens map to CSS variables**
    - **Validates: Requirements 2.3**
    - `theme.tokens.spec.ts`: for generated valid `ThemeTokens`, `buildCssVars` covers every defined slot with matching values

- [x] 5. Skeleton layout primitives
  - [x] 5.1 Implement `Header` (with `LanguageSwitcher`), `Footer`, and semantic page shell
    - Semantic landmarks (`<header>`, `<nav>`, `<footer>`), nav links from config, keyboard-focusable navigation
    - All display text from `t()` — no hardcoded strings
    - _Requirements: 2.1, 2.2, 2.4, 8.2, 8.3_

  - [x] 5.2 Implement `Hero`, `ServicesSection`, `AboutSection`
    - Render content solely from Business_Data and translations (services list, tagline, contact-derived about content)
    - _Requirements: 2.1, 2.4, 10.2_

  - [x] 5.3 Implement `Gallery`/feature grid and `ContactSection` (CTA + booking/enquiry form)
    - Alt text per language for gallery images; contact section with form whose fields, labels, and validation messages come from translations
    - Client-side required-field validation with confirmation message in the Active_Language
    - _Requirements: 2.1, 2.4, 7.5, 8.2, 8.3_

  - [ ]* 5.4 Write unit tests for layout primitives
    - Mount each primitive with a sample config; assert required fields render, no hardcoded display strings, `aria-live`/label presence
    - _Requirements: 2.1, 2.4, 8.2_

- [x] 6. Skeleton chat widget (client)
  - [x] 6.1 Implement `ChatWidget` UI
    - Floating keyboard-reachable button, panel with message history, input, send; `aria-live="polite"` message log announcing new messages; fully keyboard operable
    - _Requirements: 4.4, 8.2_

  - [x] 6.2 Implement mock reply engine
    - `mockReply(businessData, lang, trigger)` assembles canned multilingual replies from Public_Business_Info templates (hours, service names, fleet, packages), returned within a short delay (<1s); language applies to the next reply after a switch
    - _Requirements: 4.1, 4.2, 4.3, 10.5_

  - [x] 6.3 Implement API client and mode detection
    - On send: POST `{ question, lang, history }` to the configured endpoint; if endpoint unset or replies `mode: "mock"`, render local mock reply; otherwise render server reply
    - On network failure: fall back to local mock reply with an unobtrusive note
    - Client never reads, stores, or transmits the LLM_API_Key
    - _Requirements: 4.1, 5.5, 5.6_

  - [ ]* 6.4 Write property test for mock reply language and business awareness
    - **Property 7: Mock replies are business-aware and language-switched**
    - **Validates: Requirements 4.2, 4.3, 10.5**
    - `chat.mock.spec.ts`: for generated business data and each Lang, reply is non-empty, in that Lang, references a service name or hours string, differs across Langs, and resolves within the 1s bound

- [x] 7. Serverless chat function (shared shape, per app)
  - [x] 7.1 Implement `/api/chat` handler
    - Read `LLM_API_Key` from `process.env` only; if absent, return `{ mode: "mock", reply }` with canned reply selected by request `lang`
    - If present: build prompt from embedded Public_Business_Info + question + language directive, call LLM with 12s timeout, return `{ mode: "live", reply }`
    - On LLM failure/timeout/non-200/malformed body: graceful fallback reply in the visitor's language, total under 15s
    - Redaction pass on all response bodies; nothing logged containing the key
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

  - [ ]* 7.2 Write property test for no secret leakage
    - **Property 4: No secret leakage from the chat handler**
    - **Validates: Requirements 5.3, 5.6**
    - `chat.handler.spec.ts`: for generated questions, langs, and key values (with a fake LLM), response body/headers/log output never contain the key

  - [ ]* 7.3 Write property test for graceful LLM failure fallback
    - **Property 5: Graceful LLM failure fallback**
    - **Validates: Requirements 5.4, 5.5**
    - Failure-injecting fake LLM (throw, timeout, non-200, malformed body) → handler returns a non-empty reply in the request's Lang within the 15s budget

  - [ ]* 7.4 Write property test for live-mode prompt construction
    - **Property 9: Live-mode prompt contains language directive and business facts**
    - **Validates: Requirements 5.1, 5.3**
    - For generated business data, Lang, and question, the built prompt instructs answering in that Lang, contains a service name or hours string, and never contains the LLM_API_Key

- [x] 8. Checkpoint — core skeleton complete
  - Ensure all tests pass (`npm test` at root), ask the user if questions arise.

- [x] 9. Seroja Beauty demo app
  - [x] 9.1 Write Business_Data, Theme_Tokens, and Translations
    - `config/business.ts`: salon services (treatments with localized names/descriptions), team, gallery with trilingual alt, contact/hours
    - `config/theme.ts`: pastel rose/sage palette, warm white surfaces, serif display font, light weights, large radii (16–24px), airy spacing
    - `i18n/en.ts`, `zh.ts`, `ms.ts`: complete dictionaries covering every skeleton `TranslationKey` plus app-specific content, identical key sets
    - `config/chat.ts`: mock replies and public-info prompt for a salon front-desk assistant persona
    - _Requirements: 6.1, 6.2, 6.3, 6.4_

  - [x] 9.2 Assemble the app
    - `main.tsx`: `defineConfig(...)` with the three inputs, wrap in `I18nProvider` + `ThemeProvider`, render page shell with sections for services, team, gallery, booking/contact, and mount `ChatWidget`
    - Instantiate the app's `/api/chat` with the salon business info
    - Mobile-first responsive down to 360px
    - _Requirements: 6.1, 6.2, 6.4, 6.5_

  - [ ]* 9.3 Write app integrity tests
    - Every `t('…')` key in app source resolves in en/zh/ms; Business_Data passes validation; jsdom mount renders without console errors
    - _Requirements: 10.3, 10.4, 8.4_

  - [ ]* 9.4 Write property test for translation key completeness
    - **Property 1: Translation key completeness**
    - **Validates: Requirements 3.5, 10.3, 10.4**
    - `i18n.completeness.spec.ts`: walk app + skeleton source for `t('…')` keys; assert each exists in all three dictionaries; missing keys in any language fail the test before deploy

- [x] 10. Jalan Tours demo app
  - [x] 10.1 Write Business_Data, Theme_Tokens, and Translations
    - `config/business.ts`: vehicle fleet (model, category, seats, daily rate, localized features), tour packages (localized itinerary), contact, gallery
    - `config/theme.ts`: deep teal/orange palette, high contrast, condensed bold uppercase headings, small radii (2–6px), compact spacing — clearly distinct from Seroja Beauty
    - Complete trilingual dictionaries; `config/chat.ts` mock replies and public-info prompt for a compare-cars-and-tours assistant persona
    - _Requirements: 7.1, 7.2, 7.3, 7.4_

  - [x] 10.2 Assemble the app
    - Sections for vehicle fleet, tour packages, enquiry form (required-field validation + localized confirmation), contact, and mounted `ChatWidget`
    - Instantiate the app's `/api/chat` with the tours business info
    - Mobile-first responsive down to 360px
    - _Requirements: 7.1, 7.2, 7.4, 7.5_

  - [ ]* 10.3 Write app integrity tests
    - Key completeness across en/zh/ms, config validation, no-console-error mount, and a `buildCssVars` example test asserting the two apps' token sets produce distinct values
    - _Requirements: 10.3, 10.4, 8.4, 7.3_

- [x] 11. Cross-app translation completeness verification
  - Consolidate Property 1 coverage for both apps and the skeleton: a single completeness test asserting every referenced key exists in all three languages in both apps
  - _Requirements: 3.5, 10.3, 10.4_

- [ ] 12. Documentation
  - [ ] 12.1 Write `packages/skeleton/README.md` — create-a-new-site guide
    - Step-by-step beginner guide: copy an app, edit Business_Data/Theme_Tokens/Translations, run and deploy; a developer with basic React knowledge can produce a working site
    - _Requirements: 1.3, 1.4_

  - [ ] 12.2 Write root `README.md` and verify repo hygiene
    - Root README: install, dev, build, test instructions; Vercel deploy steps for both apps including the optional serverless chat function and `LLM_API_Key` env setup
    - Verify MIT `LICENSE` at root; confirm no secrets, real customer leads, pricing engine code, or private business pipeline code anywhere in the tree (add `.gitignore` entries for `.env`)
    - _Requirements: 9.3, 9.4, 9.5_

- [ ] 13. Final verification
  - [ ] 13.1 Full clean build and test pass
    - From a clean checkout: `npm ci && npm run build` type-checks and builds all workspaces with zero TS errors; `npm test` runs all unit, property, and integrity tests green
    - _Requirements: 9.2, 9.5_

  - [ ] 13.2 Accessibility verification
    - axe (jest-axe or vitest-axe) pass on mounted demo pages: landmarks, alt text, contrast on body text against Theme_Tokens backgrounds, keyboard reachability of Language_Switcher, forms, navigation, and Chat_Widget
    - _Requirements: 8.1, 8.2, 8.3_

- [ ] 14. Final checkpoint — all verification green
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP, though the property tests are strongly recommended — they encode the design's correctness properties
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties (properties 1–9 from design.md); unit tests validate specific examples and edge cases
- The implementation language is TypeScript (React + Vite + Tailwind), matching the design's data models and public API
- All UI strings come from translations; no hardcoded display strings in skeleton components

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2", "1.3"] },
    { "id": 1, "tasks": ["2.1", "2.2"] },
    { "id": 2, "tasks": ["2.3", "2.4"] },
    { "id": 3, "tasks": ["3.1", "3.2", "4.1"] },
    { "id": 4, "tasks": ["3.3", "3.4", "4.2"] },
    { "id": 5, "tasks": ["5.1", "5.2", "5.3", "6.1", "6.2"] },
    { "id": 6, "tasks": ["5.4", "6.3", "6.4"] },
    { "id": 7, "tasks": ["7.1"] },
    { "id": 8, "tasks": ["7.2", "7.3", "7.4"] },
    { "id": 9, "tasks": ["8"] },
    { "id": 10, "tasks": ["9.1", "10.1"] },
    { "id": 11, "tasks": ["9.2", "10.2"] },
    { "id": 12, "tasks": ["9.3", "9.4", "10.3"] },
    { "id": 13, "tasks": ["11"] },
    { "id": 14, "tasks": ["12.1", "12.2"] },
    { "id": 15, "tasks": ["13.1"] },
    { "id": 16, "tasks": ["13.2"] },
    { "id": 17, "tasks": ["14"] }
  ]
}
```
