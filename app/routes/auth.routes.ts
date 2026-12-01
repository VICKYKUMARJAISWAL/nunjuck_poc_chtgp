import { Router } from "express";
import { authenticate } from "../services/auth.service";

const router = Router();

router.get("/login", (req, res) => {
  if (req.session.user) return res.redirect("/dashboard");
  res.render("pages/auth/login.njk", { pageTitle: "Sign in", error: null });
});

router.post("/login", (req, res, next) => {
  const email = String(req.body.email ?? "");
  const password = String(req.body.password ?? "");
  const user = authenticate(email, password);
  if (!user) {
    return res.status(400).render("pages/auth/login.njk", {
      pageTitle: "Sign in",
      error: "Enter a valid email address and password."
    });
  }
  req.session.regenerate(err => {
    if (err) return next(err);
    req.session.user = user;
    res.redirect("/dashboard");
  });
});

router.post("/logout", (req, res, next) => {
  req.session.destroy(err => {
    if (err) return next(err);
    res.clearCookie("service.sid");
    res.redirect("/login");
  });
});

router.get("/forgot-password", (_req, res) =>
  res.render("pages/auth/forgot-password.njk", { pageTitle: "Forgot password" })
);

router.post("/forgot-password", (_req, res) =>
  res.render("pages/auth/reset-password.njk", {
    pageTitle: "Reset password",
    confirmation: "If an account matches that email address, we will send reset instructions."
  })
);

router.get("/reset-password", (_req, res) =>
  res.render("pages/auth/reset-password.njk", { pageTitle: "Reset password", confirmation: null })
);

export default router;
