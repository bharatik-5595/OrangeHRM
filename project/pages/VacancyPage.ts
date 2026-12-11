import { Page } from "@playwright/test";

export class VacancyPage {

    constructor(private page: Page) {}

    async createVacancy(
        vacancyName: string,
        description: string,
        positions: string
    ) {

        await this.page.getByRole('button', {
            name: 'Add'
        }).click();

        await this.page.locator(
            "(//input[@class='oxd-input oxd-input--active'])[2]"
        ).fill(vacancyName);

        await this.page.locator("textarea")
            .fill(description);

        await this.page.locator(
            "(//input[@class='oxd-input oxd-input--active'])[3]"
        ).fill(positions);

        await this.page.getByRole('button', {
            name: 'Save'
        }).click();
    }

    // async verifyVacancy(vacancyName: string) {

    //     await expect(
    //     this.page.getByText(vacancyName)
    //     ).toBeVisible();
    // }
}