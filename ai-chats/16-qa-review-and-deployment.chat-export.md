# FileSure Company Search — 16 — QA Review, Optimization & Deployment Guide

---

## User #17 — *28 Dec 2026, 12:26:51 am IST*

Review the completed project like a QA Engineer.

Create a complete testing checklist covering:

- Search functionality
- Fuzzy search
- Filters
- Responsive design
- Edge cases
- Accessibility
- Performance

Then guide me through:

- Optimizing the project
- Preparing the GitHub repository
- Writing a professional README
- Deploying to Vercel
- Final pre-submission checklist

Assume this project will be reviewed by senior engineers.

---

## Assistant #21 — *28 Dec 2026, 12:27:04 am IST*

<details>
<summary>Actions taken (1)</summary>

- run_command: Run QA edge-case suite on real dataset

</details>

### Live QA Audit Snapshot (Run Against Your Current Build)

I ran an automated edge-case audit against [companies.csv](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/public/data/companies.csv) and inspected the production bundle (`dist/`):

- **Production build:** `index.html` (`0.89 kB`), CSS (`28.3 kB` raw / `5.5 kB` gzipped), JS (`303.7 kB` raw / `96.0 kB` gzipped), dataset `companies.csv` (`61.1 kB`, served separately outside JS bundle)
- **Git status:** `.git/` is already initialized
- **Passed cleanly:** Exact CIN, lowercase/whitespace-padded CIN, prefix CIN, 1-digit-wrong CIN (`0` hits), `Pvt. Ltd.` → `Private Limited` normalization (`exact_name` #1), old-name matching, fuzzy `"Blupeek"` (`25` hits), regex special-char highlighting (`"(India)"` matched literally without throwing), `capital_desc` (`₹4.99 Cr`), `newest` (`2024-12-17`), `oldest` (`1985-01-05`), and all `40` State×Status combinations contain records (`ZERO_STATE_STATUS_COMBOS: []`)

**Real quirks flagged for review**
1. **Punctuation-only query `".*"`:** [searchEngine.js](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/services/searchEngine.js) returns `{ intent: 'browse', results: [] }`. UI still safely shows `NoResultsState`, but semantically `intent` should be `'name'` when `rawQuery` is non-empty.
2. **Short fuzzy overlap `"(test)"`:** Normalizes to `"test"`, which Fuse fuzzy-matches against `"Textiles"` (`86` hits). Safe, though tightening Fuse or requiring a higher `minMatchCharLength` / scoring cutoff (`score <= 0.45`) reduces surprising matches.
3. **Exact-substring highlighting only:** [highlightMatches.js](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/utils/highlightMatches.js) won't highlight `"Private Limited"` when typing `"Pvt Ltd"` or misspelled characters on `fuzzy_name` hits. Clean & XSS-safe, just document as an intentional trade-off (or upgrade later to Fuse `match.indices`).
4. **Still unverified manually:** Real browser rendering, keyboard focus trapping, clipboard behavior over HTTPS, mobile Safari/Android touch scrolling, screen-reader announcements, and Lighthouse scores have **not** been run yet—cover those in the checklist below.
5. **Missing production-repo items:** No `README.md`, no `ErrorBoundary`, no automated Vitest suite, and no `vercel.json` cache/rewrite config yet.

---

### 1. Complete QA Testing Checklist

#### Search Functionality
- [ ] Blank query shows all `600` companies sorted by `Name (A–Z)`
- [ ] Exact 21-character CIN (`U61825MH1991PTC101233`) returns exactly `1` row with `Exact CIN match` pill
- [ ] Lowercase + whitespace-padded CIN (`  u61825mh1991ptc101233  `) resolves to the exact same `1` row
- [ ] Partial CIN prefix (`U61825`) shows `CIN / LLP lookup` intent badge and prefix matches
- [ ] Current name search (`Bluepeak`) ranks `Bluepeak*` starts-with hits at top
- [ ] Former-name search (`Everline Foods`) displays **`Matched former name`** pill and highlights the indigo **`Formerly:`** bar
- [ ] Suffix variation (`Bluepeak Trading Pvt. Ltd.`) ranks exact `Bluepeak Trading Private Limited` **#1**
- [ ] Copy CIN button copies exact 21-char string, switches icon to checkmark, and shows toast
- [ ] Copy company name button copies exact legal name without trailing spaces
- [ ] Clear `×` button resets query and keeps focus in input
- [ ] Pressing `/` focuses search (and does **not** hijack typing while focused in a select/input)
- [ ] Pressing `Escape` clears query when input has text
- [ ] All 3 clickable sample chips (`Bluepeak`, `Everline Foods`, `U61825MH1991PTC101233`) populate search and return expected results

#### Fuzzy Search
- [ ] Single/double typo on current name (`Blupeek`, `Kaveriya`, `Sahyadri`) returns expected entity near the top with `Similar name` pill
- [ ] Typo on former name (`Everlin Fods`) finds the renamed company or closely related entity cleanly
- [ ] 1-digit-wrong CIN (`U61825MH1991PTC101234`) returns **0 results** (zero false-positive legal entity collisions)
- [ ] 1–2 character queries (`a`, `ab`) use deterministic prefix/substring only—no fuzzy explosion
- [ ] Gibberish (`zzzzqqqxxx`) returns **0 results** with helpful tips

#### Filters & Sorting
- [ ] Status pills show accurate initial counts (`All 600`, `Active 339`, `Amalgamated 91`, `Under Liquidation 85`, `Strike Off 85`)
- [ ] Clicking an active status pill toggles back to `All`
- [ ] Selecting a State (`Maharashtra`) immediately recalculates Status pill counts (**cross-filtering**)
- [ ] Selecting a Status (`Strike Off`) immediately recalculates State dropdown counts
- [ ] Combining Query + State + Status yields exact intersection and updates `ResultsSummary`
- [ ] Active filter chips render cleanly; clicking `×` removes only that filter
- [ ] `"Clear filters"` keeps the search query; `"Reset all"` resets query, state, status, and sort
- [ ] `Relevance` appears while searching and auto-falls back to `Name (A–Z)` when query is cleared
- [ ] All sort modes verify accurately: `Name A–Z`, `Name Z–A`, `Newest incorporated`, `Oldest incorporated`, `Highest capital` (`₹4.99 Cr` first)
- [ ] Changing query, filter, or sort resets progressive pagination back to the first `30` cards

#### Responsive Design
- [ ] Test at `360×800`, `390×844` (iPhone), `768×1024` (iPad), `1024×768`, `1280×720`, and `1440×900`
- [ ] Zero horizontal page overflow (`document.documentElement.scrollWidth <= window.innerWidth`)
- [ ] `< 480px`: Header hides divider/subtitle cleanly without wrapping or overlapping count pill
- [ ] `< 640px`: Status pills scroll smoothly horizontally in one row without ugly scrollbars
- [ ] `< 640px`: State & Sort dropdowns sit side-by-side in an equal 2-column grid (stack at `≤ 380px`)
- [ ] Focusing search input and `<select>`s on iOS Safari does **not** trigger auto-zoom (`16px` font check)
- [ ] Touch devices (`hover: none`, `pointer: coarse`): Copy-name button is visible without hovering, `<kbd>/</kbd>` hint is hidden, copy buttons meet comfortable tap area
- [ ] Long company names & 21-char CINs wrap cleanly without breaking card borders
- [ ] Toast respects iPhone bottom safe-area inset and never overflows viewport width

#### Edge Cases
- [ ] Regex metacharacters in search (`.*`, `[a-z]+`, `(India)`, `a+b?`) never throw runtime errors
- [ ] Whitespace-only query (`   `) behaves identically to empty query (`600` companies)
- [ ] Duplicate company names (`321` rows share a name!) are clearly distinguishable by CIN, State, Date, Status, and Capital
- [ ] Empty CSV (header only) displays `EmptyState`, disables search, hides filters
- [ ] Missing/404 CSV (or SPA returning `index.html` with `200 OK`) triggers `ErrorState` with working `Try again` button
- [ ] Query + Filter conflict (e.g., `U61825MH1991PTC101233` + `Strike Off`) shows `NoResultsState` with exact count outside filters and `"Clear filters (show 1)"`
- [ ] Clipboard failure (simulate non-HTTPS / denied permission) displays fallback toast without unhandled console rejection
- [ ] React 19 `<StrictMode>` double-mount in dev shows zero duplicate network errors or console warnings

#### Accessibility
- [ ] Entire workflow usable via **keyboard only** (`/` → type → `Tab` to clear/pills/selects/copy → `Enter`/`Space` → `Escape`)
- [ ] Visible `:focus-visible` outline on every interactive control
- [ ] Screen reader check (NVDA / VoiceOver): reads `<label>` on search/selects, `aria-pressed` on status pills, `aria-live="polite"` count updates, copy toast announcement, and `role="alert"` on errors
- [ ] WCAG AA contrast (`≥ 4.5:1`) verified via DevTools/Lighthouse on muted text, placeholders, all 4 status badges, and `<mark>` highlights
- [ ] Status is **never** communicated by color alone (always paired with text label)
- [ ] `prefers-reduced-motion: reduce` pauses skeleton shimmer and toast slide animation

#### Performance
- [ ] Zero console errors/warnings in `npm run preview` (production mode)
- [ ] Rapid typing (`Bluepeak Trading Private Limited`) produces smooth UI with zero input lag
- [ ] Clicking `"Show 30 more"` appends smoothly without jumping scroll position
- [ ] Fuse index is built **only once** after CSV load (verify via React DevTools Profiler)
- [ ] Lighthouse (Desktop + Mobile, throttled): Performance `≥ 95`, Accessibility `≥ 95`, Best Practices `100`, SEO `≥ 90`
- [ ] Network tab confirms `companies.csv` loads once with `200 OK` and clean gzip/brotli compression

---

### 2. Optimizing the Project (High-Value Only)

Focus on improvements senior reviewers actually notice—skip premature complexity:

1. **Fix the minor `'.*'` intent bug** in [searchEngine.js](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/services/searchEngine.js) so any non-empty `rawQuery` returns `intent: 'name'` (not `'browse'`).
2. **Add a tiny `ErrorBoundary`** wrapping `<PageShell>` so an unexpected render error degrades to `<ErrorState>` instead of a blank white screen.
3. **Add URL query-param sync (`?q=&state=&status=&sort=`)** — highest ROI "senior polish" feature: makes filtered views bookmarkable and shareable among CAs/lawyers.
4. **Add Vitest unit tests** covering `normalizeCompany.js`, `searchEngine.js`, and `filterCompanies.js` (locking down every QA case above).
5. **Self-host fonts (`@fontsource/inter`, `@fontsource/jetbrains-mono`)** *if* you want zero third-party requests and guaranteed rendering inside restricted corporate proxies (optional; current Google Fonts fallback is already safe).
6. **Add `public/favicon.svg`** matching the blue shield mark so browser tabs never log a `404 /favicon.ico` in DevTools! *(Super common reviewer nit!)*
7. **Bundle note:** At `96 kB` gzipped total JS, do **not** over-engineer code-splitting unless you add heavy libraries later.

---

### 3. Preparing the GitHub Repository

Since `.git` is already initialized:

1. **Check status & cleanliness:** Run `git status` and make sure `node_modules/`, `dist/`, `.env*`, and stray editor files are excluded by [.gitignore](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/.gitignore).
2. **Verify no secrets or duplicate CSVs:** Confirm only [public/data/companies.csv](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/public/data/companies.csv) exists (not a stale root copy).
3. **Check clean commit history:** Organize commits cleanly (or squash messy WIP commits) with conventional messages, e.g.:
   - `chore: initialize Vite React project and folder architecture`
   - `feat: add CSV loader, normalization, and hybrid Fuse.js search`
   - `feat: add responsive UI, filters, cards, and accessible states`
   - `docs: add README and QA documentation`
4. **GitHub repo polish:**
   - Clear repo name (e.g., `filesure-company-search`)
   - One-line description + topics (`react`, `vite`, `fusejs`, `papaparse`, `css-modules`, `search`)
   - Attach **live Vercel URL** in the repo's *About* section
   - Add **2–3 clean screenshots or a short GIF** in `docs/` (desktop results with old-name highlight + mobile view)

---

### 4. Writing a Professional README

Senior engineers skim READMEs in 30 seconds looking for **clarity, engineering judgment, and trade-offs**—not filler. Include these exact sections:

1. **Header + Live Demo link + screenshot** (desktop + mobile)
2. **Overview:** Who it's built for (CAs, lawyers, business owners) and core capabilities
3. **Tech Stack:** React 19, Vite 8, JavaScript, CSS Modules (zero Tailwind), PapaParse, Fuse.js, React Icons
4. **Dataset Observations (huge differentiator!):**
   - `600` unique 21-char CINs, `321` companies (`53.5%`) sharing a legal name → drove disambiguation-first cards
   - `90` (`15%`) with former names → drove `Matched former name` badge & indigo strip
   - `4` statuses & `10` states → drove inline status pills + state dropdown with live cross-filtered counts
5. **Architecture & Search Strategy:**
   - Layer separation diagram (`services/` → `hooks/` → `components/`)
   - Why **hybrid deterministic + Fuse.js** beats raw Fuse.js for legal identifiers
   - Empirical Fuse threshold tuning (`0.28` missed `"Blupeek"`, `0.34` over-expanded noise, `0.30` balanced recall & precision)
6. **Project Structure:** Short annotated tree
7. **Accessibility & Performance Decisions:** keyboard shortcuts, `aria-live`, WCAG AA, `useDeferredValue`, memoized Fuse index, progressive pagination (`30`/page), `16px` mobile inputs
8. **Trade-offs & Future Improvements:** Client-side vs server-side threshold (~50k+ rows), URL state sync, Vitest suite, CIN typo suggestion, CSV export
9. **Local Setup:** `npm install`, `npm run dev`, `npm run build`, `npm run preview`

---

### 5. Deploying to Vercel

1. Push your branch (`main`) to GitHub.
2. In Vercel: **Add New → Project** → import the repository.
3. Verify build settings (auto-detected by Vite):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Optional `vercel.json` at project root for optimal static caching of the CSV and SPA fallback:
   - Cache `/assets/*` as `immutable` (hashed by Vite)
   - Cache `/data/companies.csv` briefly with `stale-while-revalidate` so dataset updates propagate cleanly
   - Rewrite unmatched routes to `/index.html` *(exclude `/data/*` so a missing CSV returns a real `404` instead of `200 OK` HTML!)*
5. **Post-deploy smoke test on the live HTTPS URL:**
   - Open DevTools → Network → confirm `/data/companies.csv` returns `200 OK` (no `404` favicon or font errors)
   - Test **copy CIN** over HTTPS (verifies real Clipboard API behavior)
   - Test on a real phone (scroll pills, focus input for no zoom, tap copy)
   - Run Lighthouse against the deployed URL

---

### 6. Final Pre-Submission Checklist

- [ ] `npm run build` succeeds cleanly with 0 errors and 0 warnings
- [ ] `npm run preview` checked with DevTools Console **completely clean** (no errors, no React warnings, no 404 favicon)
- [ ] Visual check done across `360px`, `768px`, `1280px`, and `1440px`
- [ ] Keyboard-only flow (`/`, `Tab`, `Enter`, `Escape`) tested end-to-end
- [ ] Live Vercel link opens fast, loads `600` companies, and works on mobile
- [ ] Copy CIN & Copy company name verified over live HTTPS
- [ ] `README.md` includes live demo URL, screenshot, dataset insights, architecture, search trade-offs, and local run instructions
- [ ] GitHub repo has clean commit history, proper `.gitignore`, description, topics, and live link in *About*
- [ ] You can clearly walk through **3 key engineering decisions** in an interview:
  1. Why hybrid deterministic + Fuse.js (`threshold: 0.30`) instead of raw Fuse.js
  2. Why `321` duplicate company names drove the card layout & formatting decisions
  3. How the app scales past `600` rows (pagination/virtualization → Web Worker → API/Postgres `pg_trgm` or Meilisearch)

---

If you'd like, we can execute the top high-ROI items right now: **fix the `'.*'` intent edge case + add `favicon.svg` + `vercel.json` + a polished `README.md`** (and/or add **URL query-param sync** and **Vitest tests**). Just tell me which ones you want applied.
