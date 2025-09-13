const { defineConfig } = require('cypress');
const cucumber = require('cypress-cucumber-preprocessor').default;

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://front.serverest.dev',
    viewportWidth: 1280,
    viewportHeight: 720,
    video: true,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    responseTimeout: 10000,
    pageLoadTimeout: 30000,
    specPattern: 'cypress/e2e/**/*.{js,feature}',
    supportFile: 'cypress/support/e2e.js',
    fixturesFolder: 'cypress/fixtures',
    screenshotsFolder: 'cypress/screenshots',
    videosFolder: 'cypress/videos',
    downloadsFolder: 'cypress/downloads',
    env: {
      apiUrl: 'https://serverest.dev',
      webUrl: 'https://front.serverest.dev',
      defaultUser: {
        email: 'fulano@qa.com',
        password: 'teste'
      }
    },
    setupNodeEvents(on, config) {
      // Configurar Cucumber preprocessor
      on('file:preprocessor', cucumber());
      return config;
    }
  }
});