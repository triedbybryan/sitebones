# Requirements Document

## Introduction

SiteBones is a lean, reusable website skeleton for local small businesses, built with Vite + React + TypeScript and organized as npm workspaces. A new industry website is created by supplying business data, theme tokens, and translations instead of rewriting components. Two demo applications, Seroja Beauty (a trilingual beauty salon) and Jalan Tours (a car rental and day-tour company), are generated from the same skeleton to prove reusability. The skeleton provides trilingual i18n (en/zh/ms), layout primitives, an AI support chat widget with a mock mode, and documentation for creating new sites.

## Glossary

- **Skeleton**: The reusable website foundation package at `packages/skeleton`, providing layout primitives, i18n, theming, and the chat widget.
- **Site_App**: An application under `apps/` (e.g., `apps/seroja-beauty`, `apps/jalan-tours`) that imports the Skeleton and supplies business data, theme tokens, and translations.
- **Business_Data**: A structured config file describing a business: name, contact details, services, team, fleet, or packages.
- **Theme_Tokens**: A named set of CSS design values (colors, fonts, radii) supplied by a Site_App to the Skeleton for styling.
- **Translations**: Key-value string dictionaries, one per supported language (en, zh, ms), used by the i18n system.
- **Language_Switcher**: A UI control in the header that switches the active language and persists the choice.
- **Chat_Widget**: The reusable AI customer-support chat component from the Skeleton, rendered in each Site_App.
- **Mock_Mode**: The Chat_Widget behavior when no LLM API key is configured; it replies with helpful multilingual canned responses.
- **Chat_Function**: A serverless function (Vercel) that answers visitor questions in the visitor's current language using the business's public info and a server-side LLM API key.
- **LLM_API_Key**: The secret API key for the LLM provider, stored only in server-side environment variables, never in client code or the git repository.
- **i18n_System**: The Skeleton's internationalization system managing active language, translation lookup, and persistence.
- **Visitor**: A person browsing a Site_App in a browser.
- **Active_Language**: The language currently selected by the Visitor, one of en, zh, or ms.
- **Public_Business_Info**: Non-secret business facts (services, hours, address, fleet, packages) supplied via Business_Data for use by the Chat_Widget.

## Requirements

### Requirement 1: Site Creation via Configuration

**User Story:** As a developer, I want to create a new industry website by supplying business data, theme tokens, and translations, so that I can launch a new site without rewriting components.

#### Acceptance Criteria

1. THE Skeleton SHALL expose a content/config schema such that a Site_App is fully defined by Business_Data, Theme_Tokens, and Translations.
2. WHEN a Site_App supplies Business_Data, Theme_Tokens, and Translations, THE Skeleton SHALL render a complete website without requiring modification of Skeleton source code.
3. THE Skeleton SHALL document, in `packages/skeleton/README.md`, each step required to create a new industry site from the Skeleton.
4. THE Skeleton SHALL be organized so a beginner with basic React knowledge can follow the documentation and produce a working site.

### Requirement 2: Layout Primitives

**User Story:** As a site builder, I want reusable layout sections (header, footer, hero, services/catalog, about, gallery/feature grid, contact/CTA), so that each site shares a proven structure while looking distinct.

#### Acceptance Criteria

1. THE Skeleton SHALL provide header, footer, hero, services/catalog section, about, gallery or feature grid, and contact/CTA components as layout primitives.
2. THE Skeleton SHALL provide a Language_Switcher component integrated into the header.
3. WHEN Theme_Tokens change between Site_Apps, THE Skeleton SHALL apply the new visual styling (colors, typography, radii) via Tailwind CSS theme tokens without component changes.
4. THE Skeleton layout primitives SHALL render all text from Translations, so no hardcoded display strings appear in Skeleton components.

### Requirement 3: Trilingual i18n with Persistence

**User Story:** As a Visitor, I want to browse in English, Simplified Chinese, or Bahasa Malaysia with my choice remembered, so that I can read the site in my preferred language on every visit.

#### Acceptance Criteria

1. THE i18n_System SHALL support the languages en, zh, and ms.
2. WHEN a Visitor selects a language via the Language_Switcher, THE i18n_System SHALL persist the Active_Language in localStorage and re-render the page in that language within 500ms.
3. WHEN a Visitor returns to a Site_App, THE i18n_System SHALL load the Active_Language from localStorage and apply it before first meaningful render.
4. WHILE a translation key is missing in the Active_Language, THE i18n_System SHALL fall back to the English translation for that key.
5. FOR every translation key, THE Translations for en, zh, and ms SHALL contain the same set of keys (i18n key completeness).
6. IF localStorage is unavailable, THEN THE i18n_System SHALL default the Active_Language to en and continue operating.

### Requirement 4: AI Chat Widget — Mock Mode

**User Story:** As a Visitor without a configured LLM API key on the demo sites, I want the Chat_Widget to answer helpfully in my language, so that I can always test the support experience.

#### Acceptance Criteria

1. WHILE no LLM_API_Key is configured, THE Chat_Widget SHALL operate in Mock_Mode and reply to Visitor messages with multilingual canned responses.
2. WHEN the Visitor sends a message in Mock_Mode, THE Chat_Widget SHALL return a canned reply in the Active_Language within 1 second.
3. THE Mock_Mode canned replies SHALL reference Public_Business_Info (e.g., services, hours, fleet, packages) so the replies are helpful for each business.
4. THE Chat_Widget SHALL be operable via keyboard only and announce new messages to screen readers.

