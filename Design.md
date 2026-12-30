# DESIGN.md — Tailwind Utility Contract (MetaMask-Inspired System)

## 1. Agent Rule: Zero Scattered Hex Codes
Coding agents **must not** hardcode hex values (`#F8F8F8`, `#0D0D0D`, `#A855F7`, `#FF5C35`), write per-component `.css`/`.module.css` files, or use inline `style={{}}` for colors, radii, or spacing. Use **Tailwind v4 `@theme` tokens** (or v3 `extend` config) and compose UI strictly with the utility classes below.

## 2. Theme Token Mapping
Map these semantic tokens once in your stylesheet (`@theme`) or Tailwind config:

| Semantic Token | Hex Reference | Tailwind Utility Usage | Role |
| :--- | :--- | :--- | :--- |
| `canvas` | `#F8F8F8` | `bg-canvas` | Page background |
| `surface` | `#FFFFFF` | `bg-surface` | Cards, form containers, pills |
| `ink` | `#0D0D0D` | `text-ink`, `bg-ink` | Display type, primary pill CTAs |
| `ink-muted` | `#525252` | `text-ink-muted` | Body copy, secondary labels |
| `panel` | `#121212` | `bg-panel` | Dark mockups, auth visual rail |
| `accent-violet` | `#A855F7` | `from-accent-violet` | Gradient start (hero/auth framing) |
| `accent-coral` | `#FF5C35` | `to-accent-coral` | Gradient end (hero/auth framing) |
| `status-ok-bg` | `#DCFCE7` | `bg-status-ok-bg` | Verified / eligible pill fill |
| `status-ok-fg` | `#166534` | `text-status-ok-fg` | Verified / eligible pill text |
| `status-err-bg` | `#FFF1F2` | `bg-status-err-bg` | Validation error banner fill |
| `status-err-fg` | `#E11D48` | `text-status-err-fg` | Validation error banner text |

## 3. Typography Utilities
- **Display / H1:** `font-sans font-black tracking-[-0.03em] leading-[0.95] text-ink`
- **Section H2:** `font-sans font-extrabold tracking-[-0.025em] leading-[1.05] text-ink`
- **Card H3:** `font-sans font-bold tracking-[-0.015em] leading-snug text-ink`
- **Body:** `font-normal leading-relaxed text-ink-muted`
- **Eyebrow / Pill Label:** `text-xs font-semibold uppercase tracking-wider`
- **Numeric / Ticker Readouts:** `tabular-nums`

## 4. Layout & Spacing Primitives
- **Page Shell:** `min-h-screen bg-canvas text-ink antialiased`
- **Container:** `mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8`
- **Section Rhythm:** `py-16 md:py-24`
- **Card Surface:** `rounded-3xl bg-surface p-6 md:p-8 ring-1 ring-ink/10`
- **Dark Frame:** `rounded-3xl bg-panel text-surface ring-1 ring-white/10`
- **Gradient Accent Block:** `bg-gradient-to-br from-accent-violet to-accent-coral`

## 5. Interactive Controls
- **Primary Pill CTA:** `inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-surface transition hover:bg-panel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink`
- **Secondary Ghost Action:** `inline-flex items-center justify-center rounded-full border border-ink/15 bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-canvas`
- **Input Field:** `w-full rounded-2xl border border-ink/15 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 focus:border-ink focus:bg-surface focus:outline-none`

## 6. Asset Generation Standard (Nano Banana)
- Generate static editorial plates/mockups offline into `public/images/` and render with standard `<img>` or framework image components.
- Never embed raw base64 blobs in TSX/JSX.
- Keep overlay text inside generated assets minimal so live DOM text stays crisp and accessible.