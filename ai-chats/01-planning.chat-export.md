# FileSure Company Search — 01 — Project Planning & Architecture

---

## User #1 — *27 Dec 2026, 11:53:15 pm IST*

The goal is to build a professional Company Search application using a CSV dataset of around 600 companies.

The application should:
- Search by company name
- Search by old company name
- Search by CIN/LLP number
- Handle spelling mistakes (fuzzy search)
- Filter by state and company status
- Display meaningful empty and no-result states
- Be fully responsive
- Feel production-ready for CAs, lawyers, and business owners.

Tech Stack:
- React + Vite
- JavaScript
- Regular CSS (No Tailwind)
- PapaParse
- Fuse.js
- React Icons

I don't want to jump into coding.

Help me plan the project like a senior software engineer.

Let's cover:
1. Assignment analysis and hidden expectations.
2. Analyze the CSV dataset and identify searchable fields, edge cases, and possible issues.
3. Recommend the best search approach and explain why.
4. Design the application architecture and folder structure.
5. List all reusable components.
6. Plan the project in small milestones.

Do not generate code unless I ask.

---

## Assistant #1 — *27 Dec 2026, 11:53:24 pm IST*

<details>
<summary>Actions taken (1)</summary>

- run_command: List workspace files

</details>

I checked the workspace ([filesure](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure)) and it is currently empty, so the CSV dataset isn’t here yet. Below is the complete engineering plan based on your requirements—Section 2 outlines the exact audit we should run the moment you drop the CSV in.

---

### 1. Assignment Analysis & Hidden Expectations

On the surface this is a client-side search tool over ~600 records. For **CAs, lawyers, company secretaries, and business owners**, the bar is actually about **trust, precision, and speed of verification**.

**Core explicit requirements**
- Search by current company name, old company name, and CIN/LLP number
- Typo tolerance (fuzzy search)
- Filter by state and company status
- Meaningful empty and no-result states
- Fully responsive, built with React + Vite, JavaScript, regular CSS, PapaParse, Fuse.js, and React Icons

**Hidden expectations evaluators and real users notice immediately**
1. **Precision for legal identifiers:** Typing or pasting a CIN (`U74999MH2019PTC123456`) or LLPIN (`AAA-1234`) is a *lookup*, not a fuzzy guess. Returning a visually similar CIN for a different legal entity destroys trust.
2. **Match transparency ("Why am I seeing this?"):** If a user searches an *old* name and the card only shows the *new* name, they assume search is broken. You must visibly surface former names and call out when the match came from a historical name or ID.
3. **Copy-paste friendliness:** Legal and compliance users constantly copy CINs, LLPINs, and exact legal names into MCA filings and contracts. Monospace alignment on IDs, one-click copy with subtle confirmation, and clean handling of pasted whitespace/punctuation matter more than animations.
4. **Query forgiveness without noise:** People omit or vary legal suffixes (`Pvt Ltd` vs `Private Limited`), drop hyphens in LLPINs, change casing, or paste extra spaces from PDFs and Excel.
5. **Clear filter/count feedback:** Always communicate *"Showing X of Y companies"*, show active filter chips with one-click removal, and distinguish between:
   - *Initial / browse state* (no query yet — either show all/top records or clean browse view with helpful prompt)
   - *No results because of query alone* (suggest checking spelling or trying an old name/CIN)
   - *No results because of active filters* (offer a one-click "Reset filters" recovery action)
   - *Load or CSV parse failure* (actionable error state, never a blank screen)
6. **Calm, authoritative aesthetic:** Financial/legal users expect high readability, clear visual hierarchy, crisp status badges, and dense-but-breathable scanning—closer to a modern compliance terminal than a flashy marketing landing page.
7. **Keyboard & mobile ergonomics:** Quick focus shortcut (like `/`), `Escape` to clear search or close details, proper focus management, and effortless card/drawer browsing on a phone.
8. **Graceful missing data:** Never render `null`, `undefined`, or awkward blank gaps—use consistent placeholders (e.g., `—` or `Not recorded`).

