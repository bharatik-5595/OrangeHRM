import { Page, Locator, expect } from "@playwright/test";

export class RegisterPage {

    page: Page;
    genderMale: Locator;
    genderFemale: Locator;
    firstName: Locator;
    lastName: Locator;
    email: Locator;
    password: Locator;
    confirmPassword: Locator;
    registerButton: Locator;
    successMessage: Locator;
    continueButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.genderMale = page.locator("#gender-male");
        this.genderFemale = page.locator("#gender-female");
        this.firstName = page.locator("#FirstName");
        this.lastName = page.locator("#LastName");
        this.email = page.locator("#Email");
        this.password = page.locator("#Password");
        this.confirmPassword = page.locator("#ConfirmPassword");
        this.registerButton = page.locator("#register-button");
        this.successMessage = page.locator(".result");
        this.continueButton = page.locator(".register-continue-button");
    }

    async navigateToRegisterPage() {
        await this.page.goto("https://demowebshop.tricentis.com/register");
    }

    async registerUser(
        gender: string,
        firstName: string,
        lastName: string,
        email: string,
        password: string
    ) {
        if (gender.toLowerCase() === "male") {
            await this.genderMale.check();
        } else {
            await this.genderFemale.check();
        }

        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.email.fill(email);
        await this.password.fill(password);
        await this.confirmPassword.fill(password);

        await this.registerButton.click();
    }

    async verifyRegistrationSuccess() {
        await expect(this.successMessage).toHaveText(
            "Your registration completed"
        );
    }

    async clickContinue() {
        await this.continueButton.click();
    }
}