import { useDeferredValue, useMemo } from 'react';
import {
  createSearchIndex,
  searchCompanies,
} from '../services/searchEngine.js';

export function useCompanySearch(companies, query) {
  const deferredQuery = useDeferredValue(query);

  // Build Fuse index once per dataset load instead of on every keystroke
  const fuseIndex = useMemo(() => {
    if (!companies || companies.length === 0) return null;
    return createSearchIndex(companies);
  }, [companies]);

  const searchOutput = useMemo(
    () =>
      searchCompanies({
        companies,
        fuseIndex,
        query: deferredQuery,
      }),
    [companies, fuseIndex, deferredQuery]
  );

  return {
    ...searchOutput,
    hasQuery: Boolean(String(query || '').trim()),
    isStale: query !== deferredQuery,
  };
}
