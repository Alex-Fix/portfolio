# Portfolio: project rules

Personal portfolio site of Alex Papish for `alexfix.dev`. Repo `Alex-Fix/portfolio` (private until launch). Design note: `docs/design/2026-12-29-site.md`.

## Stack and folders

- Angular 22 (standalone, zoneless, OnPush, signals), prerendered to static files. No server code.
- `src/app/content/`: the only source of facts. `sections/`: page sections. `os/`: AlexOS (lazy). `shared/`: scroll and motion helpers.
- `public/`: files copied to the site, including `_headers`. `e2e/`: Playwright. `scripts/`: build helpers.
- Output: `dist/site/`. Hosting on Cloudflare is set up with Terraform in another repo; nothing for it belongs here.

## Checks (run in the ticket's worktree before each commit)

- Node 26: `export PATH=$HOME/.local/node26/bin:$PATH` (Morph stays on `~/.local/node`).
- `npm run format:check && npm run lint && npm test -- --no-watch && npm run build && npm run e2e`
- `python3 .claude/hooks/test_guard_git.py` when the guard changes.
- `node scripts/og-image.mjs` when the name, tagline or stack line changes.
- Newest stable versions that work together. TypeScript stays on the range Angular accepts.

## Content rules

- Only facts the owner gave. Never invent achievements or numbers.
- Never name the pharmaceutical client; say the industry only.
- No language levels, no phone number, no street address.
- No totals of systems or services for the current job.
- `content/`, `index.html` metadata and structured data, `llms.txt` and the CV must agree.

## Product rules

- Fonts, images and scripts come from our own origin. The one exception, approved by the owner, is Google Analytics: nothing is requested from Google and no cookie is set until the visitor accepts (`shared/analytics.ts`). No other cookies, trackers or third-party requests.
- A change to what analytics collects updates the privacy notice (`sections/privacy`).
- Keep the policy in `public/_headers` strict; loosening it needs the owner.
- The real text is in the prerendered HTML and readable without JavaScript.
- Usable at 360 px wide, by keyboard, with 44 px touch targets and with reduced motion.

## Worktrees and git

- One worktree per ticket: `git -C ~/projects/portfolio worktree add --no-track ~/projects/portfolio-<slug> -b <feat|fix|chore>/<slug> origin/main`. Never switch branches, edit or commit in `~/projects/portfolio`.
- Never commit or push on `main`, never force-push, never `--no-verify`. One-time step per clone: `scripts/install-git-hooks.sh`.
- No `Co-Authored-By` or Claude attribution lines. Never read or commit `.env` or `*.pem`. Never edit anything under `~/.claude` from a ticket.

## Board (GitHub project 5, owner Alex-Fix)

- Backlog -> Todo -> In Progress -> Done -> Released. Agents propose in Backlog; **only the owner moves a ticket to Todo**.
- Ids: project `PVT_kwHOA3awFM4Bxe3-`, Status field `PVTSSF_lAHOA3awFM4Bxe3-zhvWvuA`; Backlog `4c67f4a5`, Todo `7ae1c17b`, In Progress `fac35e6d`, Done `4262899a`, Released `d74cbed7`.

## Releases

- A tag `v<package.json version>` on `main` runs `release.yml`: all checks, then a GitHub Release with `portfolio-site.zip`.
- **Tag or release only when the owner asks, each time.**

## Dev server

- `npm start -- --host 0.0.0.0 --port 4360`. The CV PDF and `llms.txt` exist only in a build (`node scripts/serve.mjs` after `npm run build`). Never use 4200 (Morph's dev site). Browser tests use 4350.

## Agents and gates

- Shared agents in `~/.claude/agents/`; project agents in `.claude/agents/` (team-lead, web-developer).
- Gates: (1) owner approves the design -> build -> (2) reviews (code-reviewer, tester; ui-reviewer for visible changes, security-reviewer for headers, dependencies or CI) with must-fixes fixed -> (3) CI green -> (4) the owner says "merge".
