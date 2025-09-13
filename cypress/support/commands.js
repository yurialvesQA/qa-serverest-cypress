// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

// Comando para login padrão
Cypress.Commands.add('loginDefaultUser', () => {
  cy.visit('/login');
  cy.get('input[type="email"]').first().type('fulano@qa.com');
  cy.get('input[type="password"]').first().type('teste');
  cy.get('button[type="submit"]').first().click();
  cy.url().should('include', '/admin');
});

// Comando para logout
Cypress.Commands.add('logout', () => {
  cy.get('a, button').contains('Sair').click();
  cy.url().should('include', '/login');
});

// Comando para limpar dados de teste
Cypress.Commands.add('cleanupTestData', () => {
  cy.clearCookies();
  cy.clearLocalStorage();
});

// Comando para requisições de API
Cypress.Commands.add('apiRequest', (method, endpoint, body = null, headers = {}) => {
  const baseUrl = 'https://serverest.dev';
  const url = endpoint.startsWith('/') ? `${baseUrl}${endpoint}` : `${baseUrl}/${endpoint}`;
  
  const requestOptions = {
    method: method,
    url: url,
    headers: {
      'Content-Type': 'application/json',
      ...headers
    },
    failOnStatusCode: false
  };

  if (body && (method === 'POST' || method === 'PUT')) {
    requestOptions.body = body;
  }

  return cy.request(requestOptions);
});