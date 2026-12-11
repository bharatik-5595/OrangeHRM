import { Page } from "@playwright/test";

export class RecruitmentPage {

    constructor(private page: Page) {}

    async clickCandidates() {

        await this.page.getByRole('link', {
            name: 'Candidates'
        }).click();
    }

    async clickVacancies() {

        await this.page.getByRole('link', {
            name: 'Vacancies'
        }).click();
    }
}