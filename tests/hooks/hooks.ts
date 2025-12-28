import { Before, After, AfterStep, Status } from '@cucumber/cucumber';
import { CustomWorld } from '@support/world';

Before(async function (this: CustomWorld) {
  console.log('>>> Before hook triggered');
  await this.init();
});

AfterStep(async function (this: CustomWorld, step) {
  if (step.result?.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    this.attach(screenshot, 'image/png'); // Allure picks this up
  }
});

After(async function (this: CustomWorld) {
  await this.cleanup();
});
