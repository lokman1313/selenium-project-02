import RemarkEnable from "../pages/RemarkEnable.js";

const result = new RemarkEnable();

await result.browserOpen();
await result.clickRemark();
await result.clickRemoveBtn();
await result.clickEnable();
await result.typeText();
// await result.browserClose();