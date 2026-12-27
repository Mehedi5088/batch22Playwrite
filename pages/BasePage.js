import { test, expect } from '@playwright/test';

class BasePage{
      constructor(page) {
        this.page = page;
        this.pageUrl = "https://demowebshop.tricentis.com/";
    }
    

    async gotoURL(){
        await this.page.goto(this.pageUrl);
    }

    async enterData(locator, data){
        await locator.fill(data);
    }

    async clickElement(locator){
        await locator.click();
    }
   
    async closeURL(){
        await this.page.close();
    }

}

export {BasePage};


