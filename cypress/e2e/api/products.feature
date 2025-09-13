@api @products
Feature: API de Produtos
  Como desenvolvedor
  Eu quero testar a API de produtos
  Para garantir que as operações CRUD funcionem corretamente

  @CT16
  Scenario: Cadastrar novo produto via API
    Given que tenho acesso à API do Serverest
    And eu estou autenticado como administrador
    When eu faço uma requisição POST para "/produtos"
    And eu envio os dados do produto:
      | nome        | preco | descricao           | quantidade | imagem |
      | Produto API | 9999  | Produto via API     | 10         | img.jpg|
    Then eu devo receber status code 201
    And eu devo receber a mensagem "Cadastro realizado com sucesso"
    And o produto deve ter um ID gerado

  @CT17
  Scenario: Buscar produto por ID
    Given que tenho acesso à API do Serverest
    And existe um produto cadastrado via API
    When eu faço uma requisição GET para "/produtos/{id}"
    Then eu devo receber status code 200
    And eu devo receber os dados do produto
    And o produto deve ter nome, preço, descrição e quantidade

  @CT18
  Scenario: Listar todos os produtos
    Given que tenho acesso à API do Serverest
    When eu faço uma requisição GET para "/produtos"
    Then eu devo receber status code 200
    And eu devo receber uma lista de produtos
    And cada produto deve ter id, nome, preço, descrição e quantidade

  @CT19
  Scenario: Editar produto existente
    Given que tenho acesso à API do Serverest
    And eu estou autenticado como administrador
    And existe um produto cadastrado via API
    When eu faço uma requisição PUT para "/produtos/{id}"
    And eu envio os dados atualizados do produto:
      | nome           | preco | descricao              | quantidade | imagem |
      | Produto Editado| 14999 | Produto editado via API| 20         | img2.jpg|
    Then eu devo receber status code 200
    And eu devo receber a mensagem "Registro alterado com sucesso"

  @CT20
  Scenario: Excluir produto
    Given que tenho acesso à API do Serverest
    And eu estou autenticado como administrador
    And existe um produto cadastrado via API
    When eu faço uma requisição DELETE para "/produtos/{id}"
    Then eu devo receber status code 200
    And eu devo receber a mensagem "Registro excluído com sucesso"
