import { EMPTY_SENTINELS, STATUS_ORDER } from '../config/constants.js';

export function cleanText(value) {
  if (value === null || value === undefined) return '';
  const collapsed = String(value).replace(/\s+/g, ' ').trim();
  if (EMPTY_SENTINELS.has(collapsed.toLowerCase())) return '';
  return collapsed;
}

export function normalizeSearchText(value) {
  return cleanText(value)
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\bpvt\b/g, 'private')
    .replace(/\bltd\b/g, 'limited')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeIdentifier(value) {
  return cleanText(value).toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function parseOldNames(rawOldName) {
  const cleaned = cleanText(rawOldName);
  if (!cleaned) return [];

  // Supports both single values (current CSV) and delimited chains (future CSVs)
  return cleaned
    .split(/[;|]+/)
    .map((part) => cleanText(part))
    .filter(Boolean);
}

function parseCapital(rawCapital) {
  const cleaned = cleanText(rawCapital).replace(/,/g, '');
  if (!cleaned) return null;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}

function parseTimestamp(rawDate) {
  const cleaned = cleanText(rawDate);
  if (!cleaned) return null;
  const timestamp = Date.parse(cleaned);
  return Number.isFinite(timestamp) ? timestamp : null;
}

export function normalizeCompany(rawRow, index) {
  const companyNumber = cleanText(rawRow.company_number);
  const name = cleanText(rawRow.name);

  if (!companyNumber || !name) {
    return null;
  }

  const oldNames = parseOldNames(rawRow.old_name);
  const oldName = oldNames.join('; ');
  const state = cleanText(rawRow.state);
  const status = cleanText(rawRow.status);
  const incorporated = cleanText(rawRow.incorporated);
  const identifier = normalizeIdentifier(companyNumber);

  return {
    id: identifier || `row-${index}`,
    companyNumber,
    name,
    oldName,
    oldNames,
    state,
    status,
    incorporated,
    incorporatedTimestamp: parseTimestamp(incorporated),
    paidUpCapitalInr: parseCapital(rawRow.paid_up_capital_inr),
    // Pre-computed search fields prevent repeated string normalization per keystroke
    search: {
      name: normalizeSearchText(name),
      oldNames: oldNames.map(normalizeSearchText).filter(Boolean),
      identifier,
    },
  };
}

export function buildDatasetFacets(companies) {
  const stateCounts = new Map();
  const statusCounts = new Map();
  const nameCounts = new Map();
  let oldNameCount = 0;

  for (const company of companies) {
    if (company.state) {
      stateCounts.set(company.state, (stateCounts.get(company.state) || 0) + 1);
    }
    if (company.status) {
      statusCounts.set(
        company.status,
        (statusCounts.get(company.status) || 0) + 1
      );
    }
    if (company.oldNames.length > 0) {
      oldNameCount += 1;
    }
    if (company.search.name) {
      nameCounts.set(
        company.search.name,
        (nameCounts.get(company.search.name) || 0) + 1
      );
    }
  }

  const states = Array.from(stateCounts.entries())
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => a.value.localeCompare(b.value));

  const statuses = Array.from(statusCounts.entries())
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => {
      const aIndex = STATUS_ORDER.indexOf(a.value);
      const bIndex = STATUS_ORDER.indexOf(b.value);
      if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
      if (aIndex !== -1) return -1;
      if (bIndex !== -1) return 1;
      return a.value.localeCompare(b.value);
    });

  let sharedNameCompanies = 0;
  for (const company of companies) {
    if ((nameCounts.get(company.search.name) || 0) > 1) {
      sharedNameCompanies += 1;
    }
  }

  return {
    total: companies.length,
    states,
    statuses,
    oldNameCount,
    sharedNameCompanies,
  };
}
