'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import type { Platform, Condition, Region } from '@/types';
import styles from './Sidebar.module.css';

const PLATFORMS: Platform[] = ['SNES', 'GB', 'GBC', 'GBA', 'PS1', 'PS2'];
const CONDITIONS: Condition[] = ['NM', 'VG+', 'VG', 'G+', 'G', 'F'];
const REGIONS: Region[] = ['JPN', 'USA', 'EUR', 'PAL'];

export function Sidebar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activePlatform = searchParams.get('platform');
  const activeCondition = searchParams.get('condition');
  const activeRegion = searchParams.get('region');

  function toggle(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (params.get(key) === value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`/?${params.toString()}`);
  }

  const hasFilters = !!(activePlatform || activeCondition || activeRegion);

  return (
    <aside className={styles.sidebar}>
      <div className={styles.section}>
        <div className={styles.label}>PLATFORM</div>
        {PLATFORMS.map((p) => (
          <button
            key={p}
            type="button"
            className={`${styles.filterBtn} ${activePlatform === p ? styles.active : ''}`}
            onClick={() => toggle('platform', p)}
            aria-pressed={activePlatform === p}
          >
            <span className={styles.tick}>{activePlatform === p ? '▶' : ' '}</span>
            {p}
          </button>
        ))}
      </div>

      <div className={styles.section}>
        <div className={styles.label}>CONDITION</div>
        {CONDITIONS.map((c) => (
          <button
            key={c}
            type="button"
            className={`${styles.filterBtn} ${activeCondition === c ? styles.active : ''}`}
            onClick={() => toggle('condition', c)}
            aria-pressed={activeCondition === c}
          >
            <span className={styles.tick}>{activeCondition === c ? '▶' : ' '}</span>
            {c}
          </button>
        ))}
      </div>

      <div className={styles.section}>
        <div className={styles.label}>REGION</div>
        {REGIONS.map((r) => (
          <button
            key={r}
            type="button"
            className={`${styles.filterBtn} ${activeRegion === r ? styles.active : ''}`}
            onClick={() => toggle('region', r)}
            aria-pressed={activeRegion === r}
          >
            <span className={styles.tick}>{activeRegion === r ? '▶' : ' '}</span>
            {r}
          </button>
        ))}
      </div>

      {hasFilters && (
        <button
          type="button"
          className={styles.clearBtn}
          onClick={() => router.push('/')}
        >
          ✕ clear all
        </button>
      )}
    </aside>
  );
}
