import { test } from "@playwright/test";

import employeeData from "../testData/employee.json";

import { LoginPage } from "../project/pages/LoginPage";
import { DashboardPage } from "../project/pages/DashboardPage";
import { PIMPage } from "../project/pages/PIMPage";
import { AdminPage } from "../project/pages/AdminPage";

test("Create Employee and Verify", async ({ page }) => {

 const login = new LoginPage(page);

 const dashboard = new DashboardPage(page);

 const pim = new PIMPage(page);

 const admin = new AdminPage(page);

 await login.login(
  employeeData.url,
  employeeData.username,
  employeeData.password
 );

 await dashboard.clickPIM();

 await pim.addEmployee(
   employeeData.firstName,
   employeeData.middleName,
   employeeData.lastName,
   employeeData.employeeId,
   employeeData.newUsername,
   employeeData.newPassword
 );

 await dashboard.clickAdmin();

 await admin.searchUser(
   employeeData.newUsername,
   employeeData.role,
   employeeData.firstName,
   employeeData.status
 );
// await admin.verifyUser(employeeData.newUsername);
});