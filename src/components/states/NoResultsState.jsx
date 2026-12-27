import { FiFilter, FiHash, FiRotateCcw, FiSearch } from 'react-icons/fi';
import StatePanel from './StatePanel.jsx';
import panelStyles from './StatePanel.module.css';

function describeActiveFilters(stateFilter, statusFilter) {
  const parts = [];
  if (statusFilter) parts.push(`Status: ${statusFilter}`);
  if (stateFilter) parts.push(`State: ${stateFilter}`);
  return parts.join(', ');
}

export default function NoResultsState({
  query = '',
  intent = 'name',
  stateFilter = '',
  statusFilter = '',
  unfilteredMatchCount = 0,
  onClearFilters,
  onClearSearch,
  onResetAll,
}) {
  const trimmedQuery = String(query || '').trim();
  const hasQuery = Boolean(trimmedQuery);
  const hasFilters = Boolean(stateFilter || statusFilter);
  const filterSummary = describeActiveFilters(stateFilter, statusFilter);

  // Case 1: Both query and filters active
  if (hasQuery && hasFilters) {
    const entityWord = unfilteredMatchCount === 1 ? 'company' : 'companies';
    return (
      <StatePanel
        icon={<FiFilter size={22} />}
        title="No matching companies with active filters"
        description={
          unfilteredMatchCount > 0
            ? `Found ${unfilteredMatchCount.toLocaleString('en-IN')} ${entityWord} matching “${trimmedQuery}” outside your active filter (${filterSummary}).`
            : `No companies match “${trimmedQuery}” with ${filterSummary}.`
        }
        actions={
          <>
            <button
              type="button"
              className={panelStyles.primaryBtn}
              onClick={onClearFilters}
            >
              <FiFilter size={14} aria-hidden="true" />
              <span>
                Clear filters
                {unfilteredMatchCount > 0
                  ? ` (show ${unfilteredMatchCount})`
                  : ' (keep search)'}
              </span>
            </button>
            <button
              type="button"
              className={panelStyles.secondaryBtn}
              onClick={onResetAll}
            >
              <FiRotateCcw size={14} aria-hidden="true" />
              <span>Reset all</span>
            </button>
          </>
        }
      />
    );
  }

  // Case 2: Filter-only zero match
  if (!hasQuery && hasFilters) {
    return (
      <StatePanel
        icon={<FiFilter size={22} />}
        title="No companies match these filters"
        description={`No records were found for ${filterSummary}.`}
        actions={
          <button
            type="button"
            className={panelStyles.primaryBtn}
            onClick={onClearFilters}
          >
            <FiRotateCcw size={14} aria-hidden="true" />
            <span>Clear filters</span>
          </button>
        }
      />
    );
  }

  // Case 3: Exact/prefix identifier (CIN/LLPIN) lookup miss
  if (intent === 'identifier') {
    return (
      <StatePanel
        icon={<FiHash size={22} />}
        title={`No match for identifier “${trimmedQuery}”`}
        description="Identifier lookups use strict exact and prefix matching so mistyped characters never return the wrong legal entity."
        tips={[
          'Verify all 21 characters of the CIN (state code, year, and sequence digits).',
          'Try entering only the starting prefix (e.g., U61825) to narrow matches.',
          'Search by the current legal name or former name instead.',
        ]}
        actions={
          <button
            type="button"
            className={panelStyles.secondaryBtn}
            onClick={onClearSearch}
          >
            <FiRotateCcw size={14} aria-hidden="true" />
            <span>Clear search</span>
          </button>
        }
      />
    );
  }

  // Case 4: General name / former-name / fuzzy lookup miss
  return (
    <StatePanel
      icon={<FiSearch size={22} />}
      title={`No companies found for “${trimmedQuery}”`}
      description="We searched current legal names and former names, including close spelling variations."
      tips={[
        'Check spelling or try searching with a shorter keyword (e.g., “Bluepeak”).',
        'Try removing extra suffixes such as “Private Limited” or “India”.',
        'Try searching by a former name or exact 21-character CIN.',
      ]}
      actions={
        <button
          type="button"
          className={panelStyles.secondaryBtn}
          onClick={onClearSearch}
        >
          <FiRotateCcw size={14} aria-hidden="true" />
          <span>Clear search</span>
        </button>
      }
    />
  );
}
