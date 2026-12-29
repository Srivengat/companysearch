# FileSure Company Search — 10 — Feature 8: Company Cards

---

## User #11 — *28 Dec 2026, 12:17:17 am IST*

proceed

---

## Assistant #14 — *28 Dec 2026, 12:18:19 am IST*

<details>
<summary>Actions taken (16)</summary>

- write_file: `src\utils\formatters.js`
- write_file: `src\utils\highlightMatches.js`
- write_file: `src\hooks\useCopyToClipboard.js`
- write_file: `src\components\ui\HighlightedText.jsx`
- write_file: `src\components\ui\StatusBadge.jsx`
- write_file: `src\components\ui\StatusBadge.module.css`
- write_file: `src\components\ui\IdentifierTag.jsx`
- write_file: `src\components\ui\IdentifierTag.module.css`
- write_file: `src\components\ui\Toast.jsx`
- write_file: `src\components\ui\Toast.module.css`
- write_file: `src\components\results\CompanyCard.jsx`
- write_file: `src\components\results\CompanyCard.module.css`
- write_file: `src\components\results\CompanyList.jsx`
- write_file: `src\components\results\CompanyList.module.css`
- edit_file: `src\App.jsx`
- run_command: Build and verify card formatters

</details>

### Feature 8 Complete: Company Cards

Company cards and reusable compliance UI primitives are built and verified with a clean production build (`vite build` passed in 902ms — CSS 3.70 kB gzipped, JS 91.77 kB gzipped).

**Files created / updated**
- **Utilities & hooks**
  - [formatters.js](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/utils/formatters.js) — Indian capital notation (`₹1.42 Cr`, `₹2.00 L`) with exact `₹1,42,00,000` tooltip, readable dates (`22 Jul 2023`), status variant mapping, and human-friendly match-badge labels
  - [highlightMatches.js](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/utils/highlightMatches.js) — safe character-slice matcher for `<mark>` highlighting (zero `dangerouslySetInnerHTML`)
  - [useCopyToClipboard.js](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/hooks/useCopyToClipboard.js) — clipboard copy helper with safe error handling and auto-clearing toast state
- **Reusable UI primitives (`src/components/ui/`)**
  - [StatusBadge.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/ui/StatusBadge.jsx) + [StatusBadge.module.css](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/ui/StatusBadge.module.css) — muted semantic badge + dot + text label (never color alone)
  - [HighlightedText.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/ui/HighlightedText.jsx) — renders highlighted matches safely as React elements
  - [IdentifierTag.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/ui/IdentifierTag.jsx) + [IdentifierTag.module.css](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/ui/IdentifierTag.module.css) — monospace CIN badge with one-click copy + check confirmation
  - [Toast.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/ui/Toast.jsx) + [Toast.module.css](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/ui/Toast.module.css) — `aria-live="polite"` confirmation toast
- **Results components (`src/components/results/`)**
  - [CompanyCard.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/results/CompanyCard.jsx) + [CompanyCard.module.css](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/results/CompanyCard.module.css) — 3-band layout engineered to disambiguate the **321 shared-name rows**:
    1. Legal name (with copy-on-hover/focus button) + match explanation pill (`Matched former name`, `Similar name`, `Exact CIN match`) + `<StatusBadge>`
    2. Conditional `"Formerly:"` strip (highlighted with indigo accent when the search hit the old name)
    3. Disambiguation metadata bar: `<IdentifierTag>`, State, Incorporated date, and Indian-formatted Paid-up Capital
  - [CompanyList.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/results/CompanyList.jsx) + [CompanyList.module.css](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/components/results/CompanyList.module.css) — progressive rendering (`30` cards initially + `"Show 30 more"`) so initial DOM stays light
- [App.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/App.jsx) — connects `CompanyList`, `useCopyToClipboard`, and `Toast` (resets pagination cleanly via `key` when the query changes—no `useEffect` needed)

---

### Engineering Notes

**Why this approach was chosen**
- **Disambiguation-first card anatomy:** Because **53.5%** of rows share a name with another company, State, Incorporation Date, CIN, Status, and Paid-up Capital are always visible on every card—never hidden behind a hover or click.
- **Explicit old-name transparency:** Highlighting both the `"Matched former name"` pill and the `"Formerly:"` bar immediately answers *"Why did this company show up?"*
- **Indian currency (`₹ Cr / ₹ L`) + exact hover tooltip:** Matches how Indian CAs, lawyers, and founders read balance sheets while keeping the exact rupee figure one hover away.
- **Progressive batching (`PAGE_SIZE = 30`) via `key` reset:** Keeps mobile scrolling smooth without adding a virtualization library or fragile scroll-reset `useEffect`s.

**Possible alternatives**
- **Dense HTML `<table>`:** Great on wide desktop monitors for rapid column comparisons, though less flexible for former-name strips and requires card fallback on mobile anyway.
- **Virtualization (`react-window` / TanStack Virtual):** Ideal if rendering thousands of rows simultaneously; progressive `"Show more"` is simpler, preserves native `Ctrl+F` browser search, and has zero layout measurement quirks.
- **Dangerously-injected `<mark>` strings:** Shorter to write, but creates unnecessary XSS risk and breaks clean React diffing.

**Best practices followed**
- Zero `dangerouslySetInnerHTML` — match highlighting maps directly to React elements.
- `tabular-nums` + `JetBrains Mono` align CINs and capital figures cleanly.
- Copy buttons stay subtle until hover/focus so cards remain visually calm while remaining 100% keyboard-accessible.
- `role="status"` + `aria-live="polite"` on `<Toast>` announces copies to screen readers.
- Uncaught clipboard rejections prevented inside `useCopyToClipboard`.

**Potential improvements**
- In **Feature 13 (Responsive design)**, make the card’s capital align cleanly on narrow phones and ensure the copy-name button is always tappable on touch devices (`@media (hover: none)`).
- Add a **multi-word token highlighter** so queries like `"Everline Foods"` with extra words highlight each matching word even when separated.
- Add a **slide-over detail drawer** later if additional MCA fields (directors, registered address, charges) are added to the dataset.

---

Ready to proceed to **Feature 9: Filters** (inline Status quick-pills with live counts, State dropdown with counts, Sort control, removable active filter chips, and `"Clear all"`)?

---

## Assistant #15 — *28 Dec 2026, 12:18:30 am IST*

Formatter and highlighter checks passed cleanly (`₹1.42 Cr`, `₹2.00 L`, `₹1,42,00,000`, `22 Jul 2023`, exact `<mark>` slices). Ready for your confirmation to proceed to **Feature 9: Filters**.
