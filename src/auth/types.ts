export interface RegionOption {
  code: string;
  label: string;
  isRestricted: boolean;
}

export interface UserRecord {
  id: string;
  email: string;
  passwordHash: string;
  regionCode: string;
  isAdultConfirmed: boolean;
  isRegionConfirmed: boolean;
  createdAt: string;
}

export interface SessionState {
  userId: string;
  email: string;
  regionCode: string;
  isEligible: boolean;
  authenticatedAt: string;
}

export interface SignUpInput {
  email: string;
  password: string;
  regionCode: string;
  isAdultConfirmed: boolean;
  isRegionConfirmed?: boolean;
}

export interface SignInInput {
  email: string;
  password: string;
}

export type AuthErrorCode =
  | 'UNDERAGE_NOT_CONFIRMED'
  | 'REGION_REQUIRED'
  | 'REGION_RESTRICTED'
  | 'INVALID_EMAIL'
  | 'WEAK_PASSWORD'
  | 'EMAIL_ALREADY_EXISTS'
  | 'INVALID_CREDENTIALS';

export class AuthError extends Error {
  readonly code: AuthErrorCode;

  constructor(code: AuthErrorCode, message: string) {
    super(message);
    this.name = 'AuthError';
    this.code = code;
  }
}

export interface AuthService {
  getSession(): SessionState | null;
  signUp(input: SignUpInput): Promise<SessionState>;
  signIn(input: SignInInput): Promise<SessionState>;
  signOut(): Promise<void>;
}
