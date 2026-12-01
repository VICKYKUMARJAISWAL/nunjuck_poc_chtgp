import { describe, expect, it } from "vitest";
import { getActiveNavigation, getNavigation, ROLE_PERMISSIONS } from "../app/config/navigation";

describe("role-based navigation", () => {
  it("shows admin sections and excludes student membership", () => {
    const nav = getNavigation(ROLE_PERMISSIONS.admin);
    expect(nav.map(item => item.id)).toEqual(["dashboard", "students", "staff", "reports", "profile", "help"]);
    expect(nav.some(item => item.id === "membership")).toBe(false);
  });

  it("shows student membership and excludes admin sections", () => {
    const nav = getNavigation(ROLE_PERMISSIONS.student);
    expect(nav.map(item => item.id)).toEqual(["dashboard", "membership", "profile", "help"]);
    expect(nav.some(item => item.id === "students")).toBe(false);
  });

  it("returns the selected section's side navigation", () => {
    const result = getActiveNavigation(ROLE_PERMISSIONS.admin, "students");
    expect(result.activeTopId).toBe("students");
    expect(result.sideNavigation[0].id).toBe("student-list");
  });
});
