import {Page, Locator} from "@playwright/test";
export class DashboardPage {

page:Page;
pim:Locator;
admin:Locator;
recruitment:Locator;

constructor(page:Page){

this.page=page;
this.pim=page.getByRole('link',{name:'PIM'});
this.admin=page.getByRole('link',{name:'Admin'});
this.recruitment=page.getByRole('link',{name:'Recruitment'});
}

async clickPIM(){
await this.pim.click();
}

async clickAdmin(){
await this.admin.click();
}

async clickRecruitment(){
await this.recruitment.click();
 
}
}