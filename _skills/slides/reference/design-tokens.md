# Visual Design Tokens & Layout Rules

Visual contract based on **Keynote Minimalist Light** + Apple-inspired tokens.

## Palette

| Role | Token | Value | Usage |
| --- | --- | --- | --- |
| Canvas | `--canvas` | `#FFFFFF` | Primary slide background |
| Subtle tint | `--tint` | `#F7F7F9` | Segmented controls, timeline stage, highlight boxes |
| Primary ink | `--ink` | `#1D1D1F` | Headlines, key numbers, emphasis |
| Secondary ink | `--ink-2` | `#424245` | Body copy, table cells |
| Muted ink | `--muted` | `#6E6E73` | Captions, axis labels, secondary descriptions |
| Subtle ink | `--subtle` | `#86868B` | Page numbers, citation footnotes |
| Hairline | `--hairline` | `rgba(0,0,0,0.09)` | Section dividers, table rows |
| Primary accent | `--accent` | `#0071E3` | Highlighted row/bar, active focus border, primary curve |
| Semantic accents | `--good` / `--warn` / `--danger` | `#16794A` / `#B25E09` / `#C92A2A` | Use sparingly for checkmarks, trade-offs, stalls/conflicts |

## Stage & Typography

- **Canonical canvas**: `1280 × 720` (`padding: 46px 64px 36px`), scaled proportionally
  to any viewport via `assets/slide-runtime.js`.
- **Section kicker**: `13px`, uppercase, bold, `--accent`.
- **Slide title**: `32px`, bold, tight tracking `-0.025em`.
- **Body / points**: `14.5px–16px`, line-height `1.48–1.56`.
- **Hero numbers**: `32px–40px`, bold monospace or display sans.
- **Tables**: Academic LaTeX `booktabs` style (`2px` top/bottom rules, `1.2px`
  header rule, subtle row hairlines, no outer box border, single blue tint for `Ours`).

## Anti-Clutter Rules

- **No card-soup**: Do not wrap every paragraph or bullet in a bordered rounded box.
  Use open whitespace, thin vertical accent bars (`.point`), and hairline dividers.
- **3-second test**: One visual focal point (figure, chart, table, or interactive
  diagram) per slide. Target 30–80 words of visible text on content slides.
- **Zero overlap with footer**: Always reserve at least `24px` bottom breathing
  room above `.cite-foot` and `.pg`.
- **SVG text safety**: Anchor leftmost labels with `text-anchor="start"` and
  rightmost labels with `text-anchor="end"` so they never clip at SVG boundaries.
  Never squeeze numbers into narrow stacked-bar slivers (< 6% width) — put the
  value cleanly in the bar header instead.
- **Top-to-bottom highlight invariant**: When interactive tabs step left-to-right,
  any companion list on the right MUST highlight strictly top-to-bottom (`0 → 1 → 2`).
