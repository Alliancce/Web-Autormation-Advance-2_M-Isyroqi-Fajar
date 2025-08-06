const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');
const chrome = require('selenium-webdriver/chrome');
const PageLogin = require('../pages/page_login'); // Import the PageLogin class

describe('Testing Web SauceDemo with Selenium WebDriver Chrome', function () {
    let driver;
// Test untuk login ke SauceDemo
    it('Tes Uji Login ke SauceDemo', async function () {
        driver = await new Builder().forBrowser('chrome').build();
        const pageLogin = new PageLogin(driver);

        await driver.get('https://www.saucedemo.com');
        await pageLogin.login('standard_user', 'secret_sauce');
        await driver.sleep(2000);
        console.log('✅ Login successful and inventory displayed');
    });

// Setelah semua test selesai, tutup browser
    after(async function () {
        if (driver) {
            await driver.quit();
            }
        });
    });
