import { Given, When, Then } from '@cucumber/cucumber';
import axios, { AxiosResponse } from 'axios';
import { expect } from '@playwright/test';

let payload: any;
let response: AxiosResponse<any>;

//
// Payload preparation
//
Given('I prepare valid login payload', function () {
  payload = {
    username: 'practice',
    password: 'SuperSecretPassword!'
  };
});

Given('I prepare invalid login payload', function () {
  payload = {
    username: 'invalidUser',
    password: 'wrongPassword'
  };
});

//
// API call
//
When('I send login request', async function () {
  response = await axios.post(
    `${process.env.BASE_URL}/api/login`,
    payload,
    { validateStatus: () => true } // allow capturing non-2xx responses
  );
});

//
// Assertions
//
Then('I should receive a 200 response', function () {
  expect(response.status).toBe(200);
});

Then('the token should be present', function () {
  expect(response.data.token).toBeDefined();
});

Then('I should receive a 401 response', function () {
  expect(response.status).toBe(401);
});

Then('an error message should be returned', function () {
  expect(response.data.error).toBeDefined();
});
