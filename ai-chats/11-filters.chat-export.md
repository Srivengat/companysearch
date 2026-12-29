# FileSure Company Search — 11 — Feature 9: Filters & Sorting

---

## User #12 — *28 Dec 2026, 12:21:47 am IST*

proceed

---

## Assistant #16 — *28 Dec 2026, 12:22:36 am IST*

<details>
<summary>Actions taken (12)</summary>

- edit_file: `src\config\constants.js`
- write_file: `src\services\filterCompanies.js`
- write_file: `src\components\search/StatusPills.jsx`
- write_file: `src\components\search\StatusPills.module.css`
- write_file: `src\components\search\FilterSelect.jsx`
- write_file: `src\components\search\FilterSelect.module.css`
- write_file: `src\components\search\ActiveFilterChips.jsx`
- write_file: `src\components\search\ActiveFilterChips.module.css`
- write_file: `src\components\search\FilterBar.jsx`
- write_file: `src\components\search\FilterBar.module.css`
- edit_file: `src\App.jsx`
- run_command: Verify Filters production build

</details>

### Feature 9 Complete: Filters

Interactive Status quick-pills, State dropdown, Sort control, dynamic cross-filtered counts, and removable active filter chips are built and verified with a clean production build (`vite build` passed in 695ms — CSS 4.22 kB gzipped, JS 93.64 kB gzipped).

**Files created / updated**
- [constants.js](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/config/constants.js) — added `SORT_OPTIONS` (`Relevance`, `Name A–Z`, `Name Z–A`, `Newest incorporated`, `Oldest incorporated`, `Highest capital`)
- [filterCompanies.js](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/services/filterCompanies.js) — pure JS helpers for `filterSearchResults`, `sortSearchResults`, and `computeCrossFilteredCounts`
- [StatusPills.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/search/StatusPills.jsx) + [StatusPills.module.css](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/search/StatusPills.module.css) — inline pill buttons for `All` + all 4 statuses with semantic dots, tabular live counts, and `aria-pressed` (clicking an active pill toggles it off)
- [FilterSelect.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/search/FilterSelect.jsx) + [FilterSelect.module.css](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/search/FilterSelect.module.css) — reusable accessible native `<select>` reused for both **State** (with live counts) and **Sort**
- [ActiveFilterChips.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/search/ActiveFilterChips.jsx) + [ActiveFilterChips.module.css](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/search/ActiveFilterChips.module.css) — removable chips for active State/Status plus one-click `"Clear filters"`
- [FilterBar.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/search/FilterBar.jsx) + [FilterBar.module.css](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/search/FilterBar.module.css) — composes the complete toolbar cleanly
- [App.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/App.jsx) — wires `stateFilter`, `statusFilter`, `sortBy`, cross-filtered counts, and resets `<CompanyList>` pagination via `key` whenever filters/sort change

---

### Engineering Notes

**Why this approach was chosen**
- **Inline Status pills + State dropdown:** Driven directly by the dataset shape—4 statuses fit horizontally for instant one-click toggling, while 10 states (growing to 36+ in production) scale cleanly inside a dropdown.
- **Dynamic cross-filtered counts:** Selecting `Maharashtra` immediately updates the Status pill counts for Maharashtra; selecting `Strike Off` immediately updates State dropdown counts—preventing users from clicking blind dead-end combinations.
- **Native `<select>` inside `FilterSelect`:** Delivers rock-solid keyboard navigation, screen-reader semantics, and native OS pickers on iOS/Android with zero extra JS weight.
- **Smart `Relevance` sort fallback:** While browsing with no query, `Relevance` hides and defaults cleanly to `Name (A–Z)`; the moment a user searches, `Relevance` takes over so exact/prefix matches stay on top.

**Possible alternatives**
- **Multi-select checkbox dropdowns (e.g., `Maharashtra + Karnataka`):** Powerful for bulk research, though single-select state/status keeps the mental model and URL state much cleaner for a fast lookup workflow.
- **Custom ARIA listbox dropdowns:** Allow styled option rows with color dots, at the cost of significantly more keyboard/focus edge-case code and weaker mobile pickers.
- **Static total counts on options:** Cheaper to compute, but misleads users once a query or complementary filter is active.

**Best practices followed**
- Pure `filterCompanies.js` module decoupled from React and testable independently.
- `aria-pressed` on toggle pills, `role="group"` with label, and `.sr-only` `<label>`s on selects.
- Zero-count status pills are gently dimmed (still clickable so users can see the zero-results recovery state rather than losing access).
- Immutable sorting (`[...results].sort(...)`) avoids mutating memoized search arrays.

**Potential improvements**
- Sync `q`, `state`, `status`, and `sort` to URL search params (`URLSearchParams`) so filtered views are bookmarkable and shareable across teams.
- Add a **capital range** or **incorporation decade** filter if users begin asking for corporate-profile screening beyond lookup.
- Add smooth horizontal scroll/sheet polish for `StatusPills` on narrow phones in **Feature 13 (Responsive design)**.

---

Ready to proceed to **Feature 10: Result count** (`ResultsSummary.jsx` + `ResultsSummary.module.css` with exact `"Showing X of Y companies"`, old-name / fuzzy match breakdown, `aria-live="polite"` screen-reader announcement, and quick `"Reset all"` when query or filters are active)?
