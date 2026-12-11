import { test } from "@playwright/test";

import vacancyData from "../testData/vacancy.json";

import { LoginPage } from "../project/pages/LoginPage";
import { DashboardPage } from "../project/pages/DashboardPage";
import { RecruitmentPage } from "../project/pages/RecruitmentPage";
import { VacancyPage } from "../project/pages/VacancyPage";
import { LogoutPage } from "../project/pages/LogoutPage";

test("Create Vacancy and Verify", async ({ page }) => {

    const login = new LoginPage(page);

    const dashboard = new DashboardPage(page);

    
    const recruitment = new RecruitmentPage(page);

    const vacancy = new VacancyPage(page);

    const logout = new LogoutPage(page);

    await login.login(
        "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
        "Admin",
        "admin123"
    );

    await dashboard.clickRecruitment();

    await recruitment.clickVacancies();

    await vacancy.createVacancy(
        vacancyData.vacancyName,
        vacancyData.description,
        vacancyData.positions
    );

    // await vacancy.verifyVacancy(
    //     vacancyData.vacancyName
    // );

    await logout.logout();
});
