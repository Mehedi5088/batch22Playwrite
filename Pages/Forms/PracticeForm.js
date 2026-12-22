import { test, expect } from "@playwright/test";

class PracticeForm {
  constructor(page) {
    this.page = page;

    // Navigation
    this.forms = page.getByText("Forms", { exact: true });
    this.formPractice = page.getByText("Practice Form", { exact: true });

    // Form fields
    this.firstName = page.getByPlaceholder("First Name");
    this.lastName = page.getByPlaceholder("Last Name");
    this.email = page.locator("#userEmail");
    this.phoneNumber = page.locator("#userNumber");
    this.dateOfBirth = page.locator("//*[@id='dateOfBirthInput']");
    this.birthMonth = page.locator(".react-datepicker__month-select");
    this.birthYear = page.locator(".react-datepicker__year-select");
    this.subjects = page.locator("#subjectsInput");
    this.picture = page.locator("#uploadPicture");
    this.currentAddress = page.locator("#currentAddress");
    this.state = page.locator("//div[@class='css-19bb58m']");
    this.city = page.locator("#react-select-4-input");
    this.submitButton = page.locator("#submit");
  }

  async navigateTo(url) {
    await this.page.goto(url);
  }

  async clickForms() {
    await this.forms.click();
  }

  async clickPracticeForm() {
    await this.formPractice.click();
  }

  async inputFirstName(firstName) {
    await this.firstName.fill(firstName);
  }

  async inputLastName(lastName) {
    await this.lastName.fill(lastName);
  }

  async inputEmail(email) {
    await this.email.fill(email);
  }

  async inputGender (gender) {
    await this.page.getByText(gender, { exact: true }).click();
  }

  async inputPhoneNumber(number) {
    await this.phoneNumber.fill(number);
  }

  async selectDateOfBirth(day, month, year) {
    await this.dateOfBirth.click();
    await this.birthYear.selectOption(year);
    await this.birthMonth.selectOption({ label: month });
    const dayClass = `.react-datepicker__day--${day.padStart(3, "0")}`;
    await this.page
      .locator(`${dayClass}:not(.react-datepicker__day--outside-month)`)
      .click();
  }
  async inputSubject(subject) {
    await this.subjects.fill(subject);
    await this.page.getByText(subject, { exact: true}).click();
  }

  async selectHobby(hobby){
    await this.page.getByText(hobby, { exact: true }).click();
  }

  async inputPicture (filePath) {
    await this.picture.setInputFiles(filePath);
  }

  async inputCurrentAddress(currentAddress) {
    await this.currentAddress.fill(currentAddress);
  }

  async inputStateandCity (state, city) {
    await this.state.click();
    await this.page.getByText(state, { exact: true }).click();

    await this.city.click();
    await this.page.getByText(city, { exact: true }).click();
    
  }

  async enterSubmitButton() {
    await this.submitButton.click();
  }

}

export { PracticeForm };
