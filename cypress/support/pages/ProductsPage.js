class ProductsPage {
  // Elementos da página de produtos
  elements = {
    addProductButton: () => cy.get('[data-testid="cadastrar-produtos"]'),
    productNameInput: () => cy.get('[data-testid="nome"]'),
    productPriceInput: () => cy.get('[data-testid="preco"]'),
    productDescriptionInput: () => cy.get('[data-testid="descricao"]'),
    productQuantityInput: () => cy.get('[data-testid="quantidade"]'),
    productImageInput: () => cy.get('[data-testid="imagem"]'),
    saveButton: () => cy.get('[data-testid="cadastrar-produtos"]'),
    cancelButton: () => cy.get('[data-testid="cancelar"]'),
    searchInput: () => cy.get('[data-testid="pesquisar"]'),
    searchButton: () => cy.get('[data-testid="pesquisar"]'),
    productTable: () => cy.get('[data-testid="tabela-produtos"]'),
    productRows: () => cy.get('[data-testid="tabela-produtos"] tbody tr'),
    editButton: () => cy.get('[data-testid="editar"]'),
    deleteButton: () => cy.get('[data-testid="excluir"]'),
    successMessage: () => cy.get('[data-testid="alerta"]'),
    errorMessage: () => cy.get('[data-testid="alerta"]'),
    requiredFieldMessage: () => cy.get('.MuiFormHelperText-root'),
    pageTitle: () => cy.get('h1')
  };

  // Métodos da página de produtos
  shouldBeOnProductsPage() {
    cy.url().should('include', '/admin/listarprodutos');
    this.elements.pageTitle().should('be.visible');
    return this;
  }

  clickAddProduct() {
    this.elements.addProductButton().click();
    return this;
  }

  fillProductName(name) {
    this.elements.productNameInput().clear().type(name);
    return this;
  }

  fillProductPrice(price) {
    this.elements.productPriceInput().clear().type(price);
    return this;
  }

  fillProductDescription(description) {
    this.elements.productDescriptionInput().clear().type(description);
    return this;
  }

  fillProductQuantity(quantity) {
    this.elements.productQuantityInput().clear().type(quantity);
    return this;
  }

  fillProductImage(imageUrl) {
    this.elements.productImageInput().clear().type(imageUrl);
    return this;
  }

  createProduct(productData) {
    this.fillProductName(productData.name);
    this.fillProductPrice(productData.price);
    this.fillProductDescription(productData.description);
    this.fillProductQuantity(productData.quantity);
    if (productData.image) {
      this.fillProductImage(productData.image);
    }
    return this;
  }

  clickSave() {
    this.elements.saveButton().click();
    return this;
  }

  clickCancel() {
    this.elements.cancelButton().click();
    return this;
  }

  searchProduct(searchTerm) {
    this.elements.searchInput().clear().type(searchTerm);
    this.elements.searchButton().click();
    return this;
  }

  shouldShowSuccessMessage(message) {
    this.elements.successMessage().should('be.visible').and('contain.text', message);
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

  shouldShowProductInTable(productName) {
    this.elements.productTable().should('be.visible');
    this.elements.productRows().should('contain.text', productName);
    return this;
  }

  shouldNotShowProductInTable(productName) {
    this.elements.productTable().should('be.visible');
    this.elements.productRows().should('not.contain.text', productName);
    return this;
  }

  clickEditProduct(productName) {
    this.elements.productRows().contains(productName).parent().find('[data-testid="editar"]').click();
    return this;
  }

  clickDeleteProduct(productName) {
    this.elements.productRows().contains(productName).parent().find('[data-testid="excluir"]').click();
    return this;
  }

  confirmDelete() {
    cy.get('[data-testid="confirmar-exclusao"]').click();
    return this;
  }

  getProductCount() {
    return this.elements.productRows().its('length');
  }
}

module.exports = ProductsPage;
