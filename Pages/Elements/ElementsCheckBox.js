class ElementsCheckBox {
  constructor(page) {
    this.page = page;

    // Locators
    this.elementsMenu = page.getByText("Elements", { exact: true });
    this.checkBoxMenu = page.getByText("Check Box", { exact: true });
    this.homeCheckBox = page.locator(".rc-tree-checkbox").first();
  }

  async navigateTo(url) {
    await this.page.goto(url);
  }

  async clickElements() {
    await this.elementsMenu.click();
  }

  async clickCheckBoxMenu() {
    await this.checkBoxMenu.click();
  }

  async clickHomeCheckBox() {
    await this.homeCheckBox.click();
  }
}

export { ElementsCheckBox };