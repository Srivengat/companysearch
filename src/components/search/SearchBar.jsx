import { useEffect, useRef } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import IconButton from '../ui/IconButton.jsx';
import styles from './SearchBar.module.css';

const SAMPLE_QUERIES = [
  { label: 'Bluepeak', value: 'Bluepeak', hint: 'Name' },
  { label: 'Everline Foods', value: 'Everline Foods', hint: 'Old name' },
  {
    label: 'U61825MH1991PTC101233',
    value: 'U61825MH1991PTC101233',
    hint: 'CIN',
  },
];

function isTypingTarget(target) {
  if (!target) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}

export default function SearchBar({
  value,
  onChange,
  onClear,
  intentLabel = null,
  disabled = false,
  showSamples = true,
  samples = SAMPLE_QUERIES,
}) {
  const inputRef = useRef(null);

  useEffect(() => {
    function handleGlobalKeyDown(event) {
      if (disabled) return;
      if (
        event.key === '/' &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !isTypingTarget(event.target)
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [disabled]);

  function handleKeyDown(event) {
    if (event.key === 'Escape' && value) {
      event.preventDefault();
      onClear();
    }
  }

  function handleSampleClick(sampleValue) {
    onChange(sampleValue);
    inputRef.current?.focus();
  }

  return (
    <div className={styles.wrapper}>
      <div role="search" className={styles.searchBox}>
        <label htmlFor="company-search-input" className="sr-only">
          Search by company name, former name, or CIN
        </label>

        <span className={styles.searchIcon} aria-hidden="true">
          <FiSearch size={18} />
        </span>

        <input
          ref={inputRef}
          id="company-search-input"
          type="search"
          className={styles.input}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search by company name, old name, or CIN (e.g., U61825MH1991PTC101233)"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          disabled={disabled}
        />

        <div className={styles.trailing}>
          {value && intentLabel && (
            <span className={styles.intentBadge}>{intentLabel}</span>
          )}

          {value ? (
            <IconButton
              icon={<FiX size={16} />}
              label="Clear search"
              onClick={() => {
                onClear();
                inputRef.current?.focus();
              }}
              size="sm"
            />
          ) : (
            <kbd className={styles.shortcut} title="Press / to search">
              /
            </kbd>
          )}
        </div>
      </div>

      {showSamples && !value && samples.length > 0 && (
        <div className={styles.samples} aria-label="Example searches">
          <span className={styles.samplesLabel}>Try:</span>
          {samples.map((sample) => (
            <button
              key={sample.value}
              type="button"
              className={styles.sampleChip}
              onClick={() => handleSampleClick(sample.value)}
              disabled={disabled}
            >
              <span className={styles.sampleHint}>{sample.hint}</span>
              <span
                className={
                  sample.hint === 'CIN' ? styles.sampleMono : styles.sampleText
                }
              >
                {sample.label}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
