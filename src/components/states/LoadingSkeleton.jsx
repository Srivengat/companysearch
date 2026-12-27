import styles from './LoadingSkeleton.module.css';

export default function LoadingSkeleton({ rows = 5 }) {
  return (
    <div
      className={styles.list}
      role="status"
      aria-live="polite"
      aria-label="Loading company directory"
    >
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className={styles.card} aria-hidden="true">
          <div className={styles.topRow}>
            <div className={`${styles.bar} ${styles.titleBar}`} />
            <div className={`${styles.bar} ${styles.badgeBar}`} />
          </div>
          <div className={styles.metaRow}>
            <div className={`${styles.bar} ${styles.cinBar}`} />
            <div className={`${styles.bar} ${styles.metaBar}`} />
            <div className={`${styles.bar} ${styles.metaBarShort}`} />
            <div className={`${styles.bar} ${styles.capitalBar}`} />
          </div>
        </div>
      ))}
    </div>
  );
}
