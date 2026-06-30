# Design System

> Seeded pre-implementation. Regenerate with `/impeccable document` once real code exists to capture actual tokens.

## Visual Identity

**Aesthetic**: Early 2000s BBS terminal. Amber phosphor on black glass. Dense, text-first, no decoration. The store looks like it was built by someone who genuinely cares about games — not a brand agency.

**Color strategy**: Committed. Amber phosphor carries 40–60% of all interactive surfaces. The bg is pure near-black; the brand warmth lives entirely in the primary amber and ink tones.

**Register**: Brand (customer-facing storefront)

---

## Color Tokens

```css
:root {
  /* Surface */
  --color-bg:      oklch(0.07 0.000   0);  /* near-black CRT glass */
  --color-surface: oklch(0.11 0.000   0);  /* card / panel lift */
  --color-border:  oklch(0.18 0.000   0);  /* rule / separator */

  /* Text */
  --color-ink:     oklch(0.88 0.008  47);  /* body text — off-white, barely amber-tinted */
  --color-muted:   oklch(0.52 0.005  47);  /* secondary text — dim amber-neutral */
  --color-subtle:  oklch(0.32 0.004  47);  /* placeholder / disabled */

  /* Brand */
  --color-primary: oklch(0.72 0.160  47);  /* amber phosphor — the glow */
  --color-primary-dim: oklch(0.55 0.130 47); /* dim phosphor — hover states */
  --color-primary-bright: oklch(0.84 0.155 47); /* overdriven phosphor — focus rings */

  /* Accent */
  --color-accent:  oklch(0.55 0.190  22);  /* rust-red — errors, warnings, alerts */
  --color-accent-dim: oklch(0.42 0.160 22); /* dim rust — destructive hover */

  /* Semantic */
  --color-success: oklch(0.62 0.160 142);  /* terminal green — positive status */
  --color-warning: oklch(0.72 0.160  47);  /* same as primary — amber IS the warning */
  --color-error:   oklch(0.55 0.190  22);  /* same as accent */
}
```

**Contrast check** (WCAG AA):
- `--color-ink` on `--color-bg`: ≈15:1 ✓ (body text, needs 4.5:1)
- `--color-muted` on `--color-bg`: ≈6:1 ✓ (secondary text, needs 3:1)
- `--color-primary` on `--color-bg`: ≈8:1 ✓ (interactive elements)
- Text on `--color-primary` fill: use `--color-bg` (dark text on bright amber)
- Text on `--color-accent` fill: use `--color-ink` (light text on dark rust)

---

## Typography

**Typeface**: System monospace stack — no font load, maximum authenticity.

```css
:root {
  --font-mono: Menlo, Consolas, 'Courier New', monospace;
  --font-stack: var(--font-mono); /* entire site is mono */
}
```

**Scale** — tight, dense, intentional:

```css
:root {
  --text-xs:   11px; /* metadata, condition grades, platform tags */
  --text-sm:   13px; /* secondary info, prices, dates */
  --text-base: 14px; /* body text, listing titles */
  --text-md:   16px; /* section headings */
  --text-lg:   20px; /* page headings */
  --text-xl:   28px; /* hero / store name */

  --leading-tight:   1.3; /* listing rows, dense tables */
  --leading-base:    1.5; /* body paragraphs */
  --leading-relaxed: 1.7; /* long-form review text */

  --tracking-normal: 0;
  --tracking-wide:   0.08em;  /* all-caps labels only */
  --tracking-wider:  0.12em;  /* category eyebrows — used sparingly */
}
```

**Rules**:
- The entire site uses monospace. No fallback sans-serif.
- Headings: weight 700, no letter-spacing below `--text-lg`
- Body: weight 400, `--leading-base`
- Metadata (condition, platform, year): `--text-xs`, `--color-muted`, weight 400
- Prices: `--text-base`, `--color-primary`, weight 700
- Use `text-wrap: balance` on headings, `text-wrap: pretty` on review text
- Body line length cap: 72ch

---

## Spacing & Layout

**Base unit**: 4px. All spacing is multiples of 4.

```css
:root {
  --space-1:  4px;
  --space-2:  8px;
  --space-3:  12px;
  --space-4:  16px;
  --space-6:  24px;
  --space-8:  32px;
  --space-12: 48px;
  --space-16: 64px;
  --space-24: 96px;
}
```

**Density**: Maximum (Ekşi-style). Listing rows: `--space-2` vertical padding. Section gaps: `--space-6` to `--space-8`. No generous whitespace sections — rhythm comes from typographic contrast, not breathing room.

**Layout**:
- Max content width: `960px` (dense, not wide-open)
- Sidebar layout for listing pages: `280px` filters / rest catalog
- Full-bleed header, fixed or sticky
- Grid for catalog: `repeat(auto-fit, minmax(280px, 1fr))` — but listing rows (table-style) preferred over card grids per design principles
- z-index scale: dropdown `10` → sticky header `20` → modal backdrop `30` → modal `40` → toast `50` → tooltip `60`

---

## Border & Radius

