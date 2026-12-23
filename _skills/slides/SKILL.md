---
name: slides
description: >-
  Build publication-grade, interactive HTML academic presentation decks for
  paper reading, conference talks (SIGGRAPH/CVPR/ICLR/RSS), and group seminars.
  Uses a modular one-file-per-slide web architecture, Keynote Minimalist Light
  design system, paper-subsection academic copy, keyboard step animations
  (ArrowDown/ArrowUp/Space), auto-hiding audience bar, dual-screen Presenter
  Mode, and headless Chrome visual QA. Triggers: "做ppt", "paper reading slide",
  "HTML slides", "学术汇报", "组会PPT", "演讲者模式", "research slides".
---

# Academic HTML Slides (`slides`)

Build serious academic talks as clean, modular static websites — not text walls
stuffed into slideware. Distilled from Chaoqi Liu's *AI-era scientific slides*
workflow and real conference/seminar decks.

## Core Principles

1. **Modular static web architecture (one file per slide).**
   Never dump a whole talk into one giant `index.html`. Keep a thin shell
   (`index.html` + `presenter.html`), shared CSS/runtime (`assets/`), canonical
   data (`data/*.json`), cropped figures (`media/`), a manifest (`slides/manifest.js`),
   and one standalone HTML file per slide (`slides/01-*.html`).
   - Must work both offline via `file://` double-click AND on static hosting
     (GitHub Pages / Cloudflare Pages) with zero build step.
2. **Keynote Minimalist Light visual contract.**
   Open white canvas (`#FFFFFF`), restrained single accent (`#0071E3`), subtle
   hairlines, academic `booktabs` tables, generous whitespace. Avoid card-soup
   (do not wrap every bullet in a bordered gray box). See `reference/design-tokens.md`.
3. **Academic copy discipline (zero AI fluff).**
   - **Titles**: Use restrained paper-subsection style headings (e.g.,
     `混合动作表征与因果动作分词器`, `消融实验与超参数分析`), not slogan/clickbait
     titles or raw homework prompts (`Q1 / Q2 / Q3` banners).
   - **Body**: Every sentence must be clear, accurate, rigorous, and useful.
     Pass the 3-second readability test; move full verbal explanations into
     `manifest.js` `notes` (Presenter View / `N` key). See `reference/writing-style.md`.
   - **Source of truth**: Lock paper metrics in `data/metrics.json` first; verify
     every figure/table number against the PDF visually before citing it.
4. **Native interaction & Keynote-grade controls.**
   - **`↓` / `Space` / `PageDown`**: Step through in-slide animations/tabs via
     `SLIDE_STEPS` or `[data-reveal="N"]`, then automatically advance to the next
     slide after the final step.
   - **`↑` / `PageUp`**: Rewind one step, or jump to the previous slide's final step.
   - **`←` / `→`**: Jump directly between slides.
   - **Visual order invariant**: Interactive tabs MUST start on the far left
     (index `0`), and stepping left-to-right MUST highlight companion points
     strictly top-to-bottom (never middle → top → bottom).
   - **Auto-hide audience bar**: Bottom controls auto-hide when the mouse is away
     from the bottom edge so the projector screen stays distraction-free.
   - **Dual-screen Presenter Mode (`P`)**: Opens `presenter.html` (dark studio
     layout: elapsed timer, wall clock, live mirrored current slide, next-slide
     preview, adjustable-size speaker notes) synced bidirectionally with
     `index.html` via `BroadcastChannel` + `postMessage` + `localStorage`.

## Standard Workflow

1. **Read source & lock facts.**
   Read the full paper PDF (both `pdftotext` AND rendered pages via `pdftoppm`
   to visually verify table columns). Save key numbers in `data/metrics.json`.
   If the user gave discussion questions, weave them naturally into Motivation /
   Discussion / Limitations slides instead of printing raw `Q1/Q2/Q3` banners.
2. **Extract crisp media assets.**
   Crop vector diagrams/figures from the PDF at 300 DPI:
   ```bash
   pdftoppm -png -r 300 -f <page> -l <page> -x <x> -y <y> -W <w> -H <h> -singlefile paper.pdf media/fig1
   ```
   Visually inspect every crop. For large 3D renders (>500 KB), resize to ~1500 px
   wide JPEG (`sips -Z 1500` + quality 88) to keep web loads and git pushes fast.
3. **Scaffold from `templates/`.**
   Copy `templates/index.html`, `templates/presenter.html`, `templates/assets/`,
   and `templates/manifest.example.js` into the target deck directory. Update
   `VER` in `index.html`, `presenter.html`, and `<link>/<script>` tags whenever
   deploying updates to GitHub Pages (which sends `cache-control: max-age=600`).
4. **Author slides (`slides/01-*.html` .. `slides/NN-*.html`).**
   - Canonical stage is fixed `1280 × 720`, auto-scaled by `assets/slide-runtime.js`.
   - Use **interactive widgets** only where they genuinely explain a dynamic
     mechanism (multi-step pipelines, latency timelines, ablation curve switchers,
     conflict/trade-off comparisons).
   - For interactive multi-state slides, register steps with:
     ```js
     window.SLIDE_STEPS.register(order.length, renderByIdx);
     // On manual tab click:
     window.SLIDE_STEPS.set(idx);
     ```
   - For simple progressive reveals, add `data-reveal="1"`, `data-reveal="2"` to
     elements — `slide-runtime.js` wires them automatically.
5. **Verify links, data, and rendered visuals (REQUIRED).**
   - Run `python3 scripts/verify_deck.py <deck_dir>` to confirm manifest integrity
     and zero broken local asset paths.
   - Render ALL slides at `1280×720` with headless Chrome (`scripts/render_qa.sh`)
     and visually inspect the PNGs for text overflow, footer collision, SVG label
     clipping, and step-order alignment. Fix and re-check before shipping.
6. **Deploy cleanly (if hosting on GitHub Pages).**
   - Never add homepage links unless requested.
   - Ensure no unescaped `{{` or `{%` Liquid tags in HTML/JS if Jekyll is active.
   - Push with `git -c http.version=HTTP/1.1 push` if large media triggers HTTP/2 408.
   - Verify HTTP 200 on the entry page, one slide, `presenter.html`, and one image.

## Files in This Skill

- `reference/design-tokens.md` — Palette, typography, layout rules, and anti-clutter checklist.
- `reference/writing-style.md` — Academic title conventions, banned AI clichés, and copy rigor checks.
- `templates/` — Drop-in audience shell (`index.html`), dual-screen `presenter.html`,
  `assets/{deck.css,slide.css,slide-runtime.js,deck-preload.js}`, and `manifest.example.js`.
  - **Adjacent-slide & video preloading**: `index.html` wires `assets/deck-preload.js`
    (`createDeckPreloader({ ahead: 2, behind: 1 })`) to keep adjacent slides rendered in
    hidden iframes, set `<video preload="auto">` to warm buffers while pausing background
    media, and filter `postMessage` events with `preloader.isCurrentWindow(e.source)`.
  - **Bero `/blogs/` origin & floating nav**: `xshan.site/blogs/*` is served from Bero
    (`/srv/xshan-blogs/public/blogs/`) and auto-synced on push to `main` via
    `.github/workflows/sync-blogs-bero.yml`. Keep `<script src="/blogs/__nav/nav.js" defer></script>`
    before `</body>` in deck `index.html` files for the floating breadcrumb bar.
- `scripts/verify_deck.py` — Automated manifest + local asset + link checker.
- `scripts/render_qa.sh` — Headless Chrome 1280×720 batch screenshot script for visual QA.
