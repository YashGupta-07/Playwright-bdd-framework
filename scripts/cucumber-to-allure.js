const reporter = require('cucumberjs-allure2-reporter');

reporter({
  source: 'reports/cucumber-report.json',
  target: 'allure-results'
});

console.log('✔ Converted cucumber-report.json to allure-results');
