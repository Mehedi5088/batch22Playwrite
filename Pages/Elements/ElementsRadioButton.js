class ElementsRadioButton {
  constructor(page) {
    this.page = page;

    // Locator
    this.elementsMenu = page.getByText("Elements", { exact: true });
    this.radioButtonMenu = page.getByText("Radio Button", { exact: true });
  }

  async navigateTo(url) {
    await this.page.goto(url);
  }

  async clickElemensMenu() {
    await this.elementsMenu.click();
  }

  async clickRadioButtonMenu() {
    await this.radioButtonMenu.click();
  }

  async radioButton(data){
    await this.page.getByText(data, { exact: true }).click();
  }

}

export { ElementsRadioButton };
