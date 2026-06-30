export type Platform = 'SNES' | 'SFC' | 'GB' | 'GBC' | 'GBA' | 'PS1' | 'PS2';
export type Condition = 'NM' | 'VG+' | 'VG' | 'G+' | 'G' | 'F';
export type Region = 'JPN' | 'USA' | 'EUR' | 'PAL';
export type Currency = 'JPY' | 'USD' | 'EUR';

export interface Listing {
  id: string;
  slug: string;
  platform: Platform;
  title: string;
  condition: Condition;
  conditionNote: string;
  region: Region;
  year: number;
  price: number;
  currency: Currency;
  serialNumber?: string;
  saveType?: string;
  language?: string[];
  compatibility?: string;
  coverImage?: string;
  genres?: string[];
  inStock: boolean;
}

export interface CartItem {
  listing: Listing;
  quantity: number;
}
