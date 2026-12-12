import { Navigate, Outlet, useLocation } from 'react-router-dom';
import type { Role } from '@/types/common';
import { useAuth } from '@/features/auth/useAuth';

interface Props {
  /** Roles allowed to open the routes inside. Omit to allow any signed-in user. */
  roles?: Role[];
}

/**
 * Route guard. It only improves the experience — the REAL protection is the [Authorize] policy in the API.
 * Not signed in -> /login (and comes back after login). Wrong role -> /403.
 */
export function ProtectedRoute({ roles }: Props) {
  const { user, activeRole } = useAuth();
  const location = useLocation();

  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (roles && (!activeRole || !roles.includes(activeRole))) return <Navigate to="/403" replace />;
  return <Outlet />;
}
