import { AUT } from '../../support/config'
import { productsListRoute } from '../../support/api/routes'
import { loginPage } from '../../support/pages/loginPage'
import { toolshopHomePage } from '../../support/pages/toolshopHomePage'

describe('Network intercepts', () => {
  it('waits on the Sauce Demo document instead of a hardcoded sleep', () => {
    cy.intercept('GET', `${AUT.sauceDemo}/`).as('home')
    loginPage.visit()
    cy.wait('@home').its('response.statusCode').should('eq', 200)
    loginPage.usernameInput().should('be.visible')
  })

  it('waits for the Toolshop products XHR before asserting the catalog', () => {
    cy.intercept(productsListRoute).as('products')
    toolshopHomePage.visit()
    cy.wait('@products', { timeout: 30000 }).its('response.statusCode').should('eq', 200)
    toolshopHomePage.productNames().should('have.length.at.least', 1)
  })

  it('stubs an empty catalog and shows the empty state', () => {
    cy.intercept(productsListRoute, {
      statusCode: 200,
      body: {
        current_page: 1,
        data: [],
        from: null,
        last_page: 1,
        per_page: 9,
        to: null,
        total: 0,
      },
    }).as('emptyCatalog')

    toolshopHomePage.visit()
    cy.wait('@emptyCatalog', { timeout: 30000 })
    toolshopHomePage.productNames().should('have.length', 0)
    cy.contains(/no products/i).should('be.visible')
  })
})
