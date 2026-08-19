import { expectProductSchema, toolshopRequest, type PaginatedProducts } from '../../support/api/toolshopClient'
import { productsListRoute } from '../../support/api/routes'
import { toolshopHomePage } from '../../support/pages/toolshopHomePage'

describe('Hybrid catalog contract', () => {
  it('shows the same product name and price in the UI as the API', { tags: '@smoke' }, () => {
    toolshopRequest('GET', '/products').then((response) => {
      expect(response.status).to.eq(200)
      const product = (response.body as PaginatedProducts).data[0]
      expectProductSchema(product)

      cy.intercept(productsListRoute).as('catalog')
      toolshopHomePage.visit()
      cy.wait('@catalog', { timeout: 30000 }).its('response.statusCode').should('eq', 200)

      toolshopHomePage.search(product.name)
      toolshopHomePage.productNames().first().should('contain', product.name)
      toolshopHomePage.productPrices().first().should('contain', String(product.price))
    })
  })
})
