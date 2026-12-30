import {
  ArrowLeftRight,
  Bot,
  Calculator,
  CandlestickChart,
  FileBarChart2,
  TrendingUp,
  Trophy,
  type LucideIcon,
} from 'lucide-react';

export interface ProtectedModule {
  id: string;
  path: string;
  title: string;
  description: string;
  guardrailNote: string;
  icon: LucideIcon;
}

export const PROTECTED_MODULES: readonly ProtectedModule[] = [
  {
    id: 'select',
    path: '/select',
    title: 'Switch Market',
    description: 'Select your active market workspace.',
    guardrailNote: 'Supports switching between Crypto and Equities desks.',
    icon: ArrowLeftRight,
  },
  {
    id: 'agents',
    path: '/agents',
    title: 'Agents',
    description: 'Manage and launch active market agents.',
    guardrailNote: 'Autonomous opportunity detection, never blind signal spam.',
    icon: Bot,
  },
  {
    id: 'dashboard',
    path: '/dashboard',
    title: 'Crypto Opportunity Desk',
    description: 'Footprint, CVD, POC/VAH/VAL & liquidity walls.',
    guardrailNote: 'Live orderflow desk redesign is queued for Phase 2.',
    icon: CandlestickChart,
  },
  {
    id: 'stocks',
    path: '/stocks',
    title: 'Stock Opportunity Desk',
    description: 'Equities opportunity scanning and POI mapping.',
    guardrailNote: 'Dedicated equities desk redesign is queued for Phase 2.',
    icon: TrendingUp,
  },
  {
    id: 'regime',
    path: '/regime',
    title: 'Regime Report',
    description: 'Modules 1 to 12 daily Gold, BTC & Crypto report (Europe/Berlin, strict anti fabrication).',
    guardrailNote:
      'Europe/Berlin cadence: 10:00 Morning Report, 15:00 prep / 15:30 US Transition, 21:00 Final Review, CFTC Tue/Fri updates. Missing inputs must remain UNAVAILABLE or UNCALCULATED.',
    icon: FileBarChart2,
  },
  {
    id: 'toolkit',
    path: '/toolkit',
    title: 'Journal & Calculator',
    description: 'Position/risk calculator & multi asset trade journal.',
    guardrailNote:
      'Covers Crypto, Stock, Forex, and Commodity with Balance, Risk %, Entry, Stop, Take Profit (R), and confluence notes.',
    icon: Calculator,
  },
  {
    id: 'wins',
    path: '/wins',
    title: 'Weekly Wins',
    description: 'Community wins & disciplined execution feed.',
    guardrailNote:
      'Tagged by Opportunity Captured, Disciplined Risk Control, and Wall Absorption Play across Crypto, Stock, Forex, and Commodity.',
    icon: Trophy,
  },
] as const;
