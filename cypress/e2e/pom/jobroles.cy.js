"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfilePage = void 0;
var ProfilePage = /** @class */ (function () {
    function ProfilePage() {
        this.contentPageBookmark = "#pxp-content-view >div  > div:nth-of-type(1) [data-icon-name=\"bookmark-solid\"]";
    }
    ProfilePage.prototype.profileTab = function () {
        //return cy.xpath(`//*[contains(text(),'Profile')]`)
        return cy.get("#framework-oldnav-profile > .trq-aria-attr-skip-hidden");
        //return cy.xpath(`//span[.='Profile']`)
        //return cy.get(`[title="Profile"] .trq-aria-attr-skip-hidden`)
        //return cy.get(`[routerlinkactive="active trq-text-bold"]#framework-oldnav-profile > span.trq-aria-attr-skip-hidden`, { timeout: 80000 })
    };
    ProfilePage.prototype.profileName = function () {
        return cy.get(".trq-text-xl", { timeout: 80000 }).invoke('text');
    };
    ProfilePage.prototype.profileIcon = function () {
        return cy.get(".trq-img-shape--circle", { timeout: 80000 });
    };
    ProfilePage.prototype.activityTab = function () {
        return cy.get("#activity");
    };
    ProfilePage.prototype.followingTab = function () {
        return cy.get("#following");
    };
    ProfilePage.prototype.skillsTab = function () {
        return cy.get("#skills");
    };
    ProfilePage.prototype.peopleTab = function () {
        return cy.get("#people");
    };
    ProfilePage.prototype.preferences = function () {
        return cy.get("#preferences");
    };
    ProfilePage.prototype.assignedTab = function () {
        return cy.get("#assigned");
    };
    ProfilePage.prototype.assignedContents = function () {
        return cy.get("pxp-profile-activity-card .activity-detail");
    };
    ProfilePage.prototype.bookmarkFirstAssignedCard = function () {
        return cy.get("pxp-profile-activity-card:nth-of-type(1) .trq-icon-pxp_bookmark clr-icon").last();
    };
    ProfilePage.prototype.providerContents = function () {
        return cy.get("pxp-profile-providers .provider-detail");
    };
    ProfilePage.prototype.discoverSuggestedProviderFollow = function () {
        return cy.xpath("//div[@class='sc-kGrBqp gIdMhw']//div[@class='sc-gtPNqn ivszYm sc-jwRhZi jsZHyC']/div[1]//div[@class='sc-gLvsDy jOJksI']/button");
    };
    ProfilePage.prototype.discoverSuggestedProviderFirstCard = function () {
        return cy.get(".hjneiu");
    };
    ProfilePage.prototype.discoverTab = function () {
        return cy.get("#framework-oldnav-discover");
    };
    ProfilePage.prototype.discoverSuggestedProviderNames = function () {
        return cy.xpath("//div[@class='sc-kGrBqp gIdMhw']//div[@class='sc-kUWnIc chWscl']/div");
    };
    ProfilePage.prototype.providerContentsTitle = function () {
        return cy.get("pxp-profile-providers .trq-text-bold");
    };
    ProfilePage.prototype.peopleFollowersTab = function () {
        return cy.get("#people_followers");
    };
    ProfilePage.prototype.peopleFollowingTab = function () {
        return cy.get("#people_following");
    };
    ProfilePage.prototype.learningActivityTab = function () {
        return cy.get("#learningactivity");
    };
    ProfilePage.prototype.preferenceOptions = function () {
        return cy.get("pxp-profile-learning-activity .trq-radio").then(function ($els) {
            return (Cypress.$.makeArray($els).map(function (el) { return el.innerText; }));
        });
    };
    ProfilePage.prototype.bookmarkFirstViewedItemCard = function () {
        return cy.get("body").then(function ($body) {
            // synchronously query for element
            if ($body.find("pxp-profile-activity-card [title=\"Add to saved\"]").length) {
                return cy.get("pxp-profile-activity-card .trq-d-none.trq-d-sm-block [title=\"Add to saved\"]").first();
            }
            else {
                return cy.get("pxp-profile-activity-card .trq-d-none.trq-d-sm-block [title=\"Remove from saved\"] ").first();
            }
        });
    };
    ProfilePage.prototype.viewedActivityContents = function () {
        return cy.get("pxp-profile-activity-card .activity-detail");
    };
    ProfilePage.prototype.contentTab = function () {
        return cy.get("#framework-oldnav-content-view");
    };
    ProfilePage.prototype.contentTitle = function () {
        return cy.get("#pxp-content-view h1");
    };
    ProfilePage.prototype.viewedFirstCard = function () {
        return cy.get("pxp-profile-activity-card:nth-of-type(1) .activity-title.trq-text-bold").first();
    };
    ProfilePage.prototype.saveContent = function () {
        return cy.get("#pxp-content-view >div  > div:nth-of-type(1) [data-icon-name=\"bookmark\"]");
    };
    ProfilePage.prototype.savedTab = function () {
        return cy.get("#saved");
    };
    ProfilePage.prototype.savedFirstCard = function () {
        return cy.get("pxp-profile-activity-card:nth-of-type(1) .activity-title.trq-text-bold").first();
    };
    ProfilePage.prototype.getSavedDateMonth = function () {
        return (cy.get("pxp-profile-activity-card:nth-of-type(1) span:nth-of-type(3) span:nth-of-type(3)").first() || cy.get("pxp-profile-activity-card:nth-of-type(1) span:nth-of-type(3) span:nth-of-type(3)")).invoke('text').then(function (txt) {
            var savedDate = new Date(txt);
            return savedDate;
        });
    };
    return ProfilePage;
}());
exports.ProfilePage = ProfilePage;
