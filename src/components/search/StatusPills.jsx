import { getStatusVariant } from '../../utils/formatters.js';
import styles from './StatusPills.module.css';

export default function StatusPills({
  options,
  allCount,
  selected,
  onSelect,
  disabled = false,
}) {
  return (
    <div
      className={styles.group}
      role="group"
      aria-label="Filter by company status"
    >
      <button
        type="button"
        className={`${styles.pill} ${!selected ? styles.selected : ''}`}
        aria-pressed={!selected}
        onClick={() => onSelect('')}
        disabled={disabled}
      >
        <span>All</span>
        <span className={styles.count}>{allCount}</span>
      </button>

      {options.map(({ value, count }) => {
        const isActive = selected === value;
        const variant = getStatusVariant(value);

        return (
          <button
            key={value}
            type="button"
            className={`${styles.pill} ${isActive ? styles.selected : ''} ${
              count === 0 && !isActive ? styles.zero : ''
            }`}
            aria-pressed={isActive}
            onClick={() => onSelect(isActive ? '' : value)}
            disabled={disabled}
          >
            <span
              className={`${styles.dot} ${styles[variant]}`}
              aria-hidden="true"
            />
            <span>{value}</span>
            <span className={styles.count}>{count}</span>
          </button>
        );
      })}
    </div>
  );
}
