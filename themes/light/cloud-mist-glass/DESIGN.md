# Cloud Mist Glass — Light Theme Specification

**Mood:** Airy frosted-glass fintech daylight over a soft pastel sky-blue (`#BBD4E4`), warm champagne-sand (`#E8E1D4`), and pale aqua (`#D7E6EC`) ambient wash. High-contrast `#0B0D10` obsidian ink and pill controls sit cleanly on translucent white glass cards with `#6EC7DF` cloud-aqua toggles.

**Best Paired With:** [Titanium Nebula](../../dark/titanium-nebula/DESIGN.md)

---

## Visual References

### Dashboard Layout & Color Flow
![Cloud Mist Glass Dashboard](./assets/dashboard.png)

### Surface Hierarchy & Swatches
![Cloud Mist Glass Color Flow](./assets/color-flow.png)

---

## Color Tokens

| Role | Token | Value | Usage |
|---|---|---|---|
| Mist Base | `--bg` | `#DDE8F0` | Base glacial-mist canvas layered under `--sky-mesh` |
| Frosted Glass | `--bg-elev` | `rgba(255, 255, 255, 0.58)` | KPI cards, chat container, right-rail panels with `backdrop-filter: blur(28px)` |
| Sunk / Sidebar | `--bg-sunk` | `rgba(246, 249, 252, 0.46)` | Left navigation rail, prompt composer pill, subtle input wells |
| Glass Surface | `--surface` | `rgba(255, 255, 255, 0.48)` | Search pill, quick-action chips, secondary buttons, feed rows |
| Surface Hover | `--surface-hover` | `rgba(255, 255, 255, 0.80)` | Hover states, user chat bubbles |
| Translucent Nav | `--glass` | `rgba(255, 255, 255, 0.28)` | App frame and floating bars with `backdrop-filter: blur(28px)` so the blue/sand mesh shines through |
| Hairline Border | `--border` | `rgba(11, 13, 16, 0.08)` | Subtle list dividers inside cards |
| Strong Border | `--border-strong` | `rgba(11, 13, 16, 0.16)` | Focused controls and secondary button edges |
| Specular Edge | `--border-frost` | `rgba(255, 255, 255, 0.88)` | Crisp 1px white specular highlight on every glass card & pill |
| Obsidian Ink | `--text` | `#0B0D10` | Headings, balances, KPI numerals, primary body text |
| Slate Secondary | `--text-dim` | `#505760` | Descriptions, subtitles, dates, inactive nav links |
| Mist Faint | `--text-faint` | `#7B828B` | Timestamps (`Yesterday`, `08.10 AM`), search & input placeholders |
| Primary Accent | `--accent` | `#0B0D10` | Active navigation pill, primary CTAs, circular send button |
| Ink on Accent | `--accent-ink` | `#FFFFFF` | Text & icons inside `#0B0D10` pills and buttons |
| Cloud Aqua | `--aqua` | `#6EC7DF` | Active switches/toggles, status dots, primary allocation bar |
| Deep Aqua | `--aqua-deep` | `#1E8BA8` | Readable positive deltas & secondary aqua text on light glass |
| Obsidian Pill | `--metal-grad` | `linear-gradient(135deg, #1B1F26 0%, #0B0D10 100%)` | Active sidebar pill, primary CTA, circular send button |
| Highlight Card | `--promo-grad` | `radial-gradient(circle at 86% 14%, rgba(110,199,223,0.34), transparent 56%), linear-gradient(135deg, rgba(255,255,255,0.94) 0%, rgba(232,225,212,0.88) 52%, rgba(196,217,228,0.92) 100%)` | Featured bottom-right insight card |
| Sky & Sand Mesh | `--sky-mesh` | Four-stop radial backdrop (see CSS) | Fixed pastel sky-blue (`#BBD4E4`), sand (`#E8E1D4`), and aqua (`#D7E6EC`) ambient wash |
| Semantic Positive | `--status-ok` | `#1E8BA8` | Positive deltas, active indicators, primary progress bar |
| Semantic Attention | `--status-warn` | `#B47828` | Warm sand-amber attention indicator |
| Semantic Neutral | `--status-alt` | `#0B0D10` | Tertiary progress bar |

---

## Ready-to-Use CSS Variables

