import { test, expect } from '@playwright/test';
import {LoginPage} from "../pages/LoginPage";

test.describe('Login Form', () => {

    test('should navigate to the login page', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.gotoURL();
        await loginPage.clickElement(loginPage.loginLink);
        await loginPage.enterData(loginPage.Email, 'yeasmin@gmail.com');
        await loginPage.enterData(loginPage.Password, 'yeasmin@');
        await loginPage.clickElement(loginPage.RememberMe);
        await loginPage.clickElement(loginPage.loginBtn);
        // await page.waitForTimeout(10000);
        await page.pause();
    });
});

