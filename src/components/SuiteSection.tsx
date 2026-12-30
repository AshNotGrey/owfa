import { SuiteCard, type SuiteCardItem } from './SuiteCard';

const SUITE_ITEMS: readonly SuiteCardItem[] = [
  {
    title: 'Opportunity Desks',
    body: 'Crypto and Stock desks map footprint, CVD, POC/VAH/VAL, and liquidity walls.',
    image: '/images/histogram.png',
    alt: 'Volume profile histogram with glowing point of control bar',
    ctaLabel: 'Explore desks',
    ctaTo: '/auth?mode=signup',
    bgClass: 'bg-surface ring-1 ring-ink/10',
  },
  {
    id: 'regime',
    title: 'Regime Report',
    body: 'Daily Gold, BTC & Crypto modules (Europe/Berlin) with strict UNAVAILABLE discipline.',
    image: '/images/regime.png',
    alt: 'Institutional macro regime dial next to gold bar and bitcoin coin',
    ctaLabel: 'Read report',
    ctaTo: '/auth?mode=signup',
    bgClass: 'bg-card-sky',
  },
  {
    title: 'Risk-First Journal',
    body: 'Size positions from balance, risk %, stop, and target (R), then log every trade.',
    image: '/images/risk-first.png',
    alt: 'Balanced metallic scale weighing a gold bar against bitcoin coins',
    ctaLabel: 'Open toolkit',
    ctaTo: '/auth?mode=signup',
    bgClass: 'bg-card-peach',
  },
  {
    title: 'Weekly Wins',
    body: 'Share disciplined execution tagged by opportunity, risk control, and wall absorption.',
    image: '/images/weekly-wins.png',
    alt: 'Trophy with green check shield symbolizing verified weekly wins',
    ctaLabel: 'View wins',
    ctaTo: '/auth?mode=signup',
    bgClass: 'bg-card-lime',
  },
] as const;

export function SuiteSection() {
  return (
    <section
      id="suite"
      className="scroll-mt-24 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8"
    >
      <div className="max-w-2xl space-y-4">
        <h2 className="font-display text-4xl font-black leading-[0.98] tracking-[-0.035em] text-ink sm:text-5xl lg:text-6xl">
          A market agent, not a signal bot.
        </h2>
        <p className="text-base font-medium leading-relaxed text-ink-muted sm:text-lg">
          Raw signal bots shout noise. owfa maps market structure, absorption, and opportunity
          zones so your edge compounds.
        </p>
      </div>

      <div
        id="suite-grid"
        className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {SUITE_ITEMS.map((item) => (
          <SuiteCard key={item.title} item={item} />
        ))}
      </div>
    </section>
  );
}
