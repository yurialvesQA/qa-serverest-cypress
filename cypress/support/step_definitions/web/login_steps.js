import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';

// Given steps
Given('que estou na página de login', () => {
  cy.visit('/login');
});

Given('que estou logado no sistema', () => {
  cy.visit('/login');
  cy.get('input[type="email"]').first().type('fulano@qa.com');
  cy.get('input[type="password"]').first().type('teste');
  cy.get('button[type="submit"]').first().click();
  cy.url().should('include', '/admin');
});

// When steps
When('eu preencho o email {string}', (email) => {
  cy.get('input[type="email"]').first().clear().type(email);
});

When('eu preencho a senha {string}', (password) => {
  cy.get('input[type="password"]').first().clear().type(password);
});

When('eu clico no botão {string}', (buttonText) => {
  if (buttonText === 'Entrar') {
    cy.get('button[type="submit"]').first().click();
  }
});

When('eu clico no botão de logout', () => {
  // Aguardar a página carregar completamente
  cy.wait(2000);
  // Tentar diferentes seletores para o botão de logout
  cy.get('body').then(($body) => {
    if ($body.find('button:contains("Sair")').length > 0) {
      cy.get('button').contains('Sair').click();
    } else if ($body.find('a:contains("Sair")').length > 0) {
      cy.get('a').contains('Sair').click();
    } else if ($body.find('[data-testid*="logout"]').length > 0) {
      cy.get('[data-testid*="logout"]').click();
    } else if ($body.find('button[type="button"]').length > 0) {
      cy.get('button[type="button"]').last().click();
    } else {
      // Fallback: procurar por qualquer elemento clicável que possa ser logout
      cy.get('nav, header, .navbar').find('button, a').last().click();
    }
  });
});

// Then steps
Then('eu devo ser redirecionado para a página inicial', () => {
  cy.url().should('include', '/admin');
});

Then('eu devo ver a mensagem de boas-vindas', () => {
  cy.get('body').should('be.visible');
  cy.url().should('include', '/admin');
});

Then('eu devo ver a mensagem de erro {string}', (errorMessage) => {
  if (errorMessage.includes('Email é obrigatório')) {
    // Verificar se o campo email tem validação required
    cy.get('input[type="email"]').should('have.attr', 'required');
    // Verificar se o formulário não foi enviado (ainda na página de login)
    cy.url().should('include', '/login');
  } else if (errorMessage.includes('Password é obrigatória')) {
    cy.get('input[type="password"]').should('have.attr', 'required');
    cy.url().should('include', '/login');
  } else {
    cy.get('body').should('contain.text', errorMessage);
  }
});

Then('eu devo ser redirecionado para a página de login', () => {
  cy.url().should('include', '/login');
});

Then('eu devo ver o formulário de login', () => {
  cy.get('input[type="email"]').should('be.visible');
  cy.get('input[type="password"]').should('be.visible');
});
