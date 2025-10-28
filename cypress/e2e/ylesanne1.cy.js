describe('Ylesanne 1 Tests', () => {
    it('Kontrollib, et lisamisel muutub ostukorvi ikoon', () => {
        cy.visit('https://www.apollo.ee/et/voimas-loodus-mets.html')

        cy.wait(2000)
        cy.get('.cky-btn-accept').click({ force: true, multiple: true })

        cy.contains('Lisa ostukorvi').first().click()

        if (cy.get('.count').should('contain', '1')) {
            cy.log('Ostukorvi ikoon on muutunud!')
        }
    })  
})