---

### 2. CSV Dataset Analysis (What We Need to Audit)

Because the CSV isn’t in the workspace yet, we can’t inspect the exact headers, null rates, or value distributions. Once you add the file (or paste the header row plus 5–10 anonymized sample rows), we’ll audit every column against this checklist:

**Expected searchable & filterable fields**
- **Primary search fields:** Current Company/LLP Name, Previous/Old Name(s), CIN / LLPIN
- **Filter fields:** State / ROC State, Company Status (e.g., Active, Strike Off, Amalgamated, Dissolved, Converted to LLP, Under Process of Striking Off)
- **Secondary / display fields (if present):** Entity Type/Class (`Private`, `Public`, `OPC`, `LLP`), Date of Incorporation, Registered Office Address / City / PIN, Activity/NIC description, Authorized & Paid-up Capital

**Common edge cases and data risks in ~600-row MCA-style CSVs**
- **UTF-8 BOM (Byte Order Mark):** Excel-exported CSVs frequently prepend an invisible character to the first header name, silently breaking lookups on the first column.
- **Multiple old names in one cell:** Former names may be comma-, semicolon-, pipe-, or newline-delimited inside a quoted field (or split across multiple columns). Also watch for renaming chains (A → B → C).
- **Mixed identifier formats:** CIN (21 alphanumeric characters) and LLPIN (typically 7 characters with a hyphen like `AAA-1234`) coexist in the same column or separate columns. Users frequently strip hyphens or paste lowercase.
- **Inconsistent state & status labels:** Trailing spaces (`"Maharashtra "`), mixed casing (`"ACTIVE"` vs `"Active"`), abbreviations (`"MH"` vs `"Maharashtra"`), or near-duplicate status labels can split your filter dropdown into duplicate entries.
- **Sentinel empty values:** `"NA"`, `"N/A"`, `"NULL"`, `"-"`, `"None"`, or whitespace-only cells treated as real old names or states if not cleaned during ingestion.
- **Legal suffix dominance:** Repeated words like `Private`, `Limited`, `Pvt`, `Ltd`, `India`, and `LLP` can hijack fuzzy relevance rankings and surface unrelated companies on short queries.
- **Punctuation & spacing noise:** `M/S`, `R&D`, `A & B`, dots in `P.Ltd.`, and double spaces hurt exact and prefix matching unless normalized in a separate search-only copy of the text.
- **Malformed quotes, multiline cells & trailing blank lines:** PapaParse needs explicit empty-line skipping and parse-error inspection rather than silently swallowing broken rows.
- **Duplicate records:** Check whether any CIN/LLPIN appears twice (for instance, once per former name vs. one row per company). If duplicated, decide whether to merge into a single entity record with a list of old names.
- **High-skew status values:** If 85% of rows are `Active` and 15% span 6 rare statuses, keep exact labels if the list is short (≤ 8), or check whether grouping makes the filter cleaner.

---

### 3. Recommended Search Approach (and Why)

**Recommendation: Hybrid Deterministic + Weighted Fuzzy Search Pipeline**

Don’t send every keystroke straight into a single default Fuse.js search across all fields. Pure Fuse.js has three serious weaknesses for a legal company directory:
1. **False positives on IDs:** Fuzzy matching a 21-char CIN returns completely different legal entities with 1–2 differing characters.
2. **Unpredictable ranking:** An exact name match or exact old-name match can get buried below a partial fuzzy hit on a shorter string.
3. **Poor explainability:** It is harder to guarantee crisp rules for *"Matched via Old Name"* or *"Exact CIN match"* when everything is blended into one fuzzy score.

Instead, run a **4-stage pipeline** in memory:

