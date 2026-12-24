import { Page, Locator, expect } from "@playwright/test";

export class DashboardPage {

    page: Page;
    pim: Locator;
    admin: Locator;
    recruitment: Locator;

    constructor(page: Page) {

        this.page = page;

        this.pim = page.getByRole('link', {
            name: 'PIM',
            exact: true
        });

        this.admin = page.getByRole('link', {
            name: 'Admin',
            exact: true
        });

        this.recruitment = page.getByRole('link', {
            name: 'Recruitment',
            exact: true
        });
    }

    async clickPIM() {

        await expect(this.pim).toBeVisible({
            timeout: 10000
        });

        await this.pim.click();
    }

    async clickAdmin() {

        await expect(this.admin).toBeVisible({
            timeout: 10000
        });

        await this.admin.click();
    }

    async clickRecruitment() {

    await expect(this.recruitment).toBeVisible({
        timeout: 15000
    });

    await this.recruitment.click();

    await expect(this.page).toHaveURL(
        /recruitment\/(viewCandidates|viewRecruitmentModule)/,
        { timeout: 15000 }
    );

    console.log("Recruitment URL:", this.page.url());
}
}