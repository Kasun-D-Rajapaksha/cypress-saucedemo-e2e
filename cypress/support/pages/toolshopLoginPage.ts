export class ToolshopLoginPage {
  emailInput() {
    return cy.get('[data-test="email"]')
  }

  passwordInput() {
    return cy.get('[data-test="password"]')
  }

  submitButton() {
    return cy.get('[data-test="login-submit"]')
  }

  visit() {
    cy.visit('https://practicesoftwaretesting.com/auth/login')
  }

  login(email: string, password: string) {
    this.emailInput().clear().type(email)
    this.passwordInput().clear().type(password)
    this.submitButton().click()
  }
}

export const toolshopLoginPage = new ToolshopLoginPage()
