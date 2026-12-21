---
paths:
  - 'src/**/*.ts'
  - 'src/**/*.tsx'
---

# TypeScript Guidelines

- **No `any`**: ESLint rejects it. Data from outside (storage, files, `JSON.parse`) starts as `unknown` and is narrowed with checks, as `sanitizeEventMetadata()` in `src/utils/storage.ts` does; a cast alone proves nothing.
- **Exact unions**: List the allowed values (`RoundEventType`, `SeppukuOutcome`). Never widen a union with `| string`: it cancels the named values. A new event type or Seppuku outcome also goes into `VALID_EVENT_TYPES` or `VALID_OUTCOMES` in `storage.ts`, or it is dropped on load.
- **New stored fields**: Handle every field added to `RoundEntry`, `GameState` or `GameConfig` in `sanitizeGameState()`: it drops `GameState` and `GameConfig` fields it does not list, and passes other `RoundEntry` fields through unchecked. Matches saved by older versions lack the field, so make it optional or give it a default; add a case to `sanitizeGameState.test.ts`.
- **Index lookups**: In app code `list[0]` and `record[key]` may be `undefined` (`noUncheckedIndexedAccess`). Handle the missing case with a guard or `??`, not with `!`.
- **Promises**: Await them, handle the rejection, or mark a deliberate fire-and-forget with `void` (as for `confetti()`).
- **ESLint findings**: Fix the cause. A disabled rule needs a comment with the reason next to it.
