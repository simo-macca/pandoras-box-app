# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Changed

- Dependabot opens monthly pull requests for npm packages and GitHub Actions (`.github/dependabot.yml`).
- Agent release workflow: the tag can be created before or after the merge into `main`.
- Dependencies: jsdom 31, `@testing-library/jest-dom` 8 and minor or patch updates of eight more packages, including lucide-react (the vibration icon has slightly rounder corners).
- Minimum Node.js version raised from 22.12 to 22.22.2 (24.15 on Node 24), as jsdom requires. CI and Netlify stay on Node 24.

### Security

- Development dependencies: `minimatch` 11.0.31, and npm `overrides` entries for `glob` 15 (`workbox-build`) and `katex` 0.18 (`micromark-extension-math`), clear six Dependabot alerts (four medium, two low). The app's own dependencies had none.

## [1.4.0] – 2026-12-22

### Changed

- Agent instructions moved to the Claude Code layout: `AGENTS.md` → `CLAUDE.md`, `.agents/rules/` → `.claude/rules/` (path-scoped via `paths:`), and the architecture map → `.claude/context/overview.md`, next to a new decisions log (`.claude/context/decisions.md`). `AGENTS.md` now only points other AI tools to these files.
- Agent test rule: tests import the module under test via the `@/` alias as well.
- `.gitignore` ignores the personal Claude Code files (`.claude/settings.local.json`, `CLAUDE.local.md`).
- Agent release workflow as a Claude Code skill (`.claude/skills/release/SKILL.md`): CHANGELOG version section, `package.json` bump, `chore(release)` commit and `vX.Y.Z` tag.
- New scripts `npm run validate:full` (all checks plus the build) and `npm run fix` (all auto-fixers); CI runs `validate:full` as one step instead of its own list of checks.
- `README.md` is a short front page; details that were only there moved to `docs/`. Fixed a broken link and outdated file lists, import rule and release steps in `docs/`.
- `.gitignore` ignores `personal/` (personal notes and guides).
- Event entries (Identity Theft, Seppuku, late joiner) have exact types, and their details are validated when a saved match, a backup or an undo snapshot is loaded. ESLint rejects `any`.
- ESLint uses type information (`recommendedTypeChecked`), which also finds forgotten promises and unchecked parsed JSON.
- `npm run test:coverage` reports how much of `src/` the tests cover (`@vitest/coverage-v8`, no minimum); Vitest 5.1.2.
- App code is checked with `noUncheckedIndexedAccess`; `tsconfig.json` is split into an app and a test project, and `npm run type-check` runs `tsc -b`.
- Dialogs and the game-over rule no longer set state in effects (ESLint `set-state-in-effect` is on).
- React 19 (from 18.3), with its type packages; no code changes were needed.
- Vite 8 (from 6) with `@vitejs/plugin-react` 6. The build writes the licences of the bundled libraries to `third-party-licenses.md`, because the bundle no longer contains them. The browsers needed stay the same (set by Tailwind CSS 4).
- TypeScript 6.0 (from 5.9); no code or configuration changes were needed.
- Agent rules for TypeScript code and tooling (`.claude/rules/typescript.md`, `typescript-practice.md`).

### Fixed

- Screen-reader labels and hover hints of the card counters, info buttons, Seppuku choices and player setup are translated in all four languages; some were always in English. The colour and remove buttons in the setup have labels, not only hover hints.
- The remaining English texts are translated: the points unit everywhere, the player setup, the calculator's special-card hint, the legal page, and the event descriptions in the round history (also for matches already saved). Default player names stay “Player 1”, “Player 2” and so on.
- Legal page and `LICENSE`: the publisher is Rulefactory AG, not GmbH.
- German texts use the Swiss spelling (“ss”) everywhere.
- Seppuku dialog: editing an entry no longer loses unsaved choices when the app renders again in the background.
- Development dependencies: `npm audit fix` clears three advisories in `cross-spawn` (one critical, two high), a moderate one in `terser` and a low one in `minimatch`. The app's own dependencies had none. Four low-severity findings remain (`katex`, through `markdownlint-cli2`).

## [1.3.0] – 2026-11-16

### Changed

