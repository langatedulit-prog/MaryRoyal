# Frontend Rebuild Plan — Mary Royal School System

Date: 2026-12-29 (Africa/Nairobi) · Branch: `frontend-rebuild` (never pushed)

## 1. Discovery summary

| Item | Finding |
|---|---|
| Server entry | `src/server.js` (Express 5 + Nunjucks, PostgreSQL via `pg`, session store in Postgres) |
| Template engine | Nunjucks configured at `src/views`; global `icon()` helper from `src/lib/icons.js`; filters `lines`, `date`, `dateTime`, `currency`, `capitalize`, `truncate`, `max`, `min`, `gradeLabel` |
| Route modules | 33 files in `src/routes/` mounted directly in `src/server.js` (309 route registrations) |
| Views | 145 `.njk` files in `src/views/` (≈17k lines); `layouts/base.njk`, `partials/*`, `error.njk` |
| Static assets | `public/` mounted at `/static` and `/`; source CSS/JS also mirrored in `src/public/`; build via `scripts/build-assets.js` (esbuild minify) |
| Current CSS | `public/css/style.css` (legacy royal blue `#002EA8`), `workspace.css` (teal override), `mobile-tokens.css` + `shared-*.css` (newest mobile UI, blue `#2563EB`), BoardUI theme files under `styles/` (React source owned, not rendered by SSR pages) |
| Tests | Vitest integration + unit (`tests/integration`, `tests/unit`) via `scripts/test-with-database.js`; Playwright E2E (`tests/e2e`, 2 projects: Mobile 375×667, Desktop 1280×800) |
| Test DB | Runner creates/resets `MRS_TEST_DATABASE` (`mrs_codex_test_*`) on a local PostgreSQL only. Existing `.env.local` DB credentials were not usable for tests in this environment, so a disposable Docker Postgres (`postgres:16-alpine`, `127.0.0.1:55432`) was used. Nothing in `.env.local` was changed or printed. |
| Dev app instance | Seeded throw-away DB `mrs_rebuild_dev` in the same disposable container; app on `http://localhost:3100`. The configured production/development database in `.env.local` was never modified. |
| Seed accounts | `dev`, `director`, `headteacher`, `deputy`, `seniorteacher`, `staff`, `secretary`, `accountant`, `teacher`, `learner`, `parent` — password `password` (demo data only). Roles with 2FA enrol via TOTP during first login. |

### Brand blue findings

The current primary blue is **`#2563EB`** (HSL 221°, 83%, 53%):

- `src/views/layouts/base.njk` → `<meta name="theme-color" content="#2563EB">`
- `public/manifest.json` → `theme_color: "#2563EB"`
- `public/css/mobile-tokens.css` → `--ds-blue: #2563EB`, `--m-blue: #2563EB`
- `public/css/shared-shell.css`, `shared-components.css`, `mobile-shell.css` reference `#2563EB`

Every blue found in the current frontend files:

| File(s) | Blue(s) | Role |
|---|---|---|
| `mobile-tokens.css`, `manifest.json`, `base.njk` | `#2563EB` | **current primary blue** (chosen as 600) |
| `mobile-tokens.css` | `#1D4ED8` | pressed blue |
| `mobile-tokens.css`, `mobile-shell.css` | `#0EA5E9`, `#38BDF8` | sky accents (dropped in v2) |
| `public/css/style.css` light accent ramp | `#E5EDFF #CAD8FF #A3BAFF #789AFF #4A78F0 #1F57D8 #002EA8 #002583 #001D67 #00164D` | legacy royal-blue scale |
| `public/css/style.css` dark accent ramp | `#1B284E #25345F #334677 #50669E #7B93D2 #9DB0FF #4D6BFF #7089FF #9AABFF #C2CCFF` | legacy dark scale |
| `public/css/style.css` illustration blues | `#D4E2FF #E1EAFF #E8ECF8` | decorative |
| `src/public/css/style.css` (older mirror) | `#EEF3FF #DCE7FF #BCCFFF #8FAAF5 #5C7FE8 #2F55D4 #002EA8 #00227B #001A5E #001242` | superseded legacy scale |
| `styles/theme.css` (BoardUI source, not loaded by SSR pages) | `#3392FF` (blue-400 override), `#2473FE`, `#0450E2` (BoardUI blue defaults) | React-only design source |
| `public/css/workspace.css` | overrides accent to teal `#086B56` ramp | legacy workspace override (dropped in v2) |

Tinted blue-greys (`#E9EDF4`, `#16213C`, `#475569`, `#0F172A`, `#64748B`, etc.) were used as neutrals; they are replaced by the v2 neutral scale in `tokens.css`.

Contrast: white on `#2563EB` = **5.17:1** (passes 4.5:1); `#2563EB` on white = **5.17:1** (passes). The brand blue is kept unchanged as the 600 shade.

## 2. Target architecture

