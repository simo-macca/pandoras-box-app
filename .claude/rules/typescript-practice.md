---
paths:
  - 'package.json'
  - 'tsconfig*.json'
  - 'eslint.config.js'
  - 'vite.config.ts'
  - '.github/dependabot.yml'
---

# TypeScript Tooling Workflow

- **Dependencies**: Add them with `npm install` (`-D` for tools) and commit `package-lock.json` with `package.json`. `vitest` and `@vitest/coverage-v8` must have the same version.
- **Security fixes**: `npm audit fix` without `--force`; judge the app itself with `npm audit --omit=dev`.
- **Major upgrades**: One package family per branch, after reading its migration guide and checking the `peerDependencies` of the tools that depend on it.
- **Dependabot**: `.github/dependabot.yml` holds TypeScript below 6.1.0 and `@types/node` on the oldest supported Node.js major. When typescript-eslint supports a newer TypeScript, or `engines` changes, update those entries too.
- **Stricter settings**: Measure first (run the setting read-only and count the findings in app code and tests), then decide. Record the numbers in `.claude/context/decisions.md`.
- **Compiler options**: Shared ones go in `tsconfig.base.json`, app-only ones in `tsconfig.app.json`. The `@/` alias is in `tsconfig.base.json` and `vite.config.ts`; change both.
- **Personal guide**: If `personal/typescript-practices/` exists in this clone, a change that adopts or drops a practice it describes also updates its topic file and the item in `07-what-to-change.md`.
