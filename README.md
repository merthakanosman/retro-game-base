# RELIC_BASE

A retro terminal-style storefront for buying and selling vintage cartridges.

![RELIC_BASE catalog](375-desktop.png)

---

## Stack

- **Next.js 16** (App Router, React 19)
- **TypeScript**
- **RAWG API** — game metadata, cover art, genres
- **Zustand** — cart state with localStorage persistence
- **CSS Modules** — no CSS-in-JS, no utility framework

## Design

Amber phosphor terminal on near-black. Monospace throughout. Influenced by Ekşi Sözlük's density and Discogs' collector seriousness. No cards, no gradients, no rounded corners.

WCAG AA compliant — all contrast ratios verified, touch targets ≥24px, full keyboard navigation.

---

## Setup

```bash
pnpm install
```

Create `.env.local` in the project root:

```
RAWG_API_KEY=your_key_here
```

Get a free key at [rawg.io/apidocs](https://rawg.io/apidocs).

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
pnpm build
pnpm start
```
