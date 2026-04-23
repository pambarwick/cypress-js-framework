import ProductsPage from '../support/pages/ProductsPage';

const productsPage = new ProductsPage();

describe('Products', () => {
  beforeEach(() => {
    productsPage.visit();
  });

  it('displays products on the page', () => {
    productsPage.assertProductsVisible();
  });

  it('shows more than one product', () => {
    productsPage.getProductCount().should('have.length.greaterThan', 1);
  });

  it('searches for a product and shows results', () => {
    productsPage.search('dress');
    productsPage.assertSearchHeadingVisible();
    productsPage.assertProductsVisible();
  });

  it('search results are relevant to the query', () => {
    productsPage.search('top');
    productsPage.getProductNames().each(($el) => {
      cy.wrap($el).invoke('text').then((text) => {
        expect(text.toLowerCase()).to.match(/top|shirt|blouse/i);
      });
    });
  });

  it('shows no results for gibberish search', () => {
    productsPage.search('xyzxyzxyz123');
    cy.contains('h2', 'Searched Products').should('be.visible');
    cy.get('.product-image-wrapper').should('have.length', 0);
  });
});
