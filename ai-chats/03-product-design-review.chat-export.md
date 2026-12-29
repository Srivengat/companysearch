# FileSure Company Search — 03 — Senior Product Designer Pre-Launch Review

---

## User #3 — *28 Dec 2026, 12:03:30 am IST*

Act as a Senior Product Designer reviewing this application before launch.

Review:

- Layout
- Typography
- Colors
- Spacing
- Search experience
- Filters
- Empty states
- Error handling
- Mobile responsiveness
- Accessibility
- Overall usability

Suggest practical improvements that would make the application feel like a production feature on filesure.in.

Prioritize improvements from highest to lowest impact.

---

## Assistant #3 — *28 Dec 2026, 12:03:54 am IST*

<details>
<summary>Actions taken (4)</summary>

- manage_task: status
- run_command: Audit companies.csv distribution
- read_file: `task-20.log`
- run_command: Check states, duplicates, and capital range

</details>

### Pre-Launch Scope Note

Right now the codebase only contains **Feature 1** (the minimal Vite/React scaffold in [index.html](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/index.html), [src/main.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/main.jsx), and [src/App.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/App.jsx))—none of the UI, CSS, search, or cards are built yet.

So below is a **pre-build Senior Product Designer review** anchored in the *actual* [companies.csv](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/companies.csv) dataset so we lock down production-grade decisions *before* writing CSS and components.

**Real dataset signals that directly drive design:**
- **600 unique CINs (all 21 chars)**, **but only 424 unique company names** — **176 rows share a name with another company.** Disambiguation on every result is critical, not optional.
- **90 companies (15%)** have an `old_name` (single former name per row).
- **4 statuses:** `Active` (339 / 56.5%), `Amalgamated` (91 / 15.2%), `Under Liquidation` (85 / 14.2%), `Strike Off` (85 / 14.2%).
- **10 states**, evenly distributed (45–70 rows each: Delhi, Uttar Pradesh, Gujarat, Rajasthan, Karnataka, Maharashtra, West Bengal, Tamil Nadu, Kerala, Telangana).
- **Incorporation span:** `1985-01-05` to `2024-12-17`.
- **Paid-up capital:** `₹2,00,000` (₹2 L) to `₹4,99,00,000` (₹4.99 Cr).

---

### Design Review by Dimension

#### 1. Layout
- **What will fail if built naively:** Oversized marketing hero banners, giant multi-line cards (making 600 entities feel exhausting to scan), or hiding filters inside extra clicks.
- **Production standard:** Use a **compact workspace header + prominent command search bar + persistent filter bar + high-signal result rows/cards** (with a max width around `1120px–1200px` and balanced horizontal breathing room). Users should see the search bar, filters, result count, *and* the first 4–6 matching entities above the fold at `1440×900` and `1280×720`.
- **Key fix for duplicate names:** Present every company card/row with clear **scannable disambiguation columns**: Name (+ former name notice), Status badge, CIN, State, Incorporated date, and Paid-up capital—never hide State or Incorporation year behind a hover or detail click.

#### 2. Typography
- **Hierarchy:** CAs and lawyers skim dozens of legal names quickly. Separate three clear tiers:
  1. **Company Name** (15–16px, semibold, tight line-height) — primary visual anchor
  2. **Metadata** (12.5–13.5px, regular/medium, muted ink) — State, Incorporation date, Paid-up capital
  3. **CIN / Identifiers** (12.5–13px, **monospace** with `tabular-nums`, slightly letter-spaced) — makes comparing `U61825MH1991PTC101233` vs `U61825MH1991PTC101283` effortless
- **Indian financial formatting:** Format `paid_up_capital_inr` in Indian notation (`₹1.42 Cr`, `₹42.90 L`, `₹2.00 L`) with the exact formatted rupee figure (`₹1,42,00,000`) visible on hover/detail. Format `incorporated` consistently as `22 Jul 2023` (never raw `2023-07-22`).
- **Avoid:** Tiny <11px text for CINs or status pills, or ultra-light font weights (`300`) that wash out on office monitors.

#### 3. Colors
- **Brand posture for `filesure.in`:** Calm, trustworthy legal/financial palette—cool neutral surfaces (off-white canvas `#F8FAFC`, crisp white cards `#FFFFFF`, subtle `#E2E8F0` borders), deep slate ink (`#0F172A` primary, `#475569` secondary), and **one disciplined primary accent** (deep navy/indigo or royal blue for focus rings, active filter states, and links). *(We should align exact hex codes with your `filesure.in` brand palette once you share it.)*
- **Semantic status colors (never loud neon, always paired with text label + subtle dot):**
  - `Active`: muted emerald tint + dark green text (highest contrast, calm reassurance)
  - `Strike Off`: muted rose tint + deep red text (clear compliance warning)
  - `Under Liquidation`: muted amber tint + deep amber/brown text (active caution)
  - `Amalgamated`: muted indigo/slate tint + dark blue-slate text (historical/merged, not necessarily "bad")
