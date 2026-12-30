import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { gsap, useGSAP } from '../lib/gsap';
import { Wordmark } from '../components/ui/Wordmark';
import { PillLink } from '../components/ui/Button';
import { AnimatedBlob } from '../components/ui/AnimatedBlob';
import { AssetMarquee } from '../components/AssetMarquee';
import { SuiteSection } from '../components/SuiteSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { ReadyToTradeSection } from '../components/ReadyToTradeSection';
import { Footer } from '../components/Footer';

const NAV_LINKS = [
  { label: 'Opportunity Desks', href: '#suite' },
  { label: 'Regime Report', href: '#regime' },
  { label: 'How it works', href: '#how-it-works' },
] as const;

export function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLImageElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-reveal', {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.suite-card', {
          y: 20,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#suite-grid',
            start: 'top 90%',
            once: true,
          },
        });

        gsap.from('.step-card', {
          y: 20,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#steps-grid',
            start: 'top 90%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef },
  );

  function handlePhoneMove(event: PointerEvent<HTMLDivElement>) {
    const phone = phoneRef.current;
    if (!phone) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    const rotateY = x * 14;
    const rotateX = -y * 12;

    gsap.to(phone, {
      rotateX,
      rotateY,
      transformPerspective: 1000,
      duration: 0.35,
      ease: 'power2.out',
    });
  }

  function handlePhoneLeave() {
    const phone = phoneRef.current;
    if (!phone) return;
    gsap.to(phone, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.55,
      ease: 'power3.out',
    });
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-canvas text-ink antialiased">
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur transition-all duration-200 ${
          scrolled
            ? 'border-ink/15 bg-canvas/95 shadow-sm'
            : 'border-ink/10 bg-canvas/85'
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Wordmark to="/" />

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-1 text-sm font-medium text-ink-muted transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-ink transition-transform duration-200 group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <PillLink to="/auth?mode=signup" className="px-5 py-2 text-sm">
              Launch Agent
            </PillLink>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-surface text-ink md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

      </header>

      {/* Full-page blurred flyout menu for mobile */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-canvas/85 p-6 backdrop-blur-2xl md:hidden"
        >
          <div className="flex items-center justify-between">
            <Wordmark to="/" />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-surface text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Full screen navigation" className="flex flex-col gap-6">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-display text-4xl font-black tracking-[-0.03em] text-ink transition hover:text-ink-muted"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <PillLink
            to="/auth?mode=signup"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-4 text-base font-bold"
          >
            Launch Market Agent
          </PillLink>
        </div>
      )}

      <main>
        {/* Full viewport Hero + Infinite Marquee */}
        <section className="flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-x-clip">
          <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-4">
            <div className="space-y-6 lg:col-span-6">
              <h1 className="hero-reveal font-display text-5xl font-black leading-[0.92] tracking-[-0.04em] text-ink sm:text-7xl lg:text-[5.25rem]">
                Spot sharper.
                <br />
                Execute with
                <br />
                conviction.
              </h1>
              <p className="hero-reveal max-w-lg text-lg font-medium leading-snug text-ink sm:text-xl">
                Autonomous market intelligence scanning liquidity, orderflow, and volatility
                across crypto and stocks, paired with institutional regime reports.
              </p>
              <div className="hero-reveal pt-2">
                <Link
                  to="/auth?mode=signup"
                  className="inline-flex items-center justify-center rounded-full bg-ink px-10 py-4 text-base font-bold text-surface transition duration-200 hover:-translate-y-0.5 hover:bg-panel active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  Launch Market Agent
                </Link>
              </div>
            </div>

            <div
              className="hero-reveal relative flex items-center justify-center lg:col-span-6"
              onPointerMove={handlePhoneMove}
              onPointerLeave={handlePhoneLeave}
            >
              <AnimatedBlob className="absolute h-[300px] w-[300px] sm:h-[420px] sm:w-[420px] lg:h-[560px] lg:w-[560px]" />
              <div className="float-gentle relative z-10">
                <img
                  ref={phoneRef}
                  src="/images/hero-agent-showcase.png"
                  alt="Owfa dark mode market agent smartphone showing high conviction setup, 3.00R target, POC and VAH badge, and opportunity desks"
                  className="h-[44svh] w-auto object-contain drop-shadow-2xl will-change-transform sm:h-[52svh] lg:h-[78svh] lg:max-h-[780px] lg:scale-110"
                  width={760}
                  height={1020}
                />
              </div>
            </div>
          </div>

          <AssetMarquee />
        </section>

        <SuiteSection />
        <HowItWorksSection />
        <ReadyToTradeSection />
      </main>

      <Footer showBackToTop backToTopHref="#suite" />
    </div>
  );
}
