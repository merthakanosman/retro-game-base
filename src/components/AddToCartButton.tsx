'use client';

import { useCartStore } from '@/store/cart';
import type { Listing } from '@/types';
import styles from './AddToCartButton.module.css';

interface Props {
  listing: Listing;
  compact?: boolean;
}

export function AddToCartButton({ listing, compact = false }: Props) {
  const { addItem, openCart, items } = useCartStore();
  const inCart = items.some((i) => i.listing.id === listing.id);

  function handleClick(e: React.MouseEvent) {
    e.stopPropagation();
    if (!inCart) {
      addItem(listing);
      openCart();
    }
  }

  return (
    <button
      type="button"
      className={`${styles.btn} ${compact ? styles.compact : styles.full} ${inCart ? styles.inCart : ''}`}
      onClick={handleClick}
      disabled={inCart || !listing.inStock}
      aria-label={inCart ? `${listing.title} is in cart` : `Add ${listing.title} to cart`}
    >
      {compact
        ? inCart ? '✓' : '[+]'
        : inCart ? 'IN CART' : 'ADD TO CART'}
    </button>
  );
}
