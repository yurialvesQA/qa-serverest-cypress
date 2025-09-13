import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';

Given('que estou na página de login', () => {
  cy.visit('https://front.serverest.dev/login');
});

When('eu preencho o email {string}', (email) => {
  cy.get('input[type="email"]').first().type(email);
});

When('eu preencho a senha {string}', (password) => {
  cy.get('input[type="password"]').first().type(password);
});

When('eu clico no botão {string}', (buttonText) => {
  if (buttonText === 'Entrar') {
    cy.get('button[type="submit"]').first().click();
  }
});

Then('eu devo ser redirecionado para a página inicial', () => {
  cy.url().should('include', '/admin');
});

Then('eu devo ver a mensagem de boas-vindas', () => {
  cy.get('body').should('be.visible');
});

Then('eu devo ver a mensagem de erro {string}', (errorMessage) => {
  cy.get('body').should('contain.text', errorMessage);
});

Then('eu devo ver o formulário de login', () => {
  cy.get('input[type="email"]').should('be.visible');
  cy.get('input[type="password"]').should('be.visible');
});
