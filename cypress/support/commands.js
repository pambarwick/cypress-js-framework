// dismiss the cookie/ad overlay that appears on automationexercise.com
Cypress.Commands.add('dismissAds', () => {
  cy.get('body').then(($body) => {
    if ($body.find('#Ad.closeButton').length) {
      cy.get('#Ad.closeButton').click();
    }
  });
});
