const BASE_URL = import.meta.env?.BASE_URL ?? '/';
export const DATASET_URL = `${BASE_URL}data/companies.csv`;

export const REQUIRED_CSV_HEADERS = [
  'company_number',
  'name',
  'state',
  'status',
];

export const EMPTY_SENTINELS = new Set([
  '',
  '-',
  '--',
  'n/a',
  'na',
  'null',
  'none',
  'nil',
]);

export const STATUS_ORDER = [
  'Active',
  'Amalgamated',
  'Under Liquidation',
  'Strike Off',
];

export const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'name_asc', label: 'Name (A–Z)' },
  { value: 'name_desc', label: 'Name (Z–A)' },
  { value: 'newest', label: 'Newest incorporated' },
  { value: 'oldest', label: 'Oldest incorporated' },
  { value: 'capital_desc', label: 'Highest capital' },
];

export const SEARCH_CONFIG = {
  minFuzzyLength: 3,
  fuseOptions: {
    includeScore: true,
    includeMatches: true,
    ignoreLocation: true,
    threshold: 0.3,
    minMatchCharLength: 2,
    keys: [
      { name: 'search.name', weight: 0.6 },
      { name: 'search.oldNames', weight: 0.4 },
    ],
  },
};
