const { By } = require('selenium-webdriver');

class PageSortDropdown {
    constructor(driver) {
        this.driver = driver;
    }

    get dropdown() {
        return this.driver.findElement(By.className('product_sort_container'));
    }

    async selectSortOptionByValue(value) {
        const dropdown = await this.dropdown;
        await dropdown.click();
        const option = await dropdown.findElement(By.css(`option[value="${value}"]`));
        await option.click();
    }

    async getSortOptionsText() {
        const elements = await this.driver.findElements(By.className('product_sort_container'));
        const texts = [];
        for (let el of elements) {
            texts.push(await el.getText());
        }
        return texts;
    }
}

module.exports = PageSortDropdown;
