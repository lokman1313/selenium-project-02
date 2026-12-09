import { Builder, Browser } from "selenium-webdriver";

class Base {
  constructor() {
    this.driver = new Builder().forBrowser(Browser.CHROME).build();
  }
  async browserOpen() {
    await this.driver.get("https://the-internet.herokuapp.com/dynamic_controls");
    await this.driver.manage().window().maximize();
  }

  async browserClose() {
    await this.driver.quit();
  }
}

export default Base;