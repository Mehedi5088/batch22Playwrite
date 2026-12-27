import { test, expect } from '@playwright/test';
import {AlertPage} from "../pages/AlertPage.js";

test.describe('alert', () => {

    test('should navigate to the registration page', async ({ page }) => {
        const alertPage = new AlertPage(page);
      
        await alertPage.gotoURL();
        await alertPage.clickFormLink();
        await alertPage.clickAlertBtn();
        await page.waitForTimeout(5000);
        await alertPage.handleAlert();
        await page.pause();
    });
});

