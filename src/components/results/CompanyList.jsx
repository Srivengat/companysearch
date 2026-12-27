import { useState } from 'react';
import CompanyCard from './CompanyCard.jsx';
import styles from './CompanyList.module.css';

const PAGE_SIZE = 30;

export default function CompanyList({
  results,
  query = '',
  copiedValue = '',
  onCopy,
}) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const visibleResults = results.slice(0, visibleCount);
  const remaining = results.length - visibleResults.length;

  return (
    <section className={styles.section} aria-label="Company search results">
      <div className={styles.list}>
        {visibleResults.map((result) => (
          <CompanyCard
            key={result.company.id}
            result={result}
            query={query}
            copiedValue={copiedValue}
            onCopy={onCopy}
          />
        ))}
      </div>

      {remaining > 0 && (
        <div className={styles.loadMoreWrap}>
          <button
            type="button"
            className={styles.loadMoreBtn}
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
          >
            Show {Math.min(PAGE_SIZE, remaining)} more ({remaining} remaining)
          </button>
        </div>
      )}
    </section>
  );
}
