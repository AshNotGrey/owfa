import { Link } from 'react-router-dom';

interface FooterProps {
  showBackToTop?: boolean;
  backToTopHref?: string;
}

export function Footer({ showBackToTop = false, backToTopHref = '#suite' }: FooterProps) {
  return (
    <footer className="relative z-30 bg-panel text-surface/70">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 px-4 py-8 text-center text-sm sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
          <Link to="/" aria-label="Owfa home" className="inline-flex items-center">
            <img
              src="/images/owfa-logo.png"
              alt="Owfa"
              className="h-6 w-auto brightness-0 invert"
              width={90}
              height={24}
            />
          </Link>
          <p>© {new Date().getFullYear()} Owfa · Market agent &amp; opportunity intelligence</p>
        </div>

        {showBackToTop && (
          <a
            href={backToTopHref}
            className="font-semibold text-surface transition hover:text-surface/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface"
          >
            Back to top
          </a>
        )}
      </div>
    </footer>
  );
}
