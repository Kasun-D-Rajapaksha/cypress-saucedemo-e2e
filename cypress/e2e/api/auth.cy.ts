import toolshop from '../../fixtures/toolshop.json'
import { toolshopRequest } from '../../support/api/toolshopClient'

describe('Toolshop auth API', () => {
  it('issues a bearer token for the published customer account', { tags: '@smoke' }, () => {
    toolshopRequest('POST', '/users/login', {
      body: {
        email: toolshop.customer.email,
        password: toolshop.customer.password,
      },
    }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.have.keys('access_token', 'token_type', 'expires_in')
      expect(response.body.access_token).to.be.a('string').and.not.be.empty
      expect(String(response.body.token_type).toLowerCase()).to.eq('bearer')
      expect(response.body.expires_in).to.be.a('number')
    })
  })

  it('rejects invalid credentials without a token', () => {
    toolshopRequest('POST', '/users/login', {
      body: {
        email: toolshop.customer.email,
        password: 'wrong-password',
      },
    }).then((response) => {
      expect(response.status).to.be.oneOf([400, 401, 422])
      expect(response.body).to.not.have.property('access_token')
    })
  })

  it('returns the current user when authorized', () => {
    toolshopRequest('POST', '/users/login', {
      body: {
        email: toolshop.customer.email,
        password: toolshop.customer.password,
      },
    }).then((loginResponse) => {
      expect(loginResponse.status).to.eq(200)

      toolshopRequest('GET', '/users/me', {
        headers: {
          Authorization: `Bearer ${loginResponse.body.access_token as string}`,
        },
      }).then((meResponse) => {
        expect(meResponse.status).to.eq(200)
        expect(meResponse.body.email).to.eq(toolshop.customer.email)
        expect(meResponse.body).to.include.keys('id', 'first_name', 'last_name')
      })
    })
  })

  it('returns 401 for /users/me without a token', () => {
    toolshopRequest('GET', '/users/me').then((response) => {
      expect(response.status).to.eq(401)
    })
  })

  it('registers a unique customer', () => {
    const stamp = Date.now()
    const email = `qa.kasun.${stamp}@example.com`

    toolshopRequest('POST', '/users/register', {
      body: {
        first_name: 'Kasun',
        last_name: 'QA',
        email,
        password: 'Toolshop@1234',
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
      expect(response.body).to.include.keys('id', 'first_name', 'last_name')
    })
  })
})
