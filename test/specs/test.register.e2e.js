import { expect } from '@wdio/globals'
import { faker } from '@faker-js/faker'
import registerPage from '../pageobjects/RegisterPage.js'

describe('Registration form', () => {


   it('should register successfully with valid data', async () => {
    await registerPage.open();

    const username = faker.internet.username();  
    const email = faker.internet.email();
    const password = faker.internet.password({ length: 10 });

    await registerPage.submitForm(username, email, password);
    
    await expect(registerPage.loggedUsername).toBeDisplayed();
    await expect(registerPage.loggedUsername).toHaveText(username.toLowerCase());
  });

    it('should show email validation error', async () => {
    await registerPage.open();
    await registerPage.submitForm('IgorTester', 'invalidemail', '123456');
    await expect(registerPage.errorMessages).toBeDisplayed();
    
  });
    it('should not allow short password', async () => {
    await registerPage.open();
    await registerPage.submitForm('IgorTest', 'goga.lviv@gmail.com', '');

    await expect(registerPage.errorMessages).toBeDisplayed();
    await browser.pause(3000)
  });
     it('should show errors when fields are empty', async () => {
    await registerPage.open();
    await registerPage.signUpBtn.click();

    await expect(registerPage.errorMessages).toBeDisplayed();
  });

  
    
})

