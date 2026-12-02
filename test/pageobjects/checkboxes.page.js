const { $, browser } = require('@wdio/globals');

class CheckboxesPage {
  get firstCheckbox() { return $('(//input[@type="checkbox"])[1]'); }

  async open() {
    await browser.url('/checkboxes');
  }

  async checkFirst() {
    await this.firstCheckbox.click();
  }
}

module.exports = new CheckboxesPage();