import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

const STEPS = [
  {
    number: '01',
    title: 'Verify eligibility & create account',
    body: 'Confirm 18+ eligibility and regional availability during sign up to unlock the full agent suite.',
  },
  {
    number: '02',
    title: 'Size risk & read market opportunities',
    body: 'Pair the Regime Report and Opportunity Desks with the built in position calculator before entering a trade.',
  },
  {
    number: '03',
    title: 'Journal trades & share weekly wins',
    body: 'Track real execution in your trading journal and post weekly wins alongside fellow traders.',
  },
] as const;

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const charmRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (charmRef.current && sectionRef.current) {
          gsap.fromTo(
            charmRef.current,
            { y: 18, rotate: -4 },
            {
              y: -32,
              rotate: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            },
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="scroll-mt-24 relative flex min-h-[85svh] flex-col justify-center overflow-x-clip bg-canvas pb-36 pt-20 md:pb-48 md:pt-28"
    >
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-4">
            <h2 className="font-display text-4xl font-black leading-[0.95] tracking-[-0.035em] text-ink sm:text-5xl lg:text-6xl">
              Three steps from discovery to discipline.
            </h2>
            <p className="max-w-xl text-base font-medium leading-relaxed text-ink-muted sm:text-lg">
              Built for repeatable execution across crypto, stocks, gold, and macro regimes.
            </p>
          </div>
        </div>

        <div id="steps-grid" className="relative mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Decorative 3D 1-2-3 keychain floating in front of the 3rd card on desktop and 1st card on mobile */}
          <img
            ref={charmRef}
            src="/images/how-it-works.png"
            alt="Translucent 1 2 3 glass charms on a violet keyring"
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-2 z-20 w-40 select-none drop-shadow-xl will-change-transform sm:w-48 md:-top-32 md:right-4 lg:-top-40 lg:right-2 lg:w-64"
            width={256}
            height={256}
          />

          {STEPS.map((step) => (
            <article
              key={step.number}
              className="step-card chamfer-card group relative z-10 flex min-h-[260px] flex-col justify-between gap-6 bg-surface p-8 transition-transform duration-300 hover:-translate-y-1 md:p-9"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-panel transition-transform duration-200 group-hover:scale-105">
                <span className="font-display text-lg font-black tabular-nums text-card-lime drop-shadow-[0_0_8px_var(--color-card-lime)] transition-transform duration-200 group-hover:scale-110">
                  {step.number}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-2xl font-black leading-tight tracking-[-0.025em] text-ink">
                  {step.title}
                </h3>
                <p className="text-sm font-medium leading-relaxed text-ink-muted">{step.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
