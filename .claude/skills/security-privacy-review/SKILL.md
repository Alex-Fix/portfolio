---
name: security-privacy-review
description: Security and privacy checklist for the portfolio. Use before a PR that touches headers, dependencies, scripts, CI, public files or personal data.
---

# Security and privacy review

- No cookies, trackers or third-party requests, except Google Analytics after the visitor accepts. The only other thing stored is that answer.
- `public/_headers`: strict policy, `script-src 'self'` plus Google Tag Manager; loosening needs the owner. The browser test must stay free of console errors under it.
- Personal data follows the content rules in `CLAUDE.md`. Images carry no EXIF or GPS metadata.
- No secrets in the repo, CI or logs. Workflows use least-privilege `permissions` and pinned major action versions.
- A new dependency is justified, licensed for this use, and `npm audit --omit=dev` is clean.
- The repo will become public: nothing in the history that should not be.
