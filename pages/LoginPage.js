import { test, expect } from '@playwright/test';
import {BasePage} from "./BasePage";

class LoginPage extends BasePage{
      constructor(page) {
        super(page);
        this.loginLink = page.locator("//a[@href='/login']");
        this.logoutLink = page.locator("//a[@href='/logout']");
        this.Email = page.locator("#Email");
        this.Password = page.locator("#Password");
        this.RememberMe = page.locator("#RememberMe");
        this.loginBtn = page.locator("//input[@value='Log in']");

    }

    async gotoURL(){
        await this.page.goto('https://demowebshop.tricentis.com/');
    }

    async closeURL(){
        await this.page.close();
    }

}

export {LoginPage};


