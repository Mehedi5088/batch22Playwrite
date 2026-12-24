import {test,expect} from "@playwright/test";
import { ElementsLinks } from "../../Pages/Elements/ElementsLinks.js";

test.describe('Exploring Links', () => {

    test('Following links will open new tab', async ({ page }) => {

        const elementsLinks = new ElementsLinks(page);
        const url = "https://demoqa.com/";

        await elementsLinks.navigateTo(url);
        await elementsLinks.clickElements();
        await elementsLinks.clickLinksMenu();
        
        const newTab = await elementsLinks.clickHomeLink();



        // Validation goes here

        await expect(newTab).toHaveURL(url);

        await page.waitForTimeout(5000);
        
        
    })
})