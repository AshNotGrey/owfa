import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export function LogoutPage() {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    void signOut().then(() => {
      if (active) {
        navigate('/auth?mode=signin', { replace: true });
      }
    });
    return () => {
      active = false;
    };
  }, [signOut, navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas text-sm text-ink-muted">
      Signing out...
    </div>
  );
}
