class HomePage {
  // Elementos da página inicial
  elements = {
    welcomeMessage: () => cy.get('[data-testid="boas-vindas"]'),
    logoutButton: () => cy.get('[data-testid="logout"]'),
    productsMenu: () => cy.get('[data-testid="menu-produtos"]'),
    usersMenu: () => cy.get('[data-testid="menu-usuarios"]'),
    cartMenu: () => cy.get('[data-testid="menu-carrinho"]'),
    userInfo: () => cy.get('[data-testid="usuario"]'),
    pageTitle: () => cy.get('h1')
  };

  // Métodos da página inicial
  shouldBeOnHomePage() {
    cy.url().should('include', '/admin/home');
    this.elements.welcomeMessage().should('be.visible');
    return this;
  }

  shouldShowWelcomeMessage() {
    this.elements.welcomeMessage().should('be.visible');
    return this;
  }

  clickLogout() {
    this.elements.logoutButton().click();
    return this;
  }

  clickProductsMenu() {
    this.elements.productsMenu().click();
    return this;
  }

  clickUsersMenu() {
    this.elements.usersMenu().click();
    return this;
  }

  clickCartMenu() {
    this.elements.cartMenu().click();
    return this;
  }

  shouldShowUserInfo() {
    this.elements.userInfo().should('be.visible');
    return this;
  }

  navigateToProducts() {
    this.clickProductsMenu();
    cy.url().should('include', '/admin/listarprodutos');
    return this;
  }

  navigateToUsers() {
    this.clickUsersMenu();
    cy.url().should('include', '/admin/listarusuarios');
    return this;
  }
}

module.exports = HomePage;
