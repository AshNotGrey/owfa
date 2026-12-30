import { findRegion, UNRESTRICTED_REGIONS } from './regions';
import {
  AuthError,
  type AuthErrorCode,
  type AuthService,
  type SessionState,
  type SignInInput,
  type SignUpInput,
  type UserRecord,
} from './types';

const ACCOUNTS_KEY = 'owfa.phase1.accounts';
const SESSION_KEY = 'owfa.phase1.session';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const AUTH_ERROR_MESSAGES: Record<AuthErrorCode, string> = {
  UNDERAGE_NOT_CONFIRMED: 'You must confirm you are 18+ to access the owfa agent suite.',
  REGION_REQUIRED: 'Please select your region before creating an account.',
  REGION_RESTRICTED: 'owfa is not currently available in your selected region.',
  INVALID_EMAIL: 'Please enter a valid email address.',
  WEAK_PASSWORD: 'Password must be at least 8 characters.',
  EMAIL_ALREADY_EXISTS: 'An account with this email already exists. Try signing in instead.',
  INVALID_CREDENTIALS: 'Email or password does not match a local Phase 1 account.',
};

function throwAuthError(code: AuthErrorCode): never {
  throw new AuthError(code, AUTH_ERROR_MESSAGES[code]);
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/**
 * Lightweight Phase 1 demo encoding only.
 * Never use client side encoding or localStorage passwords in production.
 */
function encodeDemoPassword(password: string): string {
  return `demo_v1:${btoa(unescape(encodeURIComponent(password)))}`;
}

function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `user-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function readAccounts(): UserRecord[] {
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as UserRecord[]) : [];
  } catch {
    return [];
  }
}

function writeAccounts(accounts: UserRecord[]): void {
  window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

function writeSession(session: SessionState): void {
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export const localAuthService: AuthService = {
  getSession(): SessionState | null {
    try {
      const raw = window.localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<SessionState>;
      if (
        typeof parsed.userId !== 'string' ||
        typeof parsed.email !== 'string' ||
        typeof parsed.regionCode !== 'string' ||
        typeof parsed.isEligible !== 'boolean' ||
        typeof parsed.authenticatedAt !== 'string'
      ) {
        return null;
      }
      return parsed as SessionState;
    } catch {
      return null;
    }
  },

  async signUp(input: SignUpInput): Promise<SessionState> {
    if (!input.isAdultConfirmed) {
      throwAuthError('UNDERAGE_NOT_CONFIRMED');
    }

    let resolvedRegionCode = input.regionCode || 'UNRESTRICTED';
    if (UNRESTRICTED_REGIONS.length > 0) {
      const region = findRegion(input.regionCode);
      if (!input.regionCode || !region) {
        throwAuthError('REGION_REQUIRED');
      }
      if (region.isRestricted) {
        throwAuthError('REGION_RESTRICTED');
      }
      resolvedRegionCode = region.code;
    } else if (input.regionCode) {
      const region = findRegion(input.regionCode);
      if (region?.isRestricted) {
        throwAuthError('REGION_RESTRICTED');
      }
      resolvedRegionCode = input.regionCode;
    }

    const email = normalizeEmail(input.email);
    if (!EMAIL_PATTERN.test(email)) {
      throwAuthError('INVALID_EMAIL');
    }
    if (input.password.length < 8) {
      throwAuthError('WEAK_PASSWORD');
    }

    const accounts = readAccounts();
    if (accounts.some((account) => account.email === email)) {
      throwAuthError('EMAIL_ALREADY_EXISTS');
    }

    const now = new Date().toISOString();
    const record: UserRecord = {
      id: generateId(),
      email,
      passwordHash: encodeDemoPassword(input.password),
      regionCode: resolvedRegionCode,
      isAdultConfirmed: true,
      isRegionConfirmed: true,
      createdAt: now,
    };

    writeAccounts([...accounts, record]);

    const session: SessionState = {
      userId: record.id,
      email: record.email,
      regionCode: record.regionCode,
      isEligible: true,
      authenticatedAt: now,
    };
    writeSession(session);
    return session;
  },

  async signIn(input: SignInInput): Promise<SessionState> {
    const email = normalizeEmail(input.email);
    if (!EMAIL_PATTERN.test(email)) {
      throwAuthError('INVALID_EMAIL');
    }

    const accounts = readAccounts();
    const encoded = encodeDemoPassword(input.password);
    const match = accounts.find(
      (account) => account.email === email && account.passwordHash === encoded,
    );

    if (!match) {
      throwAuthError('INVALID_CREDENTIALS');
    }

    const region = findRegion(match.regionCode);
    const isEligible =
      match.isAdultConfirmed && (!region || !region.isRestricted);

    const session: SessionState = {
      userId: match.id,
      email: match.email,
      regionCode: match.regionCode,
      isEligible,
      authenticatedAt: new Date().toISOString(),
    };
    writeSession(session);
    return session;
  },

  async signOut(): Promise<void> {
    window.localStorage.removeItem(SESSION_KEY);
  },
};
