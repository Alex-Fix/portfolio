---
name: angular-conventions
description: Conventions for the portfolio Angular app. Use when adding or changing a component, content, route, animation or build setting.
---

# Angular conventions

- Standalone components, OnPush, signals and `computed`, `inject()`, `@if` / `@for` with `track`. Zoneless.
- One folder per section under `sections/`, with its template, styles and spec.
- Text and facts come from `content/` as typed constants; templates hold no facts.
- Everything must prerender: no `window` or `document` at construction or in field initialisers. Use `afterNextRender` for browser work.
- Heavy or below-the-fold parts (AlexOS) load with `@defer`. Incremental hydration is off (its inline scripts break the content policy), so no `hydrate` triggers.
- Scroll and motion: CSS first (scroll-driven animations with a fallback), then `requestAnimationFrame`. No animation library. Respect `prefers-reduced-motion`; content never depends on an animation running.
- No `innerHTML` or `bypassSecurityTrust*`. No inline scripts or event handlers: the policy in `public/_headers` blocks them.
- Plain SCSS with the variables in `src/styles.scss`; no UI library.
