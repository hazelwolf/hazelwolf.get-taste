# Eclipse Mercury — Dark Theme Specification

**Mood:** Deep carbon black warmed with smoked pewter, champagne-silver metallics, and subtle solar-corona dust highlights. Designed to harmonize with warm studio renders and hardware photography.

**Best Paired With:** [Warm Stone Satin](../../light/warm-stone-satin/DESIGN.md)

---

## Visual References

### Dashboard Layout & Color Flow
![Eclipse Mercury Dashboard](./assets/dashboard.png)

### Surface Hierarchy & Swatches
![Eclipse Mercury Color Flow](./assets/color-flow.png)

---

## Color Tokens

| Role | Token | Value | Usage |
|---|---|---|---|
| Carbon Void | `--bg` | `#060607` | Main viewport background with faint warm corona wash |
| Mercury Elevated | `--bg-elev` | `#101012` | KPI cards, chat container, calendar/progress cards |
| Sunk / Sidebar | `--bg-sunk` | `#09090A` | Left navigation rail, prompt composer well, progress tracks |
| Glass Surface | `--surface` | `rgba(223, 219, 210, 0.042)` | Search pill, quick chips, secondary buttons, feed rows |
| Surface Hover | `--surface-hover` | `rgba(223, 219, 210, 0.075)` | Hover states, user chat bubbles |
| Translucent Nav | `--glass` | `rgba(16, 16, 18, 0.80)` | Floating bars with `backdrop-filter: blur(14px)` |
| Hairline Border | `--border` | `rgba(223, 219, 210, 0.10)` | Default card and divider strokes |
| Strong Border | `--border-strong` | `rgba(223, 219, 210, 0.22)` | Search bar, focused inputs, primary button edge |
| Warm Pearl Text | `--text` | `#F4F1EC` | Headings, KPI numerals, primary body copy |
| Ash Mist Text | `--text-dim` | `#A39E96` | Descriptions, timestamps, sidebar inactive items |
| Faint / Placeholder | `--text-faint` | `#6B665F` | Input placeholders, micro-labels |
| Smoked Pewter | `--accent` | `#E5DFD5` | Active indicators, focus rings |
| Ink on Pewter | `--accent-ink` | `#080809` | Text & icons inside pewter pills, promo cards, and send button |
| Liquid Pewter | `--metal-grad` | `linear-gradient(120deg, #FAF7F2 0%, #D4CEC4 50%, #A59D91 100%)` | Active sidebar pill, primary CTA, send button |
| Highlight Card | `--promo-grad` | `radial-gradient(circle at 82% 18%, rgba(255,248,236,0.95), transparent 55%), linear-gradient(135deg, #FAF7F2 0%, #DFD7CA 52%, #B5AB9C 100%)` | Featured bottom-right suggestion/upsell card |
| Semantic Positive | `--status-ok` | `#9ED9B8` | Completion dots, positive deltas, primary progress bar |
| Semantic Warm | `--status-warn` | `#E2B679` | In-progress / attention progress bar & activity badge |
| Semantic Neutral | `--status-alt` | `#D4CEC4` | Tertiary progress bar |

---

## Ready-to-Use CSS Variables

```css
:root[data-theme='dark'],
:root {
  color-scheme: dark;
  --bg: #060607;
  --bg-elev: #101012;
  --bg-sunk: #09090a;
  --surface: rgba(223, 219, 210, 0.042);
  --surface-hover: rgba(223, 219, 210, 0.075);
  --glass: rgba(16, 16, 18, 0.80);
  --border: rgba(223, 219, 210, 0.10);
  --border-strong: rgba(223, 219, 210, 0.22);
  --text: #f4f1ec;
  --text-dim: #a39e96;
  --text-faint: #6b665f;
  --accent: #e5dfd5;
  --accent-ink: #080809;
  --metal-grad: linear-gradient(120deg, #faf7f2 0%, #d4cec4 50%, #a59d91 100%);
  --promo-grad: radial-gradient(circle at 82% 18%, rgba(255, 248, 236, 0.95), transparent 55%),
                linear-gradient(135deg, #faf7f2 0%, #dfd7ca 52%, #b5ab9c 100%);
  --input-glow: 0 0 0 1px rgba(229, 223, 213, 0.22), 0 0 28px -8px rgba(229, 223, 213, 0.22);
  --status-ok: #9ed9b8;
  --status-warn: #e2b679;
  --status-alt: #d4cec4;
}
```

---

## Dashboard Component Flow

1. **Ambient Backdrop:** Subtle warm champagne dust glow (`rgba(226, 214, 196, 0.09)`) over `#060607` anchors the workspace with an organic studio warmth.
2. **Sidebar Rail (`--bg-sunk`):** Active link carries `--metal-grad` champagne pewter with `#080809` ink; inactive items stay calm in `--text-dim`.
3. **KPI Cards & Chat (`--bg-elev`):** Warm pearl numerals (`#F4F1EC`) sit cleanly on `#101012` with warm-tinted borders (`rgba(223, 219, 210, 0.10)`).
4. **Prompt Composer:** Recessed `#09090A` input bar with subtle warm rim (`--input-glow`) and liquid pewter send icon.
5. **Right Rail & Featured Card:** Muted sage (`#9ED9B8`) and amber-gold (`#E2B679`) track bars lead down into the warm metallic *AI Suggestion* card (`--promo-grad`).

---

## Do / Don't

- **Do** use warm-tinted whites (`#F4F1EC`, `rgba(223, 219, 210, ...)`) for borders and text so surfaces feel cohesive, not stark blue-white.
- **Do** pair with warm photography, matte ivory renders, or brushed brass/amber accents.
- **Don't** mix saturated neon cyan or magenta into borders or shadows.
- **Don't** use pure `#FFFFFF` text on `--promo-grad`; always use `#080809`.
