// cypress/e2e/acessar_login.cy.js
describe("Acessar página de login", () => {
  it("deve abrir a página de login", () => {
    cy.visit("http://localhost:4200/login");
  });
});
