// PageLogin.js
const { By } = require('selenium-webdriver');

class PageLogin {
    constructor(driver) {
        this.driver = driver;
    }
    get inputUsername() {
        return this.driver.findElement(By.css('[data-test="username"]'));
    }
    get inputPassword() {
        return this.driver.findElement(By.xpath('//*[@data-test="password"]'));
    }
    get buttonLogin() {
        return this.driver.findElement(By.className('submit-button btn_action'));
    }
    async login(username, password) {
        await this.inputUsername.then(el => el.sendKeys(username));
        await this.inputPassword.then(el => el.sendKeys(password));
        await this.buttonLogin.then(el => el.click());
    }
}

module.exports = PageLogin;
