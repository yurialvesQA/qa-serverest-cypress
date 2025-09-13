import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';

// Variáveis para armazenar dados entre steps
let userId;
let userData;

// Given steps - específicos para usuários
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

// When steps - específicos para usuários - SEM CONDICIONAIS
When('eu faço uma requisição POST para {string}', (endpoint) => {
  const timestamp = Date.now();
  userData = {
    nome: 'João',
    email: `joao${timestamp}@teste.com`,
    password: '123456',
    administrador: 'true'
  };
  
  cy.apiRequest('POST', endpoint, userData).as('apiResponse');
});

When('eu faço uma requisição GET para {string}', (endpoint) => {
  if (endpoint === '/usuarios/{id}') {
    const finalEndpoint = endpoint.replace('{id}', userId);
    cy.apiRequest('GET', finalEndpoint).as('apiResponse');
  } else {
    cy.apiRequest('GET', endpoint).as('apiResponse');
  }
});

When('eu faço uma requisição PUT para {string}', (endpoint) => {
  const finalEndpoint = endpoint.replace('{id}', userId);
  const timestamp = Date.now();
  userData = {
    nome: 'João',
    email: `joao.novo${timestamp}@teste.com`,
    password: '654321',
    administrador: 'false'
  };
  
  cy.apiRequest('PUT', finalEndpoint, userData).as('apiResponse');
});

When('eu faço uma requisição DELETE para {string}', (endpoint) => {
  const finalEndpoint = endpoint.replace('{id}', userId);
  cy.apiRequest('DELETE', finalEndpoint).as('apiResponse');
});

When('eu envio os dados do usuário:', (dataTable) => {
  const user = dataTable.hashes()[0];
  const timestamp = Date.now();
  userData = {
    nome: user.nome,
    email: `${user.email.split('@')[0]}${timestamp}@${user.email.split('@')[1]}`,
    password: user.password,
    administrador: user.administrador
  };
  
  cy.apiRequest('POST', '/usuarios', userData).as('apiResponse');
});

When('eu envio os dados atualizados:', (dataTable) => {
  const user = dataTable.hashes()[0];
  const timestamp = Date.now();
  userData = {
    nome: user.nome,
    email: `${user.email.split('@')[0]}${timestamp}@${user.email.split('@')[1]}`,
    password: user.password,
    administrador: user.administrador
  };
  
  const finalEndpoint = `/usuarios/${userId}`;
  cy.apiRequest('PUT', finalEndpoint, userData).as('apiResponse');
});

// Then steps - específicos para usuários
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
    expect(response.body).to.have.property('usuarios');
    expect(response.body.usuarios).to.be.an('array');
    expect(response.body.usuarios.length).to.be.greaterThan(0);
  });
});

Then('cada usuário deve ter id, nome, email e administrador', () => {
  cy.get('@apiResponse').then((response) => {
    response.body.usuarios.forEach(user => {
      expect(user).to.have.property('_id');
      expect(user).to.have.property('nome');
      expect(user).to.have.property('email');
      expect(user).to.have.property('administrador');
    });
  });
});