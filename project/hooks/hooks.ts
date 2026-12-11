import { test } from "@playwright/test";
test.beforeEach(async ({ page }) => {
console.log("Browser Started");
});
test.afterEach(async ({ page }) => {
console.log("Execution Completed");
});