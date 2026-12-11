describe("LazySloth", () => {
  it("loads the app", () => {
    cy.visit("/");
    cy.contains("h1", "Lazy Schedule").should("be.visible");
  });

  it("opens the schedule from the home page", () => {
    cy.visit("/");
    cy.contains("Start your Lazy Schedule").click();
    cy.location("pathname").should("include", "/lazy-schedule");
  });
});