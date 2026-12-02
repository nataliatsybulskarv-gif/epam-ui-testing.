const { browser, expect } = require('@wdio/globals');
const HomePage = require('../pageobjects/home.page');
const LoginPage = require('../pageobjects/login.page');
const CheckboxesPage = require('../pageobjects/checkboxes.page');
const AddRemovePage = require('../pageobjects/addremove.page');

describe('The Internet website tests', () => {
  it('Home page opens', async () => {
    await HomePage.open();
    await expect(browser).toHaveTitle('The Internet');
    await expect(HomePage.heading).toHaveText(expect.stringContaining('Welcome'));
  });

  it('Login with valid data', async () => {
    await LoginPage.open();
    await LoginPage.login('tomsmith', 'SuperSecretPassword!');
    await expect(browser).toHaveUrl(expect.stringContaining('/secure'));
    await expect(LoginPage.flashMessage).toHaveText(expect.stringContaining('You logged into a secure area!'));
  });

  it('Login with wrong password', async () => {
    await LoginPage.open();
    await LoginPage.login('tomsmith', 'wrong');
    await expect(LoginPage.flashMessage).toHaveText(expect.stringContaining('Your password is invalid!'));
  });

  it('Checkbox can be selected', async () => {
    await CheckboxesPage.open();
    await CheckboxesPage.checkFirst();
    await expect(CheckboxesPage.firstCheckbox).toBeSelected();
  });

  it('Add Element button works', async () => {
    await AddRemovePage.open();
    await AddRemovePage.addElement();
    await expect(AddRemovePage.addedElement).toExist();
  });
});