import { defineConfig } from 'cypress'

export default defineConfig({
  video: false,
  viewportWidth: 1200,
  viewportHeight: 1000,
  chromeWebSecurity: false,
  videoCompression: false,
  defaultCommandTimeout: 60000,
  pageLoadTimeout: 180000,
  requestTimeout: 60000,
  responseTimeout: 60000,
  reporter: 'mocha-xunit-reporter',
  retries: {
    runMode: 1,
    openMode: 0,
  },
  reporterOptions: {
    addTags: true,
    assemblyName: 'Mocha Tests',
    mochaFile: './.testReport/testResults-<feature>.xml',
    testsuitesTitle: true,
    toConsole: true,
  },
  env: {
    current_env: 'qa',
    urlPrefix: '/ui/career-explorer/home',
    portal: 'qa01-esc-rsc2',
    adminUser: 'cesadmin',
    password: 'popeye123',
    managerUserLastName: 'Manager',
    adminUserFirstName: 'CC',
    adminUserLastName: 'Admin',
    testRunConfiguration: {
      Environment: {
        Name: 'USWEST',
        Url: 'https://uswest.edcastqa.com/',
        Portal: 'uswest',
      },
    },
  },
  e2e: {
    // We've imported your old cypress plugins here.
    // You may want to clean this up later by importing these.
    setupNodeEvents(on, config) {
      return require('./cypress/plugins/index.js')(on, config)
    },
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
  },
})