- **New UI design** across phones, tablets and desktops: a shared design system in `src/index.css` (tokens plus reusable classes such as `card`, `btn-*`, `segmented`, `option`, `input`, `modal-*`, `callout-*`), dark mode tinted to the brand navy, and consistent spacing, radii and typography.
- Header with the match status and, from `lg` up, the main tabs; a bottom tab bar on phones and tablets with safe-area padding.
- Dialogs share one `Modal` component: a bottom sheet on phones, a centred card on larger screens, with a sticky footer for the main action.
- Scoreboard: compact match summary, player cards with colour avatar, rank and status badges, Score Round as the full-width primary action on phones.
- Round calculator: switch rows for Round Winner and Doomsday, shared stepper buttons, special cards show their point value instead of decorative icons.
- Icons reviewed for meaning: rule cards use a layered-cards icon, Identity Theft a swap icon; flag emoji replaced by language codes.
- Round history: the stripe on each round takes the winner's colour; with several winners it is split into one segment per winner, and rounds without a winner stay neutral.
- Event entries in the round history (Seppuku, Identity Theft, late joiner) use a neutral hatched stripe and neutral badges, so they can't be confused with a player's colour; the leader's card no longer has a gold frame (the crown and #1 pill mark the leader).
- Player cards show the rank as a padded `#1`, `#2` … pill; the leader keeps a crown on the avatar.
- Match summary on phones: the danger zone gets its own full-width row with the number of players at risk and their names.
- Info boxes open on hover and stay open after a click (with a close button) until closed, clicked outside or Escape.
- Long card descriptions in the dictionary are clamped to three lines with a **See more / See less** toggle.
- Info boxes on the scoreboard open below the icon with normal (not uppercase) text; the stat label no longer clips them.
- **See more / See less** also on the active rule card banner (Standings) and on the Rule Cards tab.
- Footer on phones and tablets: links centred on top, the notice below, clear of the back-to-top button.
- Supercharge 1ST / 2ND timing badges in the rules guide have proper padding.
- Round-limit options: "Unlimited" has its own row so long translations fit.
- New brand artwork: app icons, favicon and the social preview image (`og-image.png`) now show a hand of Frantic-coloured cards fanning out of Pandora's box, replacing the old artwork that still advertised a d20 dice roller. A maskable PWA icon (`icon-maskable-512.png`) was added for Android home screens; SVG sources live in `public/` (`icon.svg`, `favicon.svg`, `og-image.svg`).

### Added

- GitHub link in the header and footer to the public repository (issues and contributions welcome).
- Floating back-to-top button.

### Fixed

- Rule cards can no longer be activated while the random draw is still shuffling.
- Score Round actions, the number-card steppers and dialog footers no longer overflow on phones; the redundant Cancel button is hidden on phones (the header close button does the same).
- Player cards, the game-over dialog and the history no longer show hard-coded English text (`DANGER`, `safety buffer`, `Limit reached!`, `Threshold`, `1st/2nd`); new keys exist in all four languages.
- `npm install` no longer warns about the deprecated `glob@11`: `workbox-build` (via `vite-plugin-pwa`) is pinned to `glob@^14` with an npm `overrides` entry until Workbox updates it. The generated service worker precaches the same files.
- `markdownlint-cli2` 0.24.1 fixes a high-severity advisory in its `re2js` dependency.
- CI uses `actions/checkout@v7` and `actions/setup-node@v7`, which run on Node 24 (GitHub is retiring Node 20 for actions). The GitHub Pages example in `docs/DEPLOYMENT.md` uses the current action versions too.
- Builds move to **Node 24 LTS**: CI, Netlify (`NODE_VERSION`) and a new `.nvmrc`. Node 22.12+ is still supported (`engines`).

## [1.2.1] – 2026-11-12

### Changed

- localStorage keys are named after the app version (`frantic_game_state_v1.2.0`, `frantic_lang_v1.2.0`) instead of `…_v2`. Saved matches and the language are migrated automatically from any older key, which is then removed.
- Exported backups record the app version (`"version": "1.2.0"`) instead of the fixed `2`.

## [1.2.0] – 2026-11-12

### Fixed — rules accuracy

- **Doomsday** (p. 13) no longer ignores the free adjustment, so a player protected by _Lucky Bastard_ (p. 10) can cancel the 50 points.
- **Several winners** can be marked in the same round (_Nice Try_ p. 10, _Parasite_ p. 15).
- **Several rule cards** can be active per round (p. 21); the drawer only draws cards that are not active yet, and the scoreboard and history show all of them.
- **Unique cards** (Curse, The End, Fuck You, Mimicry) are capped at one per hand: each exists once in the game (p. 22).
- **Time Bomb** (p. 17): the −10 bonus is offered only to winners and +10 only to the others.
- **Danger Zone** help text said "within 20 points of the limit"; it now describes the 80 % house rule. The round limit is labelled as a house rule.
- The Italian rules summary called the points "negative"; the app subtitle said "Official" in every language.

### Fixed — bugs

- Undo ignores snapshots that fail validation instead of restoring them unchecked.
- The game-over dialog shows the stored winner instead of the current first row.
- CODEOWNERS moved from `.github/workflows/` (ignored by GitHub) to `.github/` with a `*` pattern.
- Rounds without a Time Bomb value no longer show the bomb icon in the history.
- The rule card shuffle timer is cleared when the tab closes.
- Translation keys that existed only as hard-coded English fallbacks (table events, Time Bomb labels, event scopes, dictionary texts) are now translated in all languages.
- The web manifest no longer advertises a "d20 event roller".
- **Mobile**: the Score Round button was pushed off-screen by the standings toolbar; the calculator's card labels, title, number grid (at 320 px) and free adjustment field no longer overflow or get cut off.
- The version in Settings was hard-coded as "v2.0"; it now comes from `package.json`.

### Changed — code structure

