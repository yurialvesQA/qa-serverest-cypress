class LoginPage {
  // Elementos da página de login
  elements = {
    emailInput: () => cy.get('input[type="email"]'),
    passwordInput: () => cy.get('input[type="password"]'),
    loginButton: () => cy.get('button[type="submit"]'),
    errorMessage: () => cy.get('[data-testid="alerta"], .alert, .error'),
    requiredFieldMessage: () => cy.get('.MuiFormHelperText-root, .error-message'),
    loginForm: () => cy.get('form'),
    pageTitle: () => cy.get('h1')
  };

  // Métodos da página de login
  visit() {
    cy.visit('/login');
    return this;
  }

  fillEmail(email) {
    this.elements.emailInput().clear().type(email);
    return this;
  }

  fillPassword(password) {
    this.elements.passwordInput().clear().type(password);
    return this;
  }

  clickLoginButton() {
    this.elements.loginButton().click();
    return this;
  }

  login(email, password) {
    this.fillEmail(email);
    this.fillPassword(password);
    this.clickLoginButton();
    return this;
  }

  loginWithDefaultUser() {
    const { email, password } = Cypress.env('defaultUser');
    return this.login(email, password);
  }

  getErrorMessage() {
    return this.elements.errorMessage();
  }

  getRequiredFieldMessages() {
    return this.elements.requiredFieldMessage();
  }

  shouldBeOnLoginPage() {
    cy.url().should('include', '/login');
    this.elements.loginForm().should('be.visible');
    return this;
  }

  shouldShowErrorMessage(message) {
    this.elements.errorMessage().should('be.visible').and('contain.text', message);
    return this;
  }

  shouldShowRequiredFieldError(field) {
    this.elements.requiredFieldMessage().should('be.visible').and('contain.text', field);
    return this;
  }
}

module.exports = LoginPage;
