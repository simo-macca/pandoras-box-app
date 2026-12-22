# Frantic: Pandora's Box – Companion App

[![CI](https://github.com/simo-macca/pandoras-box-app/actions/workflows/ci.yml/badge.svg)](https://github.com/simo-macca/pandoras-box-app/actions/workflows/ci.yml)
[![React](https://img.shields.io/badge/React-19-61dafb.svg?style=flat&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6.svg?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff.svg?style=flat&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8.svg?style=flat&logo=tailwindcss)](https://tailwindcss.com/)
[![PWA](https://img.shields.io/badge/PWA-offline_ready-5a0fc8.svg?style=flat)](docs/FEATURES.md#11-offline-use-persistence-backup--restore)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

An unofficial, offline-first web companion and **score calculator for the card game [Frantic](https://rulefactory.ch/)** and its add-ons **Pandora's Box**, **Troublemaker** and **Supercharge**, all created by **Rulefactory**.

The app replaces pen-and-paper scoring at the table: it calculates every player's hand points at the end of a round, keeps a live leaderboard, handles the score-changing events (Doomsday, Time Bomb, Identity Theft, Seppuku), helps you draw Pandora's Box rule cards, and puts a searchable, multilingual card dictionary and the official rulebooks in your pocket — all without an account, a backend, or an internet connection once installed.

> [!NOTE]
> This is a fan project. It is not affiliated with, endorsed by, or sponsored by Rulefactory. See [Disclaimer & Credits](#disclaimer--credits).

---

## What It Does

- **Scores a round** from the cards left in each hand, including Doomsday, Time Bomb and free adjustments; several players can win the same round.
- **Keeps the standings**: the lowest total leads, and the match ends as soon as someone **exceeds** the point limit, as the official rules prescribe.
- **Handles the events that change scores**: _Identity Theft_ and _Seppuku_.
- **Draws rule cards** from the 15 official Pandora's Box cards, one or more per round.
- **Looks up cards**: a searchable dictionary in English, German, Italian and French, plus the official rulebooks as PDFs.
- **Forgives mistakes**: undo score and setup changes, edit or delete past rounds, change players and limits mid-game.
- **Stays private and offline**: an installable web app that keeps all data in your browser, with JSON export and import.

Every feature, with a walkthrough: [Features & Player Guide](docs/FEATURES.md). Point values and rulebook pages: [Game Rules Reference](docs/GAME_RULES.md).

---

## At the Table

1. Tap **Players** to set up 2–8 players and the point limit.
2. _(Pandora's Box)_ Open **Rule Cards**, draw one or more cards and activate them for the round.
3. Play the round with your physical cards.
4. Tap **Score Round**, mark the round winner(s) and enter the cards left in everyone else's hand.
5. When someone exceeds the limit, the player with the lowest score wins.

---

## Development

Requires **Node.js 22.22.2+, 24.15+ or 26+**; Node 24 LTS is recommended and used by CI and Netlify (`.nvmrc`).

```bash
git clone https://github.com/simo-macca/pandoras-box-app.git
cd pandoras-box-app
npm ci
npm run dev        # http://localhost:5173
```

| Command                 | Action                                                        |
| :---------------------- | :------------------------------------------------------------ |
| `npm run dev`           | Start the dev server with hot reload.                         |
| `npm run test`          | Run the test suite once.                                      |
| `npm run validate:full` | Run every check and the production build, exactly as CI does. |
| `npm run build`         | Type-check and build the static site into `dist/`.            |

All scripts are listed in [Setup & Local Development](docs/SETUP.md#available-scripts). The app is a client-only React and TypeScript application without a backend; scoring lives in pure functions under `src/utils/`, separate from the UI. See [Architecture](docs/ARCHITECTURE.md).

---

## Documentation

| Document                                        | Contents                                                                         |
| :---------------------------------------------- | :------------------------------------------------------------------------------- |
| **[Features & Player Guide](docs/FEATURES.md)** | Game-night quick start and a walkthrough of every feature.                       |
| **[Game Rules Reference](docs/GAME_RULES.md)**  | Scoring rules, point limits and event modifiers, with rulebook page references.  |
| **[Setup & Local Development](docs/SETUP.md)**  | Prerequisites, installation, npm scripts, tests and the pre-commit pipeline.     |
| **[Architecture](docs/ARCHITECTURE.md)**        | Project structure, state engine, domain logic, persistence, PWA and test layout. |
| **[Contributing](docs/CONTRIBUTING.md)**        | Coding standards and how to add cards, translations and scoring rules.           |
| **[Deployment](docs/DEPLOYMENT.md)**            | Production build, Netlify setup and release checklist.                           |
| **[Changelog](CHANGELOG.md)**                   | What changed in each version.                                                    |

---

## Disclaimer & Credits

> **Frantic** and **Pandora's Box** are card games created and published by **[Rulefactory AG](https://rulefactory.ch/)** (St. Gallen). Concept: Fabian Engeler, Pascal Frick, Pierre Lippuner, Stefan Weisskopf. Design: Pierre Lippuner.
>
> This is an unofficial, non-commercial fan project for scorekeeping and rules reference. It is not affiliated with, endorsed by, or sponsored by Rulefactory. All game names, rules, card texts, artwork, trademarks and the rulebook PDFs remain the property of Rulefactory. Event cards credited to community authors (e.g. _Seppuku_ by D'Sinead Conception) keep their original attribution.

The **source code** is released under the [MIT License](LICENSE) and lives at [github.com/simo-macca/pandoras-box-app](https://github.com/simo-macca/pandoras-box-app) — issues and pull requests are welcome. The licence does not extend to Rulefactory's material.
