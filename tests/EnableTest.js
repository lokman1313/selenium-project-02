import Enable from "../pages/Enable.js";

const result = new Enable();

await result.browserOpen();
await result.clickEnable();
await result.typeText();
await result.browserClose();