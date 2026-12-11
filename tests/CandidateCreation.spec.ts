import { test } from "@playwright/test";

import candidateData from "../testData/candidate.json";

import { LoginPage } from "../project/pages/LoginPage";
import { DashboardPage } from "../project/pages/DashboardPage";
import { RecruitmentPage } from "../project/pages/RecruitmentPage";
import { CandidatePage } from "../project/pages/CandidatePage";
import { LogoutPage } from "../project/pages/LogoutPage";

test("Create Candidate and Verify", async ({ page }) => {

    const login = new LoginPage(page);

    const dashboard = new DashboardPage(page);

    const recruitment = new RecruitmentPage(page);

    const candidate = new CandidatePage(page);

    const logout = new LogoutPage(page);

    await login.login(
        "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
        "Admin",
        "admin123"
    );

    await dashboard.clickRecruitment();

    await recruitment.clickCandidates();

    await candidate.addCandidate(
        candidateData.candidateFirstName,
        candidateData.candidateMiddleName,
        candidateData.candidateLastName,
        candidateData.email,
        candidateData.mobile,
        candidateData.resume
    );

    // await candidate.verifyCandidate(
    //     candidateData.candidateFirstName
    // );

    await logout.logout();
});