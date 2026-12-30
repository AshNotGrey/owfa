import { useNavigate } from 'react-router-dom';
import { ArrowLeft, LogOut } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import type { ProtectedModule } from '../data/modules';
import { Wordmark } from '../components/ui/Wordmark';
import { Pill } from '../components/ui/Pill';
import { PillButton, PillLink } from '../components/ui/Button';
import { Footer } from '../components/Footer';

interface ModuleStubPageProps {
  module: ProtectedModule;
}

export function ModuleStubPage({ module }: ModuleStubPageProps) {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const Icon = module.icon;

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
        <div className="rounded-3xl bg-surface p-8 ring-1 ring-ink/10 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-canvas text-ink ring-1 ring-ink/10">
              <Icon className="h-6 w-6" />
            </span>
            <Pill className="bg-canvas text-ink-muted ring-1 ring-ink/10">
              Phase 2 Redesign Scheduled
            </Pill>
          </div>

          <h1 className="mt-6 font-display text-3xl font-extrabold tracking-[-0.025em] text-ink sm:text-4xl">
            {module.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
            {module.description}
          </p>

          <div className="mt-6 rounded-2xl bg-canvas p-5 ring-1 ring-ink/10">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Domain Guardrail Note
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink">{module.guardrailNote}</p>
          </div>

          <div className="mt-8">
            <PillLink to="/welcome">
              <ArrowLeft className="h-4 w-4" />
              Back to Welcome Hub
            </PillLink>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
