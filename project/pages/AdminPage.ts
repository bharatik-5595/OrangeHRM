import { expect, Page } from "@playwright/test";
export class AdminPage {
constructor(private page:Page){}

async searchUser(
    username:string,
    role:string,
    employeeName:string,
    status:string
) {
    await this.page.locator(
      "(//input[@class='oxd-input oxd-input--active'])[2]"
    ).fill(username);

    // User Role
    await this.page.locator(
      "(//div[@class='oxd-select-text-input'])[1]"
    ).click();

    await this.page.locator(
      `//span[text()='${role}']`
    ).click();

    // Employee Name
    await this.page.locator(
      "//input[@placeholder='Type for hints...']"
    ).fill(employeeName);

    // Status
    await this.page.locator(
      "(//div[@class='oxd-select-text-input'])[2]"
    ).click();

    await this.page.locator(
      `//span[text()='${status}']`
    ).click();

    await this.page.getByRole(
      'button',
      { name: 'Search' }
    ).click();
}

 async verifyUser(username:string){

   await expect(
     this.page.getByText(username)
   ).toBeVisible();
}
}