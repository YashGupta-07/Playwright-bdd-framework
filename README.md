# 🧪 Playwright BDD Framework with Cucumber & TypeScript

This repository contains a robust end-to-end testing framework built with [Playwright](https://playwright.dev/), [Cucumber.js](https://github.com/cucumber/cucumber-js), and [TypeScript](https://www.typescriptlang.org/). It supports both UI and API testing, integrates Allure reporting, and is CI/CD-ready for local and cloud execution.

---

## 🚀 Features

- ✅ BDD-style test writing with Gherkin syntax
- 🎭 Playwright for fast, reliable browser automation
- 🔗 API testing integrated into the same framework
- 🧩 Cucumber step definitions with tag-based filtering
- 📊 Allure reporting for rich test diagnostics
- 🧪 Parallel execution support
- 🛠️ Environment-driven execution (`EXECUTION=local` or `browserstack`)
- 🧼 Clean artifact management and reproducible runs

---

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm or yarn
- [Allure Commandline](https://docs.qameta.io/allure/#_installing_a_commandline) installed globally

---

## 📁 Project Structure

```text
playwright-bdd-framework/
├── tests/
│   ├── features/
│   │   ├── ui/
│   │   │   └── login.feature
│   │   ├── api/
│   │   │   └── auth.api.feature
│   ├── step-definitions/
│   ├── hooks/
│   └── support/
├── src/
│   └── support/world.ts
├── cucumber.js
├── playwright.config.ts
├── package.json
└── tsconfig.json


## 🧪 Running Tests

### Run all tests locally
npm run bdd:test:local

## Run only @sanity scenarios locally
npm run bdd:test:sanity:local

## Run only @smoke scenarios locally
npm run bdd:test:smoke:local

## Run tests on BrowserStack
npm run bdd:test:browserstack

## Allure Reporting
## Generate report
npm run allure:generate
## Open report locally
npm run allure:open
## Serve report with live reload
npm run allure:serve

## Tagging Strategy
## Use tags to organize and filter scenarios:
@smoke – critical path tests
@sanity – quick validation tests
@login, @api, etc. – feature-specific tags


 