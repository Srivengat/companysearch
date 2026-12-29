# FileSure Company Search — 13 — Feature 11: Empty, Loading & Error States

---

## User #14 — *28 Dec 2026, 12:23:51 am IST*

proceed

---

## Assistant #18 — *28 Dec 2026, 12:24:27 am IST*

<details>
<summary>Actions taken (10)</summary>

- write_file: `src\components\states\StatePanel.jsx`
- write_file: `src\components\states\StatePanel.module.css`
- write_file: `src\components\states\LoadingSkeleton.jsx`
- write_file: `src\components\states\LoadingSkeleton.module.css`
- write_file: `src\components\states\EmptyState.jsx`
- write_file: `src\components\states\ErrorState.jsx`
- edit_file: `src\App.jsx`
- edit_file: `src\App.jsx`
- edit_file: `src\App.jsx`
- run_command: Verify empty, loading, and error states build

</details>

### Feature 11 Complete: Empty State

The reusable `StatePanel` foundation, layout-matched `LoadingSkeleton`, `EmptyState`, and `ErrorState` are implemented and verified with a clean production build (`vite build` passed in 648ms — CSS 4.97 kB gzipped, JS 95.23 kB gzipped).

**Files created / updated**
- [StatePanel.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/states/StatePanel.jsx) + [StatePanel.module.css](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/states/StatePanel.module.css) — reusable centered state card supporting `neutral` and `danger` tones, `role` (`status` / `alert`), optional checklist `tips`, and consistent `primaryBtn` / `secondaryBtn` actions (ready to power Feature 12 too!)
- [LoadingSkeleton.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/states/LoadingSkeleton.jsx) + [LoadingSkeleton.module.css](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/states/LoadingSkeleton.module.css) — shimmering skeleton cards matched to `CompanyCard` geometry (`role="status"`, `aria-live="polite"`)
- [EmptyState.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/states/EmptyState.jsx) — actionable empty-dataset state when CSV loads with 0 valid rows, with reload trigger
- [ErrorState.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/states/ErrorState.jsx) — calm `role="alert"` error card showing the real failure message and a Retry button
- [App.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/App.jsx) — replaced temporary loading/error tags, hid `<FilterBar>` and sample chips when `companies.length === 0`, and disabled `<SearchBar>` cleanly until data is ready

---

### Engineering Notes

**Why this approach was chosen**
- **Shared `StatePanel` primitive:** Guarantees Empty, Error, and upcoming No-Results screens share identical typography, spacing, iconography, and button styles instead of drifting apart.
- **Layout-matched skeletons over a spinner:** Eliminates jarring Cumulative Layout Shift (CLS) when CSV data arrives and makes loading feel noticeably faster.
- **Disabling search & hiding filters on an empty dataset:** Prevents showing broken empty dropdowns or clickable sample chips that can’t return anything.

**Possible alternatives**
- **Centered loading spinner:** Less CSS, but provides no spatial preview of the coming cards and feels dated compared to modern compliance dashboards.
- **Blank welcome screen before typing (search-only initial state):** Works for Google-scale indexes, though for 600 companies showing the live directory immediately proves data richness and lets CAs browse directly.

**Best practices followed**
- `role="alert"` for errors (immediate announcement) vs `role="status"` + `aria-live="polite"` for loading/empty states.
- Decorative skeleton bars and icons marked `aria-hidden="true"`.
- Shimmer animation automatically pauses under `@media (prefers-reduced-motion: reduce)` from `global.css`.
- Distinct visual treatment (`solid` danger border + tinted surface) separates real load errors from calm empty states.

**Potential improvements**
- Add a lightweight **React Error Boundary** around `<PageShell>` so an unexpected runtime render error falls back cleanly into `<ErrorState>`.
- Add a subtle CSV **warning notice** if a future dataset contains skipped malformed rows.

---

Ready to proceed to **Feature 12: No results state** (`NoResultsState.jsx` distinguishing **identifier lookup misses**, **query-only misses**, **filter-only misses**, and **query + filter conflicts**—with distinct recovery actions like `"Clear filters (keep search)"` vs `"Reset all"` and quick-try sample chips)?
