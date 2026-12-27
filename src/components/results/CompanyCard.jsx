import {
  FiCalendar,
  FiClock,
  FiCopy,
  FiCheck,
  FiMapPin,
} from 'react-icons/fi';
import {
  formatExactRupees,
  formatIncorporatedDate,
  formatIndianCapital,
  getMatchBadgeLabel,
} from '../../utils/formatters.js';
import HighlightedText from '../ui/HighlightedText.jsx';
import IdentifierTag from '../ui/IdentifierTag.jsx';
import StatusBadge from '../ui/StatusBadge.jsx';
import styles from './CompanyCard.module.css';

export default function CompanyCard({
  result,
  query = '',
  copiedValue = '',
  onCopy,
}) {
  const { company, matchType, matchedOldName } = result;
  const matchBadge = getMatchBadgeLabel(matchType);
  const isOldNameMatch =
    matchType === 'old_name' || matchType === 'fuzzy_old_name';
  const nameCopied = copiedValue === company.name;
  const cinCopied = copiedValue === company.companyNumber;

  const displayOldName = matchedOldName || company.oldName;

  return (
    <article className={styles.card}>
      <div className={styles.topRow}>
        <div className={styles.titleGroup}>
          <div className={styles.nameRow}>
            <h2 className={styles.name}>
              <HighlightedText text={company.name} query={query} />
            </h2>
            <button
              type="button"
              className={`${styles.copyNameBtn} ${nameCopied ? styles.copied : ''}`}
              onClick={() => onCopy?.(company.name, 'Company name')}
              aria-label={`Copy company name ${company.name}`}
              title={nameCopied ? 'Copied' : 'Copy legal name'}
            >
              {nameCopied ? <FiCheck size={14} /> : <FiCopy size={14} />}
            </button>
          </div>

          {matchBadge && (
            <span
              className={`${styles.matchBadge} ${isOldNameMatch ? styles.matchOldName : ''}`}
            >
              {matchBadge}
            </span>
          )}
        </div>

        <div className={styles.statusWrap}>
          <StatusBadge status={company.status} />
        </div>
      </div>

      {displayOldName && (
        <div
          className={`${styles.oldNameRow} ${isOldNameMatch ? styles.oldNameHighlighted : ''}`}
        >
          <FiClock size={13} className={styles.oldNameIcon} aria-hidden="true" />
          <span className={styles.oldNameLabel}>Formerly:</span>
          <span className={styles.oldNameText}>
            <HighlightedText text={displayOldName} query={query} />
          </span>
        </div>
      )}

      <div className={styles.metaRow}>
        <IdentifierTag
          value={company.companyNumber}
          query={query}
          copied={cinCopied}
          onCopy={onCopy}
        />

        <span className={styles.metaItem}>
          <FiMapPin size={13} className={styles.metaIcon} aria-hidden="true" />
          <span>{company.state || '—'}</span>
        </span>

        <span className={styles.metaItem}>
          <FiCalendar
            size={13}
            className={styles.metaIcon}
            aria-hidden="true"
          />
          <span>{formatIncorporatedDate(company.incorporated)}</span>
        </span>

        <span
          className={styles.capital}
          title={`Paid-up capital: ${formatExactRupees(company.paidUpCapitalInr)}`}
        >
          <span className={styles.capitalLabel}>Paid-up capital</span>
          <span className={styles.capitalValue}>
            {formatIndianCapital(company.paidUpCapitalInr)}
          </span>
        </span>
      </div>
    </article>
  );
}
