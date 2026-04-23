import LoginPage from '../support/pages/LoginPage';

const loginPage = new LoginPage();

describe('Login', () => {
  beforeEach(() => {
    loginPage.visit();
  });

  it('displays the login form', () => {
    loginPage.assertFormVisible();
  });

  it('shows error for incorrect credentials', () => {
    loginPage.login('wrong@example.com', 'wrongpassword');
    loginPage.assertErrorVisible();
  });

  it('shows error for unregistered email', () => {
    loginPage.login('notregistered@test.com', 'Password123');
    loginPage.assertErrorVisible();
  });

  it('stays on login page after failed login', () => {
    loginPage.login('bad@email.com', 'badpassword');
    cy.url().should('include', '/login');
  });
});
