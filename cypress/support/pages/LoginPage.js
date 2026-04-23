class LoginPage {
  visit() {
    cy.visit('/login');
    return this;
  }

  login(email, password) {
    cy.get('[data-qa="login-email"]').type(email);
    cy.get('[data-qa="login-password"]').type(password);
    cy.get('[data-qa="login-button"]').click();
    return this;
  }

  assertErrorVisible() {
    cy.get('.login-form p').should('be.visible')
      .and('contain', 'Your email or password is incorrect!');
    return this;
  }

  assertFormVisible() {
    cy.get('[data-qa="login-email"]').should('be.visible');
    cy.get('[data-qa="login-password"]').should('be.visible');
    cy.get('[data-qa="login-button"]').should('be.visible');
    return this;
  }
}

export default LoginPage;
