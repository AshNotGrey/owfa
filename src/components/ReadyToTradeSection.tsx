import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap, useGSAP } from '../lib/gsap';

interface StatItem {
  target: number;
  suffix: string;
  label: string;
}

const STATS: readonly StatItem[] = [
  { target: 12, suffix: '', label: 'Institutional regime report modules (Europe/Berlin)' },
  { target: 330, suffix: '+', label: 'Markets scanned across crypto, stocks & gold' },
  { target: 24, suffix: '/7', label: 'Autonomous opportunity monitoring active' },
] as const;

export function ReadyToTradeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const ribbonRef = useRef<HTMLImageElement>(null);
  const phoneRef = useRef<HTMLImageElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const counters = sectionRef.current?.querySelectorAll<HTMLElement>('[data-count-target]');
      if (!counters || counters.length === 0) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: reduce)', () => {
        counters.forEach((el) => {
          const target = Number(el.dataset.countTarget ?? '0');
          const suffix = el.dataset.countSuffix ?? '';
          el.textContent = `${target}${suffix}`;
        });
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (dividerRef.current) {
          gsap.fromTo(
            dividerRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.7,
              ease: 'power2.out',
              transformOrigin: 'left center',
              scrollTrigger: {
                trigger: dividerRef.current,
                start: 'top 92%',
                once: true,
              },
            },
          );
        }

        if (ribbonRef.current && sectionRef.current) {
          gsap.fromTo(
            ribbonRef.current,
            { y: 20 },
            {
              y: -24,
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

        if (phoneRef.current && sectionRef.current) {
          gsap.fromTo(
            phoneRef.current,
            { y: 24 },
            {
              y: -12,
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

        counters.forEach((el) => {
          const target = Number(el.dataset.countTarget ?? '0');
          const suffix = el.dataset.countSuffix ?? '';
          const counter = { value: 0 };

          gsap.to(counter, {
            value: target,
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(counter.value)}${suffix}`;
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="ready-clip relative bg-panel pt-20 text-surface md:pt-24"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <div className="relative z-20 space-y-8 pb-8 lg:col-span-5 lg:pb-20">
          <div className="space-y-5">
            <h2 className="font-display text-4xl font-black leading-[0.95] tracking-[-0.035em] text-surface sm:text-5xl lg:text-6xl">
              Ready to trade with the OWFA agent?
            </h2>
            <p className="max-w-md text-base leading-relaxed text-surface/75">
              Create your account and start mapping high probability market opportunities with
              disciplined risk tools.
            </p>
            <div className="pt-1">
              <Link
                to="/auth?mode=signup"
                className="inline-flex items-center justify-center rounded-full bg-surface px-8 py-3.5 text-sm font-bold text-ink transition hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface"
              >
                Create account
              </Link>
            </div>
          </div>

          <div ref={dividerRef} className="h-px w-full bg-white/15" />

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            {STATS.map((stat) => (
              <div key={stat.label} className="space-y-1.5">
                <p
                  data-count-target={stat.target}
                  data-count-suffix={stat.suffix}
                  className="font-display text-3xl font-black tabular-nums leading-none text-surface sm:text-4xl"
                >
                  {stat.target}
                  {stat.suffix}
                </p>
                <p className="text-xs leading-snug text-surface/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Overlapping ribbon centered vertically on desktop, clear of 3.00R on mobile + phone clipped cleanly at bottom edge */}
        <div className="relative flex min-h-[380px] items-end justify-center overflow-hidden sm:min-h-[440px] lg:col-span-7 lg:min-h-[520px] lg:justify-end lg:overflow-visible">
          <img
            ref={ribbonRef}
            src="/images/cta-glass-ribbon.png"
            alt="Abstract translucent glass ribbon flowing from violet to coral orange"
            className="pointer-events-none absolute -left-2 top-2 z-20 w-44 max-w-none select-none object-contain drop-shadow-2xl will-change-transform sm:left-6 sm:w-64 lg:-left-20 lg:top-1/2 lg:w-[440px] lg:-translate-y-1/2"
            width={440}
            height={330}
          />
          <img
            ref={phoneRef}
            src="/images/ready-to-trade.png"
            alt="Owfa market agent smartphone app showing high conviction opportunities and risk calculator"
            className="relative z-10 mt-6 w-[300px] translate-y-10 object-contain drop-shadow-2xl will-change-transform sm:w-[360px] lg:-mt-72 lg:w-[460px] lg:translate-y-16"
            width={460}
            height={920}
          />
        </div>
      </div>
    </section>
  );
}
