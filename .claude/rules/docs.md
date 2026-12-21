---
paths:
  - '**/*.md'
---

# Markdown & Documentation Guidelines

- **Tooling**: Prettier formats Markdown (spacing, lists, tables); markdownlint-cli2 checks structure (`.markdownlint-cli2.jsonc`, Prettier-compatible style). Check with `npm run lint:md` and `npm run format:check`; autofix (`npm run format:md`) only as the global formatter rule allows.
- **Links**: Use relative paths (`../src/...`, `docs/FEATURES.md`); every `#anchor` must match an existing heading (MD051).
- **Structure**: One `#` title per file, no skipped heading levels, fenced code blocks with a language (`bash`, `ts`, `text`).
- **README**: `README.md` is the short front page and docs index; detail goes to the matching page in `docs/`.
- **Sync**: When behaviour changes, update the matching doc: rules in `docs/GAME_RULES.md` (with page numbers), user flows in `docs/FEATURES.md`, structure in `docs/ARCHITECTURE.md` and `.claude/context/overview.md`, scripts in `docs/SETUP.md` and `CLAUDE.md`, and add an `[Unreleased]` entry to `CHANGELOG.md`.
- **Rules Language**: Quote the rulebook only briefly and paraphrase; label non-official behaviour as a _house rule_.
