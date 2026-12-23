import { test, expect } from "@playwright/test";
import { ElementsRadioButton } from "../../Pages/Elements/ElementsRadioButton";

test.describe("Radio Button Validation", () => {
  test("1. Click Radio Button and Validatig", async ({ page }) => {
    const elementsRadioButton = new ElementsRadioButton(page);

    const url = "https://demoqa.com/";
    const option = "Impressive";

    await elementsRadioButton.navigateTo(url);
    await elementsRadioButton.clickElemensMenu();
    await elementsRadioButton.clickRadioButtonMenu();
    await elementsRadioButton.radioButton(option);

    // Validation goes here

    await expect(page.locator(".text-success")).toContainText(option);

    await page.waitForTimeout(5000);

    
  });
});
