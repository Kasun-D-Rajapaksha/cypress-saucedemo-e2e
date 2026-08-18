/// <reference types="cypress" />

declare namespace Cypress {
  interface Chainable {
    /**
     * Log in as a fixture user via cy.session and open the inventory page.
     * @param userKey Key in cypress/fixtures/users.json. Defaults to "standard".
     */
    loginAs(userKey?: string): Chainable<void>
  }
}

export {}
