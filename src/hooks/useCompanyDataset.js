import { useCallback, useEffect, useState } from 'react';
import { loadCompaniesDataset } from '../services/csvLoader.js';

const INITIAL_STATE = {
  status: 'loading',
  companies: [],
  facets: null,
  warnings: [],
  error: null,
};

export function useCompanyDataset() {
  const [state, setState] = useState(INITIAL_STATE);
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => {
    setState(INITIAL_STATE);
    setAttempt((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      try {
        const result = await loadCompaniesDataset({
          signal: controller.signal,
        });

        if (controller.signal.aborted) return;

        setState({
          status: 'ready',
          companies: result.companies,
          facets: result.facets,
          warnings: result.warnings,
          error: null,
        });
      } catch (err) {
        if (controller.signal.aborted || err.name === 'AbortError') return;

        setState({
          status: 'error',
          companies: [],
          facets: null,
          warnings: [],
          error: err.message || 'Failed to load company records.',
        });
      }
    }

    fetchData();

    return () => {
      controller.abort();
    };
  }, [attempt]);

  return { ...state, retry };
}
