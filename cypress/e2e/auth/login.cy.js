import { loginPage } from '../../support/pages/loginPage'
import { inventoryPage } from '../../support/pages/inventoryPage'
import users from '../../fixtures/users.json'

describe('Login', () => {
  beforeEach(() => {
    loginPage.visit()
  })

  it('logs in as standard_user and lands on inventory', () => {
    loginPage.login(users.standard.username, users.standard.password)

    cy.url().should('include', '/inventory.html')
    inventoryPage.title().should('have.text', 'Products')
  })

  it('shows an error for an incorrect password', () => {
    loginPage.login(users.invalid.username, users.invalid.password)

    cy.url().should('not.include', '/inventory.html')
    loginPage
      .errorMessage()
      .should('be.visible')
      .and('contain', 'Username and password do not match any user in this service')
  })

  it('requires a username', () => {
    loginPage.login('', users.standard.password)

    loginPage
      .errorMessage()
      .should('be.visible')
      .and('contain', 'Username is required')
  })

  it('requires a password', () => {
    loginPage.login(users.standard.username, '')

    loginPage
      .errorMessage()
      .should('be.visible')
      .and('contain', 'Password is required')
  })

  it('blocks locked_out_user from signing in', () => {
    loginPage.login(users.lockedOut.username, users.lockedOut.password)

    cy.url().should('not.include', '/inventory.html')
    loginPage
      .errorMessage()
      .should('be.visible')
      .and('contain', 'Sorry, this user has been locked out')
  })
})
