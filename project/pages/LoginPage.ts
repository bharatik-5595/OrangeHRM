import { Page, Locator } from "@playwright/test";
export class LoginPage {

 page: Page;
 username: Locator;
 password: Locator;
 loginBtn: Locator;

 constructor(page: Page){

  this.page = page;

  this.username = page.locator("input[name='username']");
  this.password = page.locator("input[name='password']");
  this.loginBtn = page.locator("button[type='submit']");
 }

 async login(url:string,user:string,pass:string){

  await this.page.goto(url);

  await this.username.fill(user);

  await this.password.fill(pass);

  await this.loginBtn.click();
}
}