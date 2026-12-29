import { test, expect } from '@playwright/test';
import {LoginPage} from "../pages/LoginPage.js";
// import {testValue as data} from "../testData/testData.js";
import XLSX from 'xlsx';

const workbook = XLSX.readFile('/home/mehedi/Documents/test_data.xlsx');
const sheet = workbook.Sheets[workbook.SheetNames[0]];
const excelData = XLSX.utils.sheet_to_json(sheet);

test.describe('Login Form', () => {
    console.log(excelData);

for (let i = 0; i < excelData.length; i++) {
    test(`should navigate to the login page ${i +1}`, async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.gotoURL();
        await loginPage.clickElement(loginPage.loginLink);
        await loginPage.enterData(loginPage.Email, excelData[i].email);
        await loginPage.enterData(loginPage.Password, excelData[i].password);
        await loginPage.clickElement(loginPage.RememberMe);
        await loginPage.clickElement(loginPage.loginBtn);
        await expect(loginPage.logoutLink).toBeVisible();
        // await page.waitForTimeout(10000);
        // await page.pause();
    });
 }
});

