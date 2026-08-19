class InventoryPage {
  title() {
    return cy.get('[data-test="title"]')
  }

  inventoryItems() {
    return cy.get('[data-test="inventory-item"]')
  }

  itemNames() {
    return cy.get('[data-test="inventory-item-name"]')
  }

  itemPrices() {
    return cy.get('[data-test="inventory-item-price"]')
  }

  sortDropdown() {
    return cy.get('[data-test="product-sort-container"]')
  }

  cartLink() {
    return cy.get('[data-test="shopping-cart-link"]')
  }

  cartBadge() {
    return cy.get('[data-test="shopping-cart-badge"]')
  }

  addToCartButton(productId: string) {
    return cy.get(`[data-test="add-to-cart-${productId}"]`)
  }

  removeButton(productId: string) {
    return cy.get(`[data-test="remove-${productId}"]`)
  }

  detailsAddToCartButton() {
    return cy.get('[data-test="add-to-cart"]')
  }

  backToProductsButton() {
    return cy.get('[data-test="back-to-products"]')
  }

  sortBy(option: string) {
    this.sortDropdown().select(option)
  }

  addProductById(productId: string) {
    this.addToCartButton(productId).click()
  }

  openProductByName(name: string) {
    this.itemNames().contains(name).click()
  }

  goToCart() {
    this.cartLink().click()
  }
}

export const inventoryPage = new InventoryPage()
