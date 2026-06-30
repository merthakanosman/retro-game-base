import { cache } from 'react';
import type { Listing, Platform, Condition, Currency, Region } from '@/types';

const BASE = 'https://api.rawg.io/api';

interface PlatformMeta {
  platform: Platform;
  region: Region;
  currency: Currency;
  priceRange: [number, number];
}

const PLATFORM_META: Record<number, PlatformMeta> = {
  79: { platform: 'SNES', region: 'USA', currency: 'USD', priceRange: [15,  280] },
  27: { platform: 'PS1',  region: 'JPN', currency: 'JPY', priceRange: [800, 7500] },
  15: { platform: 'PS2',  region: 'JPN', currency: 'JPY', priceRange: [500, 4500] },
  26: { platform: 'GB',   region: 'JPN', currency: 'JPY', priceRange: [300, 3800] },
  43: { platform: 'GBC',  region: 'JPN', currency: 'JPY', priceRange: [500, 6000] },
  24: { platform: 'GBA',  region: 'JPN', currency: 'JPY', priceRange: [800, 11000] },
};

export interface RAWGGame {
  id: number;
  slug: string;
  name: string;
  released: string | null;
  background_image: string | null;
  metacritic: number | null;
  genres: { id: number; name: string }[];
  platforms: { platform: { id: number; name: string; slug: string } }[];
}

interface RAWGResponse {
  count: number;
  results: RAWGGame[];
}

// Deterministic float [0, 1) from integer seed
function sr(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function pickCondition(seed: number): Condition {
  const r = sr(seed);
  if (r < 0.12) return 'NM';
  if (r < 0.38) return 'VG+';
  if (r < 0.62) return 'VG';
  if (r < 0.80) return 'G+';
  if (r < 0.93) return 'G';
  return 'F';
}

const CONDITION_NOTES: Record<Condition, string[]> = {
  'NM':  ['Near mint. Minimal signs of handling. Excellent shelf presence.',
          'Near mint condition throughout. Hard to find in this state.'],
  'VG+': ['Very good plus. Light shelf wear consistent with age. Fully functional.',
          'Very good plus. Minor handling marks only. Board and label excellent.'],
  'VG':  ['Very good. Moderate wear throughout. Fully playable with no issues.',
          'Very good condition. Visible shelf wear. Clean board, plays correctly.'],
  'G+':  ['Good plus. Heavy wear. Board tested and functional. Priced to reflect.',
          'Good plus condition. Shows significant use. Plays correctly.'],
  'G':   ['Good. Heavy wear throughout. Functional but rough. Honest price.',
          'Good condition. Significant visible wear. Plays as expected.'],
  'F':   ['Fair. Significant wear or damage. Functions but needs restoration.',
          'Fair condition. Heavy damage. For players only. Priced accordingly.'],
};

function genPrice(id: number, meta: PlatformMeta, metacritic: number | null): number {
  const [lo, hi] = meta.priceRange;
  let base = lo + sr(id * 17 + 31) * (hi - lo);
  if (metacritic !== null && metacritic >= 90) base *= 1.65;
  else if (metacritic !== null && metacritic >= 80) base *= 1.25;
  if (meta.currency === 'JPY') return Math.round(base / 100) * 100;
  return Math.round(base);
}

function gameToListing(game: RAWGGame, platformId: number): Listing | null {
  const meta = PLATFORM_META[platformId];
  if (!meta) return null;

  const year = game.released ? parseInt(game.released.split('-')[0], 10) : 1995;
  const condition = pickCondition(game.id);
  const noteIdx = Math.floor(sr(game.id * 7) * 2);

  return {
    id: `rawg-${game.id}-${platformId}`,
    slug: `${game.slug}-${meta.platform.toLowerCase()}`,
    platform: meta.platform,
    title: game.name,
    condition,
    conditionNote: CONDITION_NOTES[condition][noteIdx],
    region: meta.region,
    year,
    price: genPrice(game.id, meta, game.metacritic),
    currency: meta.currency,
    coverImage: game.background_image ?? undefined,
    genres: game.genres.map((g) => g.name),
    inStock: true,
  };
}

async function fetchPlatformGroup(
  key: string,
  platformIds: number[],
  pageSize: number,
): Promise<Listing[]> {
  const url =
    `${BASE}/games?key=${key}` +
    `&platforms=${platformIds.join(',')}` +
    `&dates=1985-01-01,2006-12-31` +
    `&ordering=-metacritic` +
    `&page_size=${pageSize}`;

  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const data: RAWGResponse = await res.json();

    const listings: Listing[] = [];
    for (const game of data.results) {
      const matchedId = game.platforms
        .map((p) => p.platform.id)
        .find((id) => platformIds.includes(id));
      if (!matchedId) continue;
      const listing = gameToListing(game, matchedId);
      if (listing) listings.push(listing);
    }
    return listings;
  } catch {
    return [];
  }
}

export const fetchRawgGames = cache(async (): Promise<Listing[]> => {
  const key = process.env.RAWG_API_KEY;
  if (!key) return [];

  const [snes, ps1, ps2, gameboy] = await Promise.all([
    fetchPlatformGroup(key, [79],         12),
    fetchPlatformGroup(key, [27],         10),
    fetchPlatformGroup(key, [15],          8),
    fetchPlatformGroup(key, [26, 43, 24], 10),
  ]);

  const combined = [...snes, ...ps1, ...ps2, ...gameboy];
  return combined;
});
