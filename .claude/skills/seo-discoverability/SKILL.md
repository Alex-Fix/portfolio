---
name: seo-discoverability
description: Search-engine and AI-agent discoverability for the portfolio. Use when changing content, index.html, metadata, robots, sitemap, llms.txt or structured data.
---

# Search and AI-agent discoverability

One page, prerendered. Crawlers and AI agents must get everything without JavaScript.

- `src/index.html`: title under 60 characters, description 70 to 160, canonical `https://alexfix.dev/`, Open Graph, Twitter card, JSON-LD `ProfilePage` with a `Person`.
- `public/robots.txt` allows all crawlers and names the sitemap. `public/sitemap.xml` lists every real page.
- `llms.txt`: written by `scripts/postbuild.mjs` from `src/app/content/`; never add a hand-written one.
- `public/og-image.png`: 1200x630, under 300 KB; redraw with `node scripts/og-image.mjs`.
- One `<h1>`, sections with headings in order, images with alt text, links as `<a href>`.
- Metadata, structured data, `llms.txt` and the page say the same things. No keyword stuffing, no claims the page does not show.
- `e2e/site.spec.ts` checks these files; extend it with the content.
