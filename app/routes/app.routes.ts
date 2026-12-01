import { Router } from "express";
import { getActiveNavigation } from "../config/navigation";
import { requireAuth, requirePermission } from "../middleware/auth";
import type { User } from "../services/auth.service";

const router = Router();

function renderPage(
  res: import("express").Response,
  view: string,
  data: { pageTitle: string; pageDescription?: string; banner?: string; activeTopId: string; activeSideId: string }
) {
  const user = res.locals.currentUser as User;
  const navigation = getActiveNavigation(user.permissions, data.activeTopId, data.activeSideId);
  res.render(view, {
    ...data,
    ...navigation,
    pageTitle: data.pageTitle,
    pageDescription: data.pageDescription ?? "",
    banner: data.banner ?? "",
    currentUser: user
  });
}

router.use(requireAuth);

router.get("/dashboard", requirePermission("dashboard:view"), (_req, res) => {
  const user = res.locals.currentUser;
  renderPage(res, "pages/dashboard/index.njk", {
    pageTitle: "Dashboard",
    pageDescription: `Welcome back, ${user.name}.`,
    banner: "This is a demonstration service. No live personal data is shown.",
    activeTopId: "dashboard",
    activeSideId: "overview"
  });
});

router.get("/students", requirePermission("students:view"), (_req, res) => {
  renderPage(res, "pages/admin/students.njk", {
    pageTitle: "Students",
    pageDescription: "View and manage student records.",
    activeTopId: "students",
    activeSideId: "student-list"
  });
});

router.get("/staff", requirePermission("staff:view"), (_req, res) => {
  renderPage(res, "pages/admin/staff.njk", {
    pageTitle: "Staff",
    pageDescription: "View staff who support this service.",
    activeTopId: "staff",
    activeSideId: "staff-list"
  });
});

router.get("/reports", requirePermission("reports:view"), (_req, res) => {
  renderPage(res, "pages/admin/reports.njk", {
    pageTitle: "Reports",
    pageDescription: "A summary of service activity.",
    activeTopId: "reports",
    activeSideId: "reports-summary"
  });
});

router.get("/membership", requirePermission("membership:view"), (_req, res) => {
  renderPage(res, "pages/student/membership.njk", {
    pageTitle: "My membership",
    pageDescription: "View your membership information.",
    activeTopId: "membership",
    activeSideId: "membership-details"
  });
});

router.get("/profile", requirePermission("profile:view"), (_req, res) => {
  renderPage(res, "pages/shared/profile.njk", {
    pageTitle: "My profile",
    pageDescription: "Manage your account details.",
    activeTopId: "profile",
    activeSideId: "profile-details"
  });
});

router.get("/help", requirePermission("help:view"), (_req, res) => {
  renderPage(res, "pages/shared/help.njk", {
    pageTitle: "Help and support",
    pageDescription: "Find help with using this service.",
    activeTopId: "help",
    activeSideId: "help-contact"
  });
});

export default router;
