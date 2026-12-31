# Contributing

Thank you for helping improve the app! This guide covers the workflow, coding standards and the most common changes.

---

## Table of Contents

- [Workflow](#workflow)
- [Coding Standards](#coding-standards)
- [How-To Guides](#how-to-guides)
  - [1. Adding or Updating Cards, Events or Rule Cards](#1-adding-or-updating-cards-events-or-rule-cards)
  - [2. Adding or Changing Translations](#2-adding-or-changing-translations)
  - [3. Changing Scoring Rules](#3-changing-scoring-rules)
  - [4. Creating UI Components](#4-creating-ui-components)
  - [5. Writing Tests](#5-writing-tests)
- [Before You Open a Pull Request](#before-you-open-a-pull-request)

---

## Workflow

1. **Fork** the repository and clone your fork:
   ```bash
   git clone https://github.com/<your-username>/pandoras-box-app.git
   cd pandoras-box-app
   npm ci
   git checkout -b feat/short-description
   ```
2. **Develop** with tests for every behaviour change.
3. **Verify** with `npm run validate:full`, the same command CI runs.
4. **Commit** using [Conventional Commits](https://www.conventionalcommits.org/), e.g. `fix(scoring): …`, `feat(events): …`, `docs: …`.
5. **Open a pull request** against `main` describing the problem, the change and how you tested it. CI must be green.

---

## Coding Standards

- **TypeScript** — strict mode; type function signatures and hook return values; no `any` (ESLint rejects it). In app code an index or key lookup may be `undefined` (`noUncheckedIndexedAccess`): handle that case instead of adding `!`. Shared models live in [`src/types/`](../src/types/).
- **Pure domain logic** — scoring belongs in [`src/utils/scoring.ts`](../src/utils/scoring.ts), standings and the game-over rule in [`src/utils/stats.ts`](../src/utils/stats.ts), score-changing events in [`src/utils/events.ts`](../src/utils/events.ts) — all without React imports.
- **Rules fidelity** — any rule value must be backed by the official rulebook. Cite the page in a comment or test name. Mark non-official behaviour as a _house rule_ in the UI and in [GAME_RULES.md](GAME_RULES.md#app-specific-house-rules).
- **Untrusted data** — anything read from storage or files goes through `sanitizeGameState()`.
- **Localisation** — no hard-coded user-facing text in components and no `|| 'English fallback'`; add keys to [`src/data/translations/`](../src/data/translations/) in all four languages.
- **Accessibility** — buttons need accessible names (`aria-label` for icon-only buttons); dialogs use `useModalA11y` plus `role="dialog"` / `aria-modal="true"`.
- **Imports** — use the `@/` alias (it points to `src/`) for anything outside the current folder: `import { calculateHandPoints } from '@/utils/scoring'`. Keep `./` for files in the same folder. Tests use `@/` for the module under test too; the existing tests still import it with `../` (ESLint allows that one level in `__tests__/`) and are switched when edited. ESLint rejects any other `../` import. The alias is defined in both `tsconfig.base.json` (`paths`) and `vite.config.ts` (`resolve.alias`); keep them in sync.
- **Asset URLs** — build them from `import.meta.env.BASE_URL`, never as hard-coded `/…` paths.
- **Formatting** — Prettier with `prettier-plugin-tailwindcss` (class sorting). ESLint enforces type-aware TypeScript rules (e.g. no forgotten promises) and the React Hooks rules.
- **Links in docs** — relative paths only (`../src/...`), no machine-specific paths; anchors must match a heading. `npm run lint:md` checks Markdown and `npm run format:md` fixes it.

---

## How-To Guides

### 1. Adding or Updating Cards, Events or Rule Cards

| Dataset       | File                                                                                               | Type (in [`src/types/rules.ts`](../src/types/rules.ts)) |
| :------------ | :------------------------------------------------------------------------------------------------- | :------------------------------------------------------ |
| Special cards | [`src/data/cards/`](../src/data/cards/) (`colouredSpecials`, `openWishSpecials`, `uniqueSpecials`) | `CardItem`                                              |
| Event cards   | [`src/data/events/`](../src/data/events/) (`base`, `troublemaker`, `supercharge`, `pandorasBox`)   | `EventItem`                                             |
| Power cards   | [`src/data/powerCards.ts`](../src/data/powerCards.ts)                                              | `PowerCardItem`                                         |
| Rule cards    | [`src/data/ruleCards.ts`](../src/data/ruleCards.ts)                                                | `RuleCardItem`                                          |
| Rules summary | [`src/data/rulesGuideContent.ts`](../src/data/rulesGuideContent.ts)                                | `LocalizedMap` per string                               |

Example `CardItem`:

```ts
{
  id: 'card-identifier',
  // Card names are printed in English in every edition: keep them identical.
  name: { en: 'Card Name', de: 'Card Name', it: 'Card Name', fr: 'Card Name' },
  points: CARD_POINTS.SPECIAL, // from @/utils/scoring, never a literal
  category: 'special',          // 'special' | 'unique' | 'power' | 'number'
  subCategory: '1-colour',
  description: { en: '…', de: '…', it: '…', fr: '…' },
  tip: { en: '…', de: '…', it: '…', fr: '…' },
}
```

All four languages are required; `gameData.test.ts` fails otherwise. Names must be the official English card name in every language (`officialNames.test.ts` enforces this); only descriptions and tips are translated, and they should refer to other cards by their English names. If you change counts (e.g. the number of events), update the integrity tests and the docs.

### 2. Adding or Changing Translations

UI strings live in [`src/data/translations/`](../src/data/translations/): `types.ts` declares the `TranslationStrings` interface, grouped by area (`common`, `nav`, `tabs`, `setup`, `scoreboard`, `scoring`, `rulecards`, `rules`, `settings`, `events`), and `en.ts`, `de.ts`, `it.ts`, `fr.ts` implement it:

1. add the key to the right group in `types.ts` (keys are required, never optional):
   ```ts
   export interface TranslationStrings {
     // …
     common: {
       // …
       newLabel: string;
     };
   }
   ```
2. add the value to `en.ts`, `de.ts`, `it.ts` and `fr.ts`;
3. use it in a component: `TRANSLATIONS[language].common.newLabel`.

TypeScript reports any language that is missing the key.

### 3. Changing Scoring Rules

1. Update `calculateHandPoints()` or `CARD_POINTS` in [`src/utils/scoring.ts`](../src/utils/scoring.ts). Results may be negative (Time Bomb, Seppuku, free adjustments).
2. If you add a new input, extend `HandScore` in [`src/types/game.ts`](../src/types/game.ts) and, if needed, `sanitizeGameState()` in [`src/utils/storage.ts`](../src/utils/storage.ts).
3. Add the control in [`SpecialCounters.tsx`](../src/components/scoring/SpecialCounters.tsx) or [`ScoringModifiers.tsx`](../src/components/scoring/ScoringModifiers.tsx), add any table-wide behaviour to [`useHandScores`](../src/hooks/useHandScores.ts) and wire it in [`HandCalculatorModal.tsx`](../src/components/scoring/HandCalculatorModal.tsx).
4. Add cases to [`scoring.test.ts`](../src/utils/__tests__/scoring.test.ts).

The end-of-game condition is `isOverScoreLimit()` in [`stats.ts`](../src/utils/stats.ts) (official rule: the limit must be **exceeded**).

### 4. Creating UI Components

- Shared widgets go in `src/components/common/`; feature components in their folder (`scoring/`, `scoreboard/`, `rule-cards/`, `card-dictionary/`, `setup/`, `layout/`, `events/`).
- Keep files small: when a component grows past ~250 lines, move state into a hook and repeated markup into a sub-component in the same folder.
- Declare `export const Name: React.FC<NameProps> = (…) => …` with the props interface at the top.
- Accept `language: Language` and read strings from `TRANSLATIONS[language]`.
- Check both light and dark themes and a narrow mobile viewport.

### 5. Writing Tests

- Place tests in a `__tests__/` folder next to the code (`*.test.ts` / `*.test.tsx`).
- Use React Testing Library with `userEvent.setup()`; prefer accessible queries (`getByRole`, `getByLabelText`, `getByText`).
- Mock callbacks with `vi.fn()`; build typed fixtures from `src/types/game.ts`.
- `src/test/setup.ts` clears the DOM and `localStorage` after each test.

---

## Before You Open a Pull Request

```bash
npm run validate:full   # type-check, lint, Markdown lint, format check, tests, build
```

The pre-commit hook runs lint-staged, the type-check and the tests automatically; CI runs `npm run validate:full`.

Dependabot ([`.github/dependabot.yml`](../.github/dependabot.yml)) opens monthly pull requests for the packages in `package.json` and the GitHub Actions: minor and patch updates together, major versions separately, one pull request per package family. The maintainer merges one when its CI passes, after reading the migration guide for a major version. Indirect packages in `package-lock.json` only get security updates; `npm update` refreshes them by hand. The `overrides` in `package.json` force a fixed version of an indirect package that its parent package does not accept yet; raise or remove them by hand.

---

## Related Documentation

- [Setup & Local Development](SETUP.md)
- [Architecture](ARCHITECTURE.md)
- [Game Rules Reference](GAME_RULES.md)
- [Deployment](DEPLOYMENT.md)
