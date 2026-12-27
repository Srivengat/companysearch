import { useMemo, useState } from 'react';
import AppHeader from './components/layout/AppHeader.jsx';
import PageShell from './components/layout/PageShell.jsx';
import AppFooter from './components/layout/AppFooter.jsx';
import SearchBar from './components/search/SearchBar.jsx';
import FilterBar from './components/search/FilterBar.jsx';
import ResultsSummary from './components/results/ResultsSummary.jsx';
import CompanyList from './components/results/CompanyList.jsx';
import LoadingSkeleton from './components/states/LoadingSkeleton.jsx';
import EmptyState from './components/states/EmptyState.jsx';
import ErrorState from './components/states/ErrorState.jsx';
import NoResultsState from './components/states/NoResultsState.jsx';
import Toast from './components/ui/Toast.jsx';
import { useCompanyDataset } from './hooks/useCompanyDataset.js';
import { useCompanySearch } from './hooks/useCompanySearch.js';
import { useCopyToClipboard } from './hooks/useCopyToClipboard.js';
import {
  computeCrossFilteredCounts,
  filterSearchResults,
  sortSearchResults,
} from './services/filterCompanies.js';

export default function App() {
  const { status, companies, facets, error, retry } = useCompanyDataset();
  const [query, setQuery] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortBy, setSortBy] = useState('relevance');

  const {
    results: searchResults,
    intent,
    intentLabel,
    hasQuery,
  } = useCompanySearch(companies, query);
  const { copy, copiedValue, toastMessage } = useCopyToClipboard();

  const crossCounts = useMemo(
    () =>
      computeCrossFilteredCounts({
        searchResults,
        stateFilter,
        statusFilter,
        baseFacets: facets,
      }),
    [searchResults, stateFilter, statusFilter, facets]
  );

  const visibleResults = useMemo(() => {
    const filtered = filterSearchResults({
      results: searchResults,
      stateFilter,
      statusFilter,
    });
    return sortSearchResults({ results: filtered, sortBy, hasQuery });
  }, [searchResults, stateFilter, statusFilter, sortBy, hasQuery]);

  const totalCount = status === 'ready' ? facets.total : null;
  const hasFilters = Boolean(stateFilter || statusFilter);

  function clearFilters() {
    setStateFilter('');
    setStatusFilter('');
  }

  function resetAll() {
    setQuery('');
    setStateFilter('');
    setStatusFilter('');
    setSortBy('relevance');
  }

  return (
    <>
      <AppHeader totalCount={totalCount} />
      <PageShell
        title="Indian Company Directory"
        subtitle="Look up registered companies by legal name, former name, or 21-character CIN with instant state and status filters."
      >
        <SearchBar
          value={query}
          onChange={setQuery}
          onClear={() => setQuery('')}
          intentLabel={intentLabel}
          disabled={status !== 'ready' || companies.length === 0}
          showSamples={companies.length > 0}
        />

        {status === 'ready' && companies.length > 0 && (
          <FilterBar
            statusOptions={crossCounts.statuses}
            allStatusCount={crossCounts.allStatusCount}
            stateOptions={crossCounts.states}
            stateFilter={stateFilter}
            statusFilter={statusFilter}
            sortBy={sortBy}
            hasQuery={hasQuery}
            onStateChange={setStateFilter}
            onStatusChange={setStatusFilter}
            onSortChange={setSortBy}
            onClearFilters={clearFilters}
          />
        )}

        {status === 'loading' && <LoadingSkeleton rows={5} />}

        {status === 'error' && <ErrorState message={error} onRetry={retry} />}

        {status === 'ready' && companies.length === 0 && (
          <EmptyState onReload={retry} />
        )}

        {status === 'ready' &&
          companies.length > 0 &&
          visibleResults.length > 0 && (
          <>
            <ResultsSummary
              results={visibleResults}
              totalCount={facets.total}
              query={query}
              hasFilters={hasFilters}
              onResetAll={resetAll}
            />
            <CompanyList
              key={`${query.trim().toLowerCase()}|${stateFilter}|${statusFilter}|${sortBy}`}
              results={visibleResults}
              query={query}
              copiedValue={copiedValue}
              onCopy={copy}
            />
          </>
        )}

        {status === 'ready' &&
          companies.length > 0 &&
          (hasQuery || hasFilters) &&
          visibleResults.length === 0 && (
            <NoResultsState
              query={query}
              intent={intent}
              stateFilter={stateFilter}
              statusFilter={statusFilter}
              unfilteredMatchCount={hasQuery ? searchResults.length : 0}
              onClearFilters={clearFilters}
              onClearSearch={() => setQuery('')}
              onResetAll={resetAll}
            />
          )}
      </PageShell>
      <AppFooter totalCount={totalCount} />
      <Toast message={toastMessage} />
    </>
  );
}
