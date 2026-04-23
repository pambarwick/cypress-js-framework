import CartPage from '../support/pages/CartPage';

const cartPage = new CartPage();

describe('Cart', () => {
  it('loads the cart page', () => {
    cartPage.visit();
    cartPage.assertLoaded();
  });

  it('shows empty cart for a new session', () => {
    cartPage.visit();
    cartPage.assertEmpty();
  });
});
