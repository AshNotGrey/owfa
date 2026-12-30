import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export interface SuiteCardItem {
  id?: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  ctaLabel: string;
  ctaTo: string;
  bgClass: string;
}

export function SuiteCard({ item }: { item: SuiteCardItem }) {
  return (
    <article
      id={item.id}
      className={`suite-card group flex h-full flex-col justify-between gap-6 rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 ${item.bgClass} ${
        item.id ? 'scroll-mt-24' : ''
      }`.trim()}
    >
      <div className="flex h-52 items-center justify-center overflow-hidden">
        <img
          src={item.image}
          alt={item.alt}
          className="h-full w-auto max-w-full object-contain drop-shadow-sm transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:scale-[1.05] group-hover:rotate-1"
          width={360}
          height={360}
        />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-5">
        <div className="space-y-2">
          <h3 className="font-display text-2xl font-black leading-tight tracking-[-0.025em] text-ink">
            {item.title}
          </h3>
          <p className="text-sm font-medium leading-snug text-ink/80">{item.body}</p>
        </div>

        <div>
          <Link
            to={item.ctaTo}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-xs font-bold text-surface transition hover:bg-panel active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <span>{item.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