1. **Normalize once on load (never per keystroke)**
   - Keep raw display values untouched for rendering.
   - Build derived search-only fields: trimmed/lowercased/punctuation-normalized current name, an array of normalized old names, a canonical identifier (uppercased with spaces and hyphens stripped), and trimmed/standardized state & status keys.
   - Build the Fuse.js index *once* after parsing and memoize it.

2. **Apply structured filters first**
   - Filter by selected State and Status before ranking. This keeps result sets focused and makes count calculations exact.
   - Optionally compute live facet counts per State/Status option (e.g., `Maharashtra (142)`) so users avoid picking filter combinations that guarantee zero results.

3. **Detect query intent and run tiered matching**
   - **Identifier-like query** (contains digits, matches CIN/LLPIN shapes, or has no spaces with hyphen/alphanumeric code pattern):
     - Prioritize *exact canonical ID match*, then *prefix match*, then *substring match*.
     - Avoid broad fuzzy matching on IDs. Only if zero exact/prefix/substring matches exist, allow a very tight fallback check (e.g., 1-character typo hint labeled clearly as *"Close identifier match — verify carefully"*).
   - **Name-like query:**
     - **Tier 1:** Exact normalized current name match
     - **Tier 2:** Current name starts-with, or exact normalized old name match
     - **Tier 3:** Substring / word-match in current name or old names
     - **Tier 4:** Fuse.js fuzzy search across current name (highest weight) and old names (high, slightly secondary weight)
   - **Deduplicate & attach match metadata:** Every result carries *why* it matched (`current_name`, `old_name`, `identifier`, or `fuzzy`), *which* old name matched, and the matched character ranges for safe highlighting.

4. **Thoughtful Fuse.js tuning & UX details**
   - **Gate fuzzy by length:** For 1–2 character queries, stick to deterministic prefix/substring matching so typing `"a"` doesn’t explode into 600 noisy fuzzy hits. Engage Fuse.js at 3+ characters.
   - **Ignore match location:** Distinctive keywords often appear after `"THE"`, `"M/S"`, `"SRI"`, or deep inside a long name, so Fuse shouldn’t penalize late-string matches.
   - **Conservative fuzziness:** Tune the threshold tight enough to forgive realistic typos (e.g., transposed or missing letters like `"Relyance"`, `"Infossys"`, `"Pharmacetical"`) without matching unrelated words.
   - **Highlight safely:** Use match index metadata to render highlighted segments as normal React elements—never inject HTML strings.
   - **Performance:** 600 records is tiny (~a few hundred KB). In-memory filtering + Fuse takes single-digit milliseconds, so no backend, database, or Web Worker is needed. Avoid over-debouncing (or keep it minimal / instant) so the app feels snappy; filter clicks and clear actions should always be instantaneous.

---

### 4. Application Architecture & Folder Structure

**Guiding principle:** Keep **data loading, normalization, and search logic** as pure, framework-free JavaScript modules, separate from **React UI components**. That makes the search rules easy to test, easy to reason about, and easy to swap to a backend API later without rewriting components.

**Architectural layers**
- **Data Layer:** Loads the CSV asset (placed in `public/data/` for clean async loading with a realistic loading/error state, or imported via Vite), parses it with PapaParse, and surfaces structured parse warnings/errors.
- **Normalization Layer:** Cleans BOM/whitespace/sentinels, maps raw CSV column names to clean internal camelCase keys in one single place (so column renames only touch one file), splits multi-value old names, standardizes state/status labels, and derives searchable fields.
- **Search Layer:** Query intent detection, deterministic tiers, memoized Fuse.js index, filter application, sorting, and match-explanation metadata.
- **State Hook Layer:** Single cohesive custom hook managing dataset lifecycle (`loading`, `ready`, `error`), search query, selected state(s)/status(es), sort order, selected company for the detail view, and optionally URL query-param sync so links like a filtered search are shareable.
- **UI & Styling Layer:** Regular CSS using semantic CSS Custom Properties (design tokens for colors, spacing, typography, elevation, status badge colors) plus **CSS Modules** (`.module.css`, built into Vite with zero extra dependencies) so styles stay scoped and maintainable as the app grows.

