# Rebuild Progress Log

One line per completed step (Africa/Nairobi local time). Commit hashes reference branch `frontend-rebuild`.

- 2026-12-29 22:45 — Baseline committed on new branch `frontend-rebuild` (`56f8e98`).
- 2026-12-29 22:55 — Route/template inventory extracted (`scripts/rebuild/extract-inventory.js`, 309 routes, 145 templates) — uncommitted working log.
- 2026-12-29 23:05 — Disposable Docker Postgres started; dev DB `mrs_rebuild_dev` reset + seeded; app running on :3100 (login reached, 200).

- 2026-12-29 23:10 — Phase 0 complete: before screenshots captured for all 11 roles at 375x667 and 1280x800 (614 files, `docs/rebuild/SCREENSHOTS/before`). Baseline vitest run recorded (`docs/rebuild/logs/baseline-vitest.log`, pre-existing failures triaged in ISSUES.md). Commit `d06bf13`.
- 2026-12-29 23:14 — Frontend switch (`FRONTEND_VERSION` + dev/test cookie), version-aware Nunjucks loader (v2 first, legacy pages redirected to `layouts/base-legacy.njk`) and navigation model committed — `b42bfe8`.
- 2026-12-29 23:16 — Design tokens, `app.css` (token-only colours, no raw hex), local SVG sprite (137 icons), PWA manifest/icons/service worker/offline page committed — `6d68bde`.
- 2026-12-29 23:18 — v2 app shell `layouts/base.njk`, UI macros, dev-only `/v2/dev/palette` + `/v2/dev/components` verified at 375x667 and 1280x800 light+dark (0 console errors) — `5d0da24`.

- 2026-12-29 23:38 - Auth + privacy challenge pages rebuilt natively on the v2 shell (`views-v2/auth`: login, verify-2fa, setup-2fa, privacy, password-reset-result), CSS variables audited against tokens (`scripts/rebuild/audit-css-vars.js`, 0 undefined, 0 raw hex in app.css), login form spinner/OTP/copy/password-toggle bindings added; /login, /privacy, /dashboard verified at 375x667 & 1280x800 with 0 console errors and 0 overflow.

- 2026-12-29 23:58 - All 11 role dashboards rebuilt natively on the v2 shell (`views-v2/dashboard/*`, shared `_parts.njk` macros: hero, stat, tiles, approvals, subjectProgress, leaveRows); every seeded role verified on :3200 at 375x667 (200, overflow 0, 0 console errors) and teacher/director inspected at 1280x800.

- 2026-12-30 00:10 - Created `docs/rebuild/CHECKLIST.md` generator (`scripts/rebuild/build-checklist.js`) tracking all 137 page templates, 138 mutation endpoints and 11 role views; currently 16/137 on v2, remainder fully served by legacy shell in v2 mode.
