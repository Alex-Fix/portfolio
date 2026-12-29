---
name: ux-ui-review
description: UX and UI checklist for the portfolio site. Use when changing anything visitors see, and before opening such a PR.
---

# UX and UI review

The feel: polished, Apple-like, black and gold, a little over-engineered on purpose. A recruiter must get name, role, experience and contact within seconds.

Look at screenshots at 1440x850, 768, 390 and 360 wide.

- No horizontal scroll; long lines wrap. Grid children get `min-width: 0`.
- Keyboard reaches everything in a sensible order with a visible focus ring. Touch targets at least 44 px.
- Contrast at least 4.5:1 for text, 3:1 for icons and borders, also for gold on dark and text on gradients.
- With reduced motion, and with JavaScript off, all content is visible.
- Scroll effects never trap or hijack scrolling and stay smooth on a phone.
- AlexOS has a way out and never blocks reading the page.
- Say what was not checked (this VM cannot run Safari's engine).

Serve on port 4360 (browser tests use 4350); never 4200. Report as Must fix / Should fix / Nice to have with evidence.
