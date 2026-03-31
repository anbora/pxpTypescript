export class JobFamily {


    addJobFamily() {
        return cy.get(`.pull-right > button:nth-of-type(1)`)
    }
    familyNameInput() {
        return cy.get(`#TitleGroup`)
    }
    functionSelectInput() {
        return cy.xpath(`//div[text()='Choose job function']`)
    }
    functionSelectDropdown(x) {
        //return cy.xpath(`//div[@class='css-kj6f9i-menu' and contains(.//*,'${x}')]`)
        return cy.get(`#react-select-2-option-0`)
    }
    saveJobFamily() {
        //return cy.get(`.sc-bUbRBg.gvYgCZ [data-testid="rcl$content-list__description"]`).invoke('text')
        return cy.get(`.button-wrapper > button:nth-of-type(2)`)
    }
    familyName1stGrid() {
        return cy.get(`tbody > tr:nth-of-type(1) > td:nth-of-type(2)`)
    }


    externalIdInput() {
        //return cy.get(`.cJiECt > div:nth-of-type(1) li:nth-of-type(2) button:nth-of-type(1) > svg:nth-of-type(1)`)
        return cy.get(`#ExternalIdGroup`)
    }
    searchFunc() {
        return cy.get(`.pull-left .search__input`)
    }
    searchGlassIcon() {
        return cy.get(`.search__container__hr_data .search-icon`)
    }
   
    familyName2ndGrid() {
        return cy.get(`tbody > tr:nth-of-type(2) > td:nth-of-type(2)`).invoke('text')
    }
    edit1stFamilyGrid() {
        return cy.get(`tbody > tr:nth-of-type(1) .icon-stroke-gap-icons-Edit`)
    }

}