@web @login
Feature: Login no Serverest
  Como usuário do sistema Serverest
  Eu quero fazer login na aplicação
  Para acessar as funcionalidades do sistema

  @CT01
  Scenario: Login bem-sucedido com credenciais válidas
    Given que estou na página de login
    When eu preencho o email "fulano@qa.com"
    And eu preencho a senha "teste"
    And eu clico no botão "Entrar"
    Then eu devo ser redirecionado para a página inicial
    And eu devo ver a mensagem de boas-vindas

  @CT02
  Scenario: Login com email inválido
    Given que estou na página de login
    When eu preencho o email "email@invalido.com"
    And eu preencho a senha "teste"
    And eu clico no botão "Entrar"
    Then eu devo ver a mensagem de erro "Email e/ou senha inválidos"

  @CT03
  Scenario: Login com senha inválida
    Given que estou na página de login
    When eu preencho o email "fulano@qa.com"
    And eu preencho a senha "senhaerrada"
    And eu clico no botão "Entrar"
    Then eu devo ver a mensagem de erro "Email e/ou senha inválidos"

  @CT04
  Scenario: Login com campos vazios
    Given que estou na página de login
    When eu clico no botão "Entrar"
    Then eu devo ver a mensagem de erro "Email é obrigatório"

  @CT05
  Scenario: Logout do sistema
    Given que estou logado no sistema
    When eu clico no botão de logout
    Then eu devo ser redirecionado para a página de login
    And eu devo ver o formulário de login
