import { inventoryPage } from '../../support/pages/inventoryPage'
import { cartPage } from '../../support/pages/cartPage'
import { checkoutPage } from '../../support/pages/checkoutPage'
import products from '../../fixtures/products.json'
import checkout from '../../fixtures/checkout.json'

describe('Smoke', { tags: '@smoke' }, () => {
  it('completes a two-item purchase from login to confirmation', () => {
    cy.loginAs('standard')

    inventoryPage.addProductById(products.backpack.id)
    inventoryPage.addProductById(products.bikeLight.id)
    inventoryPage.cartBadge().should('have.text', '2')
    inventoryPage.goToCart()

    cartPage.itemNames().should('have.length', 2)
    cartPage.itemNames().should('contain', products.backpack.name)
    cartPage.itemNames().should('contain', products.bikeLight.name)
    cartPage.checkout()

    checkoutPage.fillInfo(checkout.valid)
    checkoutPage.continue()
    checkoutPage.overviewItemNames().should('have.length', 2)
    checkoutPage.finish()

    checkoutPage.completeHeader().should('have.text', 'Thank you for your order!')
    cy.url().should('include', '/checkout-complete.html')
  })
})
