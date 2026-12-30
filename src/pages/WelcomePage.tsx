import { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, LogOut } from 'lucide-react';
import { gsap, useGSAP } from '../lib/gsap';
import { useAuth } from '../auth/AuthContext';
import { PROTECTED_MODULES } from '../data/modules';
import { Wordmark } from '../components/ui/Wordmark';
import { PillButton } from '../components/ui/Button';
import { Footer } from '../components/Footer';

export function WelcomePage() {
  const { session, signOut } = useAuth();
  const navigate = useNavigate();
  const gridRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.module-card', {
          y: 14,
          opacity: 0,
          duration: 0.35,
          stagger: 0.04,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      });
      return () => mm.revert();
    },
    { scope: gridRef },
  );

  async function handleSignOut() {
    await signOut();
    navigate('/auth?mode=signin', { replace: true });
  }

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink antialiased">
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-canvas/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-4xl items-center justify-between px-4 sm:px-6">
          <Wordmark to="/welcome" />
          <PillButton variant="secondary" onClick={handleSignOut}>
            <LogOut className="h-4 w-4" />
            Sign out
          </PillButton>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6">
        <section className="space-y-4">
          <h1 className="font-display text-4xl font-black leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl">
            Welcome
          </h1>
          {session?.email && (
            <p className="text-sm font-medium text-ink-muted">Signed in as {session.email}</p>
          )}
          <p className="max-w-2xl text-base leading-relaxed text-ink-muted">
            Choose where you’d like to start inside the owfa Market
            Agent suite:
          </p>
        </section>

        <section ref={gridRef} aria-label="owfa modules" className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {PROTECTED_MODULES.map((module) => {
            const Icon = module.icon;
            return (
              <Link
                key={module.id}
                to={module.path}
                className="module-card group flex h-full flex-col justify-between gap-4 rounded-3xl bg-surface p-6 ring-1 ring-ink/10 transition duration-200 hover:-translate-y-0.5 hover:ring-ink/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-canvas text-ink ring-1 ring-ink/10 transition-colors duration-200 group-hover:bg-ink group-hover:text-surface">
                    <Icon className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-ink-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                </div>
                <div className="space-y-1.5">
                  <h2 className="font-display text-lg font-bold tracking-[-0.015em] text-ink">
                    {module.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-ink-muted">{module.description}</p>
                  <p className="pt-1 text-xs font-medium text-ink-muted/80">{module.path}</p>
                </div>
              </Link>
            );
          })}
        </section>
      </main>
      <Footer />
    </div>
  );
}
