import path from "node:path";
import type { Express } from "express";
import nunjucks from "nunjucks";

export function setupNunjucks(app: Express): void {
  const rootPath = process.cwd();
  const viewsPath = path.join(rootPath, "app", "views");
  const govukPath = path.join(rootPath, "node_modules", "govuk-frontend", "dist");
  const dwpPath = path.join(rootPath, "node_modules", "@dwp", "dwp-frontend");
  const dwpComponentsPath = path.join(dwpPath, "components");

  nunjucks.configure(
    [viewsPath, govukPath, dwpPath, dwpComponentsPath],
    {
      autoescape: true,
      express: app,
      watch: process.env.NODE_ENV !== "production",
      noCache: process.env.NODE_ENV !== "production"
    }
  );

  app.set("view engine", "njk");
}
