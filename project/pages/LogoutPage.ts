import { Page } from "@playwright/test";
export class LogoutPage {

    constructor(private page: Page) {}

    async logout() {

        await this.page.locator(".oxd-userdropdown-tab").click();

        await this.page.getByText("Logout").click();
    }
}