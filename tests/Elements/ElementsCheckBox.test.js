import { test, expect } from "@playwright/test";
import { ElementsCheckBox } from "../../Pages/Elements/ElementsCheckBox.js";

test.describe("Clicking Check Box", () => {
  test("1. Click Home Check Box", async ({ page }) => {
    const url = "https://demoqa.com/";
    const elementCheckBox = new ElementsCheckBox(page);

    await elementCheckBox.navigateTo(url);
    await elementCheckBox.clickElements();
    await elementCheckBox.clickCheckBoxMenu();
    await elementCheckBox.clickHomeCheckBox();

    // Validation goes here

    await expect(elementCheckBox.homeCheckBox).toHaveClass(
      /rc-tree-checkbox-checked/,
    );

    await page.waitForTimeout(5000);
  });
});
