import { Page, expect } from "@playwright/test";

export class RecruitmentPage {

    constructor(private page: Page) {}

    async clickCandidates() {

        const candidates = this.page.getByRole('link', {
            name: 'Candidates',
            exact: true
        });

        await expect(candidates).toBeVisible({
            timeout: 15000
        });

        await candidates.click();

        await expect(this.page).toHaveURL(
            /recruitment\/viewCandidates/
        );
    }

    async clickVacancies() {

        const vacancies = this.page.getByRole('link', {
            name: 'Vacancies',
            exact: true
        });

        await expect(vacancies).toBeVisible({
            timeout: 15000
        });

        await vacancies.click();

        await expect(this.page).toHaveURL(
            /recruitment\/viewJobVacancy/
        );
    }
}