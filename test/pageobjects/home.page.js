const { $, browser } = require('@wdio/globals');

class HomePage {
  get heading() { return $('h1'); }

  async open() {
    await browser.url('/');
  }
}

module.exports = new HomePage();
