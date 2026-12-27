import { FiX } from 'react-icons/fi';
import styles from './ActiveFilterChips.module.css';

export default function ActiveFilterChips({
  stateFilter,
  statusFilter,
  onClearState,
  onClearStatus,
  onClearAll,
}) {
  if (!stateFilter && !statusFilter) return null;

  return (
    <div className={styles.bar} aria-label="Active filters">
      <span className={styles.label}>Active filters:</span>

      {statusFilter && (
        <button
          type="button"
          className={styles.chip}
          onClick={onClearStatus}
          aria-label={`Remove status filter ${statusFilter}`}
        >
          <span className={styles.chipKey}>Status:</span>
          <span>{statusFilter}</span>
          <FiX size={13} aria-hidden="true" />
        </button>
      )}

      {stateFilter && (
        <button
          type="button"
          className={styles.chip}
          onClick={onClearState}
          aria-label={`Remove state filter ${stateFilter}`}
        >
          <span className={styles.chipKey}>State:</span>
          <span>{stateFilter}</span>
          <FiX size={13} aria-hidden="true" />
        </button>
      )}

      <button type="button" className={styles.clearAll} onClick={onClearAll}>
        Clear filters
      </button>
    </div>
  );
}
