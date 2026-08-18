class CartPage {
  itemNames() {
    return cy.get('[data-test="inventory-item-name"]')
  }

  cartItems() {
    return cy.get('.cart_item')
  }

  checkoutButton() {
    return cy.get('[data-test="checkout"]')
  }

  continueShoppingButton() {
    return cy.get('[data-test="continue-shopping"]')
  }

  removeButton(productId) {
    return cy.get(`[data-test="remove-${productId}"]`)
  }

  title() {
    return cy.get('[data-test="title"]')
  }

  removeProduct(productId) {
    this.removeButton(productId).click()
  }

  checkout() {
    this.checkoutButton().click()
  }

  continueShopping() {
    this.continueShoppingButton().click()
  }
}

export const cartPage = new CartPage()
