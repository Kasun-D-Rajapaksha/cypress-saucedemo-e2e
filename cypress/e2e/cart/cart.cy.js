import { inventoryPage } from '../../support/pages/inventoryPage'
import { cartPage } from '../../support/pages/cartPage'
import products from '../../fixtures/products.json'

describe('Cart', () => {
  beforeEach(() => {
    cy.loginAs('standard')
  })

  it('shows an added product in the cart', () => {
    inventoryPage.addProductById(products.backpack.id)
    inventoryPage.goToCart()

    cy.url().should('include', '/cart.html')
    cartPage.title().should('have.text', 'Your Cart')
    cartPage.itemNames().should('have.length', 1).and('have.text', products.backpack.name)
  })

  it('removes a product from the cart', () => {
    inventoryPage.addProductById(products.backpack.id)
    inventoryPage.goToCart()

    cartPage.removeProduct(products.backpack.id)

    cartPage.itemNames().should('not.exist')
    inventoryPage.cartBadge().should('not.exist')
  })

  it('returns to inventory with Continue Shopping', () => {
    inventoryPage.addProductById(products.bikeLight.id)
    inventoryPage.goToCart()

    cartPage.continueShopping()

    cy.url().should('include', '/inventory.html')
    inventoryPage.title().should('have.text', 'Products')
    inventoryPage.cartBadge().should('have.text', '1')
  })
})
