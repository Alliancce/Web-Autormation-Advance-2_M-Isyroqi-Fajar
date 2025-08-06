const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');
const chrome = require('selenium-webdriver/chrome');
const PageLogin = require('../pages/page_login');
const SortDropdown = require('../pages/Sort_Dropdown');

describe('Web SauceDemo dengan POM Export Module', function () {
    let driver;
    let pageLogin;
    let dropdown;

    before(async function () {
        console.log('Test menggunakan module Export POM untuk Login dan Sort Dropdown');
    });
    it('Test Login SauceDemo menggunakan sinkron file POM', async function () {
        const options = new chrome.Options();
        options.addArguments('--incognito');
        driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
        await driver.get('https://www.saucedemo.com');
// Modul Export sinkron Login dan Sort Dropdown
        pageLogin = new PageLogin(driver);
        dropdown = new SortDropdown(driver);

        await pageLogin.login('standard_user', 'secret_sauce');
        await driver.wait(until.elementLocated(By.className('inventory_list')), 5000);
    });

//Validasi nama value pada dropdown
    it('Validasi sorting Nama A-Z', async function () {
        await dropdown.selectSortOptionByValue('az');
        await driver.sleep(2000);
    });

    it('Validasi sorting Nama Z-A', async function () {
        await dropdown.selectSortOptionByValue('za');
        await driver.sleep(2000);
    });

    it('Validasi harga Low to High', async function () {
        await dropdown.selectSortOptionByValue('lohi');
        await driver.sleep(2000);
    });

    it('Validasi harga High to Low', async function () {
        await dropdown.selectSortOptionByValue('hilo');
        await driver.sleep(2000);
    });
    
    after(async function () {
        console.log('✅ Semua test selesai, menutup Incognito Chrome');
        if (driver) {
            await driver.quit();
        }
    });
});
