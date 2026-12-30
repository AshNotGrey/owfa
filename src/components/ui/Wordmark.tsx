import { Link } from 'react-router-dom';

interface WordmarkProps {
  to?: string;
}

export function Wordmark({ to = '/' }: WordmarkProps) {
  return (
    <Link
      to={to}
      className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      aria-label="Owfa home"
    >
      <img
        src="/images/owfa-logo.png"
        alt="Owfa"
        className="h-8 w-auto object-contain"
        width={120}
        height={32}
      />
    </Link>
  );
}
