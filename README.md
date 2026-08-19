# Cypress TypeScript Framework — UI, API, and Hybrid

Portfolio Cypress project. [Sauce Demo](https://www.saucedemo.com/) has no backend, so UI coverage stays there. REST, schema, auth, cart CRUD, UI+API hybrid, and `cy.intercept` run against [Practice Software Testing / Toolshop](https://practicesoftwaretesting.com/) and its [public API](https://api.practicesoftwaretesting.com/api/documentation).

[![Cypress Tests](https://github.com/Kasun-D-Rajapaksha/cypress-saucedemo-e2e/actions/workflows/cypress.yml/badge.svg)](https://github.com/Kasun-D-Rajapaksha/cypress-saucedemo-e2e/actions/workflows/cypress.yml)

## What this repo demonstrates

- TypeScript Cypress config, specs, and page objects
- Independent UI tests with `cy.session`
- Light Page Object Model (`data-test` selectors, assertions stay in specs)
- REST API tests: status, pagination, schema, auth token, negatives, cart CRUD
- Hybrid tests: API data asserted in the UI; API register then UI login
- `cy.intercept` to wait on XHR and to stub an empty catalog
- `@cypress/grep` tags: pull requests run `@smoke`, pushes to `main` run the full suite
- Mochawesome HTML report and GitHub Actions artifacts

## Applications under test

| Layer | App | Why |
| --- | --- | --- |
| UI | [Sauce Demo](https://www.saucedemo.com/) | Shop flow with stable `data-test` attributes |
| API + hybrid | [Toolshop](https://practicesoftwaretesting.com/) | Public REST API plus a UI that consumes it |

Do not point this suite at Amazon, Netflix, or an employer production site.

Published demo credentials live in [`cypress/fixtures/users.json`](cypress/fixtures/users.json) and [`cypress/fixtures/toolshop.json`](cypress/fixtures/toolshop.json).

## Architecture

```mermaid
flowchart TD
  specs["Specs"]
  pages["Page objects"]
  apiClient["Toolshop API client"]
  commands["cy.loginAs"]
  intercepts["cy.intercept"]
  runner["Cypress"]
  sauce["Sauce Demo UI"]
  toolshopUi["Toolshop UI"]
  toolshopApi["Toolshop API"]

  specs --> pages
  specs --> apiClient
  specs --> commands
  specs --> intercepts
  pages --> runner
  commands --> runner
  apiClient --> runner
  intercepts --> runner
  runner --> sauce
  runner --> toolshopUi
  runner --> toolshopApi
```

## Project structure

```
cypress/
  e2e/
    auth/ inventory/ cart/ checkout/ smoke/   Sauce Demo UI
    api/                                       Toolshop REST
    hybrid/                                    UI+API and intercepts
  fixtures/
  support/
    api/toolshopClient.ts
    pages/
    commands.ts
cypress.config.ts
```

## Coverage

| Area | What is covered |
| --- | --- |
| Sauce Demo auth | Valid login, bad password, empty fields, locked-out user |
| Sauce Demo shop | Sort, cart badge, details, add/remove, checkout validation and happy path |
| Smoke UI | Login → two items → confirmation |
| Toolshop API | `/status`, product list/detail/search, 404, login token, invalid login, `/users/me`, register, cart create/add/get/delete |
| Hybrid | API product matches UI search; API register then UI sign-in |
| Intercepts | Wait on Sauce Demo document; wait on products XHR; stub empty catalog |

## How to run

```bash
git clone https://github.com/Kasun-D-Rajapaksha/cypress-saucedemo-e2e.git
cd cypress-saucedemo-e2e
npm install
```

```bash
npm run typecheck
npm run lint
npm run cy:open
npm run cy:smoke      # @smoke tags only
npm run cy:run        # full suite
```

After a headless run, open `cypress/reports/html/index.html`.

## CI

| Event | Job |
| --- | --- |
| Pull request | `npm run cy:smoke` |
| Push to `main` | `npm run cy:run` |

Screenshots, failure videos, and the Mochawesome report upload as artifacts.

## Design decisions

- **Two apps on purpose.** Sauce Demo cannot show API or intercept-backed catalog calls because login and cart are client-side. Toolshop exists so those skills are real.
- **Toolshop catalog uses HTTP QUERY.** Intercepts match `/products` by URL, not `GET`, because the UI issues OpenAPI 3.2 `QUERY` requests.
- **`cy.session` for Sauce Demo auth.** Login UI is tested in `auth/login.cy.ts`. Other UI specs call `cy.loginAs('standard')`.
- **API client, not a second POM.** `cy.request` goes through `toolshopClient.ts` so base URL, `failOnStatusCode: false`, and schema checks stay in one place.
- **No hardcoded `cy.wait(ms)`.** UI tests wait on elements, URLs, or intercept aliases.
- **Smoke vs regression.** `@smoke` tags plus `grepFilterSpecs` so CI does not boot unrelated spec files on pull requests.
- **Retries in CI only.** `runMode: 2`, `openMode: 0`. Video kept on failure only.

## License

MIT
