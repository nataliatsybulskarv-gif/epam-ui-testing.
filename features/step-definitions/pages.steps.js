const { Given, When, Then } = require('@wdio/cucumber-framework');
const { browser, expect } = require('@wdio/globals');
const HomePage = require('../../test/pageobjects/home.page');
const CheckboxesPage = require('../../test/pageobjects/checkboxes.page');
const AddRemovePage = require('../../test/pageobjects/addremove.page');

Given('I am on the home page', async () => {
  await HomePage.open();
});
Then('I should see the page title {string}', async (title) => {
  await expect(browser).toHaveTitle(title);
});
Then('I should see a heading containing {string}', async (text) => {
  await expect(HomePage.heading).toHaveText(expect.stringContaining(text));
});

Given('I am on the checkboxes page', async () => {
  await CheckboxesPage.open();
});
When('I select the first checkbox', async () => {
  await CheckboxesPage.checkFirst();
});
Then('the first checkbox should be selected', async () => {
  await expect(CheckboxesPage.firstCheckbox).toBeSelected();
});

Given('I am on the add remove page', async () => {
  await AddRemovePage.open();
});
When('I click the Add Element button', async () => {
  await AddRemovePage.addElement();
});
Then('a new element should appear', async () => {
  await expect(AddRemovePage.addedElement).toExist();
});