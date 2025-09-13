import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';

// Given steps
Given('eu estou na página de produtos', () => {
  // Navegar para a página de listagem de produtos (já está logado)
  cy.visit('/admin/cadastrarprodutos');
  cy.url().should('include', '/cadastrarprodutos');
});

Given('existe um produto cadastrado via WEB', () => {
  // Primeiro fazer login para obter token
  cy.request({
    method: 'POST',
    url: 'https://serverest.dev/login',
    body: {
      email: 'fulano@qa.com',
      password: 'teste'
    },
    headers: {
      'Content-Type': 'application/json'
    }
  }).then((loginResponse) => {
    expect(loginResponse.status).to.eq(200);
    const token = loginResponse.body.authorization;
    
    // Agora criar um produto via API com o token
    cy.request({
      method: 'POST',
      url: 'https://serverest.dev/produtos',
      body: {
        nome: 'Produto Teste',
        preco: 99.99,
        descricao: 'Descrição do produto teste',
        quantidade: 10
      },
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      }
    }).then((response) => {
      expect(response.status).to.eq(201);
      // Armazenar o ID do produto para uso posterior
      cy.wrap(response.body._id).as('productId');
    });
  });
});

Given('existe o produto "Produto Teste Automacao" cadastrado', () => {
  // Verificar se o produto "Produto Teste Automacao" já existe na lista
  cy.visit('/admin/listarprodutos');
  cy.get('body').should('contain.text', 'Produto Teste Automacao');
});

// When steps
When('eu clico no botão {string}', (buttonText) => {
  if (buttonText === 'Cadastrar') {
    // Navegar para a página de cadastro de produtos
    cy.visit('/admin/cadastrarprodutos');
    cy.url().should('include', '/cadastrarprodutos');
  } else if (buttonText === 'Salvar') {
    cy.get('[data-testid="cadastarProdutos"]').click();
  } else if (buttonText === 'Pesquisar') {
    cy.get('button:contains("Pesquisar"), button[type="submit"]').first().click();
  }
});

When('eu clico no botão "Cadastrar" para salvar', () => {
  // Clicar no botão de cadastrar produtos para salvar
  cy.get('[data-testid="cadastarProdutos"]').click();
  // Aguardar navegação para a página de listagem
  cy.wait(2000);
  cy.url().should('include', '/listarprodutos');
});

When('eu preencho o nome do produto {string}', (productName) => {
  cy.get('[data-testid="nome"]').clear().type(productName);
});

When('eu preencho o preço {string}', (price) => {
  cy.get('[data-testid="preco"]').clear().type(price);
});

When('eu preencho a descrição {string}', (description) => {
  cy.get('[data-testid="descricao"]').clear().type(description);
});

When('eu preencho a quantidade {string}', (quantity) => {
  // Tentar diferentes seletores para quantidade
  cy.get('body').then(($body) => {
    if ($body.find('[data-testid="quantidade"]').length > 0) {
      cy.get('[data-testid="quantidade"]').clear().type(quantity);
    } else if ($body.find('input[name="quantidade"]').length > 0) {
      cy.get('input[name="quantidade"]').clear().type(quantity);
    } else if ($body.find('input[placeholder*="quantidade"]').length > 0) {
      cy.get('input[placeholder*="quantidade"]').clear().type(quantity);
    } else {
      // Fallback: pegar o último input disponível
      cy.get('input').last().clear().type(quantity);
    }
  });
});

When('eu preencho o campo de busca com o nome do produto', () => {
  // Garantir que estamos na página de listagem
  cy.visit('/admin/listarprodutos');
  cy.get('input[type="search"], input[placeholder*="buscar"]').first().type('Produto Teste');
});

When('eu clico no botão {string} do produto', (action) => {
  if (action === 'Editar') {
    // Primeiro ir para a página de listagem
    cy.visit('/admin/listarprodutos');
    cy.get('button:contains("Editar"), a:contains("Editar")').first().click();
  } else if (action === 'Excluir') {
    // Primeiro ir para a página de listagem
    cy.visit('/admin/listarprodutos');
    // Procurar especificamente pelo produto "Produto Teste Automacao"
    cy.get('table tbody tr').contains('Produto Teste Automacao').parent().find('button:contains("Excluir")').click();
  }
});

When('eu altero o preço para {string}', (newPrice) => {
  cy.get('[data-testid="preco"]').clear().type(newPrice);
});


When('eu confirmo a exclusão', () => {
  cy.get('button:contains("Confirmar"), button:contains("Sim")').first().click();
});

When('eu clico no botão {string} sem preencher os campos', (buttonText) => {
  if (buttonText === 'Cadastrar') {
    cy.get('button[type="submit"], button:contains("Cadastrar")').first().click();
  }
});

// Then steps
// Removido: Then('eu devo ver a mensagem de sucesso {string}') - não existe no projeto

Then('o produto deve aparecer na lista', () => {
  cy.get('body').should('contain.text', 'Produto Teste Automacao');
});

Then('eu devo ver o produto na lista de resultados', () => {
  cy.get('body').should('contain.text', 'Produto Teste');
});

Then('o produto deve ter o novo preço', () => {
  cy.get('body').should('contain.text', '149.99');
});

Then('o produto não deve mais aparecer na lista', () => {
  cy.get('body').should('not.contain.text', 'Produto Teste Automacao');
});

Then('eu devo ver a mensagem de erro {string}', (errorMessage) => {
  cy.get('body').should('contain.text', errorMessage);
});