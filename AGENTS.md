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

- Already on `staging` (do not reopen): dependency upgrade; redesign (cream/petrol brand, Manrope + Cormorant Garamond via `@nuxt/fonts`, `andrsrxn` icons via `@nuxt/icon`, `design.md`); new information architecture and section pages; per-page Open Graph images (`satori`/`sharp`); per-page SEO metadata/canonical/OG/Twitter fields, `sitemap.xml`, `/gracias` noindex; breadcrumbs with `BreadcrumbList` JSON-LD.
- Remaining workstreams: JSON-LD beyond breadcrumbs; navigation/internal links and sitemap/robots/canonical audit; legal compliance audit and any missing legal pages; final responsive/accessibility/Studio smoke checks and release gate.
- Future dependency bumps stay minimal: only changes required by newer versions, document compatibility fixes, leave editorial content and Studio editorial flows untouched.
- Preserve Nuxt Content D1 configuration and Nuxt Studio `/admin` behavior unless a newer version requires a compatibility change; document any such change.
- Legal/compliance content needs qualified legal review; do not invent compliance claims.
- Never put secrets or credentials in the repo.

## Cloudflare Worker Previews

- Worker Previews are configured for `staging`-based builds; pushing `staging` or a staging-based branch triggers a Workers Builds preview build (`preview_urls: true`; workers.dev preview URLs send `X-Robots-Tag: noindex`).
- Previews use the dedicated D1 database configured in `previews.d1_databases` in `wrangler.jsonc`, not production D1. Do not point Preview bindings at production D1; all Previews share this database unless a branch overrides `previews.d1_databases`.
- Workers Builds injects build-time environment variables (such as the Turnstile site key). Local builds without `.env` have an empty Turnstile site key. `/admin` returns 404 "No authentication provider found" without runtime Studio secrets, the same as production.
- Never run `wrangler deploy` against production during migration.

## Validation

- Before reporting a PR ready: run `pnpm lint`, `pnpm typecheck`, `pnpm build`, and `pnpm preview` when Cloudflare runtime behavior is affected; run `wrangler deploy --dry-run` for config/binding changes.
- Report PR link, checks run, and risks/known limitations.