**Suggested folder structure**
```text
filesure/
├── public/
│   └── data/
│       └── companies.csv              # Source dataset
├── src/
│   ├── main.jsx                       # App bootstrap
│   ├── App.jsx                        # Top-level layout & state wiring
│   ├── styles/
│   │   ├── tokens.css                 # Palette, type scale, spacing, radii, shadows
│   │   ├── global.css                 # Reset, base typography, focus-visible rules
│   │   └── utilities.css              # Minimal shared helpers (sr-only, truncate)
│   ├── config/
│   │   └── constants.js               # Schema map, sort options, Fuse tuning, labels
│   ├── services/
│   │   ├── csvLoader.js               # Fetch + PapaParse wrapper with error handling
│   │   ├── normalizeCompany.js        # Cleaning, ID canonicalization, old-name splitting
│   │   └── searchEngine.js            # Hybrid deterministic + Fuse.js search & ranking
│   ├── hooks/
│   │   ├── useCompanyDataset.js       # Dataset lifecycle (loading/ready/error/stats)
│   │   ├── useCompanySearch.js        # Query, filters, sort, debouncing, memoized results
│   │   └── useCopyToClipboard.js      # Copy feedback helper for CIN/LLPIN/name
│   ├── utils/
│   │   ├── highlightMatches.js        # Safe segment builder for match highlighting
│   │   └── formatters.js              # Fallbacks, date/currency formatting if needed
│   └── components/
│       ├── layout/                    # Header, workspace container, footer
│       ├── search/                    # SearchBar, FilterControls, ActiveFilterChips, SortSelect
│       ├── results/                   # ResultsSummary, CompanyList, CompanyRow, CompanyCard
│       ├── detail/                    # CompanyDetailDrawer (full record + name history)
│       ├── states/                    # EmptyState, LoadingSkeleton, ErrorBanner
│       └── ui/                        # StatusBadge, IdentifierTag, HighlightedText, IconButton, Toast
├── index.html
├── package.json
└── vite.config.js
```

**Explicit UI State Matrix**
Plan every screen state deliberately so there are no awkward blanks:
- **Loading:** Clean header + subtle skeleton rows (never a jarring centered spinner alone)
- **Dataset error:** Clear error card describing the load/parse issue with a Retry button
- **Initial state (empty query, no filters):** Either show a clean browse table/list sorted alphabetically (recommended for 600 companies—CAs like seeing the directory is live immediately) with a compact *"Try searching by name, old name, or CIN"* tip bar
- **Active search/filters with results:** Count banner, active filter chips, ranked results with match badges and highlights
- **No results (query only):** Helpful tips (check spelling, try removing `"Pvt Ltd"`, search by CIN/LLPIN or old name) + Clear search button
- **No results (query + filters, or incompatible filters):** Explicitly mention active filters and provide one-click *"Clear filters (keep search)"* and *"Reset everything"* actions
- **Detail open:** Slide-over panel on desktop / full-height modal on mobile showing complete entity info and copy actions

**Responsive layout plan**
- **Desktop:** Compact top header → sticky command search bar + horizontal filter bar (State, Status, Sort) → spacious data table/structured rows → slide-over detail drawer on row click
- **Tablet:** Tighter two-line rows or 2-column summary layout, wrapped filter bar
- **Mobile:** Stacked search bar → `"Filters"` button with active count badge opening a clean slide-up/drawer panel → scannable company cards (name, status badge, monospace CIN/LLPIN, state, old-name line if matched) → full-screen detail view

---

### 5. Reusable Components List