- **New frontend lives alongside the old one.**
  - `src/views-v2/` — all new Nunjucks templates with the same relative names as `src/views/` (so `res.render('dashboard/teacher.njk')` resolves to the v2 file when v2 is active).
  - `public/v2/` — `css/tokens.css`, `css/app.css`, `js/app.js`, `icons.svg`, `manifest.webmanifest`, `sw.js`, `img/` icons.
  - `src/lib/frontend-loader.js` — Nunjucks loader wrapper. In v2 mode it searches `src/views-v2` first, then `src/views`. If a template is found only in the legacy folder it is flagged (`legacyPage`) so the base layout can load the legacy CSS as a safety net. In v1 mode only `src/views` is searched (old frontend byte-for-byte).
  - `src/lib/frontend-config.js` — single switch: `FRONTEND_VERSION` env (`v1` / `v2`) with `DEFAULT_FRONTEND` constant. Dev/test can preview via `?__frontend=v1|v2` (sets a cookie) — disabled in production.
  - `src/lib/v2-navigation.js` — new navigation model mirroring the role logic in `partials/nav.njk` and `partials/tabs.njk`, exposed to templates as `v2nav(user, userPrivileges)`.
  - `src/routes/v2-dev.js` — dev-only `/v2/dev/palette` and `/v2/dev/components` pages (mounted only when `NODE_ENV !== 'production'`).
  - `docs/rebuild/` — logs, checklist, screenshots, report.
  - `archive/frontend-v1/` — read-only snapshot of the legacy frontend files created at switch time. The legacy files stay in `src/views/` and `public/css|js` untouched so reverting is one switch.
- **Backend untouched**: no route path, method, query param, form field, auth, session, role check, or template context variable changes. Only additive changes in `src/server.js`: register the loader, the `v2nav` global, and the dev-only `/v2/dev` router.
- **No new npm dependencies, no UI kit, no icon/font CDN.** System font stack; one local SVG sprite; vanilla JS (< 20 KB unminified).

### File structure (new)

```
src/
  lib/frontend-config.js
  lib/frontend-loader.js
  lib/v2-navigation.js
  routes/v2-dev.js
  views-v2/
    layouts/base.njk
    partials/v2-ui.njk        (macros: icon, button, badge, avatar, card, statCard,
                               listCard, dataTable, emptyState, sectionHeader, fab,
                               stickyActionBar, skeleton, flashMessage, formField,
                               pagination, appBar, bottomNav, sidebar, topBar,
                               bottomSheet, sheetTrigger, pageHeader, segmented, tabs)
    partials/shell-*.njk
    auth/*, dashboard/*, classes/*, ... (same names as src/views)
    error.njk
public/v2/
  css/tokens.css  css/app.css
  js/app.js
  icons.svg  manifest.webmanifest  sw.js
  img/icon-192.png icon-512.png apple-touch-icon.png
archive/frontend-v1/   (snapshot at switch)
docs/rebuild/...
```

## 3. Design system summary

- Brand scale `--brand-50 … --brand-900`, generated from hue 221° / sat 83%, with **600 = `#2563EB`** fixed.
- One warm accent: gold (`--warm-*`), used sparingly (hero highlight, active indicator, avatar fallback, install prompt).
- Tinted neutral scale, status colors (base + soft + strong) for success / warning / danger / info.
- Spacing 4/8/12/16/20/24/32/40, radii 8/12/16/24, 3 shadows, type scale 12/14/16/18/22/28/36, z-index base/sticky/bar/sheet/toast/modal, motion 150/200/300 ms, safe-area variables, dark-mode token overrides (`[data-theme="dark"]`) driven by cookie or `prefers-color-scheme`.
- Components are macros + CSS; one markup per component, mobile/desktop presentation switched by CSS media queries (`min-width: 768px`).
- Mobile shell: sticky app bar, bottom tab bar (4 destinations + More), More bottom sheet with drag handle / backdrop / close button / scrollable body / focus trap / focus restore. Desktop shell: collapsible brand-blue sidebar (state remembered in `localStorage`), top bar with breadcrumbs, global search, notification bell, user menu; content max-width 1280px.

## 4. Execution order

1. **Phase 0 Discovery** — inventory, checklist, baseline tests, old-UI screenshots, plan (this document).
2. **Phase 1 Design system** — `tokens.css`, dark mode, palette page `/v2/dev/palette`, contrast checks, screenshot.
3. **Phase 2 Base & components** — `app.css` base layer, icon sprite, component macros, `/v2/dev/components`, screenshots at both widths.
4. **Phase 3 App shell** — new `layouts/base.njk`, mobile app bar/bottom nav/More sheet, desktop sidebar/top bar/search/notifications/user menu, global search + notifications JS, focus trap, theme toggle; widths 360/375/390/768/1024/1280 verified.
5. **Phase 4 Pages** in the requested order: auth/public → dashboards for every role → list pages → detail pages → forms → modals → print styles → error/empty states. Commit per page group; update CHECKLIST after every page.
6. **Phase 5 Installable app** — manifest, icons, service worker (app shell + static only), install prompt sheet/banner (dismiss stored in localStorage).
7. **Phase 6 Testing** — Vitest baseline, Playwright page/role/viewport tests for the new frontend, manual accessibility & keyboard passes, form tests, hex-color audit, checklist parity audit.
8. **Phase 7 Switch & report** — set `DEFAULT_FRONTEND = 'v2'`, snapshot legacy frontend to `archive/frontend-v1/`, write `MORNING_REPORT.md`. Do not push or merge.

## 5. Known risks / constraints

- 145 templates exist; parity requires every form/action to keep exact `name`, `action`, `method`, and `enctype` attributes. Each page is rewritten against its old template + route context.
- Existing E2E specs assert the old visual design (old selectors/colours); they are part of the baseline and will be updated only where they assert superseded look, with every change recorded in `ISSUES.md`.
- 2FA-enabled roles need a TOTP step for automated login (handled by the capture/test helpers).
- Windows filesystem line endings: keep LF in new files.
