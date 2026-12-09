import { By } from "selenium-webdriver";
import Base from "./Base.js";

class Remark extends Base {
  constructor() {
    super();

    //locetors
    this.Remark = By.xpath("//input[@type='checkbox']");
    this.RemoveBtn = By.xpath("//button[normalize-space()='Remove']");

  }

  //functions
  async clickRemark() {
    await this.driver.findElement(this.Remark).click();
  }

  async clickRemoveBtn() {
    await this.driver.findElement(this.RemoveBtn).click();
  }

}

export default Remark;
