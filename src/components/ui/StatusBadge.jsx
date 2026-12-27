import { getStatusVariant } from '../../utils/formatters.js';
import styles from './StatusBadge.module.css';

export default function StatusBadge({ status }) {
  const label = status || 'Unknown';
  const variant = getStatusVariant(label);

  return (
    <span className={`${styles.badge} ${styles[variant]}`}>
      <span className={styles.dot} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
