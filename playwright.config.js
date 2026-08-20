const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  retries: 2,

  use: {
    headless: true
  },

  projects: [
    {
      name: 'Chromium',
      use: {
        browserName: 'chromium'
      }
    },
    {
      name: 'Firefox',
      use: {
        browserName: 'firefox'
      }
    }
  ]
});
