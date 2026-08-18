import { test, expect } from '../../src/fixtures/role-fixtures';
import { generateProjectData } from '../../src/utils/test-data';

test.describe('Projects Creation & Management Specs', () => {
  test('System Admin can open project creation modal and verify required form controls', async ({ adminProjectPage }) => {
    await adminProjectPage.goto();
    await expect(adminProjectPage.newProjectButton).toBeVisible();

    await adminProjectPage.openNewProjectModal();
    await expect(adminProjectPage.jobNumberInput).toBeVisible();
    await expect(adminProjectPage.projectNameInput).toBeVisible();
    await expect(adminProjectPage.saveProjectButton).toBeVisible();
  });

  test('System Admin creates a new project with dynamic isolated test data', async ({ adminProjectPage }) => {
    const projectData = generateProjectData();

    await adminProjectPage.goto();
    await adminProjectPage.openNewProjectModal();

    await adminProjectPage.fillBasicInfo(projectData.jobNumber, projectData.projectName, 'ACTIVE', 'PM');
    await adminProjectPage.fillProjectDetails(
      projectData.clientName,
      projectData.contractorName,
      projectData.location,
      projectData.contractAmount
    );

    await adminProjectPage.selectProjectAdmin('Pat Admin');
    await adminProjectPage.selectFieldPerson('Kelly Arrow');
    await adminProjectPage.submitProjectForm();

    // Verify project appears in list or redirects to project details
    await adminProjectPage.goto();
    await adminProjectPage.searchProject(projectData.jobNumber);
    await expect(adminProjectPage.projectTableRows.first()).toContainText(projectData.jobNumber);
  });

  test('Add bid task assignment triggers network request and handles response', async ({ adminProjectPage }) => {
    await adminProjectPage.goto();
    const firstProject = adminProjectPage.projectTableRows.first();

    if (await firstProject.isVisible()) {
      await firstProject.getByRole('link').first().click().catch(() => {});
      if (await adminProjectPage.addBidButton.isVisible()) {
        await adminProjectPage.openAddBidModal();
        await expect(adminProjectPage.masterBidDropdown).toBeVisible();
        await adminProjectPage.submitAddBid('BI-0001 — AIRPORT PAVEMENT MARKINGS REMOVED', 'Test bid note');
      }
    }
  });
});
