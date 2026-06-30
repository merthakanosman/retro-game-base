import { Suspense } from 'react';
import Link from 'next/link';
import { getListings } from '@/data/listings';
import type { Listing } from '@/types';
import { PlatformTag } from '@/components/PlatformTag';
import { ConditionBadge } from '@/components/ConditionBadge';
import { AddToCartButton } from '@/components/AddToCartButton';
import { ClickableRow } from '@/components/ClickableRow';
import { Sidebar } from '@/components/Sidebar';
import { formatPrice } from '@/utils/format';
import styles from './page.module.css';

interface Params {
  platform?: string;
  condition?: string;
  region?: string;
  q?: string;
}

function filterListings(items: Listing[], p: Params): Listing[] {
  return items.filter((item) => {
    if (p.platform && item.platform !== p.platform) return false;
    if (p.condition && item.condition !== p.condition) return false;
    if (p.region && item.region !== p.region) return false;
    if (p.q) {
      const q = p.q.toLowerCase();
      if (!item.title.toLowerCase().includes(q) && !item.platform.toLowerCase().includes(q))
        return false;
    }
    return true;
  });
}

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  const params = await searchParams;
  const allListings = await getListings();
  const filtered = filterListings(allListings, params);
  const activeFilters = [params.platform, params.condition, params.region, params.q].filter(
    Boolean
  );

  return (
    <div className={styles.layout}>
      <Suspense fallback={<div className={styles.sidebarPlaceholder} />}>
        <Sidebar />
      </Suspense>

      <div className={styles.content}>
        <h1 className="sr-only">RELIC_BASE Catalog</h1>
        <div className={styles.toolbar}>
          <span className={styles.count}>
            {filtered.length} listing{filtered.length !== 1 ? 's' : ''}
            {activeFilters.length > 0 && (
              <span className={styles.filterNote}> — filtered</span>
            )}
          </span>
          {activeFilters.length > 0 && (
            <Link href="/" className={styles.clearLink}>
              ✕ clear filters
            </Link>
          )}
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.colPlatform}>PLATFORM</th>
                <th className={styles.colTitle}>TITLE</th>
                <th className={styles.colCond}><abbr title="Condition">COND</abbr></th>
                <th className={styles.colRegion}>REGION</th>
                <th className={styles.colYear}>YEAR</th>
                <th className={styles.colPrice}>PRICE</th>
                <th className={styles.colAction} aria-label="Add to cart" />
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? (
                filtered.map((listing) => (
                  <ClickableRow key={listing.id} href={`/games/${listing.slug}`} className={styles.row}>
                    <td>
                      <PlatformTag platform={listing.platform} />
                    </td>
                    <td className={styles.titleCell}>
                      <Link href={`/games/${listing.slug}`} className={styles.titleLink} tabIndex={-1}>
                        {listing.title}
                      </Link>
                    </td>
                    <td>
                      <ConditionBadge condition={listing.condition} />
                    </td>
                    <td className={styles.metaCell}>{listing.region}</td>
                    <td className={styles.metaCell}>{listing.year}</td>
                    <td className={styles.priceCell}>
                      {formatPrice(listing.price, listing.currency)}
                    </td>
                    <td className={styles.actionCell}>
                      <AddToCartButton listing={listing} compact />
                    </td>
                  </ClickableRow>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className={styles.emptyRow}>
                    no listings match — <Link href="/">clear filters</Link>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
