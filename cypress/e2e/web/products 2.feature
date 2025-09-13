@web @products
Feature: Gerenciamento de Produtos
  Como usuário logado no sistema
  Eu quero gerenciar produtos
  Para controlar o catálogo da loja

  @CT06
  Scenario: Cadastrar novo produto
    Given que estou logado no sistema
    And eu estou na página de produtos
    When eu clico no botão "Cadastrar"
    And eu preencho o nome do produto "Produto Teste"
    And eu preencho o preço "99.99"
    And eu preencho a descrição "Descrição do produto teste"
    And eu preencho a quantidade "10"
    And eu clico no botão "Cadastrar"
    Then eu devo ver a mensagem de sucesso "Cadastro realizado com sucesso"
    And o produto deve aparecer na lista

  @CT07
  Scenario: Buscar produto existente
    Given que estou logado no sistema
    And eu estou na página de produtos
    And existe um produto cadastrado
    When eu preencho o campo de busca com o nome do produto
    And eu clico no botão "Pesquisar"
    Then eu devo ver o produto na lista de resultados

  @CT08
  Scenario: Editar produto existente
    Given que estou logado no sistema
    And eu estou na página de produtos
    And existe um produto cadastrado
    When eu clico no botão "Editar" do produto
    And eu altero o preço para "149.99"
    And eu clico no botão "Salvar"
    Then eu devo ver a mensagem de sucesso "Produto editado com sucesso"
    And o produto deve ter o novo preço

  @CT09
  Scenario: Excluir produto
    Given que estou logado no sistema
    And eu estou na página de produtos
    And existe um produto cadastrado
    When eu clico no botão "Excluir" do produto
    And eu confirmo a exclusão
    Then eu devo ver a mensagem de sucesso "Produto excluído com sucesso"
    And o produto não deve mais aparecer na lista

  @CT10
  Scenario: Validar campos obrigatórios no cadastro
    Given que estou logado no sistema
    And eu estou na página de produtos
    When eu clico no botão "Cadastrar"
    And eu clico no botão "Cadastrar" sem preencher os campos
    Then eu devo ver a mensagem de erro "Nome é obrigatório"
    And eu devo ver a mensagem de erro "Preço é obrigatório"
    And eu devo ver a mensagem de erro "Descrição é obrigatória"
    And eu devo ver a mensagem de erro "Quantidade é obrigatória"
