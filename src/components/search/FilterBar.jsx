import { FiMapPin, FiSliders } from 'react-icons/fi';
import { SORT_OPTIONS } from '../../config/constants.js';
import StatusPills from './StatusPills.jsx';
import FilterSelect from './FilterSelect.jsx';
import ActiveFilterChips from './ActiveFilterChips.jsx';
import styles from './FilterBar.module.css';

export default function FilterBar({
  statusOptions,
  allStatusCount,
  stateOptions,
  stateFilter,
  statusFilter,
  sortBy,
  hasQuery,
  onStateChange,
  onStatusChange,
  onSortChange,
  onClearFilters,
  disabled = false,
}) {
  const stateSelectOptions = [
    { value: '', label: 'All states' },
    ...stateOptions.map(({ value, count }) => ({
      value,
      label: `${value} (${count})`,
    })),
  ];

  const sortSelectOptions = SORT_OPTIONS.filter(
    (opt) => opt.value !== 'relevance' || hasQuery
  );

  return (
    <div className={styles.container}>
      <div className={styles.row}>
        <StatusPills
          options={statusOptions}
          allCount={allStatusCount}
          selected={statusFilter}
          onSelect={onStatusChange}
          disabled={disabled}
        />

        <div className={styles.selects}>
          <FilterSelect
            id="state-filter"
            label="Filter by state"
            value={stateFilter}
            options={stateSelectOptions}
            onChange={onStateChange}
            icon={<FiMapPin size={14} />}
            disabled={disabled}
          />

          <FilterSelect
            id="sort-select"
            label="Sort companies"
            value={!hasQuery && sortBy === 'relevance' ? 'name_asc' : sortBy}
            options={sortSelectOptions}
            onChange={onSortChange}
            icon={<FiSliders size={14} />}
            disabled={disabled}
          />
        </div>
      </div>

      <ActiveFilterChips
        stateFilter={stateFilter}
        statusFilter={statusFilter}
        onClearState={() => onStateChange('')}
        onClearStatus={() => onStatusChange('')}
        onClearAll={onClearFilters}
      />
    </div>
  );
}
