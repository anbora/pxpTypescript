// export class LoginPage {
//     public visit() {
//         cy.visit('/');
//     }

//     public loginAsUser(portal: string, username: string, password: string) {
//         if (Cypress.env().portal) {
//             // Portal not needed for demo environments.
//             cy.get('#corpBox').clear().type(portal);
//         }
//         cy.get('#userNameBox').type(username);
//         cy.get('#passWordBox').type(password);
//         cy.get('#submit').click();
//     }
// }
import environment from '@cypress/environment';

const testRunConfiguration = Cypress.env("testRunConfiguration")
const url = testRunConfiguration.Environment.Url
let status: boolean
export class LoginHelper {



    navigateToLogin() {

        cy.log(testRunConfiguration)
        cy.log(url)
        return cy.visit({
            url: url

        })
        
    }

    login(portal?: string, username?: string, password?: string) {
        this.navigateToLogin()
        
        if (arguments.length == 0) {
            const corpId = environment.getPortalName();
            console.log(corpId);
            const userName = environment.getCustomExpression().Logins[corpId].pxpUser.username;
            const passWord = environment.getCustomExpression().Logins[corpId].pxpUser.password;
            this.loginAsUser(corpId, userName, passWord)
        }
        else {
            this.loginAsUser(portal, username, password)
        }



    }

    public loginAsUser(portal: string, username: string, password: string) {

        // this.PortalInput(portal)
        
        
        this.getEmailInput().click();
        this.getEmailInput().type(username);
        this.getPasswordInput().type(password);
        this.checkMark()
        cy.get('.ed-btn-primary').click();
        
        cy.get('#createBtn', { timeout: 30000 }).should('be.visible');

    }
    
    checkMark() {
        //cy.get("#corpBox", { timeout: 10000 }).should('be.visible');
        cy.get("body").then(($body) => {
            // synchronously query for element
            if ($body.find(`#tandc`).length) {
                cy.get(`#tandc`).click();
                
             } else {
                cy.log("no checkmark needed")
                
             }
          })
       
    }
    getEmailInput() {
        cy.get("#email", { timeout: 20000 }).should('be.visible');
        return cy.get('#email');
    }

    getPasswordInput() {
        cy.get("#password", { timeout: 10000 }).should('be.visible');
        return cy.get('#password');
    }
    getUserDropdown() {
        return cy.get(`#user-dropdown`, { timeout: 80000 })
    }
    logoutButton() {
        return cy.get(`.header__right-block [href='#']`, { timeout: 80000 })
    }

    logout() {

        this.getUserDropdown().click()
        cy.wait(4000)
        this.logoutButton().should('be.visible')
        //this.logoutButton().trigger('mouseover')
        cy.wait(4000)
        this.logoutButton().click()
        // this.getUsernameInput().should('be.visible')

    }
}
