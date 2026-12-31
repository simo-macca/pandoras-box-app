# Decisions Log

Newest first. One entry per significant change or decision.

## 2026-12-31: npm overrides for the glob and katex alerts (Claude)

- The user asked to settle every open Dependabot alert. `overrides` in `package.json` now give `workbox-build` `glob` `^15.0.20` (was `^14.0.6`, four alerts) and `micromark-extension-math` `katex` `^0.18.2` (was 0.16.47, one alert). Both are development tools only.
- The parent packages, at their latest versions, still ask for `glob` `^11.0.1` and `katex` `^0.16.0`; npm's own suggestion was to downgrade `vite-plugin-pwa` and `markdownlint-cli2`. Remove an override once its parent package accepts a fixed version.

## 2026-12-22: Dependabot runs monthly, not weekly (user)

- `interval: monthly` for npm and GitHub Actions (first day of the month); reason not given. Replaces the weekly rhythm of [Dependabot version updates](#2026-12-22-dependabot-version-updates-user); the groups and held-back versions stay. Security updates still come at once.

## 2026-12-22: Node.js minimum follows jsdom (user)

- `engines` is `^22.22.2 || ^24.15.0 || >=26.0.0`, the range jsdom 31 supports; the old `>=22.12` was too low for jsdom and lint-staged (22.22.1). CI, Netlify and `.nvmrc` stay on Node 24.

## 2026-12-22: Dependabot version updates (user)

_Weekly rhythm replaced on 2026-12-22 by [Dependabot runs monthly, not weekly](#2026-12-22-dependabot-runs-monthly-not-weekly-user)._

- Weekly, for npm and GitHub Actions; only security updates were on before. Minor and patch updates come in one pull request; major versions of React, Vite, Vitest, ESLint and Tailwind CSS are grouped per family, any other major comes alone (Claude).
- Held back: TypeScript from 6.1.0 (typescript-eslint 8) and major versions of `@types/node` (follows the oldest supported Node.js).

## 2026-12-22: release tag before or after the merge (user)

- The tag may go on the release commit or on the merge commit in `main`; both are fine.

## 2026-12-22: TypeScript 6.0 (user)

- From 5.9, with no code or configuration changes. Pinned to `~6.0.3`: typescript-eslint 8 supports versions below 6.1.0, so TypeScript 7 waits for it.

## 2026-12-22: Vite 8 (user)

- Vite 6 → 8 (7 tested on the way) with `@vitejs/plugin-react` 6. The build is made by Rolldown, so the vendor chunks use `build.rolldownOptions.output.codeSplitting` instead of `manualChunks`; the chunk split stays the same, plus a 0.6 kB runtime file.
- `esbuild` is no longer installed, so it left `allowScripts`.
- Vite 8 removes licence comments from minified code, so `build.license` publishes them as `third-party-licenses.md` (Claude).
- Vite's default targets rise to Chrome / Edge 111, Firefox 114, Safari 16.4; Tailwind CSS 4 already needed Chrome 111, Safari 16.4 and Firefox 128.

## 2026-12-22: React 19 (user)

- `react` and `react-dom` 19.3, `@types/react*` 19, from 18.3; no code changes. `React.FC` stays the component convention.

## 2026-12-22: no state set in effects (user)

- `react-hooks/set-state-in-effect` is on. The game-over flags are set by `withGameOverRule()` inside every state change; the dialogs with their own state (calculator, setup, Seppuku, settings) mount only while open. The calculator still opens on the last selected player.
- An open dialog starts again only when the data it was opened with changes. Before, using the undo toast cleared the input of an open calculator or setup dialog, and any re-render cleared the choices of a Seppuku entry being edited.

## 2026-12-22: strict index checks for app code only (user)

- `noUncheckedIndexedAccess` in `tsconfig.app.json`; tests use `tsconfig.test.json` without it (187 findings against 12 in app code). `type-check` is `tsc -b`, because `tsc --noEmit` on the referencing `tsconfig.json` checks nothing.

## 2026-12-22: coverage as a report, not a gate (user)

- `npm run test:coverage` (`@vitest/coverage-v8`), no minimum, not part of `validate`. First run: 68.5 % of statements; `src/components/layout/`, `App.tsx` and `GameOverModal` had no tests.

## 2026-12-22: type-aware linting (user)

- ESLint uses `recommendedTypeChecked` with `projectService`; `no-explicit-any` is on again. Two rules are off in `__tests__/`: `no-unnecessary-type-assertion` (102 existing `!`) and `no-unsafe-assignment` (Vitest matchers are typed `any`).

## 2026-12-21: README as a short front page (docs-refresh skill)

- `README.md` holds what the app does, a quick start, the main commands and the docs index; feature details, the full script list and the project structure live only in `docs/`. The rule is in `.claude/rules/docs.md`.
- `personal/` is git-ignored (user) and holds the TypeScript practice guide.

## 2026-12-21: one npm task for all CI checks (user)

- `npm run validate:full` (`validate`, then `build`) is the single check step in `.github/workflows/ci.yml`; CI no longer keeps its own list; it lives in `package.json`. Trade-off accepted: CI shows one step, and the failing script is found in its log.
- `npm run fix` runs ESLint, markdownlint and Prettier in write mode; same restrictions as the other formatters.
- `.claude/launch.json` also has a `preview` configuration (port 4173); it serves `dist/`, so run `npm run build` first.

## 2026-11-25: Release skill

- Release steps captured in `.claude/skills/release/SKILL.md` (manual `/release` only), following the existing `chore(release): X.Y.Z` + annotated `vX.Y.Z` tag pattern.

## 2026-11-25: Agent instructions moved to Claude Code layout

- `AGENTS.md` → `CLAUDE.md`; `.agents/rules/` → `.claude/rules/` (`paths:` frontmatter); architecture map → `.claude/context/overview.md`.
- General workflow rules (branches, commits, pushing, formatters, imports, UI) now live in the global `~/.claude/CLAUDE.md`.
- Pinned versions and the full script list replaced by a pointer to `package.json`.
- Tests now use `@/` for the module under test too; existing tests with `../` stay until edited.
- `AGENTS.md` kept as a one-line pointer for other AI tools. Originals backed up in `~/dev/agent-config-backup-2026-11-25/`.
- CHANGELOG `[Unreleased]` entry added for the move.
