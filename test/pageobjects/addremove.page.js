const { $, browser } = require('@wdio/globals');

class AddRemovePage {
  get addButton() { return $('button=Add Element'); }
  get addedElement() { return $('.added-manually'); }

  async open() {
    await browser.url('/add_remove_elements/');
  }

  async addElement() {
    await this.addButton.click();
  }
}

module.exports = new AddRemovePage();