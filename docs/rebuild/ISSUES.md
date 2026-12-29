# Rebuild Issues Log

Status values: OPEN / WORKED AROUND / FIXED / WONTFIX (with reason).

## IS-001 — `.env.local` DB credentials rejected by local test runner
- **Found:** Phase 0, running `npm test`.
- **Symptom:** `password authentication failed for user "mrs_admin"` in `scripts/test-with-database.js`.
- **Impact:** Baseline suite could not start; production/dev DB must not be used for test resets anyway.
- **Status:** WORKED AROUND — ran tests against a disposable Docker `postgres:16-alpine` on `127.0.0.1:55432` via `MRS_TEST_DATABASE_URL` / `MRS_TEST_DATABASE` env vars. No project files/env changed.
- **Would fix permanently:** provide valid local test DB credentials in `.env.local` (or `MRS_TEST_DATABASE_URL`).

## IS-002 — `vitest` peer dependency `vite` missing from `node_modules`
- **Found:** Phase 0, first baseline run after DB fix: `ERR_MODULE_NOT_FOUND: Cannot find package 'vite' imported from vitest`.
- **Impact:** Test runner could not start.
- **Status:** WORKED AROUND — `npm install --no-save --package-lock=false vite@7` (installs into `node_modules` only; manifests unchanged).
- **Would fix permanently:** add `vite` to `devDependencies` in a separate dependency-maintenance change.

## IS-003 — Playwright browsers not installed
- **Found:** Phase 0 screenshot capture (`capture-ui.js`).
- **Status:** IN PROGRESS — running `npx playwright install chromium` (browser binaries only; no project dependency).
