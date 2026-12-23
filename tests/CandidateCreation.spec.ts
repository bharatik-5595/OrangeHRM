import { test, expect } from "@playwright/test";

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

    // Step 1: Login
    await login.login(
        "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
        "Admin",
        "admin123"
    );

    // Step 2: Verify Dashboard
    await expect(page).toHaveURL(/dashboard/);

    // Step 3: Click Recruitment
    await dashboard.clickRecruitment();

    // Step 4: Click Candidates
    await recruitment.clickCandidates();

    // Step 5: Verify Candidates page
    await expect(page).toHaveURL(/recruitment\/viewCandidates/);

    // Step 6: Add Candidate
    await candidate.addCandidate(
        candidateData.candidateFirstName,
        candidateData.candidateMiddleName,
        candidateData.candidateLastName,
        candidateData.email,
        candidateData.mobile,
        candidateData.resume
    );

    // Step 7: Verify Candidate
    await candidate.verifyCandidate(
        candidateData.candidateFirstName
    );

    // Step 8: Logout
    await logout.logout();

});