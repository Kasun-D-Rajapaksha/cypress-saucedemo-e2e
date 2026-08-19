import { inventoryPage } from '../../support/pages/inventoryPage'
import { cartPage } from '../../support/pages/cartPage'
import { checkoutPage } from '../../support/pages/checkoutPage'
import products from '../../fixtures/products.json'
import checkout from '../../fixtures/checkout.json'

const startCheckoutWithBackpack = () => {
  inventoryPage.addProductById(products.backpack.id)
  inventoryPage.goToCart()
  cartPage.checkout()
  cy.url().should('include', '/checkout-step-one.html')
}

describe('Checkout', () => {
  beforeEach(() => {
    cy.loginAs('standard')
  })

  it('completes a purchase and shows the confirmation page', () => {
    startCheckoutWithBackpack()

    checkoutPage.fillInfo(checkout.valid)
    checkoutPage.continue()

    cy.url().should('include', '/checkout-step-two.html')
    checkoutPage.title().should('have.text', 'Checkout: Overview')
    checkoutPage.overviewItemNames().should('contain', products.backpack.name)

    checkoutPage.finish()

    cy.url().should('include', '/checkout-complete.html')
    checkoutPage.completeHeader().should('have.text', 'Thank you for your order!')
    checkoutPage.completeText().should('be.visible')
  })

  it('requires a first name', () => {
    startCheckoutWithBackpack()

    checkoutPage.fillInfo({
      lastName: checkout.valid.lastName,
      postalCode: checkout.valid.postalCode,
    })
    checkoutPage.continue()

    checkoutPage.errorMessage().should('be.visible').and('contain', 'First Name is required')
    cy.url().should('include', '/checkout-step-one.html')
  })

  it('requires a last name', () => {
    startCheckoutWithBackpack()

    checkoutPage.fillInfo({
      firstName: checkout.valid.firstName,
      postalCode: checkout.valid.postalCode,
    })
    checkoutPage.continue()

    checkoutPage.errorMessage().should('be.visible').and('contain', 'Last Name is required')
    cy.url().should('include', '/checkout-step-one.html')
  })

  it('requires a postal code', () => {
    startCheckoutWithBackpack()

    checkoutPage.fillInfo({
      firstName: checkout.valid.firstName,
      lastName: checkout.valid.lastName,
    })
    checkoutPage.continue()

    checkoutPage.errorMessage().should('be.visible').and('contain', 'Postal Code is required')
    cy.url().should('include', '/checkout-step-one.html')
  })
})
