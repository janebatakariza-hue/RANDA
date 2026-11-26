import type { AccessContext } from "@/lib/auth/access";
import { canAccess } from "@/lib/auth/access";
import type { Permission, UserRole } from "@/types/domain";

export interface NavigationItem {
  label: string;
  href: string;
  roles: readonly UserRole[];
  permission?: Permission;
}

export const choirNavigation: readonly NavigationItem[] = [
  { label: "Dashboard", href: "/dashboard", roles: ["CHOIR_PRESIDENT", "COMMITTEE_MEMBER"] },
  { label: "Members", href: "/members", roles: ["CHOIR_PRESIDENT", "COMMITTEE_MEMBER"], permission: "MANAGE_MEMBERS" },
  { label: "Sessions", href: "/sessions", roles: ["CHOIR_PRESIDENT", "COMMITTEE_MEMBER"], permission: "CREATE_SESSIONS" },
  { label: "Attendance", href: "/attendance/history", roles: ["CHOIR_PRESIDENT", "COMMITTEE_MEMBER"], permission: "RECORD_ATTENDANCE" },
  { label: "Reports", href: "/reports", roles: ["CHOIR_PRESIDENT", "COMMITTEE_MEMBER"], permission: "VIEW_REPORTS" },
  { label: "Committee", href: "/committee", roles: ["CHOIR_PRESIDENT"] },
  { label: "Choir", href: "/choir", roles: ["CHOIR_PRESIDENT"] },
];

export const adminNavigation: readonly NavigationItem[] = [
  { label: "Dashboard", href: "/admin/dashboard", roles: ["SUPER_ADMIN"] },
  { label: "Choirs", href: "/admin/choirs", roles: ["SUPER_ADMIN"] },
  { label: "Users", href: "/admin/users", roles: ["SUPER_ADMIN"] },
  { label: "Assignments", href: "/admin/assignments", roles: ["SUPER_ADMIN"] },
  { label: "Presidents", href: "/admin/presidents", roles: ["SUPER_ADMIN"] },
  { label: "Audit logs", href: "/admin/audit-logs", roles: ["SUPER_ADMIN"] },
];

export function getVisibleNavigation(
  items: readonly NavigationItem[],
  context: AccessContext | null | undefined,
): NavigationItem[] {
  if (!context) return [];
  return items.filter((item) =>
    item.roles.includes(context.role) && (!item.permission || canAccess(context, item.permission)),
  );
}
