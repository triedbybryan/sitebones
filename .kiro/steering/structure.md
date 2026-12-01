---
inclusion: always
---

# Project Structure

This is a single GitHub repository. Keep `/.kiro` at the repo root. Do not add `.kiro` or its subfolders to `.gitignore`.

```text
sitebones/
  .kiro/steering/
  .kiro/hooks/
  .kiro/specs/
  .kiro/settings/
  packages/skeleton/     # shared foundation
  apps/seroja-beauty/    # demo app 1
  apps/jalan-tours/      # demo app 2
  LICENSE
  README.md
  package.json
  .gitignore
  .env.example
```

## Naming and imports

- Components and types in PascalCase; files for components match the component name
- Utilities and folders in kebab-case or camelCase, but be consistent
- Apps import the skeleton through the workspace package name (for example `@sitebones/skeleton`), not by reaching into another app
- Each app owns: `site.config.ts`, locale files, public images, and its Vercel API route that wraps the shared chat handler
- The skeleton owns: layout primitives (Header, Footer, Hero, Section, ServiceGrid, Gallery, ContactCTA, LanguageSwitcher, ChatWidget), i18n helper, chat adapter, and the config TypeScript types

## Documentation

- Root README explains the product, local dev, creating a new site from the skeleton, deployment, and mock chat mode
- Each app can have a short README, but the root README must be enough for a judge
