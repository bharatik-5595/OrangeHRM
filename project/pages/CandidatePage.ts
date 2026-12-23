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

        // Step 1: Check current page
        console.log("Current URL:", this.page.url());

        // Step 2: Take screenshot before clicking Add
        await this.page.screenshot({
            path: "candidate-before-add.png",
            fullPage: true
        });

        // Step 3: Locate Add button
        const addButton = this.page.getByRole("button", {
            name: "Add",
            exact: true
        });

        // Step 4: Verify Add button
        await expect(
            addButton,
            "Add button not found on Candidates page"
        ).toBeVisible({
            timeout: 15000
        });

        // Step 5: Click Add
        await addButton.click();

        // Step 6: Verify Add Candidate form
        await expect(
            this.page.getByRole("heading", {
                name: "Add Candidate",
                exact: true
            })
        ).toBeVisible({
            timeout: 15000
        });

        // Step 7: Fill candidate details
        await this.page.locator("input[name='firstName']")
            .fill(firstName);

        await this.page.locator("input[name='middleName']")
            .fill(middleName);

        await this.page.locator("input[name='lastName']")
            .fill(lastName);

        // Step 8: Fill email
        await this.page.locator(
            "(//input[@placeholder='Type here'])[1]"
        ).fill(email);

        // Step 9: Fill mobile number
        await this.page.locator(
            "(//input[@placeholder='Type here'])[2]"
        ).fill(mobile);

        // Step 10: Upload resume
        await this.page.locator("input[type='file']")
            .setInputFiles(resume);

        // Step 11: Save candidate
        const saveButton = this.page.getByRole("button", {
            name: "Save",
            exact: true
        });

        await expect(saveButton).toBeVisible();

        await saveButton.click();

        console.log("Candidate Save button clicked");
    }

    async verifyCandidate(candidateName: string) {

        await expect(
            this.page.getByText(candidateName, {
                exact: false
            })
        ).toBeVisible();
    }
}