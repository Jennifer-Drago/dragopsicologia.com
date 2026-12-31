# AGENTS.md — dragopsicologia.com

Guidelines for agents working in this repository. Keep changes scoped and follow the staging workflow during the migration.

## Project

- Nuxt 4 + Nuxt Content v3 + Nuxt Studio, deployed as a Cloudflare Worker (`nitro.preset: cloudflare-module`, `wrangler.jsonc`, D1 binding `D1`, `nodejs_compat`).
- Do not change the compilation target from Cloudflare Worker.
- Current staged stack: `nuxt ^4.7.1`, `@nuxt/content ^3.17.1`, `nuxt-studio ^1.8.2`, `@nuxt/eslint ^1.17.0`, `@nuxt/fonts ^1.2.2`, `@nuxt/icon ^2.6.5`, `@nuxt/image ^2.2.1`, `@nuxt/scripts ^1.4.1`, `@nuxtjs/turnstile ^1.1.3`, `@vueuse/core ^15.1.0`, `wrangler ^4.177.0`, TypeScript `^6.0.3`. Keep TypeScript on 6.x: TS 7.1.2 breaks `vue-tsc` and `typescript-eslint` peers.
- Nuxt Content uses D1 in production (`content.database` in `nuxt.config.ts`, binding `D1` in `wrangler.jsonc`); local dev uses the default file-based SQLite database.
- Nuxt Studio is at `/admin` and commits to branch `main` of `Jennifer-Drago/dragopsicologia.com`. Do not change its editorial configuration unless a dependency requires a documented compatibility change.

## Staging workflow (mandatory during migration)

- `staging` (`origin/staging`) is the integration branch. Production is `main`.
- Never open PRs against `main`, push to `main`, or deploy production during migration. Merge `staging` into `main` only after the migration is complete, verified, and explicitly approved.
- Base every worktree/task branch on `origin/staging` and open its PR with base `staging`. Use a fresh branch per worktree (Git cannot check out the same branch in multiple worktrees). Rebase/merge `origin/staging` as needed before reporting ready.
- Keep workstreams isolated; do not mix unrelated changes in one PR.

## Current migration scope

- Already on `staging` (do not reopen): dependency upgrade; redesign (cream/petrol brand, Manrope + Cormorant Garamond via `@nuxt/fonts`, `andrsrxn` icons via `@nuxt/icon`, `design.md`); original new information architecture and section pages; per-page Open Graph images (`satori`/`sharp`); per-page SEO metadata/canonical/OG/Twitter fields, `sitemap.xml`, `/gracias` noindex; breadcrumbs with `BreadcrumbList` JSON-LD; per-page JSON-LD graph (`WebSite`, `ProfessionalService`, `Person`, `WebPage`/`AboutPage`/`ContactPage`, `Service`, `FAQPage`), `robots.txt`, 301 legacy redirects, internal linking/navigation audit; tracked `AGENTS.md`/`PRODUCT.md`/`design.md` documentation.
- Content source of truth: client brief `Documento maestro de estructura y arquitectura web` (v1.0, December 2026). `PRODUCT.md` records product context; `design.md` records visual/UX guidance. Content update PR #16 (based on `origin/staging` `85d867e`) realigns IA and page copy with that brief, expands the legal drafts and fixes the Sobre mí page; keep future content PRs based on latest `origin/staging`.
- Content is edited in Nuxt Studio and stored in `content/*.md`; frontmatter fields must stay declared in `content.config.ts` or Nuxt Content strips them. Reusable blocks include `TextSection` (text + list + action), `CardGrid` (cards with optional sub-items, numbering and 2/3 columns), `FaqSection`, `AboutTeaser`, hero/page hero, pricing and CTA.
- Draft content needing client confirmation before release: full postal address; official health qualification; COPPA collegiate number and postgraduate training details on Sobre mí; RAPS/publicity authorisation and centre/consultation authorisation data; concrete payment/cancellation/withdrawal terms and response-time wording; named video-call provider; complaint-sheet procedure. Do not invent credentials, clinical claims, outcomes or prices.
- Legal audit completed 31 December 2026 (full report kept in the private internal Obsidian vault, not in this public repo). `aviso-legal`, `politica-de-privacidad` and `politica-de-cookies` were reviewed against LSSI-CE, RGPD/LOPDGDD, TRLGDCU, RD 1907/1996 and Aragón rules (Decreto 175/2024 + Criterios 16/12/2026, Decreto 106/2004, Decreto 150/2016, Ley 6/2002), and form/cookie/privacy fixes were applied. **Still not launch-ready:** blocking client TODOs include Aragón RAPS authorisation, LSSI professional data/full address, consumer contracting/withdrawal terms and complaint forms. Public email is now `contacto@dragopsicologia.com`; remaining mail check: confirm destination mailbox provider/DPA behind Cloudflare Email Routing. Do not publish production or invent compliance claims until those are resolved.
- Remaining workstreams: resolve client legal TODOs (tracked in the private legal audit) and complete final responsive/accessibility/Studio smoke checks and release gate.
- Future dependency bumps stay minimal: only changes required by newer versions, document compatibility fixes, leave editorial content and Studio editorial flows untouched.
- Preserve Nuxt Content D1 configuration and Nuxt Studio `/admin` behavior unless a newer version requires a compatibility change; document any such change.
- After changing page titles or hero content, run `pnpm og` so committed Open Graph images stay in sync.
- Never put secrets or credentials in the repo.

## Cloudflare Worker Previews

- Worker Previews are configured for `staging`-based builds; pushing `staging` or a staging-based branch triggers a Workers Builds preview build (`preview_urls: true`; workers.dev preview URLs send `X-Robots-Tag: noindex`).
- Previews use the dedicated D1 database configured in `previews.d1_databases` in `wrangler.jsonc`, not production D1. Do not point Preview bindings at production D1; all Previews share this database unless a branch overrides `previews.d1_databases`.
- Workers Builds injects build-time environment variables (such as the Turnstile site key). Local builds without `.env` have an empty Turnstile site key. `/admin` returns 404 "No authentication provider found" without runtime Studio secrets, the same as production.
- Never run `wrangler deploy` against production during migration.

## Validation

- Before reporting a PR ready: run `pnpm lint`, `pnpm typecheck`, `pnpm build`, and `pnpm preview` when Cloudflare runtime behavior is affected; run `wrangler deploy --dry-run` for config/binding changes.
- Report PR link, checks run, and risks/known limitations.
