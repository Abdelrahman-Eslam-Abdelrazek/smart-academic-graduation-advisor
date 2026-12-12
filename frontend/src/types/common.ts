// Types shared by the whole app. Keep them in sync with the backend DTOs (OpenAPI).

/** The six roles stored in ASP.NET Core Identity. "Leader" is a role inside a team, not a user role. */
export type Role = 'Student' | 'Doctor' | 'TA' | 'Admin' | 'Library' | 'Manager';

export const ROLES: readonly Role[] = ['Student', 'Doctor', 'TA', 'Admin', 'Library', 'Manager'];

/** Where an academic record came from (D12 in the design document). */
export type DataSource = 'API' | 'Manual' | 'Dummy';

/** The 7 fixed GPIR specializations. */
export const SPECIALIZATIONS = [
  'Backend',
  'Frontend',
  'Mobile',
  'AI',
  'IoT',
  'Network',
  'Cyber Security',
] as const;
export type Specialization = (typeof SPECIALIZATIONS)[number];

/** Paged list returned by every list endpoint (`?page=&pageSize=`). */
export interface PagedResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
}

/** Error body returned by the backend (RFC 7807 ProblemDetails). */
export interface ProblemDetails {
  type?: string;
  title: string;
  status: number;
  detail?: string;
  /** Field validation errors: { fieldName: ["message", ...] } */
  errors?: Record<string, string[]>;
}

/** The signed-in user, as returned by POST /auth/login and GET /users/me. */
export interface CurrentUser {
  id: number;
  fullName: string;
  /** Students log in with their 8-digit college code; staff with a username. */
  userName: string;
  roles: Role[];
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  /** ISO date-time when the access token expires. */
  expiresAt: string;
}
