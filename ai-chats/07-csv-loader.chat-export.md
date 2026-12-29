# FileSure Company Search — 07 — Feature 5: Import and Parse CSV

---

## User #8 — *28 Dec 2026, 12:11:27 am IST*

proceed

---

## Assistant #11 — *28 Dec 2026, 12:12:23 am IST*

<details>
<summary>Actions taken (8)</summary>

- write_file: `src\config\constants.js`
- write_file: `src\services\normalizeCompany.js`
- write_file: `src\services\csvLoader.js`
- write_file: `src\hooks\useCompanyDataset.js`
- write_file: `src\App.jsx`
- run_command: Build app and verify CSV normalization
- edit_file: `src\config\constants.js`
- run_command: Verify build and CSV normalization output

</details>

### Feature 5 Complete: Import and Parse CSV

CSV loading, validation, normalization, and facet extraction are implemented as pure JavaScript modules wired into the app via `useCompanyDataset`.

**Verified against [companies.csv](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/public/data/companies.csv)**
- `parseErrors`: `0`
- `total`: `600` normalized unique companies (zero dropped rows)
- `states`: `10`
- `statuses` (in canonical order): `Active` (`339`), `Amalgamated` (`91`), `Under Liquidation` (`85`), `Strike Off` (`85`)
- `oldNameCount`: `90` (15%)
- `sharedNameCompanies`: **`321`** (53.5% of rows share a name with at least one other entity—reinforcing why CIN + State + Incorporated + Capital must always stay visible!)

**Files created / updated**
- [constants.js](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/config/constants.js) — single source for `DATASET_URL` (safe under Vite sub-paths and plain Node), `REQUIRED_CSV_HEADERS`, `EMPTY_SENTINELS`, and canonical `STATUS_ORDER`
- [normalizeCompany.js](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/services/normalizeCompany.js) — cleans whitespace/sentinels, splits multi-value old names (`;` / `|`), parses numeric capital and incorporation timestamps, pre-computes normalized search fields once, and builds sorted `facets` with counts
- [csvLoader.js](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/services/csvLoader.js) — `fetch` + `AbortSignal`, HTML-fallback guard, PapaParse (`header: true`, `skipEmptyLines: 'greedy'`, UTF-8 BOM stripping), required-column validation, duplicate-ID guard, and structured warning collection
- [useCompanyDataset.js](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/hooks/useCompanyDataset.js) — manages `loading | ready | error` lifecycle with `AbortController` cleanup and `retry()`
- [App.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/App.jsx) — wires live `totalCount` into `<AppHeader>` and `<AppFooter>` with a temporary dataset readout until Features 6–12 render the full UI

*Production build verified:* `vite build` passed in 740ms (JS 78.34 kB gzipped).

---

### Engineering Notes

**Why this approach was chosen**
- **Pre-compute search fields once at ingestion:** Normalizing punctuation, `&` → `and`, casing, and CIN formatting a single time means every keystroke in Feature 7 runs zero redundant string transformations.
- **Explicit schema validation + HTML fallback guard:** If a static host misroutes `/data/companies.csv` and returns `index.html` with `200 OK` (a classic SPA bug), we catch it immediately with a clear error instead of silently rendering broken rows.
- **`AbortController` inside `useCompanyDataset`:** Prevents React 19 `<StrictMode>` double-mounts or unmounts from triggering stale state updates.
- **Fixed `import.meta.env?.BASE_URL ?? '/'`:** Caught during our Node smoke check so pure modules can also run directly inside Node/Vitest without Vite globals.

**Possible alternatives**
- **`Papa.parse(url, { download: true })`:** Convenient shortcut, but gives weaker HTTP error messages, harder cancellation with `AbortController`, and no HTML-fallback guard.
- **`dynamicTyping: true` in PapaParse:** Convenient for numbers, but risks mangling numeric-looking codes or leading zeros; explicitly parsing `paid_up_capital_inr` keeps full control over types.
- **Web Worker (`worker: true`):** Worthwhile at 50,000+ rows; overkill for a 61 KB / 600-row CSV that parses in a few milliseconds.

**Best practices followed**
- UTF-8 BOM stripping (`^\uFEFF`) prevents silent Excel-export header bugs.
- Sentinel values (`NA`, `N/A`, `-`, `NULL`, `none`) cleaned consistently so blank old names never pollute search or UI.
- `skipEmptyLines: 'greedy'` prevents trailing blank lines from creating phantom empty records.
- Duplicate `company_number` protection logs a warning instead of creating colliding React keys.
- All raw CSV display values are preserved untouched alongside search-only normalized copies.

**Potential improvements**
- Surface a subtle non-blocking banner if `warnings.length > 0` in future CSV uploads (zero warnings on the current file).
- Add unit tests in Vitest covering BOM headers, sentinel values, missing required columns, malformed rows, and duplicate CINs.
- Support optional **live API adapter** behind the same `{ companies, facets, warnings }` return contract if `filesure.in` moves to server-side pagination/search.

---

Ready to proceed to **Feature 6: Search bar** (`SearchBar.jsx`, `SearchBar.module.css`, `/` keyboard focus shortcut, `Escape` to clear, clear button, `16px` mobile-safe input, detected intent indicator, and clickable sample-search chips using real dataset examples)?
