@api @users
Feature: API de Usuários
  Como desenvolvedor
  Eu quero testar a API de usuários
  Para garantir que as operações CRUD funcionem corretamente

  @CT11
  Scenario: Cadastrar novo usuário via API
    Given que tenho acesso à API do Serverest
    When eu faço uma requisição POST para "/usuarios"
    And eu envio os dados do usuário:
      | nome  | email           | password | administrador |
      | João  | joao@teste.com  | 123456   | true          |
    Then eu devo receber status code 201
    And eu devo receber a mensagem "Cadastro realizado com sucesso"
    And o usuário deve ter um ID gerado

  @CT12
  Scenario: Buscar usuário por ID
    Given que tenho acesso à API do Serverest
    And existe um usuário cadastrado
    When eu faço uma requisição GET para "/usuarios/{id}"
    Then eu devo receber status code 200
    And eu devo receber os dados do usuário
    And o usuário deve ter nome, email e administrador

  @CT13
  Scenario: Listar todos os usuários
    Given que tenho acesso à API do Serverest
    When eu faço uma requisição GET para "/usuarios"
    Then eu devo receber status code 200
    And eu devo receber uma lista de usuários
    And cada usuário deve ter id, nome, email e administrador

  @CT14
  Scenario: Editar usuário existente
    Given que tenho acesso à API do Serverest
    And existe um usuário cadastrado
    When eu faço uma requisição PUT para "/usuarios/{id}"
    And eu envio os dados atualizados:
      | nome  | email              | password | administrador |
      | João  | joao.novo@teste.com| 654321   | false         |
    Then eu devo receber status code 200
    And eu devo receber a mensagem "Registro alterado com sucesso"

  @CT15
  Scenario: Excluir usuário
    Given que tenho acesso à API do Serverest
    And existe um usuário cadastrado
    When eu faço uma requisição DELETE para "/usuarios/{id}"
    Then eu devo receber status code 200
    And eu devo receber a mensagem "Registro excluído com sucesso"
