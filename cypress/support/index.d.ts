/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Log in as a Sauce Demo fixture user via cy.session and open inventory.
       * @param userKey Key in cypress/fixtures/users.json. Defaults to "standard".
       */
      loginAs(userKey?: 'standard' | 'lockedOut' | 'problem' | 'invalid'): Chainable<void>
    }
  }
}

export {}
