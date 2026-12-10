# 🎭 Playwright E2E Portfolio

[![Playwright Tests](https://github.com/kellmv-commits/playwright-e2e-portfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/kellmv-commits/playwright-e2e-portfolio/actions/workflows/playwright.yml)

Automação de testes E2E com **Playwright + TypeScript** no [SauceDemo](https://www.saucedemo.com), uma loja pública criada para prática de automação.

## 🎯 O que este projeto mostra

- **Page Object Model**: cada página com seus elementos e ações em `pages/`
- **Massa de teste por variável de ambiente**: troca de usuário sem alterar os testes (`TEST_USER`)
- Localizadores estáveis via `data-test` (`getByTestId`)
- **CI com GitHub Actions**: os testes rodam a cada push, com relatório HTML anexado
- Screenshot e trace automáticos quando um teste falha

## 📁 Estrutura

```
├── .github/workflows/   # pipeline de CI
├── data/                # massas de teste
├── pages/               # Page Objects
├── tests/               # cenários de teste
└── playwright.config.ts
```

## ▶️ Como rodar

```bash
npm install
npx playwright install chromium

npm test                 # todos os testes
npm run test:ui          # modo interativo
npm run report           # abre o último relatório
```

Trocando a massa de teste:

```bash
# Linux/Mac
TEST_USER=problem npm test

# Windows PowerShell
$env:TEST_USER="problem"; npm test
```

Usuários disponíveis: `standard` (padrão), `locked`, `problem`, `performance`.

## 🗺️ Roadmap

- [x] Estrutura do projeto, Page Object e CI
- [ ] Login: sucesso, usuário bloqueado e campos obrigatórios
- [ ] Inventário: ordenação e adicionar ao carrinho
- [ ] Checkout completo (fluxo positivo e validações)
- [ ] Relatório publicado no GitHub Pages
