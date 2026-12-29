# FileSure Company Search — 06 — Feature 4: Layout

---

## User #7 — *28 Dec 2026, 12:09:26 am IST*

proceed

---

## Assistant #9 — *28 Dec 2026, 12:10:06 am IST*

<details>
<summary>Actions taken (9)</summary>

- write_file: `src\components\layout\AppHeader.jsx`
- write_file: `src\components\layout\AppHeader.module.css`
- write_file: `src\components\layout\PageShell.jsx`
- write_file: `src\components\layout\PageShell.module.css`
- write_file: `src\components\layout\AppFooter.jsx`
- write_file: `src\components\layout\AppFooter.module.css`
- write_file: `src\App.jsx`
- write_file: `src\App.jsx`
- run_command: Verify layout components build

</details>

### Feature 4 Complete: Layout

The semantic application shell is built with CSS Modules and verified with a clean production build (`vite build` passed in 2.10s — CSS 2.08 kB gzipped).

**Files created / updated**
- [AppHeader.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/layout/AppHeader.jsx) + [AppHeader.module.css](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/layout/AppHeader.module.css) — compact sticky top bar with `FileSure` brand mark (`FiShield`), `Company Search` label, and an optional live indexed-count pill (automatically shown once CSV data loads in Feature 5)
- [PageShell.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/layout/PageShell.jsx) + [PageShell.module.css](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/layout/PageShell.module.css) — reusable centered workspace container (`flex: 1`) with a compact heading block so the search bar, filters, and first results fit comfortably above the fold
- [AppFooter.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/layout/AppFooter.jsx) + [AppFooter.module.css](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/layout/AppFooter.module.css) — understated compliance disclaimer referencing MCA verification, plus an optional dataset snapshot count
- [App.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/App.jsx) — composes the layout shell cleanly, ready for live data in Feature 5

---

### Engineering Notes

**Why this approach was chosen**
- **Workspace shell over marketing hero:** CAs, lawyers, and business owners arrive to *look up an entity*, not read banner copy. A tight `60px` header and compact title block keep real data high above the fold.
- **Sticky footer via flexbox (`#root` column + `main flex: 1`):** Keeps the footer anchored cleanly at the bottom during loading, empty, and short-result states without `position: fixed` overlaps.
- **Optional `totalCount` props:** Header and footer gracefully omit count pills before data loads rather than flashing `0 companies indexed`.
- **Single container width token (`--container-max: 1120px`):** Keeps header, main content, and footer vertically aligned on one clean grid line across wide screens.

**Possible alternatives**
- **Sidebar layout (left filter rail + right results):** Great when there are 10+ filter facets, but unnecessary for our 2 facets (Status + State) and steals horizontal width needed to read long legal company names and 21-char CINs.
- **Full-width fluid layout:** Wastes horizontal eye-travel distance on 1920px+ monitors and makes rows harder to scan.
- **Single monolithic layout in `App.jsx`:** Faster initially, but harder to reuse or evolve if additional views (e.g., detail page or saved lists) are added later.

**Best practices followed**
- Semantic HTML landmarks (`<header>`, `<main>`, `<footer>`, single `<h1>`) for screen readers and SEO.
- Decorative icons and dividers marked `aria-hidden="true"`.
- `min-width: 0` on flex items to prevent overflow with narrow screens or long text.
- Honest compliance disclaimer in the footer reinforcing legal trust (`filesure.in` production feel).
- Zero inline styles—every spacing, color, and typography decision pulls from `tokens.css`.

**Potential improvements**
- Add a **"Skip to search results"** visually-hidden skip link right before `<AppHeader>` for keyboard-only users.
- In **Feature 13 (Responsive design)**, add mobile header polish (hide secondary subtitle or count pill cleanly at very narrow `360px` widths if needed).
- Add a small **Error Boundary** around `<PageShell>` once dynamic data and search components are mounted.

---

Ready to proceed to **Feature 5: Import and parse CSV** (`src/config/constants.js`, `src/services/csvLoader.js`, `src/services/normalizeCompany.js`, and `src/hooks/useCompanyDataset.js` with PapaParse, BOM/whitespace cleaning, Indian dataset metadata extraction, and live count wired into header/footer)?

---

## Assistant #10 — *28 Dec 2026, 12:10:15 am IST*

Build verification finished cleanly (exit code 0). Ready for your confirmation to proceed to **Feature 5: Import and parse CSV**.
