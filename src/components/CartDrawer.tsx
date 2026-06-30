'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/store/cart';
import { formatPrice } from '@/utils/format';
import styles from './CartDrawer.module.css';

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem } = useCartStore();
  const firstFocusRef = useRef<HTMLButtonElement>(null);
  const lastActiveRef = useRef<Element | null>(null);

  /* Focus management */
  useEffect(() => {
    if (isOpen) {
      lastActiveRef.current = document.activeElement;
      firstFocusRef.current?.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      (lastActiveRef.current as HTMLElement | null)?.focus();
    }
  }, [isOpen]);

  /* Close on Escape */
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) closeCart();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeCart]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`${styles.backdrop} ${isOpen ? styles.backdropVisible : ''}`}
        onClick={closeCart}
        aria-hidden
      />

      {/* Drawer */}
      <aside
        className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ''}`}
        role="dialog"
        aria-modal={isOpen}
        aria-label="Shopping cart"
        /* inert when closed — blocks tab focus without display:none */
        inert={!isOpen}
      >
        <div className={styles.drawerHead}>
          <span className={styles.drawerTitle}>
            CART [{items.length}]
          </span>
          <button
            ref={firstFocusRef}
            type="button"
            className={styles.closeBtn}
            onClick={closeCart}
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        <div className={styles.itemList} role="list">
          {items.length === 0 ? (
            <div className={styles.empty}>
              <span className={styles.emptyText}>cart is empty_</span>
            </div>
          ) : (
            items.map(({ listing }) => (
              <div key={listing.id} className={styles.item} role="listitem">
                <span className={styles.itemPlatform}>[{listing.platform}]</span>
                <div className={styles.itemInfo}>
                  <Link
                    href={`/games/${listing.slug}`}
                    className={styles.itemTitle}
                    onClick={closeCart}
                  >
                    {listing.title}
                  </Link>
                  <span className={styles.itemMeta}>
                    {listing.condition} · {listing.region} · {listing.year}
                  </span>
                </div>
                <div className={styles.itemRight}>
                  <span className={styles.itemPrice}>
                    {formatPrice(listing.price, listing.currency)}
                  </span>
                  <button
                    type="button"
                    className={styles.removeBtn}
                    onClick={() => removeItem(listing.id)}
                    aria-label={`Remove ${listing.title}`}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.footer}>
            <span className={styles.footerMeta}>
              {items.length} item{items.length !== 1 ? 's' : ''} · prices in original currency
            </span>
            <button type="button" className={styles.checkoutBtn}>
              PROCEED TO CHECKOUT →
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