| Group | Component | Purpose | Key Inputs (Conceptual) |
| --- | --- | --- | --- |
| **Layout** | `AppHeader` | Brand mark, title, subtle dataset snapshot count (e.g., `"600 registered entities"`) | Total count, dataset status |
| **Layout** | `PageShell` | Consistent max-width container, spacing, responsive padding | Children |
| **Layout** | `AppFooter` | Data disclaimer / snapshot note | Record count, optional snapshot date |
| **Search & Filter** | `SearchBar` | Primary search input with icon, `/` keyboard shortcut hint, intent indicator (e.g., *"CIN/LLPIN lookup"*), clear button | Value, change/clear handlers, detected intent, loading flag |
| **Search & Filter** | `FilterBar` | Hosts State, Status, and Sort controls on desktop; collapses into a drawer trigger + sheet on mobile | Available options + counts, selected filters, reset handler |
| **Search & Filter** | `FilterSelect` | Accessible dropdown for State or Status showing option counts (reused for both filters) | Label, options with counts, selected value(s), onChange |
| **Search & Filter** | `ActiveFilterChips` | Removable pills for active State, Status, and query, plus `"Clear all"` | Active filter list, remove callbacks, clear-all callback |
| **Search & Filter** | `SortControl` | Switch between Relevance (default while searching), Name A–Z / Z–A, Status, etc. | Sort value, options, onChange, whether query is active |
| **Results** | `ResultsSummary` | Displays *"Showing X of Y"*, match-mode hint (e.g., `"includes 2 old-name matches"`), and quick reset | Filtered count, total count, match breakdown |
| **Results** | `CompanyList` | Renders desktop table header/rows or mobile card stack seamlessly | Ranked results, selected ID, onSelect |
| **Results** | `CompanyRow` / `CompanyCard` | Individual company entry showing name, status badge, state, monospace ID with copy, and matched old name when relevant | Company result + match metadata, isSelected, onSelect, onCopy |
| **Detail** | `CompanyDetailDrawer` | Deep inspection panel with full company metadata, historical names list, copyable identifiers, and Escape-to-close | Selected company (with match info), isOpen, onClose, onCopy |
| **States** | `EmptyState` | One flexible component covering initial-empty, no-results, and error variants | Variant/tone, icon, title, description, tips list, primary/secondary actions |
| **States** | `LoadingSkeleton` | Layout-matched shimmer placeholders while CSV loads and parses | Row count |
| **UI Primitives** | `StatusBadge` | Semantic pill for company status (`Active` = calm green, `Strike Off` = muted red/amber, `Amalgamated` = slate/blue, unknown = neutral gray) | Status raw & normalized key |
| **UI Primitives** | `IdentifierTag` | Monospace CIN/LLPIN chip with type label (`CIN` / `LLPIN`) and integrated one-click copy | Value, entity ID type, onCopy |
| **UI Primitives** | `OldNameNotice` | Subtle inline note (`"Formerly: ..."`) elevated visually when the match occurred on a former name | Old names list, matched old name, isMatchSource |
| **UI Primitives** | `HighlightedText` | Renders text with matched character ranges softly highlighted (no raw HTML) | Text, match indices |
| **UI Primitives** | `IconButton` | Consistent accessible square button (clear, close, copy, filter toggle) with proper aria-label and focus ring | Icon, aria-label, variant, onClick |
| **UI Primitives** | `Toast` | Brief non-intrusive feedback (`"CIN copied to clipboard"`) | Message, visible state |

---

### 6. Milestone Plan (Small, Verifiable Increments)

Each milestone ends in a clean, testable checkpoint—no half-finished giant commits.

1. **M0 — Dataset Audit & Schema Contract** *(waiting on CSV)*
   - Inspect actual headers, row count, encoding, duplicates, old-name delimiter, identifier formats, and distinct State/Status values.
   - Lock down the exact field mapping, normalization rules, and edge-case list.
   - *Done when:* Every column and quirk in the CSV is documented.

