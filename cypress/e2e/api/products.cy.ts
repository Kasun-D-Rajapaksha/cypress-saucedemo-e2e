import { expectProductSchema, toolshopRequest, type PaginatedProducts } from '../../support/api/toolshopClient'

describe('Toolshop products API', () => {
  it('lists paginated products with the published schema', () => {
    toolshopRequest('GET', '/products').then((response) => {
      expect(response.status).to.eq(200)

      const body = response.body as PaginatedProducts
      expect(body).to.include.keys('current_page', 'data', 'last_page', 'per_page', 'total')
      expect(body.data).to.be.an('array').and.not.be.empty
      body.data.forEach(expectProductSchema)
    })
  })

  it('returns a single product that matches the list payload', () => {
    toolshopRequest('GET', '/products').then((listResponse) => {
      const product = (listResponse.body as PaginatedProducts).data[0]

      toolshopRequest('GET', `/products/${product.id}`).then((detailResponse) => {
        expect(detailResponse.status).to.eq(200)
        expectProductSchema(detailResponse.body)
        expect(detailResponse.body.id).to.eq(product.id)
        expect(detailResponse.body.name).to.eq(product.name)
        expect(detailResponse.body.price).to.eq(product.price)
      })
    })
  })

  it('searches products by name', () => {
    toolshopRequest('GET', '/products').then((listResponse) => {
      const term = (listResponse.body as PaginatedProducts).data[0].name.split(' ')[0]

      toolshopRequest('GET', `/products/search?q=${encodeURIComponent(term)}`).then((searchResponse) => {
        expect(searchResponse.status).to.eq(200)
        const body = searchResponse.body as PaginatedProducts
        expect(body.data).to.be.an('array').and.not.be.empty
        expect(body.data.some((item) => item.name.includes(term))).to.eq(true)
      })
    })
  })

  it('returns 404 for an unknown product id', () => {
    toolshopRequest('GET', '/products/does-not-exist').then((response) => {
      expect(response.status).to.eq(404)
    })
  })
})
