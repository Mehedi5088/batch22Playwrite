class RegisterPage {
    constructor(page) {
        this.page = page;
         //find locator
        //xpath
        this.formLink = page.locator("//h5[normalize-space()='Forms']");
        //getByText
        this.FromPagePractice = page.getByText('Practice Form');
        //getByPlaceholder
        this.firstName = page.getByPlaceholder('First Name');
        this.lastName = page.getByPlaceholder('Last Name');
        //css id #
        this.email = page.locator('#userEmail');
        this.gender = page.locator('#gender-radio-1');
     

        
    }
    async gotoURL() {
        await this.page.goto('https://demoqa.com/');
    }
    async clickFromLink(){
        await this.formLink.click();
    }

    async fromPagePractice(){
        await this.FromPagePractice.click();
    }
    async enterFirstName(typeFirstName){
        await this.firstName.fill(typeFirstName);
    }
    async enterLastName(typeLastName){
        await this.lastName.fill(typeLastName);
    }
    async enterEmail(email){
        await this.email.fill(email);
    }
    async selectGender(){
        await this.gender.click();
    }
    async closeURL() {
        await this.page.close();
    }
}

export { RegisterPage };