// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })


Cypress.Commands.add('adicionarProduto', (produtoIndex, tamanho, cor) => {
  cy.get('.product').eq(produtoIndex).click()
  cy.get(`.button-variable-item-${tamanho}`).click()
  cy.get(`.button-variable-item-${cor}`).click()
  cy.get('.single_add_to_cart_button').click()
  cy.get('.woocommerce-message').should('contain', 'foi adicionado no seu carrinho')
  cy.get('.logo-in-theme > .logo > a > .logo-img').click()
})

Cypress.Commands.add('preencherCheckout', (dados) => {
  cy.get('#billing_first_name').type(dados.nome)
  cy.get('#billing_last_name').type(dados.sobrenome)
  if (dados.empresa) cy.get('#billing_company').type(dados.empresa)
  cy.get('#billing_country').select(dados.pais, { force: true })
  cy.get('#billing_address_1').type(dados.endereco)
  if (dados.complemento) cy.get('#billing_address_2').type(dados.complemento)
  cy.get('#billing_city').type(dados.cidade)
  cy.get('#billing_state').select(dados.estado, { force: true })
  cy.get('#billing_postcode').type(dados.cep)
  cy.get('#billing_phone').type(dados.telefone)
  cy.get('#billing_email').type(dados.email)
  cy.get('#terms').check({ force: true }) // Aceita os termos
})


Cypress.Commands.add('login', (usuario, senha) => {
    cy.get('#username').type(usuario)
    cy.get('#password').type(senha, {log: false})
    cy.get('.woocommerce-form > .button').click()
});