- **Highlight color:** Use a soft warm-yellow or soft-blue highlight for matched query substrings—never harsh bright yellow that fails contrast checks.

#### 4. Spacing
- Use a strict **4px / 8px spacing scale** across the entire stylesheet so vertical rhythm feels intentional.
- Keep **related info tight** (e.g., Company Name ↔ `"Formerly: …"` = 4px) and **distinct groups separated** (Search/Filter toolbar ↔ Results list = 20–24px; Card internal padding = 16–20px; Gap between cards = 12px).
- Prevent "wall of text" fatigue by capping row/card density to 2–3 clean horizontal visual bands instead of stacking every field vertically on desktop.

#### 5. Search Experience
- **Query intent matters more than raw fuzzy matching:**
  - When a user types digits or pastes a **21-character CIN** (even with stray whitespace or lowercase), switch to strict exact/prefix identifier matching and show a subtle cue (`CIN lookup`).
  - When searching a **name**, rank exact/prefix matches above substring and fuzzy matches so typing `Bluepeak` never buries exact matches.
- **Old-name match transparency (highest UX win for the 90 renamed companies):** If a search hits `old_name`, display an unmistakable `"Matched former name"` tag plus the highlighted former name right beneath the current name.
- **One-click copy + feedback:** Put a subtle copy icon on every CIN and company name with brief confirmation (`Copied CIN`). Legal users paste these straight into MCA/ROC forms and spreadsheets.
- **Keyboard ergonomics:** Support `/` (or `Cmd/Ctrl+K`) to focus search, `Escape` to clear or close drawers, and a visible clear `×` button whenever the input has text.
- **Example query chips under the search bar (before typing):** 3 clickable examples drawn from the *real* data (e.g., a live company name, a former name, and a CIN) let first-time evaluators instantly experience every feature without guessing.

#### 6. Filters
- Because there are **only 4 statuses** and **10 states**, the filter UI can be *dramatically* cleaner than bloated enterprise sidebars:
  - **Status:** Inline quick-filter pills (`All 600`, `Active 339`, `Amalgamated 91`, `Under Liquidation 85`, `Strike Off 85`) — instant single-click toggling with zero dropdown friction.
  - **State:** Clean dropdown showing counts per state (e.g., `Maharashtra (60)`) — scales cleanly later if `filesure.in` expands to all 36 states/UTs.
  - **Sort:** Offer `Relevance` (default when searching), `Name A–Z`, `Newest Incorporated`, `Oldest Incorporated`, and `Highest Paid-up Capital` — genuinely useful for CAs prioritizing large or recently incorporated entities.
- **Live counts & active chips:** Show dynamic counts (cross-filtered or clearly labeled) and display active filter chips with a single-click `"Clear all"` whenever filters are active.

#### 7. Empty States
Distinguish clearly between **three** different zero/initial moments—don't reuse one generic `"No data found"` message:
1. **Initial browse state (no query, no filters):** Show the live directory immediately (default alphabetical or Active-first), *not* a blank screen waiting for a query. A user landing on `filesure.in` wants instant proof the dataset is rich and live.
2. **No results from search alone:** Echo the query (`No companies match "xyz..."`), suggest concrete fixes (check spelling, remove `Pvt Ltd`, search a former name or 21-char CIN), and offer clickable reset / try-example actions.
3. **No results from query + filters combined:** Point out the *active filter(s)* causing the block (`No Strike Off companies in Kerala match "Quillon"`) and offer **two** distinct recovery buttons: `"Clear filters (keep search)"` and `"Reset all"`.

