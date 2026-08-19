type CheckoutInfo = {
  firstName?: string
  lastName?: string
  postalCode?: string
}

class CheckoutPage {
  firstNameInput() {
    return cy.get('[data-test="firstName"]')
  }

  lastNameInput() {
    return cy.get('[data-test="lastName"]')
  }

  postalCodeInput() {
    return cy.get('[data-test="postalCode"]')
  }

  continueButton() {
    return cy.get('[data-test="continue"]')
  }

  finishButton() {
    return cy.get('[data-test="finish"]')
  }

  errorMessage() {
    return cy.get('[data-test="error"]')
  }

  completeHeader() {
    return cy.get('[data-test="complete-header"]')
  }

  completeText() {
    return cy.get('[data-test="complete-text"]')
  }

  overviewItemNames() {
    return cy.get('[data-test="inventory-item-name"]')
  }

  title() {
    return cy.get('[data-test="title"]')
  }

  /**
   * Fill checkout information. Omit a field so required-field tests
   * can submit a partial form.
   */
  fillInfo({ firstName = '', lastName = '', postalCode = '' }: CheckoutInfo = {}) {
    if (firstName) {
      this.firstNameInput().clear().type(firstName)
    }

    if (lastName) {
      this.lastNameInput().clear().type(lastName)
    }

    if (postalCode) {
      this.postalCodeInput().clear().type(postalCode)
    }
  }

  continue() {
    this.continueButton().click()
  }

  finish() {
    this.finishButton().click()
  }
}

export const checkoutPage = new CheckoutPage()
