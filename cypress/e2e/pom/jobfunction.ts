export class JobFunction {
    

    
    getAssignedTrainingNames() {
        return cy.get(`.transcript-card .sc-DtmNo.cKrPTs`).then(($els) => {
            Cypress.$.makeArray($els).map((el) => el.scrollIntoView())
            return (
                Cypress.$.makeArray($els).map((el) => el.innerText)
            )

        })
    }
    addJobFunction() {
        return cy.get(`.pull-right > button:nth-of-type(1)`)
    }
    functionNameInput() {
        return cy.get(`#TitleGroup`)
    }
    descriptionInput() {
        return cy.get(`.DraftEditor-editorContainer .notranslate`)
    }
    externalIdInput() {
        //return cy.get(`.cJiECt > div:nth-of-type(1) li:nth-of-type(2) button:nth-of-type(1) > svg:nth-of-type(1)`)
        return cy.get(`#ExternalIdGroup`)
    }
    
    createJobFunction() {
        //return cy.get(`.sc-bUbRBg.gvYgCZ [data-testid="rcl$content-list__description"]`).invoke('text')
        return cy.xpath(`//button[contains(text(),'Create job function')]`)
    }

    
    backArrow() {
        return cy.get(`.header-container > button`)
    }

    translatorFunctionName() {
        return cy.get(`[placeholder='Enter function name'] `)
    }

    searchFunc() {
        return cy.get(`.pull-left .search__input`)
    }
    searchGlassIcon() {
        return cy.get(`.search__container__hr_data .search-icon`)
    }
    funcName1stGrid() {
        return cy.get(`tbody > tr:nth-of-type(1) > td:nth-of-type(2)`)
    }
    funcName2ndGrid() {
        return cy.get(`tbody > tr:nth-of-type(2) > td:nth-of-type(2)`)
    }
    edit1stFuncGrid() {
        return cy.get(`tbody > tr:nth-of-type(1) .icon-stroke-gap-icons-Edit`)
    }
    deleteFuncButton() {
        return cy.get(`.delete-button`)
    }
    deleteModal() {
        return cy.get(`.modal-title`)
    }
    deleteConfirm() {
        return cy.xpath(`//button[(text()='Delete')]`).last()
    }
    funcDescriptionInput() {
        return cy.get(`.public-DraftStyleDefault-block`)
    }
    charCountDescription() {
        return cy.get(`form > .form-group > div > .help-block`)
    }
    errorDuplicate() {
        return cy.xpath(`//span[.='Duplicate Name']`)
        
    }
    deleteRestrictModal() {
        return cy.get('h4.modal-title')
    }

}