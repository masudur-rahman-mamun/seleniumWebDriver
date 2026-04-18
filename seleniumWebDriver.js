
import { Browser, Builder, By } from "selenium-webdriver";  

const driver = new Builder().forBrowser(Browser.CHROME).build();

async function seleniumWebDriver() {

    await driver.get("https://demoqa.com");
    await driver.manage().window().maximize();
    await driver.findElement(By.xpath("//h5[text()='Forms']")).click(); 
    // await driver.findElement(By.xpath("//input[@placeholder="Firstname"]"))
    // await driver.findElement(By.id("firstName")).sendKeys();
    await driver.quit()
}

seleniumWebDriver()