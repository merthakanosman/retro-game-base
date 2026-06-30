import type { Condition } from '@/types';
import styles from './ConditionBadge.module.css';

const GRADE_CLASS: Record<Condition, string> = {
  'NM':  'nm',
  'VG+': 'vgplus',
  'VG':  'vg',
  'G+':  'gplus',
  'G':   'g',
  'F':   'fair',
};

export function ConditionBadge({ condition }: { condition: Condition }) {
  return (
    <span className={`${styles.badge} ${styles[GRADE_CLASS[condition]]}`}>
      {condition}
    </span>
  );
}
