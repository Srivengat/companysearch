import Fuse from 'fuse.js';
import { SEARCH_CONFIG } from '../config/constants.js';
import {
  normalizeIdentifier,
  normalizeSearchText,
} from './normalizeCompany.js';

export function detectQueryIntent(rawQuery) {
  const trimmed = String(rawQuery || '').trim();
  if (!trimmed) return 'browse';

  // Single token containing digits (e.g., CIN, partial CIN, or LLPIN)
  if (!/\s/.test(trimmed) && /\d/.test(trimmed)) {
    return 'identifier';
  }

  // LLPIN-style hyphenated code (e.g., AAA-1234)
  if (/^[a-z]{3}-\d+$/i.test(trimmed)) {
    return 'identifier';
  }

  return 'name';
}

export function getIntentLabel(intent) {
  if (intent === 'identifier') return 'CIN / LLP lookup';
  return null;
}

export function createSearchIndex(companies) {
  return new Fuse(companies, SEARCH_CONFIG.fuseOptions);
}

function compareResults(a, b) {
  if (a.tier !== b.tier) return a.tier - b.tier;
  if (a.score !== b.score) return a.score - b.score;
  return a.company.name.localeCompare(b.company.name);
}

function findMatchingOldName(company, normQuery) {
  const index = company.search.oldNames.findIndex((item) =>
    item.includes(normQuery)
  );
  return index === -1 ? '' : company.oldNames[index];
}

function searchByIdentifier(companies, rawQuery) {
  const idQuery = normalizeIdentifier(rawQuery);
  if (!idQuery) return [];

  const matches = [];

  for (const company of companies) {
    const id = company.search.identifier;
    if (id === idQuery) {
      matches.push({
        company,
        matchType: 'exact_identifier',
        matchedOldName: '',
        tier: 0,
        score: 0,
      });
    } else if (id.startsWith(idQuery)) {
      matches.push({
        company,
        matchType: 'identifier',
        matchedOldName: '',
        tier: 1,
        score: 0.05,
      });
    } else if (id.includes(idQuery)) {
      matches.push({
        company,
        matchType: 'identifier',
        matchedOldName: '',
        tier: 2,
        score: 0.1,
      });
    }
  }

  return matches.sort(compareResults);
}

function searchByName(companies, fuseIndex, normQuery) {
  const byId = new Map();

  for (const company of companies) {
    const name = company.search.name;
    const oldExactIndex = company.search.oldNames.findIndex(
      (old) => old === normQuery
    );

    if (name === normQuery) {
      byId.set(company.id, {
        company,
        matchType: 'exact_name',
        matchedOldName: '',
        tier: 0,
        score: 0,
      });
    } else if (name.startsWith(normQuery)) {
      byId.set(company.id, {
        company,
        matchType: 'name',
        matchedOldName: '',
        tier: 1,
        score: 0.05,
      });
    } else if (oldExactIndex !== -1) {
      byId.set(company.id, {
        company,
        matchType: 'old_name',
        matchedOldName: company.oldNames[oldExactIndex] || company.oldName,
        tier: 2,
        score: 0.08,
      });
    } else if (name.includes(normQuery)) {
      byId.set(company.id, {
        company,
        matchType: 'name',
        matchedOldName: '',
        tier: 3,
        score: 0.15,
      });
    } else {
      const matchedOldName = findMatchingOldName(company, normQuery);
      if (matchedOldName) {
        byId.set(company.id, {
          company,
          matchType: 'old_name',
          matchedOldName,
          tier: 4,
          score: 0.2,
        });
      }
    }
  }

  // Engage Fuse.js fuzzy search at 3+ chars to avoid 1-2 char noise
  if (fuseIndex && normQuery.length >= SEARCH_CONFIG.minFuzzyLength) {
    const fuzzyHits = fuseIndex.search(normQuery);

    for (const hit of fuzzyHits) {
      const company = hit.item;
      if (byId.has(company.id)) continue;

      const bestMatch = (hit.matches || [])[0];
      const isOldNameMatch = bestMatch?.key === 'search.oldNames';
      const oldNameIndex = isOldNameMatch ? bestMatch.refIndex : -1;
      const matchedOldName =
        isOldNameMatch && company.oldNames[oldNameIndex]
          ? company.oldNames[oldNameIndex]
          : isOldNameMatch
            ? company.oldName
            : '';

      byId.set(company.id, {
        company,
        matchType: isOldNameMatch ? 'fuzzy_old_name' : 'fuzzy_name',
        matchedOldName,
        tier: 5,
        score: hit.score ?? 1,
      });
    }
  }

  return Array.from(byId.values()).sort(compareResults);
}

export function searchCompanies({ companies, fuseIndex, query }) {
  const rawQuery = String(query || '').trim();

  if (!rawQuery) {
    return {
      intent: 'browse',
      intentLabel: null,
      results: companies.map((company) => ({
        company,
        matchType: 'none',
        matchedOldName: '',
        tier: 99,
        score: 0,
      })),
    };
  }

  const intent = detectQueryIntent(rawQuery);
  const intentLabel = getIntentLabel(intent);

  if (intent === 'identifier') {
    const idResults = searchByIdentifier(companies, rawQuery);
    if (idResults.length > 0) {
      return { intent, intentLabel, results: idResults };
    }

    // Fallback: handle company names containing digits (e.g., "3M", "7Eleven")
    const normQuery = normalizeSearchText(rawQuery);
    if (normQuery && /[a-z]/.test(normQuery) && !/^[lu]\d{5}/i.test(rawQuery)) {
      const nameFallback = searchByName(companies, fuseIndex, normQuery);
      return { intent: 'name', intentLabel: null, results: nameFallback };
    }

    return { intent, intentLabel, results: [] };
  }

  const normQuery = normalizeSearchText(rawQuery);
  if (!normQuery) {
    return { intent: 'browse', intentLabel: null, results: [] };
  }

  return {
    intent,
    intentLabel,
    results: searchByName(companies, fuseIndex, normQuery),
  };
}
