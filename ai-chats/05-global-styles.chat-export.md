# FileSure Company Search — 05 — Feature 3: Global Styles

---

## User #6 — *28 Dec 2026, 12:07:40 am IST*

proceed

---

## Assistant #8 — *28 Dec 2026, 12:08:08 am IST*

<details>
<summary>Actions taken (5)</summary>

- write_file: `src\styles\tokens.css`
- write_file: `src\styles\global.css`
- edit_file: `index.html`
- edit_file: `src\main.jsx`
- run_command: Verify global styles build

</details>

### Feature 3 Complete: Global Styles

The design token system and global base styles are in place and verified with a clean production build (`dist/assets/index-*.css` — 1.48 kB gzipped).

**Files created / updated**
- [tokens.css](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/styles/tokens.css) — CSS Custom Properties for:
  - Calm legal/financial surfaces, borders, and WCAG AA ink tokens
  - One restrained corporate blue brand accent (`#1d4ed8`)
  - Semantic status palette aligned with all 4 real dataset statuses (`Active`, `Amalgamated`, `Under Liquidation`, `Strike Off`) plus neutral fallback
  - Match highlight (`<mark>`), spacing scale (`4px` base), typography scale (`Inter` + `JetBrains Mono`), radii, subtle elevation shadows, focus ring, transitions, and z-index scale
- [global.css](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/styles/global.css) — minimal CSS reset, `flex`-column `#root` shell for sticky-footer layout, inherited form typography, keyboard-only `:focus-visible` outlines, styled `<mark>`, `.sr-only` accessibility utility, and `prefers-reduced-motion` support
- [index.html](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/index.html) — preconnected Google Fonts (`Inter` and `JetBrains Mono`) with clean system fallbacks
- [main.jsx](file:///c:/Users/srive/Downloads/college/PROJECTS/filesure/src/main.jsx) — imports `tokens.css` before `global.css` so every token is available globally

---

### Engineering Notes

**Why this approach was chosen**
- **Two-file split (`tokens.css` + `global.css`):** Separating visual *decisions* (colors, type, spacing) from *browser normalization* means rebranding to exact `filesure.in` hex codes later requires editing only one file—zero hunting through components.
- **Explicit dataset-matched status tokens:** Pre-defining `Active`, `Amalgamated`, `Under Liquidation`, and `Strike Off` with distinct muted backgrounds, borders, dots, and dark accessible ink ensures consistent compliance cues everywhere.
- **Dedicated monospace font (`JetBrains Mono`):** 21-character CINs become dramatically easier for CAs and lawyers to visually compare and catch single-character differences.
- **`:focus-visible` instead of `:focus`:** Keeps mouse clicks clean while giving keyboard users unmistakable blue outlines.

**Possible alternatives**
- **Normalize.css or CSS `@layer` resets:** Useful in large multi-package design systems; unnecessary overhead for a self-contained app with our own CSS Modules.
- **System-only fonts (no Google Fonts):** Zero network latency and slightly faster first paint in offline/corporate-proxy environments; we kept clean system fallbacks so the app still looks sharp even if Google Fonts is blocked.
- **Tailwind / utility CSS:** Explicitly ruled out by your stack requirement; CSS Custom Properties + CSS Modules achieve the same design-system consistency in pure CSS.

**Best practices followed**
- `box-sizing: border-box` globally prevents padding/border overflow bugs.
- Every primary/secondary text color and status text/background pair maintains WCAG AA (≥ 4.5:1) contrast.
- `prefers-reduced-motion: reduce` respects OS accessibility settings.
- Semantic `<mark>` styled once globally so search highlights look cohesive across company names, old names, and CINs.
- Minimal `.sr-only` helper ready for accessible search labels and `aria-live` result announcements.

**Potential improvements**
- **Self-host fonts** (`@fontsource/inter`, `@fontsource/jetbrains-mono`) for zero external font requests, guaranteed rendering inside locked-down corporate networks, and zero flash-of-unstyled-text.
- **Dark mode tokens** via `@media (prefers-color-scheme: dark)` or a `[data-theme="dark"]` override block—trivial to add later because every component will reference semantic tokens rather than raw hex values.
- **Exact `filesure.in` brand alignment:** Swap `--color-primary*` and font family values in `tokens.css` once exact brand guidelines are finalized.

---

Ready to proceed to **Feature 4: Layout** (`AppHeader`, `PageShell`, `AppFooter`, and semantic workspace framing in `App.jsx`)?
