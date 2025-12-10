class registerPage {


get usernameInput() { return $('input.form-control.form-control-lg[placeholder="Username"]'); } 
get emailInput() { return $('input[placeholder="Email"]'); } 
get passwordInput() { return $('input[placeholder="Password"]'); }
get signUpBtn() { return $('button[type="submit"]'); } 
get errorMessages() { return $('ul.error-messages'); } 
get loggedUsername() { return $('a.nav-link[href*="/profile/"]'); } 

async open() { await browser.url('https://conduit.mate.academy/user/register'); } 
async submitForm(username, email, password) { 
    if (username) await this.usernameInput.setValue(username); 
    if (email) await this.emailInput.setValue(email); 
    if (password) await this.passwordInput.setValue(password); 
    await this.signUpBtn.click(); } 
} 

export default new registerPage();
