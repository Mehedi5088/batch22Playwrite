class ElementsButton {
  constructor(page) {
    this.page = page;

    // Locator
    this.elementsMenu = page.getByText("Elements", { exact: true });
    this.buttonMenu = page.getByText("Buttons", { exact: true });
    this.doubleClickMeLocator = page.locator("#doubleClickBtn");
    this.rightClickMeLocator = page.locator("#rightClickBtn");
    this.clickMeLocator = page.getByText("Click Me", { exact: true });
  }

  async navigateTo(url) {
    await this.page.goto(url);
  }

  async clickElements() {
    await this.elementsMenu.click();
  }

  async clickButtonMenu() {
    await this.buttonMenu.click();
  }

  async clickDouble() {
    await this.doubleClickMeLocator.dblclick();
  }

  async clickRight() {
    await this.rightClickMeLocator.click({ button: "right" });
  }

  async clickMe() {
    await this.clickMeLocator.click();
  }
}

export { ElementsButton };