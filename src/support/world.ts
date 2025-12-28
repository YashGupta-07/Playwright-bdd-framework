import { setWorldConstructor, World } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium } from '@playwright/test';
import { ENV } from '../config/env';
import { getBrowserStackWSEndpoint } from '../config/browserstack';

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  baseURL!: string;

  constructor(options: any) {
    super(options);
    this.baseURL = ENV.BASE_URL; // expose baseURL to steps
  }

  async init() {
    console.log('Initializing world with EXECUTION=', ENV.EXECUTION);

    if (ENV.EXECUTION === 'browserstack') {
      const wsEndpoint = getBrowserStackWSEndpoint();
      console.log('Connecting to BrowserStack...');
      this.browser = await chromium.connect(wsEndpoint);
    } else {
      console.log('Launching local browser...');
      this.browser = await chromium.launch({ headless: ENV.HEADLESS });
    }

    this.context = await this.browser.newContext({ baseURL: this.baseURL });
    this.page = await this.context.newPage();
  }

  async cleanup() {
    await this.page?.close();
    await this.context?.close();
    await this.browser?.close();
  }
}

setWorldConstructor(CustomWorld);
