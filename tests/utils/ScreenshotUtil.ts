import { Page } from "@playwright/test";

export class ScreenshotUtil {

    static async takeScreenshot(
        page: Page,
        fileName: string
    ) {
        await page.screenshot({
            path: `screenshots/${fileName}.png`
        });
    }
}