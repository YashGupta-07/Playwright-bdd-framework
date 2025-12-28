const { chromium } = require('@playwright/test');
const { getBrowserStackWSEndpoint } = require('./src/config/browserstack');

(async () => {
  const wsEndpoint = getBrowserStackWSEndpoint();
  console.log('Connecting to:', wsEndpoint);

  try {
    const browser = await chromium.connect(wsEndpoint);
    const page = await browser.newPage();
    await page.goto('https://example.com');
    console.log('Page title:', await page.title());
    await browser.close();
  } catch (err) {
    console.error('❌ Connection failed:', err);
  }
})();
