class ElementsLinks {
  constructor(page) {
    this.page = page;

    // Locator
    this.elementsMenuLocator = page.getByText("Elements", { exact: true });
    this.linksMenuLocator = page.getByText("Links", { exact: true });

    this.homeLocator = page.locator("#simpleLink");
    this.homeExaLocator = page.locator("#dynamicLink");

    this.createdLocator = page.locator("#created");
    this.noContentLocator = page.locator("#no-content");
    this.movedLocator = page.locator("#moved");
    this.badReqLocator = page.locator("#bad-request");
    this.unauthorizedLocator = page.locator("#unauthorized");
    this.forbiddenLocator = page.locator("#forbidden");
    this.notFoundLocator = page.locator("#invalid-url");

    this.responseLocator = page.locator("#linkResponse");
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

  async createNewTab(locator) {
    const pagePromise = this.page.waitForEvent("popup");
    await locator.click();
    return await pagePromise;
  }

  async clickHomeLink() {
    // const pagePromise = this.page.waitForEvent("popup");
    // await this.homeLocator.click();
    // return await pagePromise; // new tab ta return korbe
    return await this.createNewTab(this.homeLocator);
  }

  async clickHomeExaLink() {
    return await this.createNewTab(this.homeExaLocator);
  }

  async clickCreated() {
    await this.createdLocator.click();
  }

  async clickNoContent() {
    await this.noContentLocator.click();
  }
  
  async clickMoved() {
    await this.movedLocator.click();
  }

  async clickBadRequest() {
    await this.badReqLocator.click();
  }

  async clickUnauthorized() {
    await this.unauthorizedLocator.click();
  }

  async clickForbidden() {
    await this.forbiddenLocator.click();
  }

  async clickNotFound() {
    await this.notFoundLocator.click();
  }
}

export { ElementsLinks };
