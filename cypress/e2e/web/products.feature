@web @products
Feature: Gerenciamento de Produtos
  Como usuário logado no sistema
  Eu quero gerenciar produtos
  Para controlar o catálogo da loja

  @CT06
  Scenario: Cadastrar novo produto
    Given que estou logado no sistema
    And eu estou na página de produtos
    And eu preencho o nome do produto "Produto Teste Automacao"
    And eu preencho o preço "100"
    And eu preencho a descrição "Descrição do produto teste"
    And eu preencho a quantidade "10"
    And eu clico no botão "Cadastrar" para salvar
    Then o produto deve aparecer na lista

@CT07
  Scenario: Buscar produto existente
    Given que estou logado no sistema
    And eu estou na página de produtos
    And existe um produto cadastrado via WEB
    When eu preencho o campo de busca com o nome do produto
    And eu clico no botão "Pesquisar"
    Then eu devo ver o produto na lista de resultados

@CT08
  Scenario: Excluir produto
    Given que estou logado no sistema
    And eu estou na página de produtos
    And existe o produto "Produto Teste Automacao" cadastrado
    When eu clico no botão "Excluir" do produto
    And eu confirmo a exclusão
    Then o produto não deve mais aparecer na lista


