class LoginPage {
  usernameInput() {
    return cy.get('[data-test="username"]')
  }

  passwordInput() {
    return cy.get('[data-test="password"]')
  }

  loginButton() {
    return cy.get('[data-test="login-button"]')
  }

  errorMessage() {
    return cy.get('[data-test="error"]')
  }

  visit() {
    cy.visit('/')
  }

  /**
   * Submit credentials. Skip typing when a value is empty so Cypress
   * does not fail on cy.type('') during negative tests.
   */
  login(username: string, password: string) {
    if (username) {
      this.usernameInput().clear().type(username)
    }

    if (password) {
      this.passwordInput().clear().type(password)
    }

    this.loginButton().click()
  }
}

export const loginPage = new LoginPage()
