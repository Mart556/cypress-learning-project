describe('Ylesanne 2 Tests', () => {
    it('Kasutab custom commandit', () => {
    cy.visit('https://www.telia.ee')

    cy.wait(2000)

    cy.contains('Nõustun kõigi küpsistega').click()

    cy.openPage('Äriklient', 'ari')
    })
})
