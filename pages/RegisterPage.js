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

