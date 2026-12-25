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
        this.userNumber = page.locator('#userNumber');
        this.dateOfBirth = page.locator('#dateOfBirthInput');
        this.subject = page.locator('#subjectsInput');
        this.hobbies = page.locator('#hobbies-checkbox-1');
        this.picture = page.locator('#uploadPicture');
        this.currentAddress= page.locator('#currentAddress');
        this.state= page.locator('#react-select-3-input');
        this.city= page.locator('#react-select-4-input');
        this.submit= page.locator('#submit');
     

        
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
    async enterUserNumber(){
        await this.userNumber.fill('1234567899');
    }
    async selectDOB(){
        await this.dateOfBirth.fill('24 Dec 2026');
        await this.dateOfBirth.press('Enter');
    }
    async enterSubject() {
         await this.subject.fill('English');
         await this.subject.press('Enter');
    }
   async selectHobbies(){
    await this.page.keyboard.press('Escape');
    await this.hobbies.click();
    }
  

    // Playwright-এ setInputFiles() ব্যবহার করা হয় কোনো file upload করার জন্য।
    async uploadPicture(){
        await this.picture.setInputFiles('/Users/yeasmin/Desktop/SQA/QA.png');
    }
     async enterAddress(){
        await this.currentAddress.fill('panchagarh, BD');
    }
    //.press('Enter') → Keyboard থেকে Enter press করবে।
    async selectState(){
        await this.state.fill('Hary');
        await this.state.press('Enter');
        await this.city.fill('Karnal');
        await this.city.press('Enter');
    }

    async submitForm(){
        await this.submit.click();
        await this.page.mouse.click(10,10);
    }
   
    async closeURL() {
        await this.page.close();
    }
}

export { RegisterPage };