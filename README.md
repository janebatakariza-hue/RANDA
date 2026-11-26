# RANDA Frontend

RANDA is a choir management system for managing members, sessions, session occurrences, attendance, choir administration, and related records. This repository contains the Phase 1 frontend foundation. The approved requirements document is available separately; no UI mockups were supplied in the workspace, so the initial styling is deliberately neutral.

## Technology

- Next.js App Router, React, and TypeScript
- Tailwind CSS 4
- shadcn/ui-compatible component setup with a small set of local primitives
- Lucide React icons
- TanStack Query for API state and TanStack Table for future data tables
- React Hook Form and Zod for future forms
- Recharts, date-fns, and Sonner for future feature work

## Getting started

Use Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

The app runs at `http://localhost:3000`. The API URL is optional until backend integration begins. When configuring it, set `NEXT_PUBLIC_API_URL` to the NestJS API base, expected to end in `/api/v1`. No API calls are made by the placeholder pages.

Available scripts:

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
```

## Structure

```text
src/
  app/                 App Router pages, route groups, layouts, and global styles
  components/          Shared UI, layout, navigation, forms, and feedback components
  constants/           Role labels, permissions, and navigation metadata
  features/            Feature-owned code, kept separate as each area is developed
  hooks/               Shared React hooks
  lib/                 API client, access helpers, config, validation, and utilities
  providers/           Client-side provider boundaries
  styles/              Additional global styling as needed
  types/               Frontend domain and API types
```

Feature folders are prepared for auth, dashboard, members, sessions, occurrences, attendance, reports, choirs, users, committee, permissions, assignments, and audit logs. Feature-specific components and business logic should live with their feature; reusable primitives belong in `components/ui` and shared presentation components in `components/shared`.

## Routes

The `(auth)` and `(workspace)` folders are route groups and do not appear in URLs. Every route below currently renders a title, a short purpose description, and a Phase 1 placeholder.

### Authentication

- `/login`

### Choir workspace

- `/dashboard`
- `/members`, `/members/new`, `/members/[memberId]`, `/members/[memberId]/edit`, `/members/[memberId]/attendance`
- `/sessions`, `/sessions/new`, `/sessions/[sessionId]`, `/sessions/[sessionId]/edit`
- `/occurrences/[occurrenceId]`
- `/attendance/[occurrenceId]`, `/attendance/[occurrenceId]/review`, `/attendance/[occurrenceId]/history`, `/attendance/history`
- `/reports`
- `/committee`, `/committee/permissions`
- `/choir`, `/choir/edit`
- `/audit-logs`

### Super Admin

- `/admin/dashboard`
- `/admin/choirs`, `/admin/choirs/new`, `/admin/choirs/[choirId]`, `/admin/choirs/[choirId]/edit`
- `/admin/users`, `/admin/users/[userId]`
- `/admin/assignments`, `/admin/assignments/requests`, `/admin/assignments/[assignmentId]`
- `/admin/assignment-changes`
- `/admin/presidents`
- `/admin/audit-logs`

Super Admin pages use a distinct layout and navigation structure. The choir workspace has a separate shared layout. These layouts are structural foundations; final visual details should follow the supplied RANDA designs when available.

## Roles and permissions

The approved roles are `SUPER_ADMIN`, `CHOIR_PRESIDENT`, and `COMMITTEE_MEMBER`. Domain types also preserve the approved membership statuses (`ACTIVE`, `INACTIVE`, `IN_REVIEW`), attendance statuses (`PRESENT`, `ABSENT`, `EXCUSED`), and occurrence statuses (`UPCOMING`, `SUBMITTED`, `CANCELLED`). The centralized `canAccess` helper is for UI visibility only. Backend authorization must enforce every protected operation and data boundary.

Navigation metadata is defined centrally in `src/constants/navigation.ts`. Do not treat client-side role checks as security enforcement.

## API integration

Configure `NEXT_PUBLIC_API_URL` in `.env.local`; `.env.example` shows the expected shape. `src/lib/api/client.ts` provides a typed fetch entry point and `ApiError` provides a basic error type. API services should be added under feature-owned API files or `src/lib/api` as appropriate, and consumed through TanStack Query. The query provider creates a client-side query cache for the App Router boundary.

The API client currently does not call the backend and has no fabricated responses. Authentication, token handling, endpoint contracts, and backend error mapping await the NestJS API.

## Incremental development

Phase 1 establishes routing, layouts, shared primitives, domain types, access metadata, environment configuration, and the API/provider boundary. Each prepared page remains intentionally minimal. Implement one feature page at a time in later phases using the approved requirements and actual RANDA design references.

## Not implemented yet

- Authentication or real user/session state
- Backend endpoints, API services, or data fetching
- Functional dashboards, tables, forms, reports, or workflows
- Server-enforced authorization or permission management
- Final RANDA visual design system (no visual mockups were present)