- Translations split into `src/data/translations/` (one file per language); every key is required.
- Card data split into `src/data/cards/` and `src/data/events/`; points reference `CARD_POINTS`.
- Pure event logic in `src/utils/events.ts`; game-over detection in `getGameOverUpdate()`.
- Calculator state in the new `useHandScores` hook; large components (calculator, rules guide, history, setup, dictionary, Seppuku, rule card drawer) split into smaller ones.
- Folders renamed: `components/rulecards` → `components/rule-cards`, `components/rules` → `components/card-dictionary`; `powerCardsData.ts` → `powerCards.ts`, `ruleCardsData.ts` → `ruleCards.ts`, `rulesConstants.ts` → `rulebookLinks.ts`.
- Removed the unused Tailwind JS config, unused types and backward-compatibility aliases.

### Added — tooling

- Markdown linting with markdownlint-cli2 (Prettier-compatible style): `npm run lint:md` in `validate` and CI, `npm run format:md` to autofix, and automatic fixes on staged `.md` files.
- Agent rules for Markdown files (`.agents/rules/docs.md`); `AGENTS.md` documents the pre-commit hook and the scoring rules added in this release.

## [1.1.0] – 2026-11-11

### Fixed — rules accuracy

- **Power-card timings**: _Recycling_ is now **2ND** and _Special Charge_ **1ST**, as printed in the official rulebook (pp. 19–20, all four languages). Descriptions and tests updated.
- **End of the game**: the match now ends when a player **exceeds** the point limit (rulebook p. 5). Landing exactly on the limit no longer ends the game.
- **Seppuku**: renamed from "Seppuku T" — the "T" in the rulebook marks the Troublemaker add-on, not part of the card name.
- **Rule cards**: replaced 13 invented rule cards with the **15 official Pandora's Box rule cards** and Rulefactory's wording in EN/DE/IT/FR (source: Rulefactory digital rulebook). Removed made-up flavour quotes.
- **Card names**: German, Italian and French names were invented (e.g. "Weltuntergang", "Maledizione", "Spezialladung"). The official rulebooks print **English names in every language**; all 99 cards now use them, including inside descriptions, tips, labels and the rules guide. Removed corner symbols from names ("All Draw One (+1)" → "All Draw One").
- **Double Special** rule card is now applied by the round calculator (all special cards count double), with a notice in the dialog.
- **Skip tip** no longer refers to a "Last Card" announcement, which does not exist in Frantic.
- Game-limit help text in all languages now says "exceeds" instead of "reaches or exceeds".

### Fixed — bugs

- Deleting a round now re-anchors later event entries (Identity Theft, Seppuku, late joiners) to the correct round number.
- Editing a round can no longer pick up an event entry with the same round number.
- The danger-zone marker on player cards now sits at 80 % of the limit, matching the danger-zone logic (it was drawn at "limit − 20").
- The modal fade-in animation was never applied (`animate-fade-in` was undefined).
- Light-mode users no longer see a dark flash on load; the theme is applied before first paint.
- Selecting 137 points with 5–8 players is now labelled _medium_, not _short_.
- Blank player names are replaced with "Player N" on save.
- Progress percentage can no longer go negative with negative totals.

### Added

- **Offline PWA**: service worker (via `vite-plugin-pwa`) precaches the app and all rulebook PDFs; the app is installable and works without a connection.
- **State validation**: `sanitizeGameState()` validates saved state, imported backups and undo snapshots; corrupted data no longer crashes the app.
- **Accessibility**: all dialogs close with Esc, lock background scroll and expose `role="dialog"` / `aria-modal`; icon buttons have translated labels; `prefers-reduced-motion` is respected; pinch-zoom is no longer disabled.
- **Translations** for previously hard-coded English strings (theme toggle, danger zone, score-limit presets, round-limit field, close/clear buttons).
- **Hosting flexibility**: configurable base path (`BASE_PATH`) for GitHub Pages; absolute Open Graph / canonical URLs injected at build time (`VITE_SITE_URL`, or Netlify's `URL`).
- GitHub Actions CI, `npm run validate`, MIT `LICENSE` (code only), `CHANGELOG.md`, Netlify cache and security headers.
- 18 new regression tests (170 in total), including official names, the rule-card list and Double Special scoring.

### Changed

- Rulebook PDFs moved from `rules/` to `public/rules/`; the custom Vite plugin that served and copied them was removed.
- SEO metadata: removed claims about a "d20 dice roller" that the app does not have; removed non-standard meta tags; corrected structured data.
- Web manifest uses relative URLs and separate icon purposes.
- `package.json`: description, license, repository, `engines` (Node ≥ 22.12).
- Documentation rewritten for accuracy (README and all files in `docs/`).

### Removed

- Unused code: `D20DiceRoller`, `RulesSummary`, `SearchBar`, `ScoreLimitPresets`, `faqData`, legacy types.
- Unused dependencies `clsx` and `tailwind-merge`.
- `tsconfig.tsbuildinfo` from version control.

### Known issue

- _The End is nigh_ (end-game scoring that depends on all players) must be entered with the free adjustment.

## [1.0.0]

- Initial release.
