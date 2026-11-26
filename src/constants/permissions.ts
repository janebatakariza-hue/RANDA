import type { Permission, UserRole } from "@/types/domain";

export const PERMISSIONS: Permission[] = [
  "MANAGE_CHOIR",
  "MANAGE_MEMBERS",
  "CREATE_SESSIONS",
  "RECORD_ATTENDANCE",
  "FINALIZE_ATTENDANCE",
  "EDIT_OWN_SUBMITTED_ATTENDANCE",
  "VIEW_REPORTS",
  "MANAGE_USERS",
  "ASSIGN_COMMITTEE_PERMISSIONS",
];

export const ROLE_LABELS: Record<UserRole, string> = {
  SUPER_ADMIN: "Super Admin",
  CHOIR_PRESIDENT: "Choir President",
  COMMITTEE_MEMBER: "Committee Member",
};
