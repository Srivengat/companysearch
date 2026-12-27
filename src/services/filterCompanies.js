export function filterSearchResults({ results, stateFilter, statusFilter }) {
  return results.filter(({ company }) => {
    if (stateFilter && company.state !== stateFilter) return false;
    if (statusFilter && company.status !== statusFilter) return false;
    return true;
  });
}

export function sortSearchResults({ results, sortBy, hasQuery }) {
  const effectiveSort =
    sortBy === 'relevance' && !hasQuery ? 'name_asc' : sortBy;

  if (effectiveSort === 'relevance') {
    // searchEngine already orders results deterministically by tier/score/name
    return results;
  }

  const sorted = [...results];

  sorted.sort((a, b) => {
    const ca = a.company;
    const cb = b.company;

    switch (effectiveSort) {
      case 'name_asc':
        return (
          ca.name.localeCompare(cb.name) ||
          ca.companyNumber.localeCompare(cb.companyNumber)
        );
      case 'name_desc':
        return (
          cb.name.localeCompare(ca.name) ||
          ca.companyNumber.localeCompare(cb.companyNumber)
        );
      case 'newest': {
        const ta = ca.incorporatedTimestamp ?? -Infinity;
        const tb = cb.incorporatedTimestamp ?? -Infinity;
        return tb - ta || ca.name.localeCompare(cb.name);
      }
      case 'oldest': {
        const ta = ca.incorporatedTimestamp ?? Infinity;
        const tb = cb.incorporatedTimestamp ?? Infinity;
        return ta - tb || ca.name.localeCompare(cb.name);
      }
      case 'capital_desc': {
        const pa = ca.paidUpCapitalInr ?? -Infinity;
        const pb = cb.paidUpCapitalInr ?? -Infinity;
        return pb - pa || ca.name.localeCompare(cb.name);
      }
      default:
        return 0;
    }
  });

  return sorted;
}

export function computeCrossFilteredCounts({
  searchResults,
  stateFilter,
  statusFilter,
  baseFacets,
}) {
  const statusMap = new Map();
  let allStatusCount = 0;

  for (const { company } of searchResults) {
    if (stateFilter && company.state !== stateFilter) continue;
    allStatusCount += 1;
    if (company.status) {
      statusMap.set(company.status, (statusMap.get(company.status) || 0) + 1);
    }
  }

  const stateMap = new Map();
  for (const { company } of searchResults) {
    if (statusFilter && company.status !== statusFilter) continue;
    if (company.state) {
      stateMap.set(company.state, (stateMap.get(company.state) || 0) + 1);
    }
  }

  const statuses = (baseFacets?.statuses || []).map(({ value }) => ({
    value,
    count: statusMap.get(value) || 0,
  }));

  const states = (baseFacets?.states || []).map(({ value }) => ({
    value,
    count: stateMap.get(value) || 0,
  }));

  return {
    allStatusCount,
    statuses,
    states,
  };
}