2. **M1 — Project Setup, Design Tokens & App Shell**
   - Scaffold Vite + React (JS), install `papaparse`, `fuse.js`, `react-icons`.
   - Define `tokens.css` (restrained legal/finance palette, typography with crisp tabular/monospace numbers, spacing, status colors), `global.css`, header/footer/shell layout.
   - *Done when:* Responsive shell renders cleanly with placeholder content on desktop and mobile.

3. **M2 — CSV Ingestion & Normalization Pipeline**
   - Implement `csvLoader.js` (BOM handling, empty-line skipping, parse error capture) and `normalizeCompany.js`.
   - Implement `useCompanyDataset` hook with `loading`, `ready`, and `error` states.
   - *Done when:* Console/temporary debug readout confirms exact row count, zero silent drops, clean State/Status sets, and properly split old names.

4. **M3 — Hybrid Search Engine & Filter/Sort Logic**
   - Build `searchEngine.js` with query intent detection, deterministic tiers (exact/prefix/substring on ID, current name, old name), Fuse.js weighted fuzzy fallback, filtering with counts, and sorting.
   - Sanity-check against a small QA matrix of tricky queries (exact CIN, lowercase LLPIN without hyphen, misspelled company name, old name, `Pvt Ltd` variations, trailing spaces, 1–2 char queries, gibberish).
   - *Done when:* Every test query returns the expected top result and accurate match metadata.

5. **M4 — Search Bar, Filters, Active Chips & State Views**
   - Wire `SearchBar` (`/` focus shortcut, clear button, intent cue), `FilterSelect`s with counts, `ActiveFilterChips`, `SortControl`, and `ResultsSummary`.
   - Implement `EmptyState` variants (no results from query, no results from filters, dataset error) and `LoadingSkeleton`.
   - *Done when:* Filtering, clearing, resetting, and zero-result recovery feel seamless.

6. **M5 — Results Presentation, Match Transparency & Detail Drawer**
   - Build `CompanyList`, `CompanyRow` (desktop), `CompanyCard` (mobile), `HighlightedText`, `StatusBadge`, `IdentifierTag`, `OldNameNotice`, and `Toast` copy feedback.
   - Build `CompanyDetailDrawer` with full record fields, name history, and keyboard close (`Escape`).
   - *Done when:* Users can immediately tell *why* a row matched, copy CIN/LLPIN in one click, and inspect full details cleanly.

7. **M6 — Responsive Polish & Accessibility Pass**
   - Build mobile filter drawer/sheet and tune breakpoints (360px, 768px, 1024px, 1280px+).
   - Audit keyboard navigation (tab order, visible focus rings, `Escape` handling), ARIA labels, live region announcements for result count changes, and WCAG AA contrast on badges and highlights.
   - *Done when:* App is fully usable via keyboard alone and feels native on mobile widths.

8. **M7 — Edge-Case QA & Production Readiness**
   - Verify production Vite build (`vite build` + preview) has zero errors or warnings.
   - Test with realistic CA/lawyer workflows: pasting dirty CINs from PDFs, clearing filters, empty/broken CSV simulation, slow-load skeleton check.
   - Add a crisp README covering architecture decisions, search tuning, and dataset expectations.
   - *Done when:* Ready to deploy and present confidently in a technical review.

---

### Next Step

Drop your CSV file into [filesure](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure) (or paste the header row and 5–10 anonymized sample rows here) so we can complete **M0 (Dataset Audit)** and finalize exact field names and edge cases.

Before we start coding later, let me know your preference on three quick design calls:
1. **CSS organization:** CSS Modules (`.module.css`, scoped automatically by Vite) or plain global CSS files with BEM naming?
2. **Detail view:** Clicking a company opens a slide-over **detail drawer/modal**, or expands inline as an **accordion row**?
3. **Shareable URLs:** Should search query and filters sync to the URL query string (so a CA can copy a link to filtered results)?
