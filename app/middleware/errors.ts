import type { NextFunction, Request, Response } from "express";

export function notFoundHandler(_req: Request, res: Response) {
  res.status(404).render("pages/shared/error.njk", {
    pageTitle: "Page not found",
    message: "We cannot find the page you are looking for."
  });
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  void _next; // Express requires four parameters for an error-handling middleware.
  // Replace console logging with the application's structured logger.
  console.error(err);
  res.status(500).render("pages/shared/error.njk", {
    pageTitle: "There is a problem",
    message: "Sorry, something went wrong. Try again later."
  });
}
