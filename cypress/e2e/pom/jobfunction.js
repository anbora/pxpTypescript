"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobFunction = void 0;
var JobFunction = /** @class */ (function () {
    function JobFunction() {
    }
    JobFunction.prototype.getAssignedTrainingNames = function () {
        return cy.get(".transcript-card .sc-DtmNo.cKrPTs").then(function ($els) {
            Cypress.$.makeArray($els).map(function (el) { return el.scrollIntoView(); });
            return (Cypress.$.makeArray($els).map(function (el) { return el.innerText; }));
        });
    };
    JobFunction.prototype.addJobFunction = function () {
        return cy.get(".pull-right > button:nth-of-type(1)");
    };
    JobFunction.prototype.functionNameInput = function () {
        return cy.get("#TitleGroup");
    };
    JobFunction.prototype.descriptionInput = function () {
        return cy.get(".DraftEditor-editorContainer .notranslate");
    };
    JobFunction.prototype.externalIdInput = function () {
        //return cy.get(`.cJiECt > div:nth-of-type(1) li:nth-of-type(2) button:nth-of-type(1) > svg:nth-of-type(1)`)
        return cy.get("#ExternalIdGroup");
    };
    JobFunction.prototype.createJobFunction = function () {
        //return cy.get(`.sc-bUbRBg.gvYgCZ [data-testid="rcl$content-list__description"]`).invoke('text')
        return cy.xpath("//button[contains(text(),'Create job function')]");
    };
    JobFunction.prototype.backArrow = function () {
        return cy.get(".header-container > button");
    };
    JobFunction.prototype.translatorFunctionName = function () {
        return cy.get("[placeholder='Enter function name'] ");
    };
    JobFunction.prototype.searchFunc = function () {
        return cy.get(".pull-left .search__input");
    };
    JobFunction.prototype.searchGlassIcon = function () {
        return cy.get(".search__container__hr_data .search-icon");
    };
    JobFunction.prototype.funcName1stGrid = function () {
        return cy.get("tbody > tr:nth-of-type(1) > td:nth-of-type(2)");
    };
    JobFunction.prototype.funcName2ndGrid = function () {
        return cy.get("tbody > tr:nth-of-type(2) > td:nth-of-type(2)");
    };
    JobFunction.prototype.edit1stFuncGrid = function () {
        return cy.get("tbody > tr:nth-of-type(1) .icon-stroke-gap-icons-Edit");
    };
    JobFunction.prototype.deleteFuncButton = function () {
        return cy.get(".delete-button");
    };
    JobFunction.prototype.deleteModal = function () {
        return cy.get(".modal-title");
    };
    JobFunction.prototype.deleteConfirm = function () {
        return cy.xpath("//button[(text()='Delete')]").last();
    };
    JobFunction.prototype.funcDescriptionInput = function () {
        return cy.get(".public-DraftStyleDefault-block");
    };
    JobFunction.prototype.charCountDescription = function () {
        return cy.get("form > .form-group > div > .help-block");
    };
    JobFunction.prototype.errorDuplicate = function () {
        return cy.xpath("//span[.='Duplicate Name']");
    };
    JobFunction.prototype.deleteRestrictModal = function () {
        return cy.get('h4.modal-title');
    };
    return JobFunction;
}());
exports.JobFunction = JobFunction;
