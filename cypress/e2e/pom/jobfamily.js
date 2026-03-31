"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobFamily = void 0;
var JobFamily = /** @class */ (function () {
    function JobFamily() {
    }
    JobFamily.prototype.addJobFamily = function () {
        return cy.get(".pull-right > button:nth-of-type(1)");
    };
    JobFamily.prototype.familyNameInput = function () {
        return cy.get("#TitleGroup");
    };
    JobFamily.prototype.functionSelectInput = function () {
        return cy.xpath("//div[text()='Choose job function']");
    };
    JobFamily.prototype.functionSelectDropdown = function (x) {
        //return cy.xpath(`//div[@class='css-kj6f9i-menu' and contains(.//*,'${x}')]`)
        return cy.get("#react-select-2-option-0");
    };
    JobFamily.prototype.saveJobFamily = function () {
        //return cy.get(`.sc-bUbRBg.gvYgCZ [data-testid="rcl$content-list__description"]`).invoke('text')
        return cy.get(".button-wrapper > button:nth-of-type(2)");
    };
    JobFamily.prototype.familyName1stGrid = function () {
        return cy.get("tbody > tr:nth-of-type(1) > td:nth-of-type(2)");
    };
    JobFamily.prototype.externalIdInput = function () {
        //return cy.get(`.cJiECt > div:nth-of-type(1) li:nth-of-type(2) button:nth-of-type(1) > svg:nth-of-type(1)`)
        return cy.get("#ExternalIdGroup");
    };
    JobFamily.prototype.searchFunc = function () {
        return cy.get(".pull-left .search__input");
    };
    JobFamily.prototype.searchGlassIcon = function () {
        return cy.get(".search__container__hr_data .search-icon");
    };
    JobFamily.prototype.familyName2ndGrid = function () {
        return cy.get("tbody > tr:nth-of-type(2) > td:nth-of-type(2)").invoke('text');
    };
    JobFamily.prototype.edit1stFamilyGrid = function () {
        return cy.get("tbody > tr:nth-of-type(1) .icon-stroke-gap-icons-Edit");
    };
    return JobFamily;
}());
exports.JobFamily = JobFamily;
