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

        // Step 1: Verify Candidates page URL
        await expect(this.page).toHaveURL(
            /recruitment\/viewCandidates/,
            { timeout: 15000 }
        );

        console.log("Current URL:", this.page.url());

        // Step 2: Locate Add button
        const addButton = this.page.getByRole("button", {
            name: /add/i
        });

        // Step 3: Wait for Add button
        await expect(addButton).toBeVisible({
            timeout: 15000
        });

        // Step 4: Click Add
        await addButton.click();

        // Step 5: Verify Add Candidate form is ready
        const firstNameInput = this.page.locator(
            "input[name='firstName']"
        );

        await expect(firstNameInput).toBeVisible({
            timeout: 15000
        });

        // Step 6: Fill candidate name
        await firstNameInput.fill(firstName);

        await this.page.locator(
            "input[name='middleName']"
        ).fill(middleName);

        await this.page.locator(
            "input[name='lastName']"
        ).fill(lastName);

        // Step 7: Fill email
        await this.page.locator(
            "(//input[@placeholder='Type here'])[1]"
        ).fill(email);

        // Step 8: Fill mobile
        await this.page.locator(
            "(//input[@placeholder='Type here'])[2]"
        ).fill(mobile);

        // Step 9: Upload resume
        await this.page.locator(
            "input[type='file']"
        ).setInputFiles(resume);

        // Step 10: Save candidate
        const saveButton = this.page.getByRole("button", {
            name: "Save",
            exact: true
        });

        await expect(saveButton).toBeVisible();

        await saveButton.click();

        console.log("Candidate Save button clicked");
    }

  async verifyCandidate(candidateName: string) {

    // Step 1: Verify candidate details page
    await expect(this.page).toHaveURL(
        /recruitment\/addCandidate\/\d+/,
        { timeout: 15000 }
    );

    // Step 2: Verify saved First Name field
    const firstNameInput = this.page.locator(
        "input[name='firstName']"
    );

    await expect(firstNameInput).toBeVisible({
        timeout: 15000
    });

    await expect(firstNameInput).toHaveValue(
        candidateName,
        { timeout: 15000 }
    );

    console.log(
        "Candidate verified successfully:",
        candidateName
    );
}
}