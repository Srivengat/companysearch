import styles from './AppFooter.module.css';

export default function AppFooter({ totalCount = null }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.note}>
          Reference directory for compliance and due diligence. Always verify
          official filings with the Ministry of Corporate Affairs (MCA).
        </p>
        {typeof totalCount === 'number' && (
          <p className={styles.meta}>
            Snapshot: {totalCount.toLocaleString('en-IN')} records
          </p>
        )}
      </div>
    </footer>
  );
}
