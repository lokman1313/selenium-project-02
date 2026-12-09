import { By, until } from "selenium-webdriver";
import Base from "./Base.js";

class RemarkEnable extends Base {
  constructor() {
    super();

    //locetors
    this.Remark = By.xpath("//input[@type='checkbox']");
    this.RemoveBtn = By.xpath("//button[normalize-space()='Remove']");
    this.EnableBtn = By.xpath("//button[normalize-space()='Enable']");
    this.TypeText = By.xpath("//input[@type='text']");
    this.Message = By.id("message");
  }

  //functions
  async clickRemark() {
    await this.driver.findElement(this.Remark).click();
  }

  async clickRemoveBtn() {
    await this.driver.findElement(this.RemoveBtn).click();
  }

  async clickEnable() {
    await this.driver.findElement(this.EnableBtn).click();
  }

  async typeText() {
    await this.driver.wait(until.elementLocated(this.Message), 10000);
    await this.driver.findElement(this.TypeText).sendKeys("Lokman Hossen");
  }
}

export default RemarkEnable;
