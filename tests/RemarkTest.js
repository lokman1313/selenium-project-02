import Remark from "../pages/Remark.js";

const result = new Remark();

await result.browserOpen();
await result.clickRemark();
await result.clickRemoveBtn();
await result.browserClose();