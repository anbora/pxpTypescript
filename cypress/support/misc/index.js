"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PxpSessionCookie = void 0;
exports.preserveSessionCookie = preserveSessionCookie;
exports.getIframeBody = getIframeBody;
exports.PxpSessionCookie = 'Pxp-Session';
function preserveSessionCookie() {
    Cypress.Cookies.preserveOnce(exports.PxpSessionCookie);
}
function getIframeBody() {
    // get the iframe > document > body
    // and retry until the body element is not empty
    cy.log('getIframeBody');
    return cy
        .get('iframe[title="Course Player"]', { log: false })
        .its('0.contentDocument.body', { log: false }).should('not.be.empty')
        // wraps "body" DOM element to allow
        // chaining more Cypress commands, like ".find(...)"
        // https://on.cypress.io/wrap
        .then(function (body) { return cy.wrap(body, { log: false }); });
}
