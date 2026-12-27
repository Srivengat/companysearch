import { useState } from 'react';
import AppHeader from './components/layout/AppHeader.jsx';
import PageShell from './components/layout/PageShell.jsx';
import AppFooter from './components/layout/AppFooter.jsx';
import SearchBar from './components/search/SearchBar.jsx';
import CompanyList from './components/results/CompanyList.jsx';
import Toast from './components/ui/Toast.jsx';
import { useCompanyDataset } from './hooks/useCompanyDataset.js';
import { useCompanySearch } from './hooks/useCompanySearch.js';
import { useCopyToClipboard } from './hooks/useCopyToClipboard.js';

export default function App() {
  const { status, companies, facets, error, retry } = useCompanyDataset();
  const [query, setQuery] = useState('');
  const { results, intentLabel, hasQuery } = useCompanySearch(companies, query);
  const { copy, copiedValue, toastMessage } = useCopyToClipboard();
  const totalCount = status === 'ready' ? facets.total : null;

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
          disabled={status !== 'ready'}
        />

        {status === 'loading' && <p>Loading company dataset…</p>}

        {status === 'error' && (
          <div role="alert">
            <p>{error}</p>
            <button type="button" onClick={retry}>
              Retry
            </button>
          </div>
        )}

        {status === 'ready' && results.length > 0 && (
          <CompanyList
            key={query.trim().toLowerCase()}
            results={results}
            query={query}
            copiedValue={copiedValue}
            onCopy={copy}
          />
        )}

        {status === 'ready' && hasQuery && results.length === 0 && (
          <p>No companies matched "{query.trim()}".</p>
        )}
      </PageShell>
      <AppFooter totalCount={totalCount} />
      <Toast message={toastMessage} />
    </>
  );
}
