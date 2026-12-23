import { test, expect } from "@playwright/test";

class ElementsTextBox {
  constructor(page) {
    this.page = page;

    // Locator
    //this.formLocator = page.getByText("Forms", { exact: true});
    this.elementsLocator = page.getByText("Elements", { exact: true});
    this.textBoxLocator = page.getByRole("link", { name: "Text Box" });
    this.fullNameLocator = page.getByRole("textbox", { name: "Full Name" });
    this.emailLocator = page.getByRole("textbox", { name: "name@example.com" });
    this.currentAddressLocator = page.getByRole("textbox", {
      name: "Current Address",
    });
    this.permanentAddressLocator = page.locator("#permanentAddress");
    this.submitButtonLocator = page.getByRole("button", { name: "Submit" });
  }

  async navigateTo(url) {
    await this.page.goto(url);
  }

//   async clickFormLocator() {
//     await this.formLocator.click();
//   }

  async clickElementsLocator() {
    await this.elementsLocator.click();
  }

  async clickTextBoxLocator() {
    await this.textBoxLocator.click();
  }

  async inputFullNameLocator(fullName) {
    await this.fullNameLocator.fill(fullName);
  }

  async inputEmailLocator(email) {
    await this.emailLocator.fill(email);
  }

  async inputCurrentAddressLocator(currentAddress) {
    await this.currentAddressLocator.fill(currentAddress);
  }

  async inputPermanentAddressLocator(permanentAddress) {
    await this.permanentAddressLocator.fill(permanentAddress);
  }

  async enterSubmitButtonLocator() {
    await this.submitButtonLocator.click();
  }
}

export { ElementsTextBox };
