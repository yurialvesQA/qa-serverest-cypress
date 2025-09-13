import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';

// Variáveis para armazenar dados entre steps
let userId;
let userData;

// Given steps
Given('que tenho acesso à API do Serverest', () => {
  // Verificar se a API está acessível
  cy.apiRequest('GET', '/').then((response) => {
    expect(response.status).to.eq(200);
  });
});

Given('existe um usuário cadastrado', () => {
  // Criar um usuário para teste
  userData = {
    nome: 'Usuário Teste API',
    email: `teste${Date.now()}@api.com`,
    password: '123456',
    administrador: 'true'
  };
  
  cy.apiRequest('POST', '/usuarios', userData).then((response) => {
    expect(response.status).to.eq(201);
    userId = response.body._id;
  });
});

// When steps
When('eu faço uma requisição POST para {string}', (endpoint) => {
  userData = {
    nome: 'João',
    email: 'joao@teste.com',
    password: '123456',
    administrador: 'true'
  };
  
  cy.apiRequest('POST', endpoint, userData).as('apiResponse');
});

When('eu envio os dados do usuário:', (dataTable) => {
  const user = dataTable.hashes()[0];
  userData = {
    nome: user.nome,
    email: user.email,
    password: user.password,
    administrador: user.administrador === 'true'
  };
  
  cy.apiRequest('POST', '/usuarios', userData).as('apiResponse');
});

When('eu faço uma requisição GET para {string}', (endpoint) => {
  const finalEndpoint = endpoint.replace('{id}', userId);
  cy.apiRequest('GET', finalEndpoint).as('apiResponse');
});

When('eu faço uma requisição PUT para {string}', (endpoint) => {
  const finalEndpoint = endpoint.replace('{id}', userId);
  userData = {
    nome: 'João',
    email: 'joao.novo@teste.com',
    password: '654321',
    administrador: 'false'
  };
  
  cy.apiRequest('PUT', finalEndpoint, userData).as('apiResponse');
});

When('eu envio os dados atualizados:', (dataTable) => {
  const user = dataTable.hashes()[0];
  userData = {
    nome: user.nome,
    email: user.email,
    password: user.password,
    administrador: user.administrador === 'true'
  };
  
  const finalEndpoint = `/usuarios/${userId}`;
  cy.apiRequest('PUT', finalEndpoint, userData).as('apiResponse');
});

When('eu faço uma requisição DELETE para {string}', (endpoint) => {
  const finalEndpoint = endpoint.replace('{id}', userId);
  cy.apiRequest('DELETE', finalEndpoint).as('apiResponse');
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

Then('o usuário deve ter um ID gerado', () => {
  cy.get('@apiResponse').then((response) => {
    expect(response.body._id).to.exist;
    expect(response.body._id).to.be.a('string');
  });
});

Then('eu devo receber os dados do usuário', () => {
  cy.get('@apiResponse').then((response) => {
    expect(response.body).to.have.property('_id');
    expect(response.body).to.have.property('nome');
    expect(response.body).to.have.property('email');
    expect(response.body).to.have.property('administrador');
  });
});

Then('o usuário deve ter nome, email e administrador', () => {
  cy.get('@apiResponse').then((response) => {
    expect(response.body.nome).to.exist;
    expect(response.body.email).to.exist;
    expect(response.body.administrador).to.exist;
  });
});

Then('eu devo receber uma lista de usuários', () => {
  cy.get('@apiResponse').then((response) => {
    expect(response.body).to.be.an('array');
    expect(response.body.length).to.be.greaterThan(0);
  });
});

Then('cada usuário deve ter id, nome, email e administrador', () => {
  cy.get('@apiResponse').then((response) => {
    response.body.forEach(user => {
      expect(user).to.have.property('_id');
      expect(user).to.have.property('nome');
      expect(user).to.have.property('email');
      expect(user).to.have.property('administrador');
    });
  });
});
