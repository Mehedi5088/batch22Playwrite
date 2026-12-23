import {test, expect} from "@playwright/test"
import { ElementsTextBox } from "../../Pages/Elements/ElementsTextBox";

test.describe('Validating Textbox', () => {

    test('1. Submit Text box with all Data', async ({ page }) => {
        const url = "https://demoqa.com/";
        const elementTextBox = new ElementsTextBox(page);
        const fullName = "Wasi Ul Islam Tasin";
        const email = "wasi.wui@gmail.com";
        const currentAddress = "Mirpur, Dhaka";
        const permananetAddress = "Kushtia, Khulna";

        await elementTextBox.navigateTo(url);
        await elementTextBox.clickElementsLocator();
        await elementTextBox.clickTextBoxLocator();
        await elementTextBox.inputFullNameLocator(fullName);
        await elementTextBox.inputEmailLocator(email);
        await elementTextBox.inputCurrentAddressLocator(currentAddress);
        await elementTextBox.inputPermanentAddressLocator(permananetAddress);
        await elementTextBox.enterSubmitButtonLocator();

        

        // Validation goes here

        await expect(page.locator("#output #name")).toContainText(fullName);
        await expect(page.locator("#output #email")).toContainText(email);
        await expect(page.locator("#output #currentAddress")).toContainText(currentAddress);
        await expect(page.locator("#output #permanentAddress")).toContainText(permananetAddress);

        await page.waitForTimeout(5000);

    });
});
