/// <reference types="cypress" />

import { loginPage } from './pages/loginPage'
import users from '../fixtures/users.json'

type SauceUserKey = keyof typeof users

/**
 * Sauce Demo is a GitHub Pages SPA. A full reload of /inventory.html
 * returns HTTP 404. Load "/" (200) and point the router at inventory
 * before the app boots.
 */
function visitInventory() {
  cy.visit('/', {
    onBeforeLoad(win) {
      win.history.replaceState(null, '', '/inventory.html')
    },
  })
  cy.url().should('include', '/inventory.html')
}

/**
 * Log in through the UI once per user and cache the session.
 * Specs that exercise the login form itself should not use this command.
 */
Cypress.Commands.add('loginAs', (userKey: SauceUserKey = 'standard') => {
  const user = users[userKey]

  if (!user) {
    throw new Error(`Unknown user key "${userKey}". Check cypress/fixtures/users.json.`)
  }

  cy.session(
    userKey,
    () => {
      cy.visit('/')
      loginPage.login(user.username, user.password)
      cy.url().should('include', '/inventory.html')
      cy.window().then((win) => {
        win.localStorage.removeItem('cart-contents')
      })
    },
    {
      cacheAcrossSpecs: true,
      validate() {
        cy.getCookie('session-username').should('have.property', 'value', user.username)
      },
    },
  )

  visitInventory()
})
