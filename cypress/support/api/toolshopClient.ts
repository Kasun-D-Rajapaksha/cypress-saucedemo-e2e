import { AUT } from '../config'

export type ToolshopProduct = {
  id: string
  name: string
  description: string
  price: number
  in_stock: boolean
}

export type PaginatedProducts = {
  current_page: number
  data: ToolshopProduct[]
  from: number | null
  last_page: number
  per_page: number
  to: number | null
  total: number
}

export function toolshopRequest(
  method: Cypress.HttpMethod,
  path: string,
  options: Partial<Cypress.RequestOptions> = {},
) {
  return cy.request({
    method,
    url: `${AUT.toolshopApi}${path}`,
    failOnStatusCode: false,
    ...options,
  })
}

export function expectProductSchema(product: ToolshopProduct) {
  expect(product, 'product schema').to.include.keys('id', 'name', 'price', 'in_stock')
  expect(product.id).to.be.a('string').and.not.be.empty
  expect(product.name).to.be.a('string').and.not.be.empty
  expect(product.price).to.be.a('number')
  expect(product.in_stock).to.be.a('boolean')
}
