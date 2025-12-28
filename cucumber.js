module.exports = {
  default: {
    require: [
      'src/support/world.ts',
      'tests/hooks/hooks.ts',   // ✅ correct path
      'tests/step-definitions/**/*.ts'
    ],
    requireModule: [
      'ts-node/register',
      'tsconfig-paths/register'
    ],
    format: [
      'progress',
      'json:reports/cucumber-report.json',
      './allure-reporter.js'
    ],
    formatOptions: {
      allure: {
        outputFolder: 'allure-results',
        suiteName: 'BDD Playwright Tests'
      }
    },
   // tags: process.env.TAGS || '',
    paths: ['tests/features/**/*.feature'],
    timeout: 30000,
    parallel: 1,
    publishQuiet: true
  }
};
