import { FiRotateCcw } from 'react-icons/fi';
import styles from './ResultsSummary.module.css';

function computeMatchBreakdown(results) {
  let oldNameCount = 0;
  let fuzzyCount = 0;

  for (const item of results) {
    if (
      item.matchType === 'old_name' ||
      item.matchType === 'fuzzy_old_name'
    ) {
      oldNameCount += 1;
    }
    if (
      item.matchType === 'fuzzy_name' ||
      item.matchType === 'fuzzy_old_name'
    ) {
      fuzzyCount += 1;
    }
  }

  return { oldNameCount, fuzzyCount };
}

export default function ResultsSummary({
  results,
  totalCount,
  query = '',
  hasFilters = false,
  onResetAll,
}) {
  const count = results.length;
  const trimmedQuery = String(query || '').trim();
  const hasQuery = Boolean(trimmedQuery);
  const isFiltered = hasQuery || hasFilters;

  const { oldNameCount, fuzzyCount } = hasQuery
    ? computeMatchBreakdown(results)
    : { oldNameCount: 0, fuzzyCount: 0 };

  const entityWord = count === 1 ? 'company' : 'companies';
  const notes = [];

  if (oldNameCount > 0) {
    notes.push(`${oldNameCount} via former name`);
  }
  if (fuzzyCount > 0) {
    notes.push(`${fuzzyCount} similar`);
  }

  return (
    <div className={styles.bar} role="status" aria-live="polite">
      <div className={styles.summary}>
        <p className={styles.countText}>
          Showing{' '}
          <strong className={styles.num}>
            {count.toLocaleString('en-IN')}
          </strong>
          {isFiltered ? (
            <>
              {' '}
              of{' '}
              <span className={styles.num}>
                {totalCount.toLocaleString('en-IN')}
              </span>{' '}
              {entityWord}
            </>
          ) : (
            <> {entityWord}</>
          )}
          {hasQuery && (
            <>
              {' '}
              for <span className={styles.query}>&ldquo;{trimmedQuery}&rdquo;</span>
            </>
          )}
        </p>

        {notes.length > 0 && (
          <span className={styles.breakdown}>incl. {notes.join(' · ')}</span>
        )}
      </div>

      {isFiltered && onResetAll && (
        <button
          type="button"
          className={styles.resetBtn}
          onClick={onResetAll}
        >
          <FiRotateCcw size={13} aria-hidden="true" />
          <span>Reset all</span>
        </button>
      )}
    </div>
  );
}
