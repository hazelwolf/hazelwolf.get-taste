# Titanium Nebula — Dark Theme Specification

**Mood:** Pure obsidian deep-space canvas with crisp starlight typography and liquid-chrome metallic highlights. Zero blue or purple color cast on neutral surfaces.

**Best Paired With:** [Alabaster Chrome](../../light/alabaster-chrome/DESIGN.md)

---

## Visual References

### Dashboard Layout & Color Flow
![Titanium Nebula Dashboard](./assets/dashboard.png)

### Surface Hierarchy & Swatches
![Titanium Nebula Color Flow](./assets/color-flow.png)

---

## Color Tokens

| Role | Token | Value | Usage |
|---|---|---|---|
| Canvas Void | `--bg` | `#050507` | Main viewport background with subtle radial starlight wash |
| Elevated Surface | `--bg-elev` | `#0D0E12` | KPI cards, chat container, calendar/progress cards, dropdowns |
| Sunk / Sidebar | `--bg-sunk` | `#08090C` | Left navigation rail, prompt composer well, progress tracks |
| Glass Surface | `--surface` | `rgba(255, 255, 255, 0.038)` | Search pill, secondary buttons, quick-action chips, feed rows |
| Surface Hover | `--surface-hover` | `rgba(255, 255, 255, 0.07)` | Hover states, user message bubbles |
| Translucent Nav | `--glass` | `rgba(13, 14, 18, 0.80)` | Floating bars and sticky headers with `backdrop-filter: blur(14px)` |
| Hairline Border | `--border` | `rgba(255, 255, 255, 0.095)` | Default card and divider strokes |
| Strong Border | `--border-strong` | `rgba(255, 255, 255, 0.20)` | Search bar, focused inputs, primary button edge |
| Primary Text | `--text` | `#F4F5F7` | Headings, KPI numerals, primary body copy |
| Secondary Text | `--text-dim` | `#9A9EA9` | Descriptions, timestamps, sidebar inactive links, axis labels |
| Faint / Placeholder | `--text-faint` | `#5E626E` | Input placeholders, micro-labels, disabled icons |
| Solid Accent | `--accent` | `#E6E8EE` | Active indicators, focus rings |
| Ink on Metal | `--accent-ink` | `#050507` | Text & icons inside metallic pills, promo cards, and send button |
| Liquid Chrome | `--metal-grad` | `linear-gradient(120deg, #FFFFFF 0%, #CFD4DF 48%, #9AA2B2 100%)` | Active sidebar pill, primary CTA, send button, avatar fallback |
| Highlight Card | `--promo-grad` | `radial-gradient(circle at 82% 18%, rgba(255,255,255,0.95), transparent 55%), linear-gradient(135deg, #F7F8FA 0%, #CFD4DF 52%, #9AA2B2 100%)` | Featured bottom-right suggestion/upsell card |
| Semantic Positive | `--status-ok` | `#7CE8D6` | Active completion dot, positive delta, primary progress fill |
| Semantic Neutral | `--status-mid` | `#C8CDD8` | Secondary progress bar, neutral activity indicator |
| Semantic Info | `--status-alt` | `#A3B8D9` | Tertiary progress bar |

---

## Ready-to-Use CSS Variables

```css
:root[data-theme='dark'],
:root {
  color-scheme: dark;
  --bg: #050507;
  --bg-elev: #0d0e12;
  --bg-sunk: #08090c;
  --surface: rgba(255, 255, 255, 0.038);
  --surface-hover: rgba(255, 255, 255, 0.07);
  --glass: rgba(13, 14, 18, 0.80);
  --border: rgba(255, 255, 255, 0.095);
  --border-strong: rgba(255, 255, 255, 0.20);
  --text: #f4f5f7;
  --text-dim: #9a9ea9;
  --text-faint: #5e626e;
  --accent: #e6e8ee;
  --accent-ink: #050507;
  --metal-grad: linear-gradient(120deg, #ffffff 0%, #cfd4df 48%, #9aa2b2 100%);
  --promo-grad: radial-gradient(circle at 82% 18%, rgba(255, 255, 255, 0.95), transparent 55%),
                linear-gradient(135deg, #f7f8fa 0%, #cfd4df 52%, #9aa2b2 100%);
  --input-glow: 0 0 0 1px rgba(230, 232, 238, 0.22), 0 0 28px -8px rgba(230, 232, 238, 0.24);
  --status-ok: #7ce8d6;
  --status-mid: #c8cdd8;
  --status-alt: #a3b8d9;
}
```

---

## Dashboard Component Flow

1. **Ambient Backdrop:** Layer a subtle radial silver wash (`rgba(220, 226, 236, 0.09)` at top-right) over `#050507` so the viewport reads like deep space without turning purple or navy.
2. **Sidebar Rail (`--bg-sunk`):** Keep inactive nav items quiet (`--text-dim`). Give *only* the active route `--metal-grad` with `--accent-ink` (`#050507`) bold text.
3. **KPI Cards (`--bg-elev`):** Display large tabular numerals (`--text`) with small semantic delta labels (`--status-ok`). Rely on `1px solid var(--border)` rather than heavy drop shadows.
4. **Central AI Workspace & Composer:**
   - Assistant replies sit directly on `--bg-elev`; user prompts use `--surface-hover`.
   - Prompt composer sits recessed in `--bg-sunk` with `--input-glow` rim highlight and a `--metal-grad` circular send button.
5. **Right Rail & Featured Card:** Calendar, Progress, and Activity Feed share `--bg-elev`. The bottom featured *AI Suggestion* card flips polarity to `--promo-grad` with `#050507` text and a solid `#050507` pill CTA (`#F4F5F7` text).

---

## Do / Don't

- **Do** keep neutral greys strictly cool-neutral (no indigo `#11162a` or purple wash).
- **Do** reserve `--metal-grad` and `--promo-grad` for 1–2 focal elements per view.
- **Don't** put white text on `--metal-grad` or `--promo-grad` — always use `--accent-ink` (`#050507`).
- **Don't** flood cards with neon cyan borders; let hairline white opacity (`0.095`–`0.20`) define depth.
