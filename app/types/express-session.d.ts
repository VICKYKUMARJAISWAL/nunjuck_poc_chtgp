import "express-session";
import type { Role } from "../config/navigation";

declare module "express-session" {
  interface SessionData {
    user?: {
      id: string;
      name: string;
      email: string;
      role: Role;
      permissions: string[];
    };
  }
}
