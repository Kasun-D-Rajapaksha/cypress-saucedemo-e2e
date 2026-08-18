# Cypress E2E Framework — Sauce Demo

Portfolio Cypress project for [Sauce Demo](https://www.saucedemo.com/) (Swag Labs). The suite is small on purpose: independent specs, a light Page Object Model, cached login via `cy.session`, HTML reports, and GitHub Actions.

This repository is meant to show **how the framework is built**, not to clone every possible click path on a practice shop.

[![Cypress Tests](https://github.com/Kasun-D-Rajapaksha/cypress-saucedemo-e2e/actions/workflows/cypress.yml/badge.svg)](https://github.com/Kasun-D-Rajapaksha/cypress-saucedemo-e2e/actions/workflows/cypress.yml)

## Application under test

| | |
| --- | --- |
| App | [Sauce Demo](https://www.saucedemo.com/) |
| Why this site | Built for testers, stable `data-test` selectors, realistic shop flow (login, catalog, cart, checkout) |
| Why not Amazon / Netflix | Those sites forbid this kind of traffic, change constantly, and make a public repo look unprofessional when CI goes red |

Demo credentials live in [`cypress/fixtures/users.json`](cypress/fixtures/users.json). They are published on the Sauce Demo login page (`secret_sauce`).

## What this repo demonstrates

- Independent tests — any spec can run alone
- `cy.session` so login is exercised in auth specs and reused everywhere else
- Light Page Object Model (selectors and actions only; assertions stay in specs)
- Fixtures for users, products, and checkout data
- No hardcoded `cy.wait(ms)`
- Smoke vs feature split
- Mochawesome HTML report
- GitHub Actions with screenshots, videos, and the report uploaded as artifacts

## Architecture

```mermaid
flowchart TD
  specs["Specs in cypress/e2e"]
  pages["Page objects"]
  commands["Custom commands"]
  fixtures["Fixtures"]
  cypress["Cypress runner"]
  aut["Sauce Demo"]

  specs --> pages
  specs --> commands
  specs --> fixtures
  commands --> pages
  commands --> fixtures
  pages --> cypress
  commands --> cypress
  cypress --> aut
```

| Layer | Role |
| --- | --- |
| Specs | User-facing scenarios and assertions |
| Page objects | `data-test` selectors and UI actions |
| `cy.loginAs` | Cross-cutting setup only (session-cached login) |
| Fixtures | Test data kept out of specs |

## Project structure

```
cypress/
  e2e/
    smoke/purchase-flow.cy.js
    auth/login.cy.js
    inventory/inventory.cy.js
    cart/cart.cy.js
    checkout/checkout.cy.js
  fixtures/
  support/
    commands.js
    pages/
cypress.config.js
.github/workflows/cypress.yml
```

## Coverage

| Area | What is covered |
| --- | --- |
| Auth | Valid login, bad password, empty username, empty password, locked-out user |
| Inventory | Six products listed; sort by name and price; cart badge; product details |
| Cart | Item appears after add; remove; Continue Shopping |
| Checkout | Happy path to "Thank you"; first name / last name / postal code required |
| Smoke | Login → add two items → checkout → confirmation |

`problem_user`, `visual_user`, and `performance_glitch_user` are skipped in v1 so CI stays deterministic.

## Design decisions

- **`cy.session` for auth.** Login UI is tested in `auth/login.cy.js`. Other specs call `cy.loginAs('standard')` and reuse a cached session (`cacheAcrossSpecs: true`). After restore, tests open inventory through `history.replaceState` because Sauce Demo is a GitHub Pages SPA and a full reload of `/inventory.html` returns HTTP 404.
- **Light POM, not a second framework.** Page objects click and type. They do not wrap `cy.get` in custom commands or hold `expect`.
- **`data-test` selectors.** Sauce Demo already exposes them; tests do not use XPath or CSS classes for critical paths.
- **Clean up before the test.** `testIsolation` plus a session snapshot taken with an empty cart. Tests do not depend on leftover cart state.
- **Retries in CI only.** `runMode: 2`, `openMode: 0`.
- **Video on failure only.** Successful spec videos are deleted in `after:spec`.

## Prerequisites

- Node.js 20 or later
- npm 10 or later

## How to run

```bash
git clone https://github.com/Kasun-D-Rajapaksha/cypress-saucedemo-e2e.git
cd cypress-saucedemo-e2e
npm install
```

Interactive runner:

```bash
npm run cy:open
```

Headless Chrome (same as CI):

```bash
npm run cy:run
```

Lint:

```bash
npm run lint
```

Run a single spec:

```bash
npx cypress run --browser chrome --spec cypress/e2e/smoke/purchase-flow.cy.js
```

After a local headless run, open `cypress/reports/html/index.html`.

## CI

Push and pull request to `main` run [`.github/workflows/cypress.yml`](.github/workflows/cypress.yml):

- `cypress-io/github-action` on Chrome, Node 20
- Screenshots, failure videos, and the Mochawesome report uploaded as artifacts

## License

MIT
