import { test, expect } from '@playwright/test';

class AlertPage{
      constructor(page) {
        this.page = page;
        this.alert = page.locator("//div[contains(text(), 'Alerts, Frame & Windows')]");
        this.alertBtn = page.locator("//span[@class='text' and contains(., 'Alerts')]");
        this.clickMe = page.locator("#alertButton");
    }

    async gotoURL(){
        await this.page.goto('https://demoqa.com/forms');
    }
    async clickFormLink(){
        await this.alert.click();
    }
    async clickAlertBtn(){
        await this.alertBtn.click();
    }
    async handleAlert(){
        await this.clickMe.click();
        this.page.once('dialog', async d => {
            console.log(`Dialog message: ${d.message()}`);
            await d.accept();
        });

    }

}

export {AlertPage};


