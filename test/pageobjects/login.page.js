const { $, browser } = require('@wdio/globals');

class LoginPage {
  get usernameInput() { return $('#username'); }
  get passwordInput() { return $('#password'); }
  get submitButton() { return $('button[type="submit"]'); }
  get flashMessage() { return $('#flash'); }

  async open() {
    await browser.url('/login');
  }

  async login(username, password) {
    await this.usernameInput.setValue(username);
    await this.passwordInput.setValue(password);
    await this.submitButton.click();
  }
}

module.exports = new LoginPage();