'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { useCartStore } from '@/store/cart';
import styles from './Header.module.css';

function SearchInput() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const q = searchParams.get('q') ?? '';

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const query = (data.get('q') as string).trim();
    const params = new URLSearchParams(searchParams.toString());
    if (query) {
      params.set('q', query);
    } else {
      params.delete('q');
    }
    router.push(`/?${params.toString()}`);
  }

  return (
    <form className={styles.searchForm} role="search" onSubmit={handleSubmit}>
      <input
        type="search"
        name="q"
        defaultValue={q}
        placeholder="search catalog_"
        className={styles.searchInput}
        autoComplete="off"
        spellCheck={false}
        style={{ caretColor: 'transparent' }}
      />
    </form>
  );
}

export function Header() {
  const { toggleCart, items } = useCartStore();
  const count = items.length;

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          RELIC_BASE
        </Link>
        <Suspense fallback={<div className={styles.searchForm} />}>
          <SearchInput />
        </Suspense>
        <button
          type="button"
          className={styles.cartBtn}
          onClick={toggleCart}
          aria-label={`Cart, ${count} item${count !== 1 ? 's' : ''}`}
        >
          {count > 0 ? `[CART +${count}]` : '[CART]'}
        </button>
      </div>
    </header>
  );
}
