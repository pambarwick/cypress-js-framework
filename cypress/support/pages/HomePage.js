class HomePage {
  visit() {
    cy.visit('/');
    return this;
  }

  assertLoaded() {
    cy.title().should('contain', 'Automation Exercise');
    return this;
  }

  assertNavVisible() {
    cy.get('.navbar-nav').should('be.visible');
    return this;
  }

  navigateTo(linkText) {
    cy.get('.navbar-nav').contains(linkText).click();
    return this;
  }
}

export default HomePage;
