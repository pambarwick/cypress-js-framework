class CartPage {
  visit() {
    cy.visit('/view_cart');
    return this;
  }

  assertLoaded() {
    cy.url().should('include', 'view_cart');
    return this;
  }

  assertEmpty() {
    cy.get('#empty_cart').should('be.visible');
    return this;
  }

  assertNotEmpty() {
    cy.get('.cart_info table tbody tr').should('have.length.greaterThan', 0);
    return this;
  }

  getCartItems() {
    return cy.get('.cart_info table tbody tr');
  }
}

export default CartPage;
