# Ripeyield — Design System

## Design Direction
Calm, trustworthy editorial clarity for small US trade crews: ~80% warm parchment neutrals, ~15% grounded forest green, and ~5% muted amber accent. Zero orange anywhere. Both light and dark themes share balanced contrast ratios verified to pass WCAG AA across all body and UI token pairs.

## Color Tokens (`app/globals.css`)

### Light Mode (`:root`)
| Token | Hex / Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#FAF8F2` | Page background |
| `--bg-surface` | `#FFFFFF` | Cards, tiles, testimonial band |
| `--bg-surface-muted` | `#EFECE3` | Tab tracks, image frames |
| `--bg-dark-card` | `#1C241F` | Highlighted Growth pricing card, dark panels |
| `--text-primary` | `#1C241F` | Headings, primary text |
| `--text-secondary` | `#3C463F` | Multi-sentence body copy, subtitles |
| `--text-muted` | `#5C675F` | Metadata, captions, excluded list items |
| `--color-primary` | `#1F6B45` | Primary buttons, active states, accents |
| `--color-primary-hover` | `#175436` | Primary button hover fill |
| `--color-primary-soft` | `#E6F1EA` | Soft green highlight fills |
| `--color-primary-fg` | `#FFFFFF` | Text on primary fill |
| `--color-accent` | `#F2A93B` | Amber accent (dark card badge/CTA) |
| `--color-accent-fg` | `#1C241F` | Text on amber accent |
| `--border-hairline` | `#E5E2D8` | Default card and divider borders |
| `--border-divider` | `#D6D2C6` | Stronger horizontal rules |
| `--border-strong` | `#BEB9AA` | Input borders, hover outlines |

### Dark Mode (`.dark`)
| Token | Hex / Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#111713` | Page background |
| `--bg-surface` | `#1A221D` | Cards and elevated bands |
| `--bg-surface-muted` | `#222B25` | Tab tracks, muted surfaces |
| `--bg-dark-card` | `#161E19` | Highlighted Growth card |
| `--text-primary` | `#F1F3EE` | Headings, primary text |
| `--text-secondary` | `#CDD4CE` | Body copy, subtitles |
| `--text-muted` | `#A8B3AB` | Metadata, captions |
| `--color-primary` | `#5FBF8A` | Primary actions and active indicators |
| `--color-primary-hover` | `#7DD0A2` | Primary hover fill |
| `--color-primary-soft` | `#1D3227` | Soft green highlight fills |
| `--color-primary-fg` | `#111713` | Text on primary fill |
| `--border-hairline` | `#2C362F` | Default card borders |
| `--border-divider` | `#38443C` | Dividers |
| `--border-strong` | `#4A584E` | Inputs, hover states |

## Typography
- **Display & Body:** `General Sans` (loaded via Fontshare; `--font-sans`, `.font-display` with `letter-spacing: -0.04em`).
- **Script Annotation:** `Nothing You Could Do` (`next/font/google`, `--font-script`). Used sparingly for handwritten notes (`fixed prices, no hourly bills`, `most picked`).
- **Gallery Utility:** `Geist` (`next/font/google`, `--font-gallery`).
- **Scale & Wrapping:**
  - Hero `h1`: `clamp(2.45rem, 5.4vw, 76px)`, weight `500`, `leading-[1.03]`, `text-balance`
  - Section `h2`: `34px` mobile / `42px` tablet / `52px` desktop, weight `500`, `leading-[1.06]`, `text-balance`
  - Body paragraphs: `15px–18px`, `leading-[1.58–1.62]`, `--text-secondary`, `text-pretty`, `max-w-[58ch–62ch]`
  - Numeric prices/counters: `tabular-nums`
  - Micro-labels: `12px` floor minimum

## Layout & Spacing
- **Max Container Width:** `1300px` centered across Navbar, hero, sections, and footer.
- **Horizontal Padding:** `20px` (`< 810px`), `32px` (`810px–1199px`), `70px` (`>= 1200px`).
- **Section Rhythm:** `pb-[76px]` mobile, `pb-[96px]` tablet, `pb-[128px]` desktop.
- **Floating Navbar:** Fixed glass bar (`--nav-glass`, `backdrop-blur-[16px]`, `h-[62px]`, `rounded-[16px]`, aligned to `max-w-[1300px]`).

## Shape & Elevation
- **Standard Card / Tile (`.ry-tile`):** `18px` radius, hairline box-shadow (`0 0 0 1px var(--border-hairline)`).
- **Featured Pricing Cards:** `22px` radius (matches About founder frame).
- **Buttons, Inputs, Selects:** `10px` radius (`h-[46px]` primary buttons, `h-[44px]` modal inputs).
- **Tab Containers:** `14px` outer radius with `10px` inner active tab buttons.
- **Badges & Pills:** `rounded-full`.
- **Shadows:** `--shadow-nav`, `--shadow-card`, `--shadow-float` (subtle ink shadows, stronger depth in dark mode).

## Components & Interaction Rules
- **No `kicker-above-heading` eyebrows:** Section headings carry the hierarchy directly without tracked uppercase labels above them.
- **No stacked `icon-tile-stack` cards:** Icons sit inline alongside headings (`WhyWorkWithMeSection`) rather than in boxed squares above headings.
- **Excluded Feature Icons:** Neutral muted `X` tokens (`#8D9A91` dark / `--text-muted` light), never harsh red.
- **Single Project Badge:** Each project card displays its badge once in the metadata row below the preview.
- **Focus & Keyboard Accessibility:** All interactive buttons, links, inputs, selects, and tabs expose consistent `focus-visible` rings in `--color-primary` (or `#5FBF8A` inside dark sidebars). Tab lists support Left/Right arrow-key roving `tabIndex`.
- **Motion:** Respects `prefers-reduced-motion: reduce`. Scroll-driven Work Process semicircle dial uses `motion/react` `useScroll` + `useSpring` with pure polar coordinates so step badges stay upright at all angles.
- **Copy Style:** Plain-spoken contractor language. Zero em dashes in user-facing copy.
