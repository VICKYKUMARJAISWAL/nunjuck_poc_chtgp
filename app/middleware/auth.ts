import type { NextFunction, Request, Response } from "express";

export function attachUser(req: Request, res: Response, next: NextFunction) {
  res.locals.currentUser = req.session.user ?? null;
  next();
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.user) return res.redirect("/login");
  res.locals.currentUser = req.session.user;
  next();
}

export function requirePermission(permission: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.session.user) return res.redirect("/login");
    if (!req.session.user.permissions.includes(permission)) {
      return res.status(403).render("pages/shared/error.njk", {
        pageTitle: "Access denied",
        message: "You do not have permission to view this page."
      });
    }
    res.locals.currentUser = req.session.user;
    next();
  };
}
