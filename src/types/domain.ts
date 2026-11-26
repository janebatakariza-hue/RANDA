export type UserRole = "SUPER_ADMIN" | "CHOIR_PRESIDENT" | "COMMITTEE_MEMBER";

export type Permission =
  | "MANAGE_CHOIR"
  | "MANAGE_MEMBERS"
  | "CREATE_SESSIONS"
  | "RECORD_ATTENDANCE"
  | "FINALIZE_ATTENDANCE"
  | "EDIT_OWN_SUBMITTED_ATTENDANCE"
  | "VIEW_REPORTS"
  | "MANAGE_USERS"
  | "ASSIGN_COMMITTEE_PERMISSIONS";

export type MembershipStatus = "ACTIVE" | "INACTIVE" | "IN_REVIEW";
export type AttendanceStatus = "PRESENT" | "ABSENT" | "EXCUSED";
export type OccurrenceStatus = "UPCOMING" | "SUBMITTED" | "CANCELLED";
export type SessionRecurrence = "ONCE" | "WEEKLY";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Choir {
  id: string;
  name: string;
  timeZone?: string;
}

export interface ChoirAssignment {
  id: string;
  userId: string;
  choirId: string;
}

export interface CommitteePermission {
  userId: string;
  permission: Permission;
}

export interface Member {
  id: string;
  fullName: string;
  phoneNumber?: string;
  section?: string;
  status: MembershipStatus;
  choirId: string;
  joinedAt: string;
}

export interface Session {
  id: string;
  choirId: string;
  title: string;
  description?: string;
  recurrence: SessionRecurrence;
}

export interface SessionOccurrence {
  id: string;
  sessionId: string;
  startsAt: string;
  status: OccurrenceStatus;
}

export interface Attendance {
  id: string;
  occurrenceId: string;
  memberId: string;
  status: AttendanceStatus;
}

export interface DashboardData {
  totalMembers: number;
  activeMembers: number;
}

export interface Report {
  id: string;
  title: string;
}

export interface AuditLog {
  id: string;
  action: string;
  createdAt: string;
}
