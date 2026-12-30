import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { localAuthService } from './authService';
import type { AuthService, SessionState, SignInInput, SignUpInput } from './types';

interface AuthContextValue {
  session: SessionState | null;
  signUp: (input: SignUpInput) => Promise<SessionState>;
  signIn: (input: SignInInput) => Promise<SessionState>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

interface AuthProviderProps {
  children: ReactNode;
  service?: AuthService;
}

export function AuthProvider({ children, service = localAuthService }: AuthProviderProps) {
  const [session, setSession] = useState<SessionState | null>(() => service.getSession());

  const signUp = useCallback(
    async (input: SignUpInput) => {
      const nextSession = await service.signUp(input);
      setSession(nextSession);
      return nextSession;
    },
    [service],
  );

  const signIn = useCallback(
    async (input: SignInInput) => {
      const nextSession = await service.signIn(input);
      setSession(nextSession);
      return nextSession;
    },
    [service],
  );

  const signOut = useCallback(async () => {
    await service.signOut();
    setSession(null);
  }, [service]);

  const value = useMemo(
    () => ({ session, signUp, signIn, signOut }),
    [session, signUp, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider.');
  }
  return ctx;
}
