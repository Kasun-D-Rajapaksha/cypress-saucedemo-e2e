export class ToolshopHomePage {
  searchInput() {
    return cy.get('[data-test="search-query"]')
  }

  searchSubmit() {
    return cy.get('[data-test="search-submit"]')
  }

  productNames() {
    return cy.get('[data-test="product-name"]')
  }

  productPrices() {
    return cy.get('[data-test="product-price"]')
  }

  signInLink() {
    return cy.get('[data-test="nav-sign-in"]')
  }

  navMenu() {
    return cy.get('[data-test="nav-menu"]')
  }

  visit() {
    cy.visit('https://practicesoftwaretesting.com/')
  }

  search(query: string) {
    this.searchInput().clear().type(query)
    this.searchSubmit().click()
  }
}

export const toolshopHomePage = new ToolshopHomePage()
