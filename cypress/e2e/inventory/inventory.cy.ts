import { inventoryPage } from '../../support/pages/inventoryPage'
import products from '../../fixtures/products.json'

const toTexts = ($els: JQuery<HTMLElement>) => [...$els].map((el) => el.innerText.trim())

const toPrices = ($els: JQuery<HTMLElement>) =>
  [...$els].map((el) => Number(el.innerText.replace('$', '')))

describe('Inventory', () => {
  beforeEach(() => {
    cy.loginAs('standard')
  })

  it('lists six products', () => {
    inventoryPage.title().should('have.text', 'Products')
    inventoryPage.inventoryItems().should('have.length', 6)
  })

  it('sorts products by name A to Z', () => {
    inventoryPage.sortBy('az')

    inventoryPage.itemNames().then(($els) => {
      const names = toTexts($els)
      const expected = [...names].sort((a, b) => a.localeCompare(b))
      expect(names).to.deep.equal(expected)
    })
  })

  it('sorts products by name Z to A', () => {
    inventoryPage.sortBy('za')

    inventoryPage.itemNames().then(($els) => {
      const names = toTexts($els)
      const expected = [...names].sort((a, b) => b.localeCompare(a))
      expect(names).to.deep.equal(expected)
    })
  })

  it('sorts products by price low to high', () => {
    inventoryPage.sortBy('lohi')

    inventoryPage.itemPrices().then(($els) => {
      const prices = toPrices($els)
      const expected = [...prices].sort((a, b) => a - b)
      expect(prices).to.deep.equal(expected)
    })
  })

  it('sorts products by price high to low', () => {
    inventoryPage.sortBy('hilo')

    inventoryPage.itemPrices().then(($els) => {
      const prices = toPrices($els)
      const expected = [...prices].sort((a, b) => b - a)
      expect(prices).to.deep.equal(expected)
    })
  })

  it('updates the cart badge when a product is added', () => {
    inventoryPage.cartBadge().should('not.exist')

    inventoryPage.addProductById(products.backpack.id)

    inventoryPage.cartBadge().should('have.text', '1')
    inventoryPage.removeButton(products.backpack.id).should('be.visible')
  })

  it('opens the product details page', () => {
    inventoryPage.openProductByName(products.backpack.name)

    cy.url().should('include', '/inventory-item.html')
    inventoryPage.itemNames().should('have.text', products.backpack.name)
    inventoryPage.itemPrices().should('contain', products.backpack.price.replace('$', ''))
    inventoryPage.detailsAddToCartButton().should('be.visible')
    inventoryPage.backToProductsButton().should('be.visible')
  })
})
