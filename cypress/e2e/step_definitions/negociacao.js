import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("que o cliente acessa o simulador de negociação", () => {
  // O Cypress vai acessar o site PHP que está rodando no outro container
  cy.visit("/");
});

Given("a dívida inicial exibida é de {string} reais", (valorEsperado) => {
  // Verifica se o valor "100.00" está na tela no elemento correto
  cy.get("#valor-divida").should("have.text", valorEsperado);
});

When("ele clica no botão de pagar {string}", (formaPagamento) => {
  // Encontra o botão e clica nele
  cy.get("#btn-pagar-vista").click();
});

Then("o sistema deve exibir a mensagem {string}", (mensagemEsperada) => {
  // Garante que o texto de sucesso apareceu na tela para o usuário
  cy.get("#mensagem-resultado").should("have.text", mensagemEsperada);
});