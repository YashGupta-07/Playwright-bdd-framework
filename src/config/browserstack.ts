import { ENV } from './env';
import { version as playwrightVersion } from 'playwright/package.json';

export function getBrowserStackWSEndpoint() {
  const caps = {
    browser: 'chrome',
    browserVersion: 'latest',       // ✅ camelCase
    os: 'Windows',
    osVersion: '11',                // ✅ camelCase
    name: 'Playwright Cucumber Test',
    build: 'Playwright-BDD-Framework',
    'browserstack.username': ENV.BROWSERSTACK.USERNAME,
    'browserstack.accessKey': ENV.BROWSERSTACK.ACCESS_KEY,
    'browserstack.playwrightVersion': '1.42.0'
  };

  const encodedCaps = encodeURIComponent(JSON.stringify(caps));
  return `wss://cdp.browserstack.com/playwright?caps=${encodedCaps}`;
}
