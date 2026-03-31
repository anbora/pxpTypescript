import { SearchPage } from '../pom/searchPage';
import { LoginHelper } from '../../common/login';
import { preserveSessionCookie, getIframeBody } from '../../support/misc';
import { tag } from '@cypress/reporter';
import { HomePage } from '../pom/homepage'
import { ProfilePage } from '../pom/profilePage';

const testRunConfiguration = Cypress.env("testRunConfiguration")
const url = testRunConfiguration.Environment.Url
const content_id = 'CSOD_d874e67b-1c01-4af3-86b6-0fdfc73d7eda'
const cont_id = content_id || 'CSOD_bc4c5a7a-71e8-4971-b36e-02b2f983db54'

describe('Profile page tests : --> ', () => {
    //let arr:any

    const loginHelper: LoginHelper = new LoginHelper();
    const profilePage: ProfilePage = new ProfilePage();
    const homePage: HomePage = new HomePage();

    let pref_options = ['Everyone at the company', 'Only my team (including my managers)', 'Only me']

    before(() => {
        //loginHelper.login();
        //loginHelper.login('qa01-esc-rsc2', 'cesadmin', 'popeye123');
        //loginHelper.login('pxp-bedemo', 'ca', 'popeye123');
        //preserveSessionCookie();
    });

    beforeEach(() => {
        // preserve Pxp session cookie between tests
        // homePage.homeTab().click()
       // loginHelper.login('pxp-bedemo', 'ca', 'popeye123');
        loginHelper.login('pxp-bedemo-jp', 'runni', 'Welcome@123');
        profilePage.profileTab().click({ force: true })
        //preserveSessionCookie();


    });

    // afterEach(() => {
    //     profilePage.profileTab().dblclick()
    // })

    // after(() => {
    //     loginHelper.logout()
    // })

    // it('do login', () => { 
    //     loginHelper.login();
    //     cy.get("#framework-oldnav-home", { timeout: 80000 }).should('be.visible');

    // })


    it(tag('Click on Profile link in the top menu (validates data kosh and get bookmark apis)', {
        testId: '4', feature: 'profilePage',domain: 'pxp'
    }), () => {
        profilePage.profileTab().click({ force: true })
        cy.wait(3000)
        profilePage.profileName().should('eq', 'Roshini Unni')
        profilePage.activityTab().should('be.visible')
        profilePage.followingTab().should('be.visible')
        profilePage.peopleTab().should('be.visible')
        profilePage.preferences().should('be.visible')
        profilePage.skillsTab().should('be.visible')

    });
    it(tag('Visit the Assigned and/or completed tab (validates transcript api)', {
        testId: '4', feature: 'profilePage',domain: 'pxp'
    }), () => {
        profilePage.assignedTab().click()
        profilePage.assignedContents().its("length").should("be.gte", 1)

    });
    it(tag('Click on the bookmark link (validates the save bookmark api)', {
        testId: '4', feature: 'profilePage',domain: 'pxp'
    }), () => {
        homePage.homeTab().click({ force: true })
        homePage.firstSuggestionTitleLink().should('be.visible')
        homePage.firstSuggestionTitleLink().click()
        profilePage.contentTab().should('be.visible')
        cy.wait(3000)
        profilePage.profileTab().click({ force: true })
        profilePage.viewedActivityContents().its("length").should("be.gte", 1)
        profilePage.bookmarkFirstViewedItemCard().click()
    });
    it(tag('Visit the provider tab (validates the get follower api)', {
        testId: '4', feature: 'profilePage',domain: 'pxp'
    }), () => {
        profilePage.followingTab().should('be.visible')
        profilePage.followingTab().click()
        profilePage.providerContents().its("length").should("be.gte", 1)

    });
    it.skip(tag('Click on the follow button (validates the add follow api)', {
        testId: '4', feature: 'profilePage',domain: 'pxp'
    }), () => {
        profilePage.discoverTab().click()
        profilePage.discoverSuggestedProviderFollow().scrollIntoView()
        cy.wait(3000)
        profilePage.discoverSuggestedProviderFollow().invoke('text').then((provider) => {
            cy.log(provider)
            if (provider == 'Following') {
                profilePage.discoverSuggestedProviderFollow().click({ force: true })
                cy.wait(2000)
                profilePage.discoverSuggestedProviderFollow().click({ force: true })
            }
            else {
                profilePage.discoverSuggestedProviderFollow().click({ force: true })
            }
        })
        cy.wait(8000)
        profilePage.discoverSuggestedProviderNames().first().invoke('text').then((name) => {
            profilePage.profileTab().click({ force: true })
            profilePage.followingTab().click({ force: true })
            profilePage.providerContentsTitle().first().invoke('text').then((provider_title) => {
                expect(name).to.equal(provider_title)
            })

        })


    });

    it(tag('Visit the people tab (validates the get user api)', {
        testId: '5', feature: 'profilePage',domain: 'pxp'
    }), () => {
        profilePage.peopleTab().should('be.visible')
        profilePage.peopleTab().click()
        profilePage.peopleFollowersTab().should('be.visible')
        profilePage.peopleFollowingTab().should('be.visible')

    });
    it(tag('Click on the preferences section (validates the preferences api)', {
        testId: '5', feature: 'profilePage',domain: 'pxp'
    }), () => {
        profilePage.preferences().should('be.visible')
        profilePage.preferences().click()
        profilePage.learningActivityTab().should('be.visible')
        profilePage.preferenceOptions().then((els) => {
            //els.forEach(ele => arr.push(ele))
            els.every((value, index) => expect(value).to.equal(pref_options[index]))
            //arr.forEach(ar => expect(ar).to.equal('nnn'))
        })

    });
    it(tag('Verify content opening by ID and if the opened content is visible in viewed section of profile', {
        testId: '5', feature: 'profilePage',domain: 'pxp'
    }), () => {
        let new_url = url + 'app/content?c=' + content_id
        cy.visit({
            url: new_url

        })

        profilePage.contentTab().should('be.visible')
        //cy.get('.lesson-player-nav-btn').should('be.visible')
        profilePage.contentTitle().should('be.visible')
        cy.wait(20000)
        profilePage.contentTitle().invoke('text').then((txt) => {
            //getting the current url hash
            cy.url().then((curr_url1) => {
                profilePage.profileTab().click({ force: true })
                profilePage.viewedFirstCard().invoke('text').then((txt1) => {
                    cy.screenshot()
                    expect(txt).to.be.equal(txt1)
                    profilePage.viewedFirstCard().click()
                    cy.screenshot()
                    profilePage.contentTitle().should('be.visible')
                    cy.url().then((curr_url2) => {
                        expect(curr_url1).to.be.equal(curr_url2)
                        cy.screenshot()
                    })

                })
            })

        })



    });

    it(tag('Open any content by content ID and verify that saved content from content tab appears in saved tab of profile', {
        testId: '5', feature: 'profilePage',domain: 'pxp'
    }), () => {
        let new_url = url + 'app/content?c=' + content_id
        cy.visit({
            url: new_url

        })

        profilePage.contentTab().should('be.visible')
        //cy.get('.lesson-player-nav-btn').should('be.visible')
        profilePage.contentTitle().should('be.visible')
        cy.wait(20000)
        profilePage.contentTitle().invoke('text').then((txt) => {
            //getting the current url hash
            cy.url().then((curr_url1) => {
                cy.get("body").then(($body) => {
                    if ($body.find(profilePage.contentPageBookmark).length) {
                        cy.get(profilePage.contentPageBookmark).click()
                        cy.get(profilePage.contentPageBookmark).should('not.exist')
                        profilePage.saveContent().should('exist')
                        profilePage.saveContent().should('be.visible')
                        profilePage.saveContent().click()
                    }
                    else {
                        cy.get(profilePage.contentPageBookmark).should('not.exist')
                        profilePage.saveContent().should('exist')
                        profilePage.saveContent().should('be.visible')
                        profilePage.saveContent().click()
                        cy.get(profilePage.contentPageBookmark).should('exist')
                    }
                    profilePage.profileTab().click({ force: true })
                    profilePage.savedTab().should('be.visible')
                    profilePage.getSavedDateMonth().then((savedDate) => {
                        expect(savedDate.getMonth()).to.be.equal(new Date().getMonth())
                        expect(savedDate.getDate()).to.be.equal(new Date(new Date().toLocaleString("en-US", {timeZone: "America/New_York"})).getDate())
                        expect(savedDate.getDay()).to.be.equal(new Date(new Date().toLocaleString("en-US", {timeZone: "America/New_York"})).getDay())
                        expect(savedDate.getFullYear()).to.be.equal(new Date().getFullYear())
                        profilePage.savedTab().click()
                        cy.url().then((newUrl) => {
                            expect(newUrl).to.be.equal(url + 'app/profile/activity/saved')
                            profilePage.savedFirstCard().invoke('text').then((txt1) => {
                                expect(txt).to.be.equal(txt1)
                                profilePage.savedFirstCard().click()
                                profilePage.contentTitle().should('be.visible')
                                cy.url().then((curr_url2) => {
                                    expect(curr_url1).to.be.equal(curr_url2)

                                })

                            })
                        })
                    })


                })

            })

        })



    });
    
    it.skip(tag('Verify content opening by ID and if the opened content is visible in viewed section of profile', {
        testId: '5', feature: 'pxp_profilePage'
    }), () => {
        let new_url = url + 'app/content?c=' + cont_id
        cy.visit({
            url: new_url

        })

        cy.get('#framework-oldnav-content-view').should('be.visible')
        //cy.get('.lesson-player-nav-btn').should('be.visible')
        cy.get('#pxp-content-view h1').should('be.visible')
        cy.wait(20000)
        cy.get('#pxp-content-view h1').invoke('text').then((txt) => {
            //getting the current url hash
            cy.url().then((curr_url1) => {
                profilePage.profileTab().click({ force: true })
                profilePage.viewedFirstCard().invoke('text').then((txt1) => {
                    expect(txt).to.be.equal(txt1)
                    profilePage.viewedFirstCard().click()
                    cy.get('#pxp-content-view h1').should('be.visible')
                    cy.url().then((curr_url2) => {
                        expect(curr_url1).to.be.equal(curr_url2)
                        cy.wait(20000)
                    })

                })
            })

        })



    });

    it.skip(tag('Open any content by content ID and verify that saved content from content tab appears in saved tab of profile', {
        testId: '5', feature: 'pxp_profilePage'
    }), () => {
        let new_url = url + 'app/content?c=' + cont_id
        cy.visit({
            url: new_url

        })

        cy.get('#framework-oldnav-content-view').should('be.visible')
        //cy.get('.lesson-player-nav-btn').should('be.visible')
        cy.get('#pxp-content-view h1').should('be.visible')
        cy.wait(20000)
        cy.get('#pxp-content-view h1').invoke('text').then((txt) => {
            //getting the current url hash
            cy.url().then((curr_url1) => {
                cy.get("body").then(($body) => {
                    if ($body.find(profilePage.contentPageBookmark).length) {
                        cy.get(profilePage.contentPageBookmark).click()
                        cy.get(profilePage.contentPageBookmark).should('not.exist')
                        profilePage.saveContent().should('exist')
                        profilePage.saveContent().should('be.visible')
                        profilePage.saveContent().click()
                    }
                    else {
                        cy.get(profilePage.contentPageBookmark).should('not.exist')
                        profilePage.saveContent().should('exist')
                        profilePage.saveContent().should('be.visible')
                        profilePage.saveContent().click()
                        cy.get(profilePage.contentPageBookmark).should('exist')
                    }
                    profilePage.profileTab().click({ force: true })
                    profilePage.savedTab().should('be.visible')
                    profilePage.getSavedDateMonth().then((savedDate) => {
                        //expect(savedDate.getMonth()).to.be.equal(new Date(new Date().toLocaleString("en-US", {timeZone: "America/New_York"})).getMonth())
                        expect(savedDate.getDate()).to.be.equal(new Date(new Date().toLocaleString("en-US", {timeZone: "America/New_York"})).getDate())
                        expect(savedDate.getDay()).to.be.equal(new Date(new Date().toLocaleString("en-US", {timeZone: "America/New_York"})).getDay())
                        expect(savedDate.getFullYear()).to.be.equal(new Date().getFullYear())
                        profilePage.savedTab().click()
                        cy.url().then((newUrl) => {
                            expect(newUrl).to.be.equal(url + 'app/profile/activity/saved')
                            profilePage.savedFirstCard().invoke('text').then((txt1) => {
                                expect(txt).to.be.equal(txt1)
                                profilePage.savedFirstCard().click()
                                cy.get('#pxp-content-view h1').should('be.visible')
                                cy.url().then((curr_url2) => {
                                    expect(curr_url1).to.be.equal(curr_url2)
                                    cy.wait(20000)
                                })

                            })
                        })
                    })


                })

            })

        })



    });
})