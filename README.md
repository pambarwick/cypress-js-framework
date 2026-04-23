# Cypress JavaScript Framework

![Cypress Tests](https://github.com/pambarwick/cypress-js-framework/actions/workflows/cypress.yml/badge.svg)

An end-to-end test automation framework built with Cypress and JavaScript, testing [Automation Exercise](https://automationexercise.com) — a practice e-commerce site.

## Test Suites

| Suite | Coverage |
|-------|----------|
| Homepage | Page load, navigation, title |
| Login | Form visibility, invalid credentials, error handling |
| Products | Product listing, search, results |
| Cart | Cart page load, empty cart state |

## Structure

```
cypress/
├── e2e/
│   ├── homepage.cy.js
│   ├── login.cy.js
│   ├── products.cy.js
│   └── cart.cy.js
└── support/
    ├── pages/
    │   ├── HomePage.js
    │   ├── LoginPage.js
    │   ├── ProductsPage.js
    │   └── CartPage.js
    ├── commands.js
    └── e2e.js
```

## Getting Started

```bash
npm install
```

## Running Tests

```bash
npm test                  # Run all tests headless
npm run test:open         # Open Cypress UI
```

## Features

- **Page Object Model** — consistent with industry standard practices
- **Custom commands** — reusable Cypress commands in `support/commands.js`
- **CI/CD** — GitHub Actions pipeline using official Cypress action
- **Real target** — tests run against a live practice e-commerce site

## Author

Pamela Barwick · [LinkedIn](https://www.linkedin.com/in/pamela-barwick-84329117b) · [GitHub](https://github.com/pambarwick)
