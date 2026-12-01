import express from "express";
import session from "express-session";
import helmet from "helmet";
import path from "node:path";
import { setupNunjucks } from "./config/setupNunjucks";
import { attachUser } from "./middleware/auth";
import indexRoutes from "./routes/index.routes";
import authRoutes from "./routes/auth.routes";
import appRoutes from "./routes/app.routes";
import { errorHandler, notFoundHandler } from "./middleware/errors";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.use(helmet({ contentSecurityPolicy: false }));
  app.use(express.urlencoded({ extended: false }));
  app.use(express.json());
  app.use("/public", express.static(path.join(process.cwd(), "app", "public")));
  app.use(session({
    name: "service.sid",
    secret: process.env.SESSION_SECRET ?? "local-development-secret-change-me",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 1000 * 60 * 60
    }
  }));

  setupNunjucks(app);
  app.use(attachUser);
  app.use(indexRoutes);
  app.use(authRoutes);
  app.use(appRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
