class ElementsLinks {
  constructor(page) {
    this.page = page;

    // Locator
    this.elementsMenuLocator = page.getByText("Elements", { exact: true });
    this.linksMenuLocator = page.getByText("Links", { exact: true });

    this.homeLocator = page.locator("#simpleLink");
    this.homeExaLocator = page.locator("#dynamicLink");
  }

  async navigateTo(url) {
    await this.page.goto(url);
  }

  async clickElements() {
    await this.elementsMenuLocator.click();
  }

  async clickLinksMenu() {
    await this.linksMenuLocator.click();
  }

  async clickHomeLink() {
    const pagePromise = this.page.waitForEvent("popup");
    await this.homeLocator.click();
    return await pagePromise; // new tab ta return korbe
  }
}

export { ElementsLinks };
