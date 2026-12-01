---
inclusion: always
---

# Security

This repository will be public.

- No API keys, tokens, passwords, private customer data, or internal URLs in source, comments, screenshots, or commit history
- Configuration secrets go in environment variables (Vercel project settings and local `.env`, which is gitignored)
- Provide `.env.example` with empty values only
- If a secret is accidentally written to a file, remove it, rotate the key, and ensure the file is not committed
- Chat prompts may include only public business information from the demo site config (name, hours, services, locations). No real customer or lead data
