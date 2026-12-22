import { test, expect } from '@playwright/test';

class RegisterPage{
      constructor(page) {
        this.page = page;
        this.formLink = page.locator("//h5[normalize-space()='Forms']");
        this.formPage = page.getByText('Practice Form');
        this.FirstName = page.getByPlaceholder('First Name');
        this.LastName = page.getByPlaceholder('Last Name');
        this.userEmail = page.locator('#userEmail');
        this.gender = page.locator("#gender-radio-1");
        this.userNumber = page.locator("#userNumber");
        this.dateOfBirthInput = page.locator("#dateOfBirthInput");
        this.hobbies = page.locator("#hobbies-checkbox-1");
        this.uploadPicture = page.locator("#uploadPicture");
        this.currentAddress = page.locator("#currentAddress");
        this.state = page.locator("#react-select-3-input");
        this.city = page.locator("#react-select-4-input");
        this.submit = page.locator("#submit");
    }

    async gotoURL(){
        await this.page.goto('https://demoqa.com/');
    }
    async clickFormLink(){
        await this.formLink.click();
    }
    async clickFormPage(){
        await this.formPage.click();
    }
    async enterFirstName(firstName){
        await this.FirstName.fill(firstName);
    }
    async enterLastName(lastName){
        await this.LastName.fill(lastName);
    }
    async enterEmail(email){
        await this.userEmail.fill(email);
    }
    async selectGender(){
        await this.gender.click();
    }

    async enterUserNumber(){
        await this.userNumber.fill('01647781717');
    }
    async selectDOB()
    {
        await this.dateOfBirthInput.fill('01 Jan 2000');
    }
    async selectHobbies(){
        await this.hobbies.click();
    }
    async uploadImage(){
        await this.uploadPicture.setInputFiles('/home/mehedi/Pictures/Screenshots/12.png');
    }

    async enterCurrentAddress(){
        await this.currentAddress.fill('Dhaka, Bangladesh');
    }
    async selectState(){
        await this.state.fill('Haryana');
        await this.state.press('Enter');
        await this.city.fill('karnal');
        await this.city.press('Enter');
    }

    async submitForm(){
        await this.submit.click();
        await this.page.mouse.click(10, 10);
    }

    async closeURL(){
        await this.page.close();
    }

}

export {RegisterPage};

// <input type="text" placeholder="Enter username" />
//<input type="password" id="password" />

//<button>Login</button>

//<label for="email">Email Address</label>
//<input type="email" id="email" />

//<img src="logo.png" alt="Company Logo" />

