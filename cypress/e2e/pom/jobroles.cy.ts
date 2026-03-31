export class ProfilePage {
    contentPageBookmark = `#pxp-content-view >div  > div:nth-of-type(1) [data-icon-name="bookmark-solid"]`
    profileTab() {
        //return cy.xpath(`//*[contains(text(),'Profile')]`)
        return cy.get(`#framework-oldnav-profile > .trq-aria-attr-skip-hidden`)
        //return cy.xpath(`//span[.='Profile']`)
        //return cy.get(`[title="Profile"] .trq-aria-attr-skip-hidden`)
        //return cy.get(`[routerlinkactive="active trq-text-bold"]#framework-oldnav-profile > span.trq-aria-attr-skip-hidden`, { timeout: 80000 })
    }
    profileName() {
        return cy.get(`.trq-text-xl`, { timeout: 80000 }).invoke('text')
    }
    profileIcon() {
        return cy.get(`.trq-img-shape--circle`, { timeout: 80000 })
    }
    activityTab() {
        return cy.get(`#activity`)
    }
    followingTab() {
        return cy.get(`#following`)
    }
    skillsTab() {
        return cy.get(`#skills`)
    }
    peopleTab() {
        return cy.get(`#people`)
    }
    preferences() {
        return cy.get(`#preferences`)
    }
    assignedTab() {
        return cy.get(`#assigned`)
    }
    assignedContents() {
        return cy.get(`pxp-profile-activity-card .activity-detail`)
    }
    bookmarkFirstAssignedCard() {
        return cy.get(`pxp-profile-activity-card:nth-of-type(1) .trq-icon-pxp_bookmark clr-icon`).last()
    }
    providerContents() {
        return cy.get(`pxp-profile-providers .provider-detail`)
    }
    discoverSuggestedProviderFollow() {
            return cy.xpath(`//div[@class='sc-kGrBqp gIdMhw']//div[@class='sc-gtPNqn ivszYm sc-jwRhZi jsZHyC']/div[1]//div[@class='sc-gLvsDy jOJksI']/button`)
    }
    discoverSuggestedProviderFirstCard() {
        return cy.get(`.hjneiu`)
}
    discoverTab() {
        return cy.get(`#framework-oldnav-discover`)
    }
    discoverSuggestedProviderNames() {
        return cy.xpath(`//div[@class='sc-kGrBqp gIdMhw']//div[@class='sc-kUWnIc chWscl']/div`)
    }
    providerContentsTitle() {
        return cy.get(`pxp-profile-providers .trq-text-bold`)
    }
    peopleFollowersTab() {
        return cy.get(`#people_followers`)
    }
    peopleFollowingTab() {
        return cy.get(`#people_following`)
    }
    learningActivityTab() {
        return cy.get(`#learningactivity`)
    }
    preferenceOptions() {
        return cy.get(`pxp-profile-learning-activity .trq-radio`).then(($els) => {
            return (
                Cypress.$.makeArray($els).map((el) => el.innerText)
            )

        })
    }
    bookmarkFirstViewedItemCard() {
        return cy.get("body").then(($body) => {
            // synchronously query for element
            if ($body.find(`pxp-profile-activity-card [title="Add to saved"]`).length) {
                return cy.get(`pxp-profile-activity-card .trq-d-none.trq-d-sm-block [title="Add to saved"]`).first()
             } else {
                return cy.get(`pxp-profile-activity-card .trq-d-none.trq-d-sm-block [title="Remove from saved"] `).first()
             }
          })
    }

    viewedActivityContents() {
        return cy.get(`pxp-profile-activity-card .activity-detail`)
    }
    contentTab() {
        return cy.get(`#framework-oldnav-content-view`)
    }
    contentTitle() {
        return cy.get(`#pxp-content-view h1`)
    }
    viewedFirstCard() {
        return cy.get(`pxp-profile-activity-card:nth-of-type(1) .activity-title.trq-text-bold`).first()
    }
    saveContent() {
        return cy.get(`#pxp-content-view >div  > div:nth-of-type(1) [data-icon-name="bookmark"]`)
    }
    savedTab() {
        return cy.get(`#saved`)
    }
    savedFirstCard() {
        return cy.get(`pxp-profile-activity-card:nth-of-type(1) .activity-title.trq-text-bold`).first()
    }
    getSavedDateMonth() {
        return (cy.get(`pxp-profile-activity-card:nth-of-type(1) span:nth-of-type(3) span:nth-of-type(3)`).first()|| cy.get(`pxp-profile-activity-card:nth-of-type(1) span:nth-of-type(3) span:nth-of-type(3)`)).invoke('text').then((txt) => {
            let savedDate = new Date(txt)
            return savedDate
        })
    }
}