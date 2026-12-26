# Warm Stone Satin — Light Theme Specification

**Mood:** Sunlit architectural plaster canvas with warm satin-ivory cards, brushed champagne-pearl metallic accents, and deep espresso ink. Built to harmonize seamlessly with warm indoor desk photography.

**Best Paired With:** [Eclipse Mercury](../../dark/eclipse-mercury/DESIGN.md)

---

## Visual References

### Dashboard Layout & Color Flow
![Warm Stone Satin Dashboard](./assets/dashboard.png)

### Surface Hierarchy & Swatches
![Warm Stone Satin Color Flow](./assets/color-flow.png)

---

## Color Tokens

| Role | Token | Value | Usage |
|---|---|---|---|
| Warm Plaster | `--bg` | `#F3F1EC` | Main canvas with warm sunlit radial gradients |
| Satin Ivory | `--bg-elev` | `#FAF9F6` | KPI cards, chat container, calendar/progress cards |
| Stone Sunk | `--bg-sunk` | `#E8E3DA` | Left navigation rail, prompt composer well, progress tracks |
| Glass Surface | `--surface` | `rgba(250, 249, 246, 0.80)` | Search pill, quick chips, secondary buttons, feed rows |
| Surface Hover | `--surface-hover` | `rgba(255, 254, 251, 0.98)` | Hover states, user chat bubbles |
| Translucent Nav | `--glass` | `rgba(250, 249, 246, 0.88)` | Floating bars with `backdrop-filter: blur(14px)` |
| Hairline Border | `--border` | `rgba(28, 24, 18, 0.09)` | Warm charcoal hairline dividers |
| Strong Border | `--border-strong` | `rgba(28, 24, 18, 0.18)` | Search bar, focused inputs, button edges |
| Espresso Ink | `--text` | `#181512` | Headings, KPI numerals, primary body copy |
| Taupe Mist | `--text-dim` | `#635C53` | Subtitles, timestamps, inactive nav links |
| Faint Sand | `--text-faint` | `#948C81` | Input placeholders, micro-labels |
| Primary Accent | `--accent` | `#181512` | Solid dark espresso pill CTAs, active dots |
| Ink on Accent | `--accent-ink` | `#FAF9F6` | Text inside solid `#181512` buttons |
| Champagne Pearl | `--metal-grad` | `linear-gradient(125deg, #FFFFFF 0%, #ECE6DB 52%, #D8CFC0 100%)` | Active sidebar pill, circular icon buttons, metallic docks |
| Highlight Card | `--promo-grad` | `radial-gradient(circle at 82% 18%, rgba(255,252,246,0.96), transparent 55%), linear-gradient(135deg, #FFFFFF 0%, #EFE9DE 52%, #DCD2C2 100%)` | Featured bottom-right suggestion card |
| Semantic Positive | `--status-ok` | `#15803D` | Completion badges, positive deltas, primary progress bar |
| Semantic Warm | `--status-warn` | `#B45309` | In-progress / attention progress bar & activity badge |
| Semantic Earth | `--status-alt` | `#6A4E2E` | Tertiary progress bar |

---

## Ready-to-Use CSS Variables

```css
:root[data-theme='light'] {
  color-scheme: light;
  --bg: #f3f1ec;
  --bg-elev: #faf9f6;
  --bg-sunk: #e8e3da;
  --surface: rgba(250, 249, 246, 0.80);
  --surface-hover: rgba(255, 254, 251, 0.98);
  --glass: rgba(250, 249, 246, 0.88);
  --border: rgba(28, 24, 18, 0.09);
  --border-strong: rgba(28, 24, 18, 0.18);
  --text: #181512;
  --text-dim: #635c53;
  --text-faint: #948c81;
  --accent: #181512;
  --accent-ink: #faf9f6;
  --metal-grad: linear-gradient(125deg, #ffffff 0%, #ece6db 52%, #d8cfc0 100%);
  --promo-grad: radial-gradient(circle at 82% 18%, rgba(255, 252, 246, 0.96), transparent 55%),
                linear-gradient(135deg, #ffffff 0%, #efe9de 52%, #dcd2c2 100%);
  --input-glow: 0 8px 26px -10px rgba(28, 24, 18, 0.14), 0 0 0 1px rgba(28, 24, 18, 0.12);
  --status-ok: #15803d;
  --status-warn: #b45309;
  --status-alt: #6a4e2e;
}
```

---

## Dashboard Component Flow

1. **Warm Daylight Canvas:** `#F3F1EC` plaster base with soft ivory radial highlights creates an inviting tactile workspace free of sterile cool glare.
2. **Sidebar Rail (`--bg-sunk`):** Active tab glows softly in `--metal-grad` champagne pearl (`#ECE6DB` → `#D8CFC0`) with crisp `#181512` typography.
3. **KPI Cards & Chat (`--bg-elev`):** Warm `#FAF9F6` satin cards frame espresso numerals (`#181512`) and warm taupe metadata (`#635C53`).
4. **Prompt Composer:** Recessed `#E8E3DA` input bar with subtle warm elevation shadow and champagne-pearl send button.
5. **Featured Card:** Uses `--promo-grad` champagne pearl paired with a solid `#181512` pill CTA (`#FAF9F6` text) for calm, editorial emphasis.

---

## Do / Don't

- **Do** warm your borders and shadows (`rgba(28, 24, 18, ...)`) rather than using cool blue-slate greys.
- **Do** pair with warm ambient desk renders, terracotta/bronze accents, or editorial typography.
- **Don't** use stark `#000000` or cold `#CBD5E1` borders — they clash against `#F3F1EC` plaster.
- **Don't** over-saturate status indicators; keep green/amber/earth restrained and legible.
