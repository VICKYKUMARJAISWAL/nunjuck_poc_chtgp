import { afterEach, describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "../app/app";

const app = createApp();

describe("HTTP application", () => {
  afterEach(() => {});

  it("renders the public login page with the public layout", async () => {
    const response = await request(app).get("/login");
    expect(response.status).toBe(200);
    expect(response.text).toContain("Sign in to your account");
    expect(response.text).toContain("site-footer");
    expect(response.text).not.toContain("top-nav");
  });

  it("renders the authenticated layout with banner and both navigation levels", async () => {
    const agent = request.agent(app);
    await agent.post("/login").type("form").send({ email: "admin@example.gov.uk", password: "Password123!" });
    const response = await agent.get("/dashboard");

    expect(response.status).toBe(200);
    expect(response.text).toContain("This is a demonstration service.");
    expect(response.text).toContain("top-nav");
    expect(response.text).toContain("dlac-side-navigation");
    expect(response.text).toContain("dwp-header");
    expect(response.text).toContain("dwp-footer");
  });

  it("redirects unauthenticated users to login", async () => {
    const response = await request(app).get("/dashboard");
    expect(response.status).toBe(302);
    expect(response.headers.location).toBe("/login");
  });

  it("allows admin to view students and denies student", async () => {
    const adminAgent = request.agent(app);
    await adminAgent.post("/login").type("form").send({ email: "admin@example.gov.uk", password: "Password123!" });
    const adminPage = await adminAgent.get("/students");
    expect(adminPage.status).toBe(200);
    expect(adminPage.text).toContain("Student records");

    const studentAgent = request.agent(app);
    await studentAgent.post("/login").type("form").send({ email: "student@example.gov.uk", password: "Password123!" });
    const denied = await studentAgent.get("/students");
    expect(denied.status).toBe(403);
    expect(denied.text).toContain("Access denied");
  });

  it("renders student navigation without admin links", async () => {
    const agent = request.agent(app);
    await agent.post("/login").type("form").send({ email: "student@example.gov.uk", password: "Password123!" });
    const response = await agent.get("/dashboard");
    expect(response.status).toBe(200);
    expect(response.text).toContain("My membership");
    expect(response.text).not.toContain(">Students</a>");
  });
});
