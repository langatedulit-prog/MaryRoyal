# Rebuild Decisions Log

Every choice made without asking the owner, with the reason. Newest at the bottom.

## RB-001 — Work on branch `frontend-rebuild`, baseline committed there
- **Date:** 2026-12-29
- **Decision:** The project was already a git repo (`origin` → GitHub, branch `main`) with uncommitted user work. Created `frontend-rebuild` from the working tree and committed the exact starting state as `56f8e98` (`chore: baseline before frontend rebuild`). Configured repo-local git identity (`Frontend Rebuild Agent <frontend-rebuild@mrs.local>`) because none existed. No commit or push to `main`.
- **Why:** Safety rule: preserve all existing work, never touch `main`. A committed baseline makes every later change reviewable/revertable.

## RB-002 — Brand blue = `#2563EB`
- **Decision:** Use `#2563EB` as the brand primary and as the 600 shade of the new 50–900 scale.
- **Why:** It is the current theme-color in `layouts/base.njk`, `public/manifest.json`, and the `--ds-blue` / `--m-blue` token in the newest mobile/shared UI (`mobile-tokens.css`). Older files carry `#002EA8` (legacy royal blue) and BoardUI/teal variants; they are recorded in `PLAN.md`. The brief says keep "the current primary blue"; the newest shell, manifest and theme-color all declare `#2563EB`.

## RB-003 — Disposable test/dev database in Docker
- **Decision:** Run the test runner and the local dev/screenshot server against throw-away databases inside a disposable `postgres:16-alpine` container on `127.0.0.1:55432` (`mrs_codex_test_rebuild` for tests, `mrs_rebuild_dev` for the dev server). `.env.local` was not edited.
- **Why:** The `.env.local` DB user failed local authentication inside the test runner, and tests must never reset a real database. The container is isolated from production data. The pre-existing server on `.env.local` was left untouched.

## RB-004 — Restore missing `vite` peer (test tooling only)
- **Decision:** Ran `npm install --no-save --package-lock=false vite@7` (not saved to `package.json`/lockfile) so the already-installed `vitest@5.1.2` could start.
- **Why:** `vitest` declares `vite` as a peer dependency; it was absent from `node_modules` and the lockfile, blocking the baseline suite. `package.json` and `package-lock.json` are unchanged. Recorded in `ISSUES.md`.

## RB-005 — Parallel-frontend architecture via a versioned Nunjucks loader
- **Decision:** New templates live in `src/views-v2/` with the same relative names; a loader wrapper searches `views-v2` then `views` when v2 is active, and only `views` when v1 is active. Fallback legacy templates are flagged so the new base can load legacy CSS as a safety net.
- **Why:** `res.render('...')` calls in 33 route files stay untouched; moving files is unnecessary; reverting to old UI is one config flag (`FRONTEND_VERSION=v1` or `DEFAULT_FRONTEND`). Old files stay in place (never edited), with a snapshot archived at switch time.

## RB-006 — Do not modify `.env.local`, `package.json` or `package-lock.json`
- **Decision:** Keep all environment and dependency manifests byte-identical to the baseline.
- **Why:** Hard rules: no new npm dependencies, no secret handling, backend/data off limits.

## RB-007 — Additive-only server changes
- **Decision:** Only additive lines in `src/server.js` (loader, `v2nav` global, dev-only router). No route handler, middleware logic, template context variable, or session/auth behavior changes.
- **Why:** Hard rule: backend behavior, routes, context and permissions are off limits.

## RB-008 — Mobile tab bar has 4 primary destinations + More (5 items)
- **Decision:** Each role gets 4 primary tabs plus a `More` tab that opens the bottom sheet with all remaining destinations (including Privacy notice and Sign out). Old UI had 3 tabs + More.
- **Why:** Phase 3 asks for 4–5 destinations per role and a More sheet for the remaining destinations. 4 + More keeps targets ≥ 44px at 360px width and reflects each role's main jobs.

## RB-009 — Warm accent = gold
- **Decision:** Use a single gold accent (`--warm-*`) sparingly for the hero highlight, active-tab indicator badge, avatar fallback and install prompt; no other accent hue.
- **Why:** Brief allows one warm accent (gold or coral). Gold pairs cleanly with the royal blue and is already present in the mobile tokens as `#F59E0B`.

## RB-010 — Theme preference stored in cookie `mrs-theme`
- **Decision:** Store manual theme choice in cookie `mrs-theme` (`light`/`dark`, 1 year), applied as `data-theme` on `<html>`; when absent, follow `prefers-color-scheme`. Inline head script avoids flash.
- **Why:** Brief requires cookie persistence for the manual toggle; a cookie also lets CSS/system defaults and SSR attribute be consistent.

## RB-011 — Legacy E2E specs that assert the old visual design
- **Decision:** During the rebuild the old E2E specs stay as the baseline. In Phase 6, update only assertions that test superseded old look (e.g. exact old colours/old 3-tab list/old class names), keep every behavioural assertion, and log each change in `ISSUES.md`.
- **Why:** Brief: do not weaken/delete tests that check required behaviour; a redesign necessarily changes look-specific selectors, which must be documented.
