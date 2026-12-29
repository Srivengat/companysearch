# FileSure Company Search — 09 — Feature 7: Fuse.js Hybrid Search Engine

---

## User #10 — *28 Dec 2026, 12:14:11 am IST*

proceed

---

## Assistant #13 — *28 Dec 2026, 12:15:32 am IST*

<details>
<summary>Actions taken (9)</summary>

- edit_file: `src\config\constants.js`
- edit_file: `src\services\normalizeCompany.js`
- write_file: `src\services\searchEngine.js`
- write_file: `src\hooks\useCompanySearch.js`
- edit_file: `src\App.jsx`
- run_command: Build and verify search edge cases
- run_command: Tune Fuse.js threshold empirically
- edit_file: `src\config\constants.js`
- run_command: Verify tuned search engine build

</details>

### Feature 7 Complete: Fuse.js Hybrid Search Engine

The hybrid deterministic + weighted Fuse.js search pipeline is implemented, empirically tuned against [companies.csv](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/public/data/companies.csv), and verified with a clean production build (`vite build` passed in 1.73s — JS 89.31 kB gzipped).

**Files created / updated**
- [constants.js](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/config/constants.js) — centralized `SEARCH_CONFIG` (`minFuzzyLength: 3`, `threshold: 0.3`, `ignoreLocation: true`, weighted keys: current name `0.6`, old names `0.4`)
- [normalizeCompany.js](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/services/normalizeCompany.js) — added whole-word `pvt` → `private` and `ltd` → `limited` normalization so legal suffix variations match reliably
- [searchEngine.js](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/services/searchEngine.js) — pure JS engine with:
  - Query intent detection (`identifier` vs `name` vs `browse`)
  - Strict exact → prefix → substring matching for CIN/LLPIN (**zero fuzzy false positives** on mistyped identifiers)
  - Digit-in-name fallback (e.g., `"3M"`) when not a CIN pattern
  - Tiered name ranking: `exact_name` (0) → starts-with (1) → exact `old_name` (2) → substring `name` (3) → substring `old_name` (4) → Fuse.js fuzzy (5)
  - Match metadata (`matchType`, `matchedOldName`) so Feature 8’s cards can visibly explain *why* each entity appeared
- [useCompanySearch.js](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/hooks/useCompanySearch.js) — builds the Fuse index **once** per dataset load (`useMemo`) and uses React 19 `useDeferredValue` for snappy, non-blocking typing
- [App.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/App.jsx) — connects `useCompanySearch` and passes live `intentLabel` (`CIN / LLP lookup`) into `<SearchBar>`

**Real-dataset QA verification**
| Query | Intent | Count | Top Result / Match Type |
| --- | --- | --- | --- |
| `U61825MH1991PTC101233` | `identifier` | 1 | `exact_identifier` — Bluepeak Chemicals Pvt Ltd |
| `  u61825mh1991ptc101233  ` | `identifier` | 1 | `exact_identifier` (whitespace/case normalized) |
| `U61825MH1991PTC101234` *(1 digit wrong)* | `identifier` | **0** | Safe zero-hit (no wrong legal entity!) |
| `U61825` | `identifier` | 1 | `identifier` prefix match |
| `Bluepeak` | `name` | 25 | `name` — Bluepeak Agro Limited |
| `Blupeek` *(typo)* | `name` | 25 | `fuzzy_name` — Bluepeak Agro Limited |
| `Everline Foods` *(old name)* | `name` | 14 | `old_name` (`Everline Foods Pvt Ltd`) |
| `Everlin Fods` *(typo)* | `name` | 1 | `fuzzy_name` (after tuning `threshold: 0.3`) |
| `Bluepeak Trading Pvt Ltd` | `name` | exact ranked #1 | `exact_name` — Bluepeak Trading Private Limited |
| `zzzzqqqxxx` | `name` | **0** | Clean no-results state |

---

### Engineering Notes

**Why this approach was chosen**
- **Hybrid deterministic + Fuse.js instead of raw Fuse.js:** Guarantees exact names, exact CINs, and renamed companies always rank *above* fuzzy guesses, and completely eliminates dangerous 1-digit-off CIN false positives.
- **Empirical threshold tuning (`0.3` vs `0.34` / `0.28`):** Measured directly against the real dataset—`0.28` missed `"Blupeek"` completely (`0` hits), while `0.34` let `"Everlin Fods"` expand to `10` noisy hits and `"Chandika Textiles Private Limited"` to `98`. `0.3` hit the sweet spot (`25` for `"Blupeek"`, `1` exact fuzzy hit for `"Everlin Fods"`).
- **`useDeferredValue` instead of fixed debounce timers:** Keeps input typing instantaneous while letting React defer heavy ranking work on slower mobile devices with zero artificial lag.

**Possible alternatives**
- **Pure Fuse.js across all fields (name, old_name, CIN):** Fewer lines of code, but poor ranking determinism and unacceptable false positives on 21-char CINs.
- **FlexSearch / MiniSearch:** Stronger inverted-index speed at 100k+ records; unnecessary for 600 rows where Fuse.js gives excellent built-in typo tolerance and match metadata.
- **Server-side Postgres `pg_trgm` / Meilisearch:** The right upgrade once the dataset moves past ~50k–100k rows.

**Best practices followed**
- Fuse index memoized once per dataset load—never rebuilt on keystrokes.
- Deterministic tie-breaking (`tier` → `score` → alphabetical `name`).
- `ignoreLocation: true` ensures matches deep inside long legal names aren’t unfairly penalized.
- Minimum fuzzy length (`3` chars) prevents noisy explosions on 1–2 letter queries.
- Pure JS module runs directly in Node (easy to unit test in Vitest).

**Potential improvements**
- **Strip common legal suffixes in a secondary search token** (e.g., `private limited`, `limited`, `india`) for Fuse-only queries so typing `"Chandika Textiles Private Limited"` doesn't fuzzy-match unrelated `"Private Limited"` companies below exact matches.
- **Optional tight 1-edit "Did you mean?" hint** for zero-hit CIN typos, clearly flagged as *"Verify carefully — close identifier match"*.
- Add a **Vitest suite** locking down every row in the QA table above as a permanent regression check.

---

Ready to proceed to **Feature 8: Company cards** (`StatusBadge`, `IdentifierTag` with one-click copy + `Toast` feedback, `HighlightedText`, `formatters.js` for Indian `₹ Cr / ₹ L` capital and readable dates, `CompanyCard`, and `CompanyList` with duplicate-name disambiguation)?
