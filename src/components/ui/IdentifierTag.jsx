import { FiCheck, FiCopy } from 'react-icons/fi';
import HighlightedText from './HighlightedText.jsx';
import styles from './IdentifierTag.module.css';

export default function IdentifierTag({
  value,
  query = '',
  copied = false,
  onCopy,
}) {
  return (
    <span className={styles.tag}>
      <span className={styles.prefix}>CIN</span>
      <span className={styles.code}>
        <HighlightedText text={value} query={query} />
      </span>
      <button
        type="button"
        className={`${styles.copyBtn} ${copied ? styles.copied : ''}`}
        onClick={() => onCopy?.(value, 'CIN')}
        aria-label={copied ? `Copied CIN ${value}` : `Copy CIN ${value}`}
        title={copied ? 'Copied' : 'Copy CIN'}
      >
        {copied ? <FiCheck size={13} /> : <FiCopy size={13} />}
      </button>
    </span>
  );
}
