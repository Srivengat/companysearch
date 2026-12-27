import Papa from 'papaparse';
import { DATASET_URL, REQUIRED_CSV_HEADERS } from '../config/constants.js';
import {
  buildDatasetFacets,
  normalizeCompany,
} from './normalizeCompany.js';

function stripBomAndTrim(header) {
  return String(header).replace(/^\uFEFF/, '').trim();
}

export async function loadCompaniesDataset({
  url = DATASET_URL,
  signal,
} = {}) {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(
      `Unable to load company dataset (HTTP ${response.status}).`
    );
  }

  const csvText = await response.text();
  const trimmedStart = csvText.trimStart().slice(0, 20).toLowerCase();

  // Guard against SPA hosts returning index.html with 200 OK for missing files
  if (trimmedStart.startsWith('<!doctype') || trimmedStart.startsWith('<html')) {
    throw new Error('Dataset endpoint returned HTML instead of CSV data.');
  }

  const parsed = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: 'greedy',
    dynamicTyping: false,
    transformHeader: stripBomAndTrim,
  });

  const fields = parsed.meta.fields || [];
  const missingHeaders = REQUIRED_CSV_HEADERS.filter(
    (header) => !fields.includes(header)
  );

  if (missingHeaders.length > 0) {
    throw new Error(
      `Dataset is missing required columns: ${missingHeaders.join(', ')}.`
    );
  }

  const seenIds = new Set();
  const companies = [];
  const warnings = parsed.errors.map((err) => ({
    row: err.row,
    message: err.message,
  }));

  parsed.data.forEach((rawRow, index) => {
    const normalized = normalizeCompany(rawRow, index);
    if (!normalized) {
      warnings.push({
        row: index,
        message: 'Skipped row missing company_number or name.',
      });
      return;
    }

    if (seenIds.has(normalized.id)) {
      warnings.push({
        row: index,
        message: `Skipped duplicate identifier ${normalized.companyNumber}.`,
      });
      return;
    }

    seenIds.add(normalized.id);
    companies.push(normalized);
  });

  const facets = buildDatasetFacets(companies);

  return {
    companies,
    facets,
    warnings,
  };
}
