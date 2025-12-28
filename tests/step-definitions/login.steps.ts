import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../src/support/world';
import { LoginPage } from '@pages/auth/LoginPage';
import loginData from '../test-data/login.json';

const VALID_USERNAME = 'practice';
const VALID_PASSWORD = 'SuperSecretPassword!';

Given('user is on login page', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.open(); // no need to pass baseURL
});

When('user logs in with valid username and valid password', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.login(loginData.validUser.username, loginData.validUser.password);
});

When('user logs in with invalid username and valid password', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.login('invalidUser', VALID_PASSWORD);
});

When('user logs in with valid username and invalid password', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.login(VALID_USERNAME, 'wrongPassword');
});

When('user logs in with invalid username and invalid password', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.login('invalidUser', 'invalidPass');
});

When('user logs in with empty username and empty password', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.login('', '');
});

When('user logs out', async function (this: CustomWorld) {
  await this.page.click('a[href="/logout"]');
});

Then('user should be logged in successfully', async function (this: CustomWorld) {
  await expect(this.page).toHaveURL(/secure/);
});

Then('error message should be displayed', async function (this: CustomWorld) {
  const errorText = await this.page.locator('#flash').textContent();
  expect(errorText?.toLowerCase()).toContain('invalid');
});

Then('user should be redirected to login page', async function (this: CustomWorld) {
  await expect(this.page).toHaveURL(/login/);
});
