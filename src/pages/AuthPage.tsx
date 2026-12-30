import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { UNRESTRICTED_REGIONS } from '../auth/regions';
import { AuthError } from '../auth/types';
import { PillButton } from '../components/ui/Button';
import { Wordmark } from '../components/ui/Wordmark';
import { AnimatedBlob } from '../components/ui/AnimatedBlob';

type AuthMode = 'signup' | 'signin';

function resolveMode(value: string | null): AuthMode {
  return value === 'signin' ? 'signin' : 'signup';
}

export function AuthPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const mode = resolveMode(searchParams.get('mode'));
  const navigate = useNavigate();
  const location = useLocation();
  const { signUp, signIn } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [regionCode, setRegionCode] = useState('');
  const [isAdultConfirmed, setIsAdultConfirmed] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fromPath =
    typeof (location.state as { from?: unknown } | null)?.from === 'string'
      ? (location.state as { from: string }).from
      : '/welcome';

  function handleModeSwitch(nextMode: AuthMode) {
    setErrorMessage(null);
    setSearchParams({ mode: nextMode }, { replace: true });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      if (mode === 'signup') {
        await signUp({
          email,
          password,
          regionCode,
          isAdultConfirmed,
        });
      } else {
        await signIn({ email, password });
      }
      navigate(fromPath, { replace: true });
    } catch (error) {
      if (error instanceof AuthError) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage('Something went wrong. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="grid min-h-screen w-full grid-cols-1 bg-surface text-ink antialiased lg:grid-cols-2">
      {/* Left column: full-height form */}
      <section className="flex min-h-screen flex-col justify-between px-6 py-8 sm:px-12 lg:px-16">
        <div className="flex items-center justify-between">
          <Wordmark to="/" />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to landing
          </Link>
        </div>

        <div className="mx-auto w-full max-w-md py-10">
          <div className="mb-6 space-y-2">
            <h1 className="font-display text-3xl font-black leading-tight tracking-[-0.03em] text-ink sm:text-4xl">
              {mode === 'signup' ? 'Create your owfa account' : 'Welcome back'}
            </h1>
            <p className="text-sm leading-relaxed text-ink-muted">
              {mode === 'signup'
                ? 'Confirm your eligibility to unlock the autonomous market agent suite.'
                : 'Sign in to access your opportunity desks, regime report, and journal.'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Authentication mode"
            className="relative mb-6 grid grid-cols-2 rounded-full bg-canvas p-1 ring-1 ring-ink/10"
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-gradient-to-br from-accent-violet via-accent-pink to-accent-coral transition-transform duration-300 ease-out ${
                mode === 'signin' ? 'translate-x-full' : 'translate-x-0'
              }`}
            />
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              onClick={() => handleModeSwitch('signup')}
              className={`relative z-10 rounded-full px-4 py-2 text-sm font-bold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                mode === 'signup' ? 'text-surface' : 'text-ink-muted hover:text-ink'
              }`}
            >
              Create account
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signin'}
              onClick={() => handleModeSwitch('signin')}
              className={`relative z-10 rounded-full px-4 py-2 text-sm font-bold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                mode === 'signin' ? 'text-surface' : 'text-ink-muted hover:text-ink'
              }`}
            >
              Sign in
            </button>
          </div>

          {errorMessage && (
            <div
              key={errorMessage}
              role="alert"
              className="error-shake mb-5 rounded-2xl bg-status-err-bg px-4 py-3 text-sm font-medium text-status-err-fg"
            >
              {errorMessage}
            </div>
          )}

          {mode === 'signin' && (
            <p className="mb-5 rounded-2xl bg-canvas px-4 py-3 text-xs leading-relaxed text-ink-muted ring-1 ring-ink/10">
              Phase 1 local mode: create an account first to store it in this browser.
            </p>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="auth-email" className="block text-sm font-semibold text-ink">
                Email
              </label>
              <input
                id="auth-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-2xl border border-ink/15 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 focus:border-ink focus:bg-surface focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="auth-password" className="block text-sm font-semibold text-ink">
                Password
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="At least 8 characters"
                  className="w-full rounded-2xl border border-ink/15 bg-canvas px-4 py-3 pr-11 text-sm text-ink placeholder:text-ink-muted/70 focus:border-ink focus:bg-surface focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-0 inline-flex w-11 items-center justify-center text-ink-muted transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {mode === 'signup' && (
              <>
                <div className="space-y-1.5">
                  <label htmlFor="auth-region" className="block text-sm font-semibold text-ink">
                    Region
                  </label>
                  <select
                    id="auth-region"
                    name="region"
                    value={regionCode}
                    onChange={(event) => setRegionCode(event.target.value)}
                    className="w-full rounded-2xl border border-ink/15 bg-canvas px-4 py-3 text-sm text-ink focus:border-ink focus:bg-surface focus:outline-none"
                  >
                    <option value="">Select your region</option>
                    {UNRESTRICTED_REGIONS.map((region) => (
                      <option key={region.code} value={region.code}>
                        {region.label}
                      </option>
                    ))}
                  </select>
                </div>

                <label className="flex cursor-pointer items-start gap-3 pt-1 text-sm text-ink">
                  <input
                    id="auth-adult"
                    type="checkbox"
                    checked={isAdultConfirmed}
                    onChange={(event) => setIsAdultConfirmed(event.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-ink/30 accent-ink"
                  />
                  <span>I confirm that I am at least 18 years old.</span>
                </label>
              </>
            )}

            <PillButton
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 active:scale-[0.98]"
            >
              {isSubmitting
                ? 'Please wait...'
                : mode === 'signup'
                  ? 'Create account'
                  : 'Sign in'}
            </PillButton>
          </form>
        </div>

        <p className="text-center text-xs text-ink-muted">
          © {new Date().getFullYear()} Owfa · Market agent &amp; opportunity intelligence
        </p>
      </section>

      {/* Right column: desktop only with animated blob behind transparent coins visual */}
      <aside className="relative hidden min-h-screen flex-col items-center justify-center overflow-hidden bg-panel p-12 text-surface lg:flex">
        <AnimatedBlob className="absolute h-[480px] w-[480px]" />

        <div className="float-gentle relative z-10 flex flex-col items-center gap-8">
          <img
            src="/images/auth-verified-panel.png"
            alt="Floating crypto and equity coins representing multi asset market access"
            className="max-h-[65vh] w-auto object-contain drop-shadow-2xl"
            width={540}
            height={720}
          />
        </div>
      </aside>
    </div>
  );
}
