import { By, until } from "selenium-webdriver";
import Base from "./Base.js";

class Enable extends Base {
  constructor() {
    super();

    //locetors
    
    this.EnableBtn = By.xpath("//button[normalize-space()='Enable']");
    this.TypeText = By.xpath("//input[@type='text']");
    this.Message = By.id("message");
  }

  //functions
  async clickEnable() {
    await this.driver.findElement(this.EnableBtn).click();
  }

  async typeText() {
    await this.driver.wait(until.elementLocated(this.Message), 10000);
    await this.driver.findElement(this.TypeText).sendKeys("Lokman Hossen");
  }
}

export default Enable;