#### 8. Error Handling
- **CSV load / network failure:** Friendly inline error card with a **Retry** button and clear non-technical copy (never a raw `fetch` stack trace or blank white page).
- **Partial/malformed rows:** Log parse warnings silently in dev/telemetry and gracefully skip broken lines rather than crashing the whole directory.
- **Missing individual fields:** Render `—` consistently (e.g., don't show `"Formerly: "` for the 510 companies with blank `old_name`).
- **Clipboard API failure:** Handle restricted browser contexts gracefully (don't throw an unhandled promise rejection when copying a CIN).
- **React Error Boundary:** Wrap the app root in a lightweight production error boundary so an unexpected render error displays a clean fallback instead of a blank screen.

#### 9. Mobile Responsiveness
- **Touch targets:** Minimum `44×44px` tap targets on copy icons, filter pills, clear button, and dropdowns.
- **Input zoom prevention:** Keep the search input `font-size: 16px` minimum so iOS Safari never auto-zooms when focusing.
- **Card adaptation (`< 640px`):** Stack company name + status badge at top, CIN (with copy button) on the next line, and compact `State • Incorporated • Capital` metadata below—no horizontal table scrolling.
- **Filter overflow:** Make status pills horizontally scrollable with clean fade edges (or tuck filters behind a compact `"Filters (N)"` sheet/drawer on small screens) so the search bar and first result stay visible without scrolling past 10 lines of controls.

#### 10. Accessibility
- **Semantic landmarks & labels:** Proper `<header>`, `<main>`, `<search>` (or `role="search"`), `<label htmlFor>` (visually hidden if needed, never placeholder-only), and descriptive `aria-label`s on icon-only buttons (`Copy CIN`, `Clear search`).
- **Live result announcements:** Use an `aria-live="polite"` region so screen readers announce updated counts (`"12 companies found"`) after searching or filtering.
- **Contrast & non-color cues:** Meet **WCAG AA (≥ 4.5:1)** on body text, placeholders, muted metadata, and every status badge. Never rely on badge color alone—always include the exact status text.
- **Keyboard focus:** Crisp `:focus-visible` outlines on every interactive element, logical tab order, and proper keyboard activation for clickable cards/drawers.
- **Motion:** Respect `prefers-reduced-motion: reduce` for transitions and loading skeletons.

#### 11. Overall Usability
- **Biggest realism boost for `filesure.in`:** Shareable state (syncing query/state/status to the URL query string), fast disambiguation for duplicate names, and honest data-scope labeling (e.g., `"Sample dataset · 600 companies"` or snapshot date in the header/footer so legal users always know what dataset they are verifying against).
- **Trust details:** Avoid fake `"verified"` checkmarks, made-up ROC addresses, or placeholder contact links—show only real fields from the CSV cleanly and accurately.

---

### Prioritized Improvement Roadmap (Highest → Lowest Impact)

| Priority | Improvement | Why It Matters Most |
| --- | --- | --- |
| **P0 — Critical** | **Duplicate-name disambiguation on every card** (CIN + State + Incorporated + Capital + Status always visible) | 176 of 600 rows share a company name—without this, CAs can pick the wrong legal entity. |
| **P0 — Critical** | **Old-name match badge + substring highlighting** | Directly explains *why* a renamed company appeared (15% of dataset / 90 rows). |
| **P0 — Critical** | **Strict CIN lookup vs. weighted fuzzy name search** | Prevents dangerous false-positive matches on 21-character legal identifiers while forgiving typos on names. |
| **P0 — Critical** | **Distinct Empty / No-Results / Filter-Blocked / Error states** | Eliminates dead ends; gives one-click recovery when query + filters conflict. |
| **P1 — High** | **One-click copy for CIN & legal name with confirmation toast** | Core daily workflow for CAs, lawyers, and filings. |
| **P1 — High** | **Inline Status quick-pills with counts + State dropdown with counts** | 4 statuses and 10 states make one-click filtering dramatically faster than buried dropdowns. |
| **P1 — High** | **Indian currency (`₹ Cr / ₹ L`) & readable date formatting + monospace CINs** | Immediately makes the UI feel native to Indian corporate compliance (`filesure.in`). |
| **P1 — High** | **WCAG AA contrast, `16px` mobile input, `aria-live` count, keyboard shortcuts (`/`, `Esc`)** | Production-grade accessibility and speed for power users. |
| **P2 — Medium** | **Clickable sample-search chips** (1 name, 1 old name, 1 CIN) | Instant onboarding and zero-friction discovery on first load. |
| **P2 — Medium** | **Sortable results** (`Relevance`, `Name A–Z`, `Newest/Oldest`, `Capital`) | Lets business owners/CAs prioritize active, larger, or newer entities. |
| **P2 — Medium** | **URL query-param sync** for search & filters | Enables sharing a filtered lookup link directly with a colleague or client. |
| **P2 — Medium** | **Company detail slide-over / modal** (exact `₹` capital, full name-change history, quick actions) | Keeps cards compact while supporting deeper entity inspection. |
| **P3 — Polish** | **Pagination or "Show more" windowing** (e.g., 25–30 cards initially) | Keeps initial DOM crisp and mobile scrolling lightweight for 600 rows (and ready for 60,000 later). |
| **P3 — Polish** | **CSV export of filtered results** + subtle data-snapshot footer | High delight for CAs creating compliance working sheets. |

---

### Quick Technical Heads-Up Before We Resume Building

The earlier `npm install` command failed inside the sandbox because outbound network access to `registry.npmjs.org` is blocked (`ENOTFOUND`). When you're ready to continue **Feature 1 → Feature 2 (Folder structure)**, just confirm and let me know if you'd like me to re-run `npm install` outside the sandbox (or run it yourself in your terminal) and whether you want to incorporate any of the **P0–P2** decisions above into the build order (especially **status quick-pills**, **Indian ₹ formatting**, and **clickable example chips**).
