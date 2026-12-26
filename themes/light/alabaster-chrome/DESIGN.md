# Alabaster Chrome — Light Theme Specification

**Mood:** Frosted silk alabaster daylight with caustic light highlights, crisp obsidian-black typography, and liquid-silver metallic controls.

**Best Paired With:** [Titanium Nebula](../../dark/titanium-nebula/DESIGN.md)

---

## Visual References

### Dashboard Layout & Color Flow
![Alabaster Chrome Dashboard](./assets/dashboard.png)

### Surface Hierarchy & Swatches
![Alabaster Chrome Color Flow](./assets/color-flow.png)

---

## Color Tokens

| Role | Token | Value | Usage |
|---|---|---|---|
| Silk Alabaster | `--bg` | `#EFEFF1` | Main canvas with soft diagonal sunlit caustic gradients |
| Frosted Pearl | `--bg-elev` | `#FFFFFF` | KPI cards, chat container, calendar/progress cards |
| Sunk / Sidebar | `--bg-sunk` | `#E4E5E9` | Left navigation rail, prompt composer well, progress tracks |
| Glass Surface | `--surface` | `rgba(255, 255, 255, 0.78)` | Search pill, quick chips, secondary buttons, feed rows |
| Surface Hover | `--surface-hover` | `rgba(255, 255, 255, 0.96)` | Hover states, user chat bubbles |
| Translucent Nav | `--glass` | `rgba(255, 255, 255, 0.86)` | Floating bars with `backdrop-filter: blur(14px)` |
| Hairline Border | `--border` | `rgba(11, 12, 14, 0.085)` | Subtle slate hairline dividers |
| Strong Border | `--border-strong` | `rgba(11, 12, 14, 0.16)` | Search input, focused controls, active chips |
| Obsidian Ink | `--text` | `#0B0C0E` | Headings, KPI numerals, primary body text |
| Graphite Mist | `--text-dim` | `#5C5F67` | Subtitles, timestamps, inactive nav links |
| Faint Slate | `--text-faint` | `#868993` | Input placeholders, micro-labels |
| Primary Accent | `--accent` | `#0B0C0E` | Solid high-contrast pill buttons, active dots, callouts |
| Ink on Accent | `--accent-ink` | `#FFFFFF` | Text inside solid `#0B0C0E` buttons |
| Liquid Silver | `--metal-grad` | `linear-gradient(125deg, #FFFFFF 0%, #DFE2E8 52%, #C9CED8 100%)` | Active sidebar pill, floating nav dock, circular icon buttons |
| Highlight Card | `--promo-grad` | `radial-gradient(circle at 82% 18%, rgba(255,255,255,0.95), transparent 55%), linear-gradient(135deg, #FFFFFF 0%, #E4E7EE 52%, #CFD4DF 100%)` | Featured bottom-right suggestion card |
| Semantic Positive | `--status-ok` | `#15803D` | Completion badges, positive deltas, primary progress bar |
| Semantic Attention | `--status-warn` | `#B45309` | In-progress / attention progress bar & activity badge |
| Semantic Neutral | `--status-alt` | `#0B0C0E` | Tertiary progress bar |

---

## Ready-to-Use CSS Variables

```css
:root[data-theme='light'] {
  color-scheme: light;
  --bg: #efeff1;
  --bg-elev: #ffffff;
  --bg-sunk: #e4e5e9;
  --surface: rgba(255, 255, 255, 0.78);
  --surface-hover: rgba(255, 255, 255, 0.96);
  --glass: rgba(255, 255, 255, 0.86);
  --border: rgba(11, 12, 14, 0.085);
  --border-strong: rgba(11, 12, 14, 0.16);
  --text: #0b0c0e;
  --text-dim: #5c5f67;
  --text-faint: #868993;
  --accent: #0b0c0e;
  --accent-ink: #ffffff;
  --metal-grad: linear-gradient(125deg, #ffffff 0%, #dfe2e8 52%, #c9ced8 100%);
  --promo-grad: radial-gradient(circle at 82% 18%, rgba(255, 255, 255, 0.95), transparent 55%),
                linear-gradient(135deg, #ffffff 0%, #e4e7ee 52%, #cfd4df 100%);
  --input-glow: 0 8px 26px -10px rgba(11, 12, 14, 0.14), 0 0 0 1px rgba(11, 12, 14, 0.10);
  --status-ok: #15803d;
  --status-warn: #b45309;
  --status-alt: #0b0c0e;
}
```

---

## Dashboard Component Flow

1. **Caustic Daylight Canvas:** Layer soft white radial washes over `#EFEFF1` so elevated `#FFFFFF` cards float gently like frosted pearl glass.
2. **Sidebar Rail (`--bg-sunk`):** Active dashboard tab takes the brushed `--metal-grad` silver pill with crisp `#0B0C0E` bold typography.
3. **KPI Cards & Chat (`--bg-elev`):** Pure `#FFFFFF` surfaces with ultra-clean `1px` borders (`rgba(11, 12, 14, 0.085)`) let high-contrast `#0B0C0E` numbers anchor the page.
4. **Prompt Composer:** Recessed `#E4E5E9` well with soft ambient elevation shadow (`--input-glow`) and a brushed-silver circular send button.
5. **Featured Card:** Uses `--promo-grad` liquid silver paired with a solid `#0B0C0E` pill button (`#FFFFFF` ink) for clear hierarchy without garish brand colors.

---

## Do / Don't

- **Do** use deep `#0B0C0E` ink for primary CTAs and active pills so white-on-black contrast stays crisp.
- **Do** keep shadows diffused (`rgba(11, 12, 14, 0.12–0.16)`) and rely on subtle surface luminance steps (`#E4E5E9` → `#EFEFF1` → `#FFFFFF`).
- **Don't** introduce saturated cyan or purple gradients onto cards or buttons.
- **Don't** drop text contrast below `#5C5F67` for readable body/label copy.
