interface MarketAsset {
  symbol: string;
  name: string;
  category: string;
  price: string;
  change: string;
  positive: boolean;
  badgeClass: string;
}

const MARKET_ASSETS: readonly MarketAsset[] = [
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    category: 'Crypto',
    price: '$94,280.50',
    change: '+3.18%',
    positive: true,
    badgeClass: 'bg-accent-coral text-surface',
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA',
    category: 'Stock',
    price: '$142.38',
    change: '+3.32%',
    positive: true,
    badgeClass: 'bg-card-lime text-ink',
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    category: 'Crypto',
    price: '$3,412.90',
    change: '+1.59%',
    positive: true,
    badgeClass: 'bg-card-sky text-ink',
  },
  {
    symbol: 'AAPL',
    name: 'Apple',
    category: 'Stock',
    price: '$243.94',
    change: '-1.20%',
    positive: false,
    badgeClass: 'bg-panel text-surface',
  },
  {
    symbol: 'SOL',
    name: 'Solana',
    category: 'Crypto',
    price: '$218.45',
    change: '+4.86%',
    positive: true,
    badgeClass: 'bg-accent-violet text-surface',
  },
  {
    symbol: 'TSLA',
    name: 'Tesla',
    category: 'Stock',
    price: '$385.20',
    change: '+0.84%',
    positive: true,
    badgeClass: 'bg-status-err-fg text-surface',
  },
  {
    symbol: 'XAU',
    name: 'Gold',
    category: 'Commodity',
    price: '$2,684.10',
    change: '+0.62%',
    positive: true,
    badgeClass: 'bg-card-peach text-ink',
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft',
    category: 'Stock',
    price: '$438.75',
    change: '-0.45%',
    positive: false,
    badgeClass: 'bg-card-sky text-ink',
  },
] as const;

function AssetCard({ asset }: { asset: MarketAsset }) {
  return (
    <div className="group flex shrink-0 items-center gap-3.5 rounded-2xl bg-surface px-4 py-3 ring-1 ring-ink/5 transition duration-200 hover:-translate-y-0.5 hover:ring-ink/20">
      <span
        aria-hidden="true"
        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-black tracking-tight transition-transform duration-200 group-hover:scale-105 ${asset.badgeClass}`}
      >
        {asset.symbol}
      </span>
      <div className="min-w-20">
        <p className="text-sm font-bold leading-tight text-ink">{asset.name}</p>
        <p className="text-xs leading-tight text-ink-muted">
          {asset.symbol} · {asset.category}
        </p>
      </div>
      <div className="pl-3 text-right tabular-nums">
        <p className="text-sm font-bold leading-tight text-ink">{asset.price}</p>
        <p
          className={`text-xs font-semibold leading-tight ${
            asset.positive ? 'text-status-ok-fg' : 'text-status-err-fg'
          }`}
        >
          {asset.change}
        </p>
      </div>
    </div>
  );
}

export function AssetMarquee() {
  return (
    <section
      aria-label="Live market snapshot"
      className="marquee-shell relative w-full overflow-hidden py-5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-canvas to-transparent sm:w-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-canvas to-transparent sm:w-20"
      />
      <div className="marquee-track flex w-max gap-4">
        {MARKET_ASSETS.map((asset) => (
          <AssetCard key={`a-${asset.symbol}`} asset={asset} />
        ))}
        {MARKET_ASSETS.map((asset) => (
          <AssetCard key={`b-${asset.symbol}`} asset={asset} />
        ))}
      </div>
    </section>
  );
}
