import { toolshopRequest } from '../../support/api/toolshopClient'
import { toolshopLoginPage } from '../../support/pages/toolshopLoginPage'
import { toolshopHomePage } from '../../support/pages/toolshopHomePage'

describe('Hybrid account setup', () => {
  it('registers a user through the API and signs in through the UI', () => {
    const stamp = Date.now()
    const email = `qa.kasun.ui.${stamp}@example.com`
    const password = 'Toolshop@1234'
    const firstName = 'Kasun'

    toolshopRequest('POST', '/users/register', {
      body: {
        first_name: firstName,
        last_name: 'Hybrid',
        email,
        password,
        dob: '1990-01-15',
        phone: '0771234567',
        address: {
          street: 'Demo Street',
          house_number: '12',
          city: 'Colombo',
          state: 'Western',
          country: 'Sri Lanka',
          postal_code: '10400',
        },
      },
    }).then((response) => {
      expect(response.status).to.eq(201)
      expect(response.body.email).to.eq(email)
    })

    toolshopLoginPage.visit()
    toolshopLoginPage.login(email, password)

    cy.url().should('include', '/account')
    toolshopHomePage.navMenu().should('contain', firstName)
  })
})
