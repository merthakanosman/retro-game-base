import type { Platform } from '@/types';
import styles from './PlatformTag.module.css';

export function PlatformTag({ platform }: { platform: Platform }) {
  return <span className={styles.tag}>{platform}</span>;
}