```css
:root[data-theme='light'] {
  color-scheme: light;
  --bg: #dde8f0;
  --bg-elev: rgba(255, 255, 255, 0.58);
  --bg-sunk: rgba(246, 249, 252, 0.46);
  --surface: rgba(255, 255, 255, 0.48);
  --surface-hover: rgba(255, 255, 255, 0.80);
  --glass: rgba(255, 255, 255, 0.28);
  --border: rgba(11, 13, 16, 0.08);
  --border-strong: rgba(11, 13, 16, 0.16);
  --border-frost: rgba(255, 255, 255, 0.88);
  --text: #0b0d10;
  --text-dim: #505760;
  --text-faint: #7b828b;
  --accent: #0b0d10;
  --accent-ink: #ffffff;
  --aqua: #6ec7df;
  --aqua-deep: #1e8ba8;
  --metal-grad: linear-gradient(135deg, #1b1f26 0%, #0b0d10 100%);
  --promo-grad: radial-gradient(circle at 86% 14%, rgba(110, 199, 223, 0.46), transparent 58%),
                linear-gradient(135deg, rgba(255, 255, 255, 0.90) 0%, rgba(232, 221, 204, 0.82) 48%, rgba(158, 205, 232, 0.88) 100%);
  --sky-mesh: radial-gradient(ellipse 68% 58% at 12% 10%, rgba(136, 194, 228, 0.88) 0%, transparent 62%),
              radial-gradient(ellipse 64% 62% at 90% 18%, rgba(124, 194, 230, 0.86) 0%, transparent 60%),
              radial-gradient(ellipse 58% 54% at 48% 52%, rgba(234, 222, 204, 0.82) 0%, transparent 62%),
              radial-gradient(ellipse 72% 54% at 22% 92%, rgba(142, 212, 228, 0.82) 0%, transparent 60%),
              radial-gradient(ellipse 55% 50% at 86% 88%, rgba(168, 208, 232, 0.72) 0%, transparent 58%);
  --frost-blur: 28px;
  --shadow-card: 0 10px 32px rgba(11, 13, 16, 0.05), 0 1px 3px rgba(11, 13, 16, 0.04);
  --input-glow: 0 8px 24px -10px rgba(11, 13, 16, 0.12), 0 0 0 1px rgba(255, 255, 255, 0.92);
  --status-ok: #1e8ba8;
  --status-warn: #b47828;
  --status-alt: #0b0d10;
}
```

---

## Dashboard Component Flow

1. **Ambient Sky & Sand Wash:** Layer `--sky-mesh` on a fixed `::before` pseudo-element over `#EAECEF` so soft sky-blue (`#BBD4E4`), warm champagne sand (`#E8E1D4`), and pale aqua (`#D7E6EC`) glow gently behind frosted cards.
2. **Sidebar Rail (`--bg-sunk`):** Translucent mist rail with `1px` hairline border; inactive links in `--text-dim` (`#5B6168`), and only the active route uses the `--metal-grad` `#0B0D10` pill with `#FFFFFF` ink.
3. **KPI Cards & Chat (`--bg-elev`):** Translucent `rgba(255, 255, 255, 0.72)` glass panels with `blur(28px)`, `--border-frost` specular edge, `#0B0D10` tabular numerals, and `--aqua-deep` (`#1E8BA8`) deltas.
4. **Prompt Composer:** Pill-shaped `--bg-sunk` well with `--input-glow`, `--text-faint` (`#848A92`) placeholder, and a solid `#0B0D10` circular send button.
5. **Right Rail & Featured Card:** Info rows use `--border` hairline dividers with `#6EC7DF` active toggle switches; the bottom featured card uses `--promo-grad` with a solid `#0B0D10` pill CTA.

---

## Do / Don't

- **Do** keep font contrast crisp using `#0B0D10` for primary copy/numerals, `#5B6168` for secondary labels, and `#848A92` for faint timestamps/placeholders.
- **Do** pair every frosted `--bg-elev` card with `--border-frost` (`rgba(255, 255, 255, 0.90)`) and `--sky-mesh` behind it so the glass depth reads naturally.
- **Don't** use `#6EC7DF` directly for small body text on white glass — use `--aqua-deep` (`#1E8BA8`) for readable text and reserve `#6EC7DF` for toggles, dots, and progress fills.
- **Don't** replace the ambient sky-and-sand mesh with a flat `#FFFFFF` background or heavy dark drop shadows.