```css
:root {
  --radius-none:  0;
  --radius-sm:    2px;  /* input fields */
  --radius-base:  0;    /* default — terminal aesthetic is sharp-cornered */
  --border-width: 1px;
  --border-color: var(--color-border);
}
```

**Rule**: Default radius is 0. The BBS terminal is rectilinear. Small 2px radius allowed on text inputs only. No rounded cards.

---

## Components

### Game Listing Row
The primary unit of the store. Inspired by Discogs listings — horizontal, dense, information-complete.

```
[PLATFORM]  Title of Game                    Condition  Region  Year   Price
[SNES]      Super Metroid                    VG+        JPN     1994   ¥4,200
[GBA]       Castlevania: Aria of Sorrow      NM         EUR     2003   €38.00
```

- Platform tag: `--text-xs`, `--color-bg` text on `--color-primary` bg, no radius, 2px horizontal padding
- Title: `--text-base`, `--color-ink`, weight 700 on hover → `--color-primary`
- Condition grade: `--text-xs`, `--color-muted`, fixed-width column
- Price: `--text-sm`, `--color-primary`, weight 700, right-aligned
- Row separator: 1px `--color-border`
- Row hover: bg shifts to `--color-surface`

### Condition Badge
```css
/* Condition grades: NM, VG+, VG, G+, G, F */
.condition-badge {
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  color: var(--color-muted);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
}
/* NM (near-mint) gets primary color treatment */
.condition-badge[data-grade="NM"] { color: var(--color-primary); }
/* Poor condition uses accent/rust */
.condition-badge[data-grade="F"] { color: var(--color-accent); }
```

### Platform Tag
Sharp-cornered pill. `--color-primary` text on `--color-surface` bg by default, inverted for featured/active.

```css
.platform-tag {
  display: inline-block;
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  color: var(--color-primary);
  background: var(--color-surface);
  border: 1px solid var(--color-primary);
  padding: 0 var(--space-1);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wide);
  border-radius: 0; /* non-negotiable */
}
```

### Navigation
Top bar, full-width, `--color-surface` bg, 1px bottom border. Dense — 40px height max. Items in `--text-sm`, `--color-muted`, active → `--color-primary`. Cursor `_` blinking after active item (CSS animation, `prefers-reduced-motion` kills the blink).

### Buttons
```css
.btn-primary {
  background: var(--color-primary);
  color: var(--color-bg);   /* dark text on amber — see palette notes */
  border: none;
  border-radius: 0;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: 700;
  padding: var(--space-2) var(--space-4);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wide);
}
.btn-primary:hover { background: var(--color-primary-dim); }

.btn-ghost {
  background: transparent;
  color: var(--color-primary);
  border: 1px solid var(--color-primary);
  /* same padding / font as primary */
}
.btn-ghost:hover { background: var(--color-surface); }
```

### Input / Search
```css
input, select, textarea {
  background: var(--color-surface);
  color: var(--color-ink);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-family: var(--font-mono);
  font-size: var(--text-base);
  padding: var(--space-2) var(--space-3);
}
input:focus {
  outline: 2px solid var(--color-primary-bright);
  outline-offset: -1px;
  border-color: var(--color-primary);
}
::placeholder { color: var(--color-subtle); }
```

---

## Motion

**Energy level**: Minimal. Terminal-native. Transitions are snappy — the display is fast, not animated.

```css
:root {
  --duration-instant: 80ms;
  --duration-fast:    150ms;
  --easing-snap:      cubic-bezier(0.22, 1, 0.36, 1); /* ease-out-quint */
}
```

**Rules**:
- Default: opacity + no transform. `transition: opacity var(--duration-fast) var(--easing-snap)`
- Row hover: bg color transition only, `--duration-instant`
- Page transitions: crossfade, `--duration-fast`
- The blinking cursor on active nav: `1s step-end infinite` — respects `prefers-reduced-motion`
- No slide-in reveals, no scroll-triggered entrance animations — content is visible immediately
- `@media (prefers-reduced-motion: reduce)`: remove all transitions, replace blink with static `opacity: 1`

---

## Iconography

No icon library. Use ASCII / unicode characters where needed:

```
→  ←  ↑  ↓   — navigation arrows
▶            — play / expand
■  □         — filled / empty state
✓            — success
✕            — close / error
[+] [-]      — add / remove
```

Emoji: never. Decorative SVG icons: never. Functional unicode only.

---

## Dark / Light Mode

This store has **no light mode**. The terminal aesthetic is the identity; inverting it produces a generic store. If system prefers light, serve the dark theme regardless.

```css
/* Override system preference — this site is always dark */
:root {
  color-scheme: dark;
}
```

---

## Accessibility Notes

- All amber tokens verified ≥4.5:1 on `--color-bg` (actual contrast ~8–15:1)
- `--color-muted` ≥3:1 on `--color-bg` (secondary text standard)
- Focus rings: `2px solid var(--color-primary-bright)`, never removed without a replacement
- `prefers-reduced-motion`: all animations off, blinking cursor static
- Semantic HTML: `<nav>`, `<main>`, `<article>` (for listings), `<header>`, `<footer>`
- Skip-to-content link visible on focus
