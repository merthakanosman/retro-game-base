import type { Currency } from '@/types';

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  JPY: '¥',
  USD: '$',
  EUR: '€',
};

export function formatPrice(amount: number, currency: Currency): string {
  const symbol = CURRENCY_SYMBOLS[currency];
  if (currency === 'JPY') {
    return `${symbol}${amount.toLocaleString('ja-JP')}`;
  }
  return `${symbol}${amount.toFixed(2)}`;
}
