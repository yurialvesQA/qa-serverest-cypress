import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';

// Variáveis para armazenar dados entre steps
let productId;
let productData;
let authToken;

// Given steps
Given('eu estou autenticado como administrador', () => {
  // Fazer login para obter token de autenticação
  const loginData = {
    email: 'fulano@qa.com',
    password: 'teste'
  };
  
  cy.apiRequest('POST', '/login', loginData).then((response) => {
    expect(response.status).to.eq(200);
    authToken = response.body.authorization;
  });
});

Given('existe um produto cadastrado via API', () => {
  // Criar um produto para teste
  productData = {
    nome: 'Produto Teste API',
    preco: 9999,
    descricao: 'Descrição do produto teste via API',
    quantidade: 10,
    imagem: 'img.jpg'
  };
  
  cy.apiRequest('POST', '/produtos', productData, {
    'Authorization': authToken
  }).then((response) => {
    expect(response.status).to.eq(201);
    productId = response.body._id;
  });
});

// When steps
When('eu faço uma requisição POST para {string}', (endpoint) => {
  productData = {
    nome: 'Produto API',
    preco: 9999,
    descricao: 'Produto via API',
    quantidade: 10,
    imagem: 'img.jpg'
  };
  
  cy.apiRequest('POST', endpoint, productData, {
    'Authorization': authToken
  }).as('apiResponse');
});

When('eu envio os dados do produto:', (dataTable) => {
  const product = dataTable.hashes()[0];
  productData = {
    nome: product.nome,
    preco: parseInt(product.preco),
    descricao: product.descricao,
    quantidade: parseInt(product.quantidade),
    imagem: product.imagem
  };
  
  cy.apiRequest('POST', '/produtos', productData, {
    'Authorization': authToken
  }).as('apiResponse');
});

When('eu faço uma requisição GET para {string}', (endpoint) => {
  const finalEndpoint = endpoint.replace('{id}', productId);
  cy.apiRequest('GET', finalEndpoint).as('apiResponse');
});

When('eu faço uma requisição PUT para {string}', (endpoint) => {
  const finalEndpoint = endpoint.replace('{id}', productId);
  productData = {
    nome: 'Produto Editado',
    preco: 14999,
    descricao: 'Produto editado via API',
    quantidade: 20,
    imagem: 'img2.jpg'
  };
  
  cy.apiRequest('PUT', finalEndpoint, productData, {
    'Authorization': authToken
  }).as('apiResponse');
});

When('eu envio os dados atualizados:', (dataTable) => {
  const product = dataTable.hashes()[0];
  productData = {
    nome: product.nome,
    preco: parseInt(product.preco),
    descricao: product.descricao,
    quantidade: parseInt(product.quantidade),
    imagem: product.imagem
  };
  
  const finalEndpoint = `/produtos/${productId}`;
  cy.apiRequest('PUT', finalEndpoint, productData, {
    'Authorization': authToken
  }).as('apiResponse');
});

When('eu faço uma requisição DELETE para {string}', (endpoint) => {
  const finalEndpoint = endpoint.replace('{id}', productId);
  cy.apiRequest('DELETE', finalEndpoint, null, {
    'Authorization': authToken
  }).as('apiResponse');
});

// Then steps
Then('eu devo receber status code {int}', (statusCode) => {
  cy.get('@apiResponse').then((response) => {
    expect(response.status).to.eq(statusCode);
  });
});

Then('eu devo receber a mensagem {string}', (message) => {
  cy.get('@apiResponse').then((response) => {
    expect(response.body.message).to.eq(message);
  });
});

Then('o produto deve ter um ID gerado', () => {
  cy.get('@apiResponse').then((response) => {
    expect(response.body._id).to.exist;
    expect(response.body._id).to.be.a('string');
  });
});

Then('eu devo receber os dados do produto', () => {
  cy.get('@apiResponse').then((response) => {
    expect(response.body).to.have.property('_id');
    expect(response.body).to.have.property('nome');
    expect(response.body).to.have.property('preco');
    expect(response.body).to.have.property('descricao');
    expect(response.body).to.have.property('quantidade');
  });
});

Then('o produto deve ter nome, preço, descrição e quantidade', () => {
  cy.get('@apiResponse').then((response) => {
    expect(response.body.nome).to.exist;
    expect(response.body.preco).to.exist;
    expect(response.body.descricao).to.exist;
    expect(response.body.quantidade).to.exist;
  });
});

Then('eu devo receber uma lista de produtos', () => {
  cy.get('@apiResponse').then((response) => {
    expect(response.body).to.be.an('array');
    expect(response.body.length).to.be.greaterThan(0);
  });
});

Then('cada produto deve ter id, nome, preço, descrição e quantidade', () => {
  cy.get('@apiResponse').then((response) => {
    response.body.forEach(product => {
      expect(product).to.have.property('_id');
      expect(product).to.have.property('nome');
      expect(product).to.have.property('preco');
      expect(product).to.have.property('descricao');
      expect(product).to.have.property('quantidade');
    });
  });
});
