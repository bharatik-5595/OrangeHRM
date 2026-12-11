import { Page } from "@playwright/test";
export class PIMPage{
constructor(private page:Page){}

 async addEmployee(
  firstName:string,
  middleName:string,
  lastName:string,
  employeeId:string,
  username:string,
  password:string
 ){

  await this.page.getByRole('button',{name:'Add'}).click();

  await this.page.locator("input[name='firstName']").fill(firstName);

  await this.page.locator("input[name='middleName']").fill(middleName);

  await this.page.locator("input[name='lastName']").fill(lastName);

  await this.page.locator("xpath=(//input[@class='oxd-input oxd-input--active'])[2]")
  .fill(employeeId);

await this.page.waitForLoadState("networkidle");

await this.page.locator(".oxd-form-loader").waitFor({
    state: "hidden"
});

await this.page.locator(".oxd-switch-input").click();

  await this.page.locator(
    "xpath=(//input[@autocomplete='off'])[1]"
  ).fill(username);

  await this.page.locator(
    "xpath=(//input[@type='password'])[1]"
  ).fill(password);

  await this.page.locator(
    "xpath=(//input[@type='password'])[2]"
  ).fill(password);

  await this.page.getByRole("button",{name:"Save"}).click();
 }
}