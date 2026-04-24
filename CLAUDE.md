# Cypress JavaScript Framework

## What this is
End-to-end test framework using Cypress and JavaScript, targeting [Automation Exercise](https://automationexercise.com) — a practice e-commerce site.

## Running tests
```bash
npm test            # Run all tests headless
npm run test:open   # Open Cypress UI (interactive mode)
```

## Project structure
```
cypress/
├── e2e/            # Test specs — one file per feature area
└── support/
    ├── pages/      # Page Object Models — one class per page
    ├── commands.js # Custom Cypress commands
    └── e2e.js      # Support file (imports commands)
```

## Conventions
- Page objects use method chaining — every method returns `this`
- Selectors use `data-qa` attributes where available (automationexercise.com provides these)
- Custom commands live in `cypress/support/commands.js`
- No `cy.wait()` for arbitrary time — rely on Cypress's built-in retry-ability

## Adding a new page
1. Create `cypress/support/pages/NewPage.js` as a class with chainable methods
2. Import and instantiate it in the relevant spec file

## Adding a new test
- Create a new `.cy.js` file in `cypress/e2e/`
- Import the relevant page object(s) at the top

## CI
GitHub Actions uses the official `cypress-io/github-action` on every push. Config at `.github/workflows/cypress.yml`.
