/// <reference types="cypress" />

context('Exercicio - Testes End-to-end - Fluxo de pedido', () => {
    
    beforeEach(() => {
        cy.visit('http://lojaebac.ebaconline.art.br/')
    });

    it('Deve fazer um pedido na loja Ebac Shop de ponta a ponta', () => {
  cy.adicionarProduto(0, 'M', 'Red')
  cy.adicionarProduto(1, 'S', 'Blue')
  cy.adicionarProduto(2, 'XL', 'Gray')
  cy.adicionarProduto(3, 'S', 'Yellow')

  // Ir para o carrinho
 cy.get('.dropdown-toggle > .text-skin > .icon-basket').click()
 cy.get('#cart > .dropdown-menu > .widget_shopping_cart_content > .mini_cart_content > .mini_cart_inner > .mcart-border > .buttons > .view-cart').click()
 cy.get('.checkout-button').click()

 // Preencher checkout
  cy.preencherCheckout({
    nome: 'Deivid',
    sobrenome: 'Ferreira',
    pais: 'Brasil',
    endereco: 'Rua Teste, 123',
    cidade: 'São Paulo',
    estado: 'São Paulo',
    cep: '01001-000',
    telefone: '11999999999',
    email: 'joao@teste.com'
  })

  // Finalizar compra
  cy.get('#place_order').click()

  // Validar sucesso
  cy.get('.woocommerce-notice').should('contain', 'pedido foi recebido')

 


 

  
})
});