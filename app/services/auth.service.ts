import { ROLE_PERMISSIONS, type Role } from "../config/navigation";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  permissions: string[];
}

// DEMO ONLY: replace with a database/identity provider and password hashing.
const USERS: Array<User & { password: string }> = [
  { id: "u-1", name: "Alex Admin", email: "admin@example.gov.uk", password: "Password123!", role: "admin", permissions: ROLE_PERMISSIONS.admin },
  { id: "u-2", name: "Sam Student", email: "student@example.gov.uk", password: "Password123!", role: "student", permissions: ROLE_PERMISSIONS.student }
];

export function authenticate(email: string, password: string): User | null {
  const user = USERS.find(candidate =>
    candidate.email.toLowerCase() === email.trim().toLowerCase() &&
    candidate.password === password
  );
  if (!user) return null;
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    permissions: user.permissions
  };
}
