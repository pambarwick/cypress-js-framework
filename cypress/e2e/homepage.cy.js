import HomePage from '../support/pages/HomePage';

const homePage = new HomePage();

describe('Homepage', () => {
  beforeEach(() => {
    homePage.visit();
  });

  it('loads with the correct title', () => {
    homePage.assertLoaded();
  });

  it('shows the navigation bar', () => {
    homePage.assertNavVisible();
  });

  it('navigates to the Products page', () => {
    homePage.navigateTo('Products');
    cy.url().should('include', '/products');
  });

  it('navigates to the Login page', () => {
    homePage.navigateTo('Signup / Login');
    cy.url().should('include', '/login');
  });
});
