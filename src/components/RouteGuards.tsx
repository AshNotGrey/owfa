import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export function RequireAuth() {
  const { session } = useAuth();
  const location = useLocation();

  if (!session || !session.isEligible) {
    return (
      <Navigate
        to="/auth?mode=signin"
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  return <Outlet />;
}

export function RedirectIfAuth() {
  const { session } = useAuth();

  if (session?.isEligible) {
    return <Navigate to="/welcome" replace />;
  }

  return <Outlet />;
}
