import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { getListings } from '@/data/listings';
import { PlatformTag } from '@/components/PlatformTag';
import { ConditionBadge } from '@/components/ConditionBadge';
import { AddToCartButton } from '@/components/AddToCartButton';
import { ClickableRow } from '@/components/ClickableRow';
import { formatPrice } from '@/utils/format';
import styles from './page.module.css';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const allListings = await getListings();
  return allListings.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const allListings = await getListings();
  const listing = allListings.find((l) => l.slug === slug);
  if (!listing) return {};
  return {
    title: `${listing.title} [${listing.platform}] — RELIC_BASE`,
    description: `${listing.condition} condition. ${listing.region} ${listing.year}. ${formatPrice(listing.price, listing.currency)}.`,
  };
}

export default async function GamePage({ params }: Props) {
  const { slug } = await params;
  const allListings = await getListings();
  const listing = allListings.find((l) => l.slug === slug);
  if (!listing) notFound();

  const related = allListings
    .filter((l) => l.platform === listing.platform && l.id !== listing.id)
    .slice(0, 5);

  return (
    <div className={styles.page}>
      {/* Breadcrumb */}
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/">catalog</Link>
        <span aria-hidden>›</span>
        <span>{listing.platform}</span>
        <span aria-hidden>›</span>
        <span>{listing.title}</span>
      </nav>

      {/* Cover image */}
      {listing.coverImage && (
        <div className={styles.coverWrap}>
          <Image
            src={listing.coverImage}
            alt={`${listing.title} — ${listing.platform} ${listing.year}`}
            fill
            sizes="(max-width: 640px) 100vw, 960px"
            className={styles.coverImage}
            priority
          />
          <div className={styles.coverOverlay} />
          {listing.genres && listing.genres.length > 0 && (
            <div className={styles.coverGenres}>
              {listing.genres.slice(0, 3).join(' · ')}
            </div>
          )}
        </div>
      )}

      {/* Hero block */}
      <div className={styles.hero}>
        <div className={styles.heroMeta}>
          <PlatformTag platform={listing.platform} />
          <span className={styles.regionYear}>
            {listing.region} · {listing.year}
          </span>
        </div>
        <h1 className={styles.title}>{listing.title}</h1>
        <div className={styles.conditionRow}>
          <ConditionBadge condition={listing.condition} />
          <span className={styles.conditionNote}>{listing.conditionNote}</span>
        </div>
      </div>

      {/* Price + action */}
      <div className={styles.purchaseBar}>
        <div className={styles.price}>
          {formatPrice(listing.price, listing.currency)}
        </div>
        <div className={styles.ctaWrap}>
          <AddToCartButton listing={listing} />
        </div>
        {!listing.inStock && (
          <span className={styles.soldOut}>SOLD</span>
        )}
      </div>

      {/* Spec table */}
      <section className={styles.specsSection}>
        <div className={styles.sectionLabel}>TECHNICAL</div>
        <table className={styles.specTable}>
          <tbody>
            <tr>
              <th scope="row">Platform</th>
              <td>{listing.platform}</td>
            </tr>
            <tr>
              <th scope="row">Region</th>
              <td>{listing.region}</td>
            </tr>
            <tr>
              <th scope="row">Year</th>
              <td>{listing.year}</td>
            </tr>
            <tr>
              <th scope="row">Condition</th>
              <td><ConditionBadge condition={listing.condition} /></td>
            </tr>
            {listing.saveType && (
              <tr>
                <th scope="row">Save type</th>
                <td>{listing.saveType}</td>
              </tr>
            )}
            {listing.language && listing.language.length > 0 && (
              <tr>
                <th scope="row">Language</th>
                <td>{listing.language.join(', ')}</td>
              </tr>
            )}
            {listing.genres && listing.genres.length > 0 && (
              <tr>
                <th scope="row">Genre</th>
                <td>{listing.genres.join(', ')}</td>
              </tr>
            )}
            {listing.serialNumber && (
              <tr>
                <th scope="row">Serial</th>
                <td>{listing.serialNumber}</td>
              </tr>
            )}
            {listing.compatibility && (
              <tr>
                <th scope="row">Compatibility</th>
                <td>{listing.compatibility}</td>
              </tr>
            )}
            <tr>
              <th scope="row">Status</th>
              <td className={listing.inStock ? styles.inStock : styles.soldText}>
                {listing.inStock ? 'In stock' : 'Sold'}
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Related listings */}
      {related.length > 0 && (
        <section className={styles.relatedSection}>
          <div className={styles.sectionLabel}>MORE [{listing.platform}]</div>
          <table className={styles.relatedTable}>
            <tbody>
              {related.map((r) => (
                <ClickableRow key={r.id} href={`/games/${r.slug}`} className={styles.relatedRow}>
                  <td className={styles.relatedTitle}>
                    <Link href={`/games/${r.slug}`} tabIndex={-1}>{r.title}</Link>
                  </td>
                  <td><ConditionBadge condition={r.condition} /></td>
                  <td className={styles.relatedMeta}>{r.region}</td>
                  <td className={styles.relatedMeta}>{r.year}</td>
                  <td className={styles.relatedPrice}>
                    {formatPrice(r.price, r.currency)}
                  </td>
                </ClickableRow>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
