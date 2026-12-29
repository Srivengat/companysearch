# FileSure Company Search — 04 — Feature 2: Folder Structure

---

## User #5 — *28 Dec 2026, 12:06:39 am IST*

proceed

---

## Assistant #6 — *28 Dec 2026, 12:07:00 am IST*

<details>
<summary>Actions taken (1)</summary>

- run_command: Create folder structure and place dataset

</details>

### Feature 2 Complete: Folder Structure

The project directories are created with zero throwaway stub files, and the dataset has been moved to its single canonical serving location at [companies.csv](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/public/data/companies.csv).

```text
filesure/
├── public/
│   └── data/
│       └── companies.csv        # Served statically at /data/companies.csv
└── src/
    ├── config/                  # Dataset schema mapping, status tokens, search config
    ├── styles/                  # Design tokens and global base CSS (Feature 3)
    ├── services/                # Pure JS: CSV loader, normalizer, hybrid search engine
    ├── hooks/                   # React hooks: dataset lifecycle, search state, clipboard
    ├── utils/                   # Formatters (Indian ₹, dates) and safe match highlighting
    ├── components/
    │   ├── layout/              # AppHeader, PageShell, AppFooter
    │   ├── search/              # SearchBar, FilterBar, StatusPills, StateSelect, SortControl
    │   ├── results/             # ResultsSummary, CompanyList, CompanyCard
    │   ├── states/              # LoadingSkeleton, EmptyState, NoResultsState, ErrorState
    │   └── ui/                  # StatusBadge, IdentifierTag, HighlightedText, Toast, IconButton
    ├── App.jsx
    └── main.jsx
```

Component-level styles will live right next to each component as **CSS Modules** (`*.module.css`), which Vite supports out of the box with zero extra dependencies.

---

### Engineering Notes

**Why this approach was chosen**
- **Layer separation (`services/` vs `hooks/` vs `components/`):** Keeps CSV parsing, normalization, and Fuse.js search completely framework-free. If `filesure.in` later replaces the CSV with a REST API, only `services/` changes—your UI components stay untouched.
- **No empty stub files:** Every file will be added only when its feature is implemented, keeping diffs clean and preventing dead code.
- **`public/data/companies.csv` as the single source of truth:** Moving instead of copying avoids stale duplicate CSVs and keeps the dataset out of the JS bundle (so Vite produces a small, cacheable app bundle and we can show real loading/error states).
- **CSS Modules beside components:** Eliminates global class-name collisions across teams while sticking strictly to regular CSS (no Tailwind).

**Possible alternatives**
- **Feature-based folders** (`src/features/search/`, `src/features/companies/`): Scales well for large multi-domain apps, though it adds unnecessary nesting for a focused single-page search tool.
- **Bundling CSV via ES import (`?raw`):** Eliminates the extra HTTP request and guarantees instant availability, but bloats the JS bundle if the dataset grows from 600 rows to 50,000+ rows and hides real async loading/error UX.
- **Plain global CSS with BEM naming:** Works fine on small projects, but relies purely on developer discipline to avoid style leaks across components.

**Best practices followed**
- Single canonical path for the dataset (`public/data/companies.csv`) so edits never diverge.
- Dedicated `config/` directory so CSV header names and search tuning live in one place—no magic strings scattered across components.
- Clear split between generic reusable primitives (`components/ui/`) and domain-specific pieces (`components/results/`, `components/search/`).
- Dedicated `components/states/` directory elevates loading, empty, no-results, and error views to first-class features rather than inline afterthoughts.

**Potential improvements**
- Once you initialize Git, add files or `.gitkeep` only for directories you intentionally want committed empty (not needed once Features 3–12 populate them).
- Add a `__tests__/` folder (or co-located `*.test.js` files) when adding Vitest for `normalizeCompany` and `searchEngine`.
- If a detail slide-over drawer is added later, introduce `src/components/detail/` cleanly without reorganizing existing folders.

---

Ready to proceed to **Feature 3: Global styles** (design tokens, typography scale, semantic status palette, spacing scale, reset, accessible focus rings, and reduced-motion rules)?

---

## Assistant #7 — *28 Dec 2026, 12:07:21 am IST*

Folder verification finished cleanly (exit code 0). Ready for your confirmation to start **Feature 3: Global styles**.
