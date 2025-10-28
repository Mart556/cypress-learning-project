let userName = 'testuser'
let password = 'password123'
let url = 'http://37.27.45.218:81'

describe('GetScambo Account Creating and Login', () => {
    it('Avab konto registreerimis lehe', () => {
        cy.visit(url)

        cy.wait(2000)

        cy.contains('Registreeru').click()

        cy.url().should('include', '/auth')

        cy.contains('Registreeru').click()

        cy.get('input[id="username"]').type(userName)
        cy.get('input[id="password"]').type(password)
        cy.get('input[id="confirmPassword"]').type(password)

        cy.contains('button', 'Registreeru').click();

        cy.wait(2000)

        if (cy.contains('Konto loodud edukalt!').should('be.visible')) {
            cy.log('Konto on edukalt loodud!')
        } else if (cy.contains('Username already exists').should('be.visible')) {
            cy.log('Kasutajanimi on juba olemas!')
        }
    });

    it('Logib sisse loodud kontoga', () => {
        cy.visit(url)
        cy.wait(2000)

        cy.contains('Logi Sisse').click()
        cy.url().should('include', '/auth')

        cy.get('input[id="username"]').type(userName)
        cy.get('input[id="password"]').type(password)
        cy.contains('button', 'Logi Sisse').click()

        cy.contains('Tere, ' + userName).should('be.visible')

        cy.wait(2000)
        cy.contains('Logi Välja').click()

        if (cy.url().should('eq', url + '/')) {
            cy.log('Olete edukalt välja logitud!')
        }
    });
})
