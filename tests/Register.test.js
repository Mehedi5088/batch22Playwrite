import { test, expect } from '@playwright/test';
import {RegisterPage} from "../pages/RegisterPage";

test.describe('Register Form', () => {

    test('should navigate to the registration page', async ({ page }) => {
        const registerPage = new RegisterPage(page);
        await registerPage.gotoURL();
        await registerPage.clickFormLink();
        await registerPage.clickFormPage();
        await registerPage.enterFirstName('Mehedi');
        await registerPage.enterLastName('Hasan');
        await registerPage.enterEmail('mehedi@example.com');
        await registerPage.selectGender();
        await registerPage.enterUserNumber();
        await registerPage.selectDOB();
        await registerPage.enterUserNumber();
        await registerPage.selectHobbies();
        await registerPage.uploadImage();
        await registerPage.enterCurrentAddress();
        await registerPage.selectState();
        await registerPage.submitForm();
        // await page.waitForTimeout(10000);
        await page.pause();
    });
});

