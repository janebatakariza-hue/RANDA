import type { Permission, UserRole } from "@/types/domain";

export interface AccessContext {
  role: UserRole;
  permissions?: readonly Permission[];
}

// UI visibility helper only. Protected actions must always be enforced by the API.
export function canAccess(
  context: AccessContext | null | undefined,
  permission: Permission,
): boolean {
  if (!context) return false;
  if (context.role === "SUPER_ADMIN" || context.role === "CHOIR_PRESIDENT") return true;
  return context.permissions?.includes(permission) ?? false;
}
