class ProductsPage {
  visit() {
    cy.visit('/products');
    return this;
  }

  search(query) {
    cy.get('#search_product').type(query);
    cy.get('#submit_search').click();
    return this;
  }

  assertProductsVisible() {
    cy.get('.product-image-wrapper').should('have.length.greaterThan', 0);
    return this;
  }

  assertSearchHeadingVisible() {
    cy.contains('h2', 'Searched Products').should('be.visible');
    return this;
  }

  getProductNames() {
    return cy.get('.productinfo p');
  }

  getProductCount() {
    return cy.get('.product-image-wrapper');
  }
}

export default ProductsPage;
