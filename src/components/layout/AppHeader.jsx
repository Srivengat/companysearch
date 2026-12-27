import { FiShield } from 'react-icons/fi';
import styles from './AppHeader.module.css';

export default function AppHeader({ totalCount = null }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logoMark} aria-hidden="true">
            <FiShield size={18} />
          </span>
          <span className={styles.brandName}>FileSure</span>
          <span className={styles.divider} aria-hidden="true" />
          <span className={styles.product}>Company Search</span>
        </div>

        {typeof totalCount === 'number' && (
          <div className={styles.meta} aria-label={`${totalCount} indexed companies`}>
            <span className={styles.dot} aria-hidden="true" />
            <span>{totalCount.toLocaleString('en-IN')} companies indexed</span>
          </div>
        )}
      </div>
    </header>
  );
}
