import { FiChevronDown } from 'react-icons/fi';
import styles from './FilterSelect.module.css';

export default function FilterSelect({
  id,
  label,
  value,
  options,
  onChange,
  icon = null,
  disabled = false,
  className = '',
}) {
  return (
    <div className={`${styles.field} ${className}`}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      {icon && (
        <span className={styles.leadingIcon} aria-hidden="true">
          {icon}
        </span>
      )}
      <select
        id={id}
        className={`${styles.select} ${icon ? styles.withIcon : ''}`}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
      >
        {options.map((opt) => (
          <option key={opt.value || '__all__'} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <span className={styles.chevron} aria-hidden="true">
        <FiChevronDown size={15} />
      </span>
    </div>
  );
}
