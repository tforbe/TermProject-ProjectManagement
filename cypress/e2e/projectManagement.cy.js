describe("ProjectManagement E2E Test", () => {
it("navigates through ProjectManagement public pages and checks content", () => {
    cy.visit("/");
    cy.contains("Project Management").should("be.visible");
    cy.wait(1000);

    cy.contains("PROJECTS").click();
    cy.contains("Project Workspace").should("be.visible");
    cy.wait(1000);

    cy.contains("SIGN UP").click();
    cy.contains("Sign Up").should("be.visible");
    cy.wait(1000);

    cy.contains("SIGN IN").click();
    cy.contains("Sign In").should("be.visible");
    cy.wait(1000);
});
});