### Requirement 5: AI Chat Widget — Serverless Live Mode

**User Story:** As a business owner, I want the Chat_Widget to answer in the Visitor's language using a real LLM when configured, so that Visitors get accurate, business-specific answers.

#### Acceptance Criteria

1. WHEN an LLM_API_Key is present in the server-side environment, THE Chat_Function SHALL answer the Visitor's question in the Active_Language using Public_Business_Info.
2. THE Chat_Function SHALL read the LLM_API_Key only from server-side environment variables.
3. FOR all Chat_Function responses and logs, the LLM_API_Key SHALL NOT appear in the response body, headers, or logs (no secret leakage).
4. IF the LLM call fails or times out, THEN THE Chat_Function SHALL return a graceful fallback reply in the Visitor's language within 15 seconds.
5. IF the LLM_API_Key is absent, THEN THE Chat_Function SHALL respond in Mock_Mode equivalent behavior, so deployment works without configuration.
6. THE Chat_Widget client code SHALL never contain or transmit the LLM_API_Key.

### Requirement 6: Seroja Beauty Demo App

**User Story:** As a judge, I want to see a polished trilingual beauty salon site with a soft, elegant design, so that I can verify the Skeleton produces an attractive industry-specific site.

#### Acceptance Criteria

1. THE app `apps/seroja-beauty` SHALL import the Skeleton and be configured only through Business_Data, Theme_Tokens, and Translations.
2. THE Seroja Beauty site SHALL present sections for services, team, gallery, and booking/contact.
3. THE Seroja Beauty Theme_Tokens SHALL produce a soft, elegant visual design using a pastel palette and refined typography.
4. THE Seroja Beauty Chat_Widget SHALL act as a salon front-desk assistant answering in the Active_Language.
5. THE Seroja Beauty site SHALL be navigable and readable on a 360px-wide viewport.

### Requirement 7: Jalan Tours Demo App

**User Story:** As a judge, I want to see a trilingual car rental and tour site with a bold, outdoor design clearly different from the salon, so that I can verify the Skeleton adapts to distinct industries.

#### Acceptance Criteria

1. THE app `apps/jalan-tours` SHALL import the Skeleton and be configured only through Business_Data, Theme_Tokens, and Translations.
2. THE Jalan Tours site SHALL present sections for vehicle fleet, tour packages, and an enquiry form.
3. WHEN Jalan Tours and Seroja Beauty are viewed side by side, THE two Site_Apps SHALL show clearly distinct Theme_Tokens (different palettes and typography character: bold/outdoor vs soft/elegant).
4. THE Jalan Tours Chat_Widget SHALL help Visitors compare cars or tours, answering in the Active_Language.
5. WHEN a Visitor submits the enquiry form, THE Jalan Tours site SHALL validate required fields client-side and show a confirmation message in the Active_Language.

### Requirement 8: Accessibility, Responsiveness, and Quality

**User Story:** As a Visitor with a mobile phone or assistive technology, I want both demo sites to be accessible and polished, so that I can use them like any commercial site.

#### Acceptance Criteria

1. THE Skeleton and both Site_Apps SHALL pass WCAG 2.1 AA for color contrast on body text against their Theme_Tokens backgrounds.
2. THE Skeleton interactive elements (Language_Switcher, Chat_Widget, forms, navigation) SHALL be reachable and operable by keyboard.
3. THE Skeleton SHALL provide semantic HTML landmarks (header, nav, main, footer) and alt text for all content images.
4. Both Site_Apps SHALL render without console errors on load in a clean browser session.

### Requirement 9: Workspace, Build, and Deployment

**User Story:** As a developer, I want a free, simple build and deploy story, so that I can host the demo sites without cost or complex tooling.

#### Acceptance Criteria

1. THE repository root SHALL use npm workspaces with `packages/skeleton`, `apps/seroja-beauty`, and `apps/jalan-tours` as workspaces.
2. WHEN a developer runs the documented install and build commands, THE repository SHALL build all workspaces with TypeScript type checking and zero errors.
3. THE repository SHALL include Vercel deployment configuration for each Site_App, including an optional serverless Chat_Function per app.
4. THE root README.md SHALL contain run and deploy instructions for both demo apps and instructions for creating a new industry site.
5. THE repository SHALL be licensed under MIT and SHALL contain no secrets, real customer leads, pricing engine code, or private business pipeline code in git.

### Requirement 10: Content and Data Integrity

**User Story:** As a developer, I want the configuration, translations, and chat data to be structurally valid, so that sites render consistently and tests can verify integrity.

#### Acceptance Criteria

1. THE Skeleton SHALL define and export a TypeScript schema (types and runtime validation) for Business_Data such that malformed config produces a descriptive build-time or startup error.
2. WHEN Business_Data is valid, THE Skeleton SHALL render every section from Requirement 2 with content sourced only from Business_Data and Translations.
3. Both Site_Apps SHALL ship complete Translations for en, zh, and ms covering every key referenced by Skeleton components and their own content (round-trip: every referenced key exists in all three languages).
4. IF a Site_App references a translation key that is missing from any of en, zh, or ms, THEN the build or test process SHALL report the missing key before deployment.
5. WHEN the Active_Language changes, THE Chat_Widget conversation language and Mock_Mode canned replies SHALL switch to the Active_Language on the next reply.

## Change Log

| Version | Date | Description |
|---------|------|-------------|
| 1.0 | 2026-06-02 | Initial requirements draft |
