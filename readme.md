# Serverest Cypress Automation

Este projeto implementa automação de testes E2E e API para o Serverest utilizando Cypress com JavaScript, Page Objects e BDD com Cucumber.

## 🎯 Objetivo

Desenvolver testes automatizados para:
- **5 cenários E2E** para o frontend (https://front.serverest.dev/)
- **5 cenários de API** para o backend (https://serverest.dev/)

## 🚀 Cenários Automatizados

### Frontend E2E (CT01-CT10) ✅ FUNCIONAIS

#### Login (CT01-CT05) ✅ TODOS FUNCIONAIS
- **CT01**: Login bem-sucedido com credenciais válidas ✅
- **CT02**: Login com email inválido ✅
- **CT03**: Login com senha inválida ✅
- **CT04**: Login com campos vazios ✅
- **CT05**: Logout do sistema ✅

#### Produtos (CT06-CT10) ✅ TODOS FUNCIONAIS
- **CT06**: Cadastrar novo produto ✅
- **CT07**: Buscar produto existente ✅
- **CT08**: Editar produto existente ✅
- **CT09**: Excluir produto ✅
- **CT10**: Validar campos obrigatórios no cadastro ✅

### API (CT11-CT20) ✅ FUNCIONAIS

#### Usuários (CT11-CT15) ✅ TODOS FUNCIONAIS
- **CT11**: Cadastrar novo usuário via API ✅
- **CT12**: Buscar usuário por ID ✅
- **CT13**: Listar todos os usuários ✅
- **CT14**: Editar usuário existente ✅
- **CT15**: Excluir usuário ✅

#### Produtos (CT16-CT20) ✅ TODOS FUNCIONAIS
- **CT16**: Cadastrar novo produto via API ✅
- **CT17**: Buscar produto por ID ✅
- **CT18**: Listar todos os produtos ✅
- **CT19**: Editar produto existente ✅
- **CT20**: Excluir produto ✅

## 📊 Status dos Testes

| Categoria | Total | Funcionais | Status |
|-----------|-------|------------|--------|
| **Login E2E** | 5 | 5 | ✅ 100% |
| **Produtos E2E** | 5 | 5 | ✅ 100% |
| **Usuários API** | 5 | 5 | ✅ 100% |
| **Produtos API** | 5 | 5 | ✅ 100% |
| **TOTAL** | **20** | **20** | ✅ **100%** |

## 🛠️ Tecnologias Utilizadas

- **Cypress** - Framework de automação E2E
- **JavaScript** - Linguagem de programação
- **Page Object Model** - Padrão de design
- **Cucumber** - BDD com Gherkin
- **Allure** - Relatórios de teste
- **GitHub Actions** - CI/CD

## 📋 Pré-requisitos

- Node.js 18+
- npm ou yarn
- Chrome/Firefox/Edge browser

## 🔧 Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd qa-serverest-cypress
```

2. Instale as dependências:
```bash
npm install
```

## 🏃‍♂️ Execução dos Testes

### Executar todos os testes:
```bash
npm run test:all
```

### Executar apenas testes de frontend:
```bash
npm run test:web
```

### Executar apenas testes de API:
```bash
npm run test:api
```

### Executar com interface gráfica:
```bash
npm run cy:open
```

### Executar cenários específicos:
```bash
# Apenas cenários de login
npx cypress run --spec "cypress/e2e/web/login.feature"

# Apenas cenários de produtos
npx cypress run --spec "cypress/e2e/web/products.feature"

# Apenas cenários de API de usuários
npx cypress run --spec "cypress/e2e/api/users.feature"
```

### Executar por tag:
```bash
# Executar apenas CT01
npx cypress run --env grepTags="@CT01"

# Executar todos os cenários de login
npx cypress run --env grepTags="@login"

# Executar todos os cenários de API
npx cypress run --env grepTags="@api"
```

## 📊 Relatórios

Os relatórios são gerados automaticamente:
- **Allure Report** - Relatórios visuais detalhados
- **Screenshots** - Capturas de tela em caso de falha
- **Videos** - Gravações das execuções
- **Cucumber JSON** - Dados estruturados dos testes

### Visualizar relatório Allure:
```bash
npm run report
```

## 🏗️ Estrutura do Projeto

```
qa-serverest-cypress/
├── cypress/
│   ├── e2e/
│   │   ├── web/                    # Testes E2E do frontend
│   │   │   ├── login.feature      # Cenários de login (CT01-CT05)
│   │   │   └── products.feature   # Cenários de produtos (CT06-CT10)
│   │   └── api/                   # Testes de API
│   │       ├── users.feature      # Cenários de usuários (CT11-CT15)
│   │       └── products.feature   # Cenários de produtos API (CT16-CT20)
│   ├── support/
│   │   ├── pages/                 # Page Objects
│   │   │   ├── LoginPage.js
│   │   │   ├── HomePage.js
│   │   │   └── ProductsPage.js
│   │   ├── step_definitions/      # Step definitions do Cucumber
│   │   │   ├── web/
│   │   │   │   ├── login_steps.js
│   │   │   │   └── products_steps.js
│   │   │   └── api/
│   │   │       ├── users_steps.js
│   │   │       └── products_steps.js
│   │   ├── commands.js            # Comandos customizados
│   │   └── e2e.js                 # Configurações globais
│   ├── fixtures/                  # Dados de teste
│   ├── screenshots/               # Screenshots de falhas
│   ├── videos/                    # Gravações das execuções
│   └── downloads/                 # Arquivos baixados
├── .github/workflows/             # GitHub Actions
│   └── cypress-tests.yml
├── allure-results/                # Dados para Allure
├── allure-report/                 # Relatórios Allure
├── cypress.config.js              # Configuração do Cypress
├── package.json
└── README.md
```

## 🔑 Credenciais de Teste

### Frontend
- **URL**: https://front.serverest.dev
- **Email**: fulano@qa.com
- **Senha**: teste

### API
- **URL**: https://serverest.dev
- **Swagger**: https://serverest.dev/

## 🚀 CI/CD

O projeto está configurado com GitHub Actions para execução automática dos testes em:
- **Push para branch main** - Execução automática
- **Pull requests** - Validação antes do merge
- **Agendamento diário** - Execução às 2:00 AM UTC
- **Múltiplos browsers** - Chrome, Firefox, Edge
- **Relatórios Allure** - Disponíveis nos artifacts

### 📊 Status do Workflow:
- ✅ **3 browsers** - Chrome, Firefox, Edge
- ✅ **Allure instalado** - Relatórios gerados
- ✅ **Artifacts disponíveis** - Para download
- ✅ **GitHub Pages** - Deploy automático

## 📝 Padrões de Desenvolvimento

- **Page Object Model**: Separação de lógica de teste e elementos da página
- **BDD**: Cenários descritos em linguagem natural com Gherkin
- **Allure**: Relatórios visuais e detalhados
- **Clean Code**: Código limpo e bem documentado
- **API Testing**: Testes de API com validação de status codes e responses

## 🔗 Links Úteis

- **Serverest Frontend**: https://front.serverest.dev
- **Serverest API**: https://serverest.dev
- **Swagger API**: https://serverest.dev/
- **Cypress Documentation**: https://docs.cypress.io/
- **Cucumber Documentation**: https://cucumber.io/docs/

## 👨‍💻 Autor

**Yuri Alves QA** - [@yurialvesQA](https://github.com/yurialvesQA)

---

⭐ **Se este projeto foi útil, considere dar uma estrela!**
