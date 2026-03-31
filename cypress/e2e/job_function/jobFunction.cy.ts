
import { LoginHelper } from '../../common/login';
import { preserveSessionCookie, getIframeBody } from '../../support/misc';
import { tag } from '@cypress/reporter';
import { JobFunction } from '../pom/jobfunction'
import { JobFamily } from '../pom/jobfamily'
const testRunConfiguration = Cypress.env("testRunConfiguration")
const url = testRunConfiguration.Environment.Url


describe('homepage : --> ', () => {
    //let arr:any

    const loginHelper: LoginHelper = new LoginHelper();
    const jobfunction: JobFunction = new JobFunction();
    const jobfamily: JobFamily = new JobFamily();
    

    before(() => {
        //loginHelper.login();
        //loginHelper.login('qa01-esc-rsc2', 'supsn', 'Popeye123');
        //loginHelper.login('qa01-esc-rsc2', 'woody hoody', 'popeye123');
        //preserveSessionCookie();
        //loginHelper.login('pxp-bedemo-jp', 'slau_test', 'popeye123');
        Cypress.on('uncaught:exception', (err, runnable) => {
    // returning false here prevents Cypress from
    // failing the test
    return false
})
        loginHelper.login('usewst', 'abora@csod.com', 'Sunny1211@');
    });

    beforeEach(() => {
        // preserve Pxp session cookie between tests
      
        // preserveSessionCookie();
        // cy.reload()
    
            cy.visit({url: url+'admin/hrdata/job-functions'})
       
        // cy.visit('admin/hrdata/job-functions')
        

    });

    // afterEach(() => {
    //     homePage.homeTab().click({ force: true })
    // })

    // after(() => {
    //     loginHelper.logout()
    // })

    // it('do login', () => { 
    //     loginHelper.login();
    //     cy.get("#framework-oldnav-home", { timeout: 80000 }).should('be.visible');

    // })

    const generateRandomChars = (length) => {
        let result = '';
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?/';
        const charactersLength = characters.length;
        
        for (let i = 0; i < length; i++) {
          result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }
        
        return result;
      };

    it(tag('Validate job function can be created without external id', {
        testId: '1', feature: 'pxp_homePage'
    }), () => {

       
       jobfunction.addJobFunction().should('be.visible')
       cy.wait(3000)
       jobfunction.addJobFunction().click()
       const funcName = Math.random().toString(36).substring(2, 15);
       jobfunction.functionNameInput().type(funcName)
       jobfunction.createJobFunction().click() 
       jobfunction.addJobFunction().should('be.visible')
    //    jobfunction.searchFunc().should('be.visible')
    //    jobfunction.searchFunc().clear()
    //    jobfunction.searchFunc().type(funcName)
    //    jobfunction.searchGlassIcon().click()
        jobfunction.funcName1stGrid().invoke('text').then((text) => {
            expect(text).to.be.equal(funcName)
        })
        

    });


    it(tag('Validate job function can be created with external id', {
        testId: '2', feature: 'pxp_homePage'
    }), function () {
        jobfunction.addJobFunction().should('be.visible')
       cy.wait(3000)
       jobfunction.addJobFunction().click()
       const funcName = Math.random().toString(36).substring(2, 15);
       const extId = (Math.floor(Math.random() * 90000) + 10000).toString()
       jobfunction.functionNameInput().type(funcName)
       jobfunction.externalIdInput().type(extId)
       jobfunction.createJobFunction().click() 
       jobfunction.addJobFunction().should('be.visible')
       jobfunction.funcName1stGrid().invoke('text').then((text) => {
        expect(text).to.be.equal(funcName)
        }) 

        })
        
        
    it(tag('Validate job function can be edited - all fields except external id which is disabled', {
        testId: '3', feature: 'pxp_homePage'
    }), () => {
    
        jobfunction.edit1stFuncGrid().should('be.visible')
        jobfunction.edit1stFuncGrid().click()
        jobfunction.functionNameInput().clear()
        const funcName = Math.random().toString(36).substring(2, 15);
        jobfunction.functionNameInput().type(funcName)
        jobfunction.externalIdInput()

    });

    it(tag('Validate job function can be deleted', {
        testId: '3', feature: 'pxp_homePage'
    }), () => {
        jobfunction.addJobFunction().should('be.visible')
        cy.wait(3000)
        jobfunction.addJobFunction().click()
        const funcName = Math.random().toString(36).substring(2, 15);
        jobfunction.functionNameInput().type(funcName)
       // jobfunction.createJobFunction().click() 
        jobfunction.edit1stFuncGrid().click()
        jobfunction.functionNameInput().should('be.visible')
        jobfunction.deleteFuncButton().should('be.visible')
        jobfunction.deleteFuncButton().click()
        jobfunction.deleteModal().should('be.visible')
        jobfunction.deleteConfirm().should('be.visible')
        jobfunction.deleteConfirm().click()
        jobfunction.addJobFunction().should('be.visible')
        jobfunction.funcName1stGrid().invoke('text').then((text) => {
            expect(text).to.not.equal(funcName)
        })
        

    });

    it(tag('Validate job function can be searched by providing name or external id.  ', {
        testId: '3', feature: 'pxp_homePage'
    }), () => {
        
        jobfunction.funcName2ndGrid().invoke('text').then((func2) => {

            jobfunction.searchFunc().type(func2).then(() => {
                jobfunction.searchGlassIcon().click()

                jobfunction.funcName1stGrid().invoke('text').then((func1) => {
                    expect(func1).to.equal(func2)
                })

            })
            
            
        })
        

    });

    it(tag('Validate char count updated correctly in description of job function', {
        testId: '3', feature: 'pxp_homePage'
    }), () => {
        jobfunction.edit1stFuncGrid().click()
        jobfunction.functionNameInput().should('be.visible')
        jobfunction.funcDescriptionInput().should('be.visible')
        jobfunction.funcDescriptionInput().clear()
        const description = generateRandomChars(1505);
        jobfunction.funcDescriptionInput().type(description, { parseSpecialCharSequences: false })
        jobfunction.funcDescriptionInput().invoke('text').as('descriptionInputBoxValue')
        cy.get('@descriptionInputBoxValue').should('have.length', 1500);
        jobfunction.createJobFunction().click() 
        jobfunction.addJobFunction().should('be.visible')
        cy.wait(3000)
        jobfunction.edit1stFuncGrid().click()
        jobfunction.functionNameInput().should('be.visible')
        jobfunction.charCountDescription().should('be.visible')
        jobfunction.charCountDescription().invoke('text').should




       


    });

    it(tag('Validate Job function name is not duplicated , It should fail with error.', {
        testId: '3', feature: 'pxp_homePage'
    }), () => {
        jobfunction.addJobFunction().should('be.visible')
        jobfunction.funcName1stGrid().invoke('text').then((funcName) => {
            jobfunction.addJobFunction().click()
            jobfunction.functionNameInput().type(funcName)
            jobfunction.createJobFunction().click()
            jobfunction.errorDuplicate().should('be.visible')
            
        }) 
        

    });

    it.only(tag('Try to delete job function which is having a job family attached. Validate that it should not allow deletion and give user helper message.', {
        testId: '3', feature: 'pxp_homePage'
    }), () => {
        jobfunction.addJobFunction().should('be.visible')
        jobfunction.funcName1stGrid().invoke('text').then((funcName) => {
            cy.visit({url: url+'admin/hrdata/job-families'})
            jobfamily.addJobFamily().should('be.visible')
            jobfamily.addJobFamily().click()
            jobfamily.familyNameInput().should('be.visible')
            const familyName = generateRandomChars(10)
            jobfamily.familyNameInput().type(familyName)
            jobfamily.functionSelectInput().type(funcName)
            jobfamily.functionSelectDropdown(funcName).should('be.visible')
            jobfamily.functionSelectDropdown(funcName).click({force: true })
            cy.wait(2000)
            jobfamily.saveJobFamily().click()
            jobfamily.addJobFamily().should('be.visible')
            jobfamily.familyName1stGrid().invoke('text').should('eq', familyName);
            cy.visit({url: url+'admin/hrdata/job-functions'})
            jobfunction.addJobFunction().should('be.visible')
            jobfunction.edit1stFuncGrid().click()
            jobfunction.functionNameInput().should('be.visible')
            jobfunction.deleteFuncButton().should('be.visible')
            jobfunction.deleteFuncButton().click()
            jobfunction.deleteModal().should('be.visible')
            jobfunction.deleteConfirm().should('be.visible')
            jobfunction.deleteConfirm().click()
            jobfunction.deleteRestrictModal().should('be.visible')
            jobfunction.deleteRestrictModal().invoke('text').should('eq', `You cannot delete this record because of association`);
            cy.visit({url: url+'admin/hrdata/job-functions'})
            jobfunction.addJobFunction().should('be.visible')
            jobfunction.searchFunc().type(funcName).then(() => {
                jobfunction.searchGlassIcon().click()

                jobfunction.funcName1stGrid().invoke('text').then((func1) => {
                    expect(func1).to.equal(funcName)
                })

            })
            

            
            
        }) 
        

    });

   


    it(tag('Verify Job Function in english language is not editable from UI.', {
        testId: '4', feature: 'pxp_homePage'
    }), () => {
       
    });

    it(tag('If Suggested Skills have loaded on the right side, then it validates the Skills/Capabilities API', {
        testId: '5', feature: 'pxp_homePage'
    }), () => {
       
    });

    it(tag('Select the Save Content Action on kebab menu on any content card and if the Action succeeds without any error', {
        testId: '6', feature: 'pxp_homePage'
    }), () => {
        


    });

    it(tag('If the saved content shows up on the Saved Content widget in the middle, then it validates the bookmarks API', {
        testId: '7', feature: 'pxp_homePage'
    }), () => {
        
            

    });

  
})