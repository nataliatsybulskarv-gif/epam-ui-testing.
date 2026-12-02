const { Given, When, Then } = require('@wdio/cucumber-framework');
const { expect } = require('@wdio/globals');
const LoginPage = require('../../test/pageobjects/login.page');

Given('I am on the login page', async () => {
  await LoginPage.open();
});

When('I login with {string} and {string}', async (username, password) => {
  await LoginPage.login(username, password);
});

Then('I should see message {string}', async (message) => {
  await expect(LoginPage.flashMessage).toHaveText(expect.stringContaining(message));
});