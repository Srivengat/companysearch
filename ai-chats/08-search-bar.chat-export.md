# FileSure Company Search — 08 — Feature 6: Search Bar

---

## User #9 — *28 Dec 2026, 12:12:55 am IST*

proceed

---

## Assistant #12 — *28 Dec 2026, 12:13:29 am IST*

<details>
<summary>Actions taken (6)</summary>

- write_file: `src\components\ui\IconButton.jsx`
- write_file: `src\components\ui\IconButton.module.css`
- write_file: `src\components\search\SearchBar.jsx`
- write_file: `src\components\search\SearchBar.module.css`
- edit_file: `src\App.jsx`
- run_command: Verify SearchBar production build

</details>

### Feature 6 Complete: Search Bar

The accessible, keyboard-first search bar and reusable `IconButton` primitive are implemented and verified with a clean production build (`vite build` passed in 672ms).

**Files created / updated**
- [IconButton.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/ui/IconButton.jsx) + [IconButton.module.css](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/ui/IconButton.module.css) — reusable accessible icon-only button (`ghost` / `subtle` variants, `sm` / `md` sizes) ready to be reused by copy buttons in Feature 8
- [SearchBar.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/search/SearchBar.jsx) + [SearchBar.module.css](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/search/SearchBar.module.css):
  - `role="search"` landmark with `.sr-only` `<label>`
  - `16px` input font size (prevents iOS Safari auto-zoom) with `spellCheck={false}` and `autoCorrect="off"` so legal names and CINs aren’t red-underlined
  - Global `/` shortcut to focus (safely ignored while typing in form fields) + `Escape` to clear
  - Clear `×` button that keeps focus inside the input after clearing
  - Optional `intentLabel` slot ready for Feature 7 (`CIN lookup`, `Name search`, etc.)
  - Three clickable sample chips pulled from the real CSV (`Bluepeak`, `Everline Foods`, `U61825MH1991PTC101233`) covering name, old name, and exact CIN flows
- [App.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/App.jsx) — wires controlled `query` state into `<SearchBar>`, disabled until the CSV finishes loading

---

### Engineering Notes

**Why this approach was chosen**
- **Controlled input (`value` + `onChange`):** Keeps `App` / search hook as the single source of truth so clearing via `Escape`, clicking `"Reset all"` in empty states, or clicking sample chips all stay perfectly in sync.
- **Sample chips backed by real data:** First-time users (and reviewers) can experience name, former-name, and CIN lookups in a single click without guessing what exists in the dataset.
- **Native search clear icon hidden:** Prevents duplicate `×` buttons in Chrome/Safari so there is one consistent, accessible clear control across browsers.
- **Reusable `IconButton` built upfront:** Enforces uniform `aria-label`, `title`, hover, and focus-ring styles across the search bar and upcoming cards.

**Possible alternatives**
- **Uncontrolled input with debounce inside `SearchBar`:** Can reduce renders on massive trees, though for 600 rows controlled state is simpler, easier to reset programmatically, and feels instantaneous.
- **Command-palette modal (`Cmd+K`):** Stylish in multi-page dashboards, but adds unnecessary extra clicks on a dedicated single-purpose company search tool where the bar should always be visible.

**Best practices followed**
- `:focus-within` highlights the entire search box container cohesively instead of awkwardly outlining the inner `<input>`.
- `min-width: 0` on `.input` prevents flex overflow on narrow viewports.
- Proper `aria-label` on the clear button and `aria-hidden="true"` on the decorative magnifying glass.
- Disabled gracefully while CSV loads so users can’t type into an unindexed search box.
- Focus returns smoothly to the input after clicking Clear or a sample chip.

**Potential improvements**
- Add **URL query-param sync** (`?q=...`) in a later polish pass so filtered/searched links can be shared directly among CAs and lawyers.
- Hide the `<kbd>/</kbd>` hint on touch-only devices (`@media (hover: none)`) during Feature 13 (Responsive design).
- Add a subtle `Ctrl+K` / `Cmd+K` alias alongside `/` if power users expect it.

---

Ready to proceed to **Feature 7: Fuse.js search** (hybrid deterministic + weighted Fuse.js engine in `src/services/searchEngine.js`, `src/hooks/useCompanySearch.js`, `src/utils/highlightMatches.js`, intent detection, match-type metadata for `old_name` / `CIN` / `fuzzy`, and verified against tricky edge-case queries)?
