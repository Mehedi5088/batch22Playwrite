import { test, expect } from '@playwright/test';
import { ElementsButton } from '../../Pages/Elements/ElementsButton.js';


test.describe('Button click and validating', () => {

    test('Completing Dynamic Click', async ({page}) => {
        
        const url = "https://demoqa.com/";
        const elementButton = new ElementsButton(page);

        await elementButton.navigateTo(url);
        await elementButton.clickElements();
        await elementButton.clickButtonMenu();
        await elementButton.clickDouble();
        await elementButton.clickRight();
        await elementButton.clickMe();

        // Validation goes here

        await expect(page.locator("#doubleClickMessage")).toContainText("You have done a double click");
        await expect(page.locator("#rightClickMessage")).toContainText("You have done a right click");
        await expect(page.locator("#dynamicClickMessage")).toContainText("You have done a dynamic click");

        await page.waitForTimeout(5000);



    })
})
