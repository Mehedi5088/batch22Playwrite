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
        await registerPage.enterNumber("0123456789");
    await registerPage.enterDateYear("22-5-2026");
    // await registerPage.enterSubject("English");
    await registerPage.enterHobbi();
    await registerPage.enterAddress("Dhaka,Bangladesh");
    await registerPage.enterSubmitBtn();
        // await page.waitForTimeout(10000);
        await page.pause();
    });
});

