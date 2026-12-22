import { test, expect } from '@playwright/test';
import { PracticeForm } from '../Pages/Forms/PracticeForm.js';

test.describe('Practice Form', () => {

    test('1. Form Submit with valid Information', async ({ page }) => {

        const form = new PracticeForm(page);

        await form.navigateTo('https://demoqa.com/');
        await form.clickForms();
        await form.clickPracticeForm();

        await form.inputFirstName('Wasi Ul Islam');
        await form.inputLastName('Tasin');
        await form.inputEmail('test@example.com');
        await form.inputGender('Male');
        await form.inputPhoneNumber('1744328054');
        await form.selectDateOfBirth("20", "June", "1996");
        await form.inputSubject('Accounting');
        await form.selectHobby('Reading');
        await form.inputPicture('/home/wasi/Ostad/Module 9/DemoQA/tests/pic/Tasin.jpeg');
        await form.inputCurrentAddress("Mirpur, Dhaka");
        await form.inputStateandCity("Rajasthan", "Jaipur");
        await form.enterSubmitButton();

        //await page.pause();



        await expect(page.getByText('Thanks for submitting the form')).toBeVisible();

        await page.waitForTimeout(5000);
    });
});