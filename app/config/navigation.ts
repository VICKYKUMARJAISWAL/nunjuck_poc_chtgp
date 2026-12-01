export type Role = "admin" | "student";

export interface NavChild {
  id: string;
  label: string;
  href: string;
  permission: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  permission: string;
  children: NavChild[];
}

export const ROLE_PERMISSIONS: Record<Role, string[]> = {
  admin: [
    "dashboard:view", "students:view", "staff:view", "reports:view",
    "profile:view", "help:view"
  ],
  student: [
    "dashboard:view", "membership:view", "profile:view", "help:view"
  ]
};

export const NAVIGATION: NavItem[] = [
  {
    id: "dashboard", label: "Dashboard", href: "/dashboard", permission: "dashboard:view",
    children: [{ id: "overview", label: "Overview", href: "/dashboard", permission: "dashboard:view" }]
  },
  {
    id: "students", label: "Students", href: "/students", permission: "students:view",
    children: [
      { id: "student-list", label: "All students", href: "/students", permission: "students:view" }
    ]
  },
  {
    id: "staff", label: "Staff", href: "/staff", permission: "staff:view",
    children: [{ id: "staff-list", label: "Staff directory", href: "/staff", permission: "staff:view" }]
  },
  {
    id: "reports", label: "Reports", href: "/reports", permission: "reports:view",
    children: [{ id: "reports-summary", label: "Summary", href: "/reports", permission: "reports:view" }]
  },
  {
    id: "membership", label: "My membership", href: "/membership", permission: "membership:view",
    children: [
      { id: "membership-details", label: "Membership details", href: "/membership", permission: "membership:view" }
    ]
  },
  {
    id: "profile", label: "My profile", href: "/profile", permission: "profile:view",
    children: [{ id: "profile-details", label: "Personal details", href: "/profile", permission: "profile:view" }]
  },
  {
    id: "help", label: "Help & support", href: "/help", permission: "help:view",
    children: [{ id: "help-contact", label: "Contact support", href: "/help", permission: "help:view" }]
  }
];

export function getNavigation(permissions: string[]): NavItem[] {
  return NAVIGATION
    .filter(item => permissions.includes(item.permission))
    .map(item => ({
      ...item,
      children: item.children.filter(child => permissions.includes(child.permission))
    }));
}

export function getActiveNavigation(permissions: string[], activeTopId: string, requestedActiveSideId?: string) {
  const items = getNavigation(permissions);
  const top = items.find(item => item.id === activeTopId) ?? items[0];
  return {
    topNavigation: items,
    sideNavigation: top?.children ?? [],
    activeTopId: top?.id ?? "",
    activeSideId: top?.children.some(child => child.id === requestedActiveSideId)
      ? requestedActiveSideId ?? ""
      : top?.children[0]?.id ?? ""
  };
}
