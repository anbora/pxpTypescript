"use strict";
// export class LoginPage {
//     public visit() {
//         cy.visit('/');
//     }
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginHelper = void 0;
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
var environment_1 = require("@cypress/environment");
var testRunConfiguration = Cypress.env("testRunConfiguration");
var url = testRunConfiguration.Environment.Url;
var status;
var LoginHelper = /** @class */ (function () {
    function LoginHelper() {
    }
    LoginHelper.prototype.navigateToLogin = function () {
        cy.log(testRunConfiguration);
        cy.log(url);
        return cy.visit({
            url: url
        });
    };
    LoginHelper.prototype.login = function (portal, username, password) {
        this.navigateToLogin();
        if (arguments.length == 0) {
            var corpId = environment_1.default.getPortalName();
            console.log(corpId);
            var userName = environment_1.default.getCustomExpression().Logins[corpId].pxpUser.username;
            var passWord = environment_1.default.getCustomExpression().Logins[corpId].pxpUser.password;
            this.loginAsUser(corpId, userName, passWord);
        }
        else {
            this.loginAsUser(portal, username, password);
        }
    };
    LoginHelper.prototype.loginAsUser = function (portal, username, password) {
        // this.PortalInput(portal)
        this.getEmailInput().click();
        this.getEmailInput().type(username);
        this.getPasswordInput().type(password);
        this.checkMark();
        cy.get('.ed-btn-primary').click();
        cy.get('#createBtn', { timeout: 30000 }).should('be.visible');
    };
    LoginHelper.prototype.checkMark = function () {
        //cy.get("#corpBox", { timeout: 10000 }).should('be.visible');
        cy.get("body").then(function ($body) {
            // synchronously query for element
            if ($body.find("#tandc").length) {
                cy.get("#tandc").click();
            }
            else {
                cy.log("no checkmark needed");
            }
        });
    };
    LoginHelper.prototype.getEmailInput = function () {
        cy.get("#email", { timeout: 20000 }).should('be.visible');
        return cy.get('#email');
    };
    LoginHelper.prototype.getPasswordInput = function () {
        cy.get("#password", { timeout: 10000 }).should('be.visible');
        return cy.get('#password');
    };
    LoginHelper.prototype.getUserDropdown = function () {
        return cy.get("#user-dropdown", { timeout: 80000 });
    };
    LoginHelper.prototype.logoutButton = function () {
        return cy.get(".header__right-block [href='#']", { timeout: 80000 });
    };
    LoginHelper.prototype.logout = function () {
        this.getUserDropdown().click();
        cy.wait(4000);
        this.logoutButton().should('be.visible');
        //this.logoutButton().trigger('mouseover')
        cy.wait(4000);
        this.logoutButton().click();
        // this.getUsernameInput().should('be.visible')
    };
    return LoginHelper;
}());
exports.LoginHelper = LoginHelper;
