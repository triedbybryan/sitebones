---
inclusion: always
---

# Product Overview

SiteBones is a lean website skeleton for local small businesses, especially shops and service businesses in places like Johor Bahru, Malaysia.

## Problem

Many local businesses have no website, or only a bland page with a name and a short paragraph. They need a polished, mobile-friendly site they can launch quickly, in the languages their customers actually use, with a simple way to answer common questions.

## What we are building

A reusable skeleton (`packages/skeleton`) plus two distinct demo sites built from that same foundation:

- Seroja Beauty: a trilingual beauty salon in Johor Bahru (soft, elegant visual design).
- Jalan Tours: a car rental and day-tour company in Johor Bahru (bold, outdoor visual design). The two apps must look and feel clearly different, while sharing the same skeleton components.

SiteBones is a new project created for Kiroween 2026 (Skeleton Crew, plus Best Startup Project). It is inspired by the real need behind FourLink (fourlink.tech), which helps local Johor Bahru businesses get professional websites. Do not include any private pipeline code, real leads, customer contact details, pricing engines, or secrets.

## Target users

- Local small-business owners who want a professional site without starting from scratch.
- Hackathon judges, who must be able to open two working URLs and try language switching and the chat widget without logging in.

## Key features

- Lean, documented skeleton: a new industry site is created by supplying config, theme tokens, and translations, not by rewriting components.
- Internationalization: English (`en`), Simplified Chinese (`zh`), and Bahasa Malaysia (`ms`). The chosen language persists in localStorage.
- AI customer-support chat widget on every site. If no server-side LLM API key is configured, the widget must still work in mock mode with helpful canned replies in the current language. API keys never belong in client code or git.
- Accessible, responsive, polished UI. Light "SiteBones" branding (name and a small badge) is enough; do not make the demo sites look like Halloween apps.

## Success looks like

A beginner can understand the skeleton. Two live demo sites prove it is flexible. Judges can test i18n and chat without credentials.
