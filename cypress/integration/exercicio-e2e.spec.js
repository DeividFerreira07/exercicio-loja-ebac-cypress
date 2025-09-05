/// <reference types="cypress" />

context('Exercicio - Testes End-to-end - Fluxo de pedido', () => {
    
    beforeEach(() => {
        cy.visit('http://lojaebac.ebaconline.art.br/')
    });

    it('Deve fazer um pedido na loja Ebac Shop de ponta a ponta', () => {
        // Selecionar produto 1
        cy.get('.product').first().click()
        cy.get('.button-variable-item-L').click()  
        cy.get('.button-variable-item-Red').click()      
        cy.get('.single_add_to_cart_button').click()
        cy.get('.single_add_to_cart_button').click()
        cy.get('.woocommerce-message').should('contain', 'foi adicionado no seu carrinho')
        cy.get('.logo-in-theme > .logo > a > .logo-img').click()

        // Selecionar produto 2
        cy.get('.product').eq(1).click()
        cy.get('.button-variable-item-S').click()
        cy.get('.button-variable-item-Blue').click()
        cy.get('.single_add_to_cart_button').click()
        cy.get('.woocommerce-message').should('contain', 'foi adicionado no seu carrinho')
        cy.get('.logo-in-theme > .logo > a > .logo-img').click()

        // Selecionar produto 3
        cy.get('.product').eq(2).click()
        cy.get('.button-variable-item-XL').click()
        cy.get('.button-variable-item-Gray').click()
        cy.get('.single_add_to_cart_button').click()
        cy.get('.woocommerce-message').should('contain', 'foi adicionado no seu carrinho')
        cy.get('.logo-in-theme > .logo > a > .logo-img').click()

        // Selecionar produto 4
        cy.get('.product').eq(3).click()
        cy.get('.button-variable-item-S').click()
        cy.get('.button-variable-item-Yellow').click()
        cy.get('.single_add_to_cart_button').click()
        cy.get('.woocommerce-message').should('contain', 'foi adicionado no seu carrinho')



        // Ir para o carrinho
        cy.get('.woocommerce-message > .button').click()

        // Validar produtos no carrinho
        cy.get('.cart_item').should('have.length', 4)

        // Finalizar compra
        cy.get('.checkout-button').click()

        // Preencher dados de checkout
        cy.get('#billing_first_name').type('Deivid')
        cy.get('#billing_last_name').type('Ferreira')
        cy.get('#billing_address_1').type('Rua Teste, 123')
        cy.get('#billing_city').type('São Paulo')
        cy.get('#billing_postcode').type('01001000')
        cy.get('#billing_phone').type('11999999999')
        cy.get('#billing_email').type('deivid.teste@qa.com')
        cy.get('#select2-billing_country-container').click()
        cy.get('.select2-search__field').type('Brasil{enter}')
        cy.get('#select2-billing_state-container').click()
        cy.get('.select2-search__field').type('São Paulo{enter}')

        // Escolher método de pagamento
        cy.get('#payment_method_cod').check()

        // Finalizar pedido
        cy.get('#place_order').click()
        cy.get('#terms').click()
        cy.get('#place_order').click()

        // Validar mensagem de sucesso
        cy.get('.woocommerce-notice').should('contain', 'Obrigado. Seu pedido foi recebido.')
        //cy.get('.woocommerce-notice').should('contain', 'Obrigado. Seu pedido foi recebido.')
    });
});