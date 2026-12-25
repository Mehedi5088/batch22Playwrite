import { test, expect } from '@playwright/test';
import { RegisterPage } from "../pages/RegisterPage.js";

test.describe('Register Form', () => {

    test('should navigate to the registration page', async ({ page }) => {
        const registerPage = new RegisterPage(page);
        await registerPage.gotoURL();
        await registerPage.clickFromLink();
        await registerPage.fromPagePractice();
        await registerPage.enterFirstName("Abu");
        await registerPage.enterLastName("Karim");
        await registerPage.enterEmail("Karim@gmail.com");
        await registerPage.selectGender();
        await registerPage.enterUserNumber();
        await registerPage.selectDOB();
        await registerPage.enterSubject();
        await registerPage.selectHobbies();
        await registerPage.uploadPicture();
        await registerPage.enterAddress();
        await registerPage.selectState();
        await registerPage. submitForm();
        // await page.waitForTimeout(12000);
        //await page.pause();
    });
});