# FileSure Company Search — 02 — Feature 1: Project Setup

---

## User #2 — *27 Dec 2026, 11:57:04 pm IST*

Now let's build the project.

Follow these rules:
- Build one feature at a time.
- Explain every important decision.
- Write clean, modular React code.
- Use reusable components.
- Don't generate unnecessary code.
- Think like this application will go into production tomorrow.

Build in this order:

1. Project setup
2. Folder structure
3. Global styles
4. Layout
5. Import and parse CSV
6. Search bar
7. Fuse.js search
8. Company cards
9. Filters
10. Result count
11. Empty state
12. No results state
13. Responsive design

After every feature, explain:
- Why this approach was chosen
- Possible alternatives
- Best practices
- Potential improvements

Wait for my confirmation before moving to the next feature.

---

## Assistant #2 — *27 Dec 2026, 11:57:51 pm IST*

<details>
<summary>Actions taken (9)</summary>

- run_command: Check workspace and Node tooling
- read_file: `companies.csv`
- write_file: `package.json`
- write_file: `vite.config.js`
- write_file: `index.html`
- write_file: `.gitignore`
- write_file: `src\main.jsx`
- write_file: `src\App.jsx`
- run_command: Install React, Vite, and core dependencies

</details>

Installing `react`, `react-dom`, `papaparse`, `fuse.js`, `react-icons`, `vite`, and `@vitejs/plugin-react`—waiting for the install task to complete before verifying the build.

---

## User #4 — *28 Dec 2026, 12:05:01 am IST*

ok done proceed

---

## Assistant #4 — *28 Dec 2026, 12:05:36 am IST*

<details>
<summary>Actions taken (3)</summary>

- read_file: `package.json`
- run_command: Check installed packages and workspace
- run_command: Install React, Vite, and core dependencies

</details>

Runtime packages installed; waiting for `vite` and `@vitejs/plugin-react` to finish installing before completing **Feature 1 (Project setup)**.

---

## Assistant #5 — *28 Dec 2026, 12:06:05 am IST*

<details>
<summary>Actions taken (2)</summary>

- read_file: `package.json`
- run_command: Verify Vite production build

</details>

### Feature 1 Complete: Project Setup

The React + Vite project foundation is installed and verified with a clean production build (`vite build` passed in 227ms, 0 vulnerabilities).

**Files created**
- [package.json](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/package.json) — ES module setup with `dev`, `build`, and `preview` scripts and pinned dependencies:
  - Runtime: `react` `^19.3.1`, `react-dom` `^19.3.1`, `papaparse` `^5.7.2`, `fuse.js` `^7.5.0`, `react-icons` `^5.7.0`
  - Dev: `vite` `^8.4.6`, `@vitejs/plugin-react` `^6.4.0`
- [vite.config.js](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/vite.config.js) — minimal Vite config with the React plugin
- [index.html](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/index.html) — semantic entry HTML with title, viewport, and meta description
- [.gitignore](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/.gitignore) — ignores `node_modules/`, `dist/`, `.env*`, logs, and OS/editor files
- [src/main.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/main.jsx) — React 19 `createRoot` entry wrapped in `<StrictMode>`
- [src/App.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/App.jsx) — minimal smoke-test component confirming React mounts cleanly

[companies.csv](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/companies.csv) was left untouched for now (we’ll place it in its permanent data location during Feature 2 / Feature 5).

---

### Engineering Notes

**Why this approach was chosen**
- **Manual minimal setup over template boilerplate:** Scaffolding only the exact files we need eliminates unused assets (`react.svg`, `vite.svg`), demo counters, and throwaway CSS that would have to be deleted anyway.
- **Exact minimal stack:** Zero unnecessary runtime libraries—PapaParse handles RFC-4180 CSV edge cases, Fuse.js handles weighted fuzzy matching, and React Icons provides tree-shakeable SVG icons.
- **`<StrictMode>` enabled from day one:** Catches accidental side effects in data fetching, memoization, and effects early during development.

**Possible alternatives**
- **Create Vite CLI template (`npm create vite@latest`):** Faster if you want starter demo code, though it adds cleanup work afterward.
- **TypeScript (`@vitejs/plugin-react` + `.tsx`):** Great for larger multi-dev teams and strict CSV record contracts; JavaScript was kept here per your stack requirement.
- **Next.js / Remix:** Overkill for a purely static, client-side 600-row directory—Vite gives faster dev/build cycles and trivial static hosting.

**Best practices followed**
- `"private": true` in `package.json` prevents accidental npm publishing.
- `"type": "module"` aligns Vite config and source files with standard ESM.
- Proper `<meta name="description">` and `lang="en"` set early for SEO and accessibility.
- Lockfile (`package-lock.json`) generated for reproducible installs across environments.
- Production build verified immediately before building features on top.

**Potential improvements**
- Add **ESLint** (with `eslint-plugin-react-hooks`) and **Prettier** for automated code-quality and formatting checks before PRs.
- Add **Vitest** later to unit-test the CSV normalization and hybrid search engine directly (especially duplicate-name ranking and CIN vs. name matching).
- Add a **`path` alias** (e.g., `@/` → `src/`) in `vite.config.js` if import paths get deep as the app grows.

---

Ready to proceed to **Feature 2: Folder structure**? (Also let me know if you prefer **CSS Modules** `*.module.css` or **plain CSS with BEM naming** so the folder layout reflects your choice.)
