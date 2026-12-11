import { expect, Page } from "@playwright/test";

export class CandidatePage {

    constructor(private page: Page) {}

    async addCandidate(
        firstName: string,
        middleName: string,
        lastName: string,
        email: string,
        mobile: string,
        resume: string
    ) {

        await this.page.getByRole('button', { name: 'Add' }).click();

        await this.page.locator("input[name='firstName']").fill(firstName);

        await this.page.locator("input[name='middleName']").fill(middleName);

        await this.page.locator("input[name='lastName']").fill(lastName);

        await this.page.locator("(//input[@placeholder='Type here'])[1]")
            .fill(email);

        await this.page.locator("(//input[@placeholder='Type here'])[2]")
            .fill(mobile);

        await this.page.locator("input[type='file']")
            .setInputFiles(resume);

        await this.page.getByRole('button', { name: 'Save' }).click();
    }

    async verifyCandidate(candidateName: string) {

        await expect(
            this.page.getByText(candidateName)
        ).toBeVisible();
    }
}