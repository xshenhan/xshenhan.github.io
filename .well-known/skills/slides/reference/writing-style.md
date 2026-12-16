# Academic Slide Writing Style

Every visible line on a slide must be **clear, accurate, rigorous, and useful** — zero filler.

## Titles: Paper-Subsection Academic Style

Use restrained headings that read like direct translations of paper sections and
subsections, paired with section-numbered kickers:

- Good:
  - `1. Introduction` / `实时、连贯与精确控制的矛盾`
  - `2. Related Work` / `现有条件动作生成方法对比`
  - `3.1–3.2 Hybrid Representation` / `混合动作表征与因果动作分词器`
  - `5.2–5.3 Ablation Study` / `消融实验与超参数分析`
  - `Discussion I` / `多条件冲突分析与取舍机制`
  - `Discussion II` / `方法局限性与失效场景分析`
- Avoid:
  - Slogan / clickbait titles (`重塑实时可控动作生成前沿`, `首次原生打通……`)
  - Symmetrical AI clichés (`A 负责 X，B 负责 Y`, `从 X 走向 Y`)
  - Raw homework / quiz banners (`Q1 / Q2 / Q3`, `问题 1 / 3`, `HTML 研究报告`)

## Banned AI Buzzwords & Filler

Replace vague rhetoric with concrete mechanisms, equations, or measured numbers:

- Avoid: `三重张力`, `帕累托甜点`, `因果视野悖论`, `无缝掩盖`, `降维提质`,
  `原生打通`, `失效边界`, `重塑前沿`, `决定因素`, `赋能`.
- Prefer: `低延迟与精确控制的矛盾`, `延迟感知重规划`, `路点误差从 20.3 cm 降至 2.4 cm`,
  `训练上限 10s，推理窗口截断在 8s`.

## Critical Discussion Rigor

When answering discussion questions (trade-offs, conflicts, failure modes):

1. **Ground every claim in the paper's actual mechanism** (exact equation, input
   masking/overwriting rule, training sampling assumption, or Sec. Limitations).
2. **Distinguish paper facts from architectural inference** — cite `Sec.`, `Eq.`,
   or `Table` for every reported number.
3. **Keep slides concise; put full narrative in Speaker Notes** (`manifest.js`
   `notes` field, displayed in `presenter.html` and the `N` overlay).
