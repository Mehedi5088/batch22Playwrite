import { test, expect } from "@playwright/test";
import { ElementsLinks } from "../../Pages/Elements/ElementsLinks.js";

test.describe("Exploring Links", () => {
  test("Following links will open new tab", async ({ page }) => {
    const elementsLinks = new ElementsLinks(page);
    const url = "https://demoqa.com/";
    const home = await elementsLinks.homeLocator;
    const homeExa = await elementsLinks.homeExaLocator;
    await elementsLinks.navigateTo(url);
    await elementsLinks.clickElements();
    await elementsLinks.clickLinksMenu();

    const homeTab = await elementsLinks.createNewTab(home);
    await expect(homeTab).toHaveURL(url); // Validation goes here
    await homeTab.close();
    await page.bringToFront();

    const homeExaTab = await elementsLinks.createNewTab(homeExa);
    await expect(homeExaTab).toHaveURL(url); // Validation goes here
    await homeExaTab.close();
    await page.bringToFront();
  });

  test("Following links will send an api call", async ({ page }) => {
    const elementsLinks = new ElementsLinks(page);
    const url = "https://demoqa.com/";

    const response = elementsLinks.responseLocator;
    const created = elementsLinks.createdLocator;
    const noContent = elementsLinks.noContentLocator;
    const moved = elementsLinks.movedLocator;
    const badRequest = elementsLinks.badReqLocator;
    const unauthorized = elementsLinks.unauthorizedLocator;
    const forbidden = elementsLinks.forbiddenLocator;
    const notFound = elementsLinks.notFoundLocator;

    await elementsLinks.navigateTo(url);
    await elementsLinks.clickElements();
    await elementsLinks.clickLinksMenu();

    await created.click();
    await expect(response).toContainText("201");
    await expect(response).toContainText("Created");

    await noContent.click();
    await expect(response).toContainText("204");
    await expect(response).toContainText("No Content");

    await moved.click();
    await expect(response).toContainText("301");
    await expect(response).toContainText("Moved Permanently");

    await badRequest.click();
    await expect(response).toContainText("400");
    await expect(response).toContainText("Bad Request");

    await unauthorized.click();
    await expect(response).toContainText("401");
    await expect(response).toContainText("Unauthorized");

    await forbidden.click();
    await expect(response).toContainText("403");
    await expect(response).toContainText("Forbidden");

    await notFound.click();
    await expect(response).toContainText("404");
    await expect(response).toContainText("Not Found");
    
  });
});
