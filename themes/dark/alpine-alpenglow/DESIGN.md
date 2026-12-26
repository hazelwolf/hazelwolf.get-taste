# Alpine Alpenglow — Dark Theme Specification

**Mood:** The ridge after sunset. Deep night-navy rock with a pine-green treeline wash along the lower edge, ice-blue metallic controls, and one last thread of alpenglow gold on the peaks.

**Best Paired With:** [Alpine Summit](../../light/alpine-summit/DESIGN.md)

---

## Visual References

### Dashboard Layout & Color Flow
![Alpine Alpenglow Dashboard](./assets/dashboard.png)

### Surface Hierarchy & Swatches
![Alpine Alpenglow Color Flow](./assets/color-flow.png)

---

## Color Tokens

| Role | Token | Value | Usage |
|---|---|---|---|
| Night Ridge | `--bg` | `#06121B` | Main viewport background layered under `--sky-mesh` pine & sky wash |
| Ridge Elevated | `--bg-elev` | `#0B2133` | KPI cards, chat container, calendar/progress cards, dropdowns |
| Sunk / Sidebar | `--bg-sunk` | `#050E16` | Left navigation rail, prompt composer well, progress tracks |
| Ice Surface | `--surface` | `rgba(214, 232, 243, 0.055)` | Search pill, secondary buttons, quick-action chips, feed rows |
| Surface Hover | `--surface-hover` | `rgba(214, 232, 243, 0.10)` | Hover states, user message bubbles |
| Translucent Nav | `--glass` | `rgba(11, 33, 51, 0.78)` | App frame and floating bars with `backdrop-filter: blur(14px)` |
| Hairline Border | `--border` | `rgba(214, 232, 243, 0.12)` | Default card and divider strokes |
| Strong Border | `--border-strong` | `rgba(214, 232, 243, 0.26)` | Search bar, focused inputs, ghost-button edge |
| Frost Edge | `--border-frost` | `rgba(214, 232, 243, 0.18)` | Window frame and companion chip edge |
| Snow Ink | `--text` | `#E8F2F8` | Headings, KPI numerals, primary body copy |
| Mist Dim | `--text-dim` | `#9DB5C4` | Descriptions, timestamps, sidebar inactive links, axis labels |
| Mist Faint | `--text-faint` | `#6F8798` | Input placeholders, micro-labels |
| Sky Accent | `--accent` | `#A4CAE0` | Section labels, focus rings, active indicators |
| Ink on Accent | `--accent-ink` | `#06121B` | Text & icons inside `--metal-grad` pills and send button |
| Alpenglow | `--warm` | `#E2A94A` | Decorative stars, icon marks, callout markers (never a large fill) |
| Glacier Gradient | `--metal-grad` | `linear-gradient(120deg, #D6E8F3 0%, #A4CAE0 45%, #5590B8 100%)` | Active sidebar pill, primary CTA, send button |
| Highlight Card | `--promo-grad` | `radial-gradient(circle at 90% 6%, rgba(255,246,222,0.95) 0%, rgba(240,192,96,0.30) 26%, transparent 56%), linear-gradient(135deg, #F1F8FC 0%, #A4CAE0 55%, #5590B8 100%)` | Featured bottom-right suggestion card (sunlit snow polarity flip) |
| Night Mesh | `--sky-mesh` | Four-stop radial backdrop (see CSS) | Fixed ambient sky, alpenglow, and pine treeline wash over `--bg` |
| Semantic Positive | `--status-ok` | `#4AB882` | Active completion dot, positive delta, primary progress fill |
| Semantic Attention | `--status-warn` | `#E2A94A` | In-progress / attention progress bar & activity indicator |
| Semantic Info | `--status-alt` | `#7DB8DA` | Tertiary progress bar |
| Ridge Layers | `--ridge-far` / `--ridge-mid` / `--ridge-near` | `rgba(85,144,184,0.20)` / `rgba(36,61,48,0.70)` / `rgba(18,54,42,0.95)` | Three-layer mountain silhouette at the foot of the sidebar (`--ridge-promo`: `rgba(15,61,92,0.26)`) |

---

## Ready-to-Use CSS Variables

```css
:root[data-theme='dark'],
:root {
  color-scheme: dark;
  --bg: #06121b;
  --bg-elev: #0b2133;
  --bg-sunk: #050e16;
  --surface: rgba(214, 232, 243, 0.055);
  --surface-hover: rgba(214, 232, 243, 0.10);
  --glass: rgba(11, 33, 51, 0.78);
  --border: rgba(214, 232, 243, 0.12);
  --border-strong: rgba(214, 232, 243, 0.26);
  --border-frost: rgba(214, 232, 243, 0.18);
  --text: #e8f2f8;
  --text-dim: #9db5c4;
  --text-faint: #6f8798;
  --accent: #a4cae0;
  --accent-ink: #06121b;
  --warm: #e2a94a;
  --metal-grad: linear-gradient(120deg, #d6e8f3 0%, #a4cae0 45%, #5590b8 100%);
  --promo-grad: radial-gradient(circle at 90% 6%, rgba(255, 246, 222, 0.95) 0%, rgba(240, 192, 96, 0.30) 26%, transparent 56%),
                linear-gradient(135deg, #f1f8fc 0%, #a4cae0 55%, #5590b8 100%);
  --sky-mesh: radial-gradient(ellipse 80% 55% at 4% 4%, rgba(85, 144, 184, 0.16) 0%, transparent 62%),
              radial-gradient(ellipse 70% 50% at 92% 0%, rgba(226, 169, 74, 0.10) 0%, transparent 60%),
              radial-gradient(ellipse 70% 40% at 50% 108%, rgba(36, 61, 48, 0.60) 0%, transparent 60%),
              radial-gradient(ellipse 50% 60% at 78% 62%, rgba(29, 111, 160, 0.10) 0%, transparent 50%);
  --frost-blur: 24px;
  --shadow-card: 0 1px 0 rgba(214, 232, 243, 0.04) inset;
  --shadow-card-hover: 0 1px 0 rgba(214, 232, 243, 0.08) inset;
  --input-glow: 0 0 0 1px rgba(164, 202, 224, 0.28), 0 0 28px -8px rgba(164, 202, 224, 0.28);
  --status-ok: #4ab882;
  --status-warn: #e2a94a;
  --status-alt: #7db8da;
  --ridge-far: rgba(85, 144, 184, 0.20);
  --ridge-mid: rgba(36, 61, 48, 0.70);
  --ridge-near: rgba(18, 54, 42, 0.95);
  --ridge-promo: rgba(15, 61, 92, 0.26);
}
```

---

## Dashboard Component Flow

1. **Ambient Night Backdrop:** Layer `--sky-mesh` on a fixed `::before` pseudo-element over `#06121B` — cool blue haze top-left, subtle alpenglow top-right, and deep pine treeline rising from the bottom edge.
2. **Sidebar Rail (`--bg-sunk`):** Keep inactive nav items quiet (`--text-dim`) and pair with `dooicons` (`stroke` icons plus `sunrise-up` `duo-stroke` as the brand mark). Give *only* the active route `--metal-grad` with `--accent-ink` (`#06121B`) bold text, anchored by the three-layer ridge silhouette at the foot of the rail.
3. **KPI Cards & Typography (`--bg-elev`):** Display tabular numerals in `Playfair Display` (600) with `DM Sans` (300/400) UI copy, `Space Mono` uppercase micro-labels, and `1px solid var(--border)` edges rather than heavy drop shadows.
4. **Central AI Workspace & Composer:**
   - Assistant replies sit directly on `--bg-elev`; user prompts use `--surface-hover`.
   - Prompt composer sits recessed in `--bg-sunk` with `--input-glow` ice rim and a `--metal-grad` circular send button.
5. **Right Rail & Featured Card:** Calendar, Progress, and Activity Feed share `--bg-elev`. The bottom featured *AI Suggestion* card flips polarity to `--promo-grad` with `#0A2234` ink, a solid `#0A2234` pill CTA (`#FAFCFE` text), and the `--ridge-promo` mountain silhouette along its base.

---

## Do / Don't

- **Do** keep greys blue-leaning (`#9DB5C4`, `#6F8798`) and pine green confined to the `--sky-mesh` canvas wash and sidebar ridge.
- **Do** reserve `--metal-grad`, `--promo-grad`, and `--warm` (`#E2A94A`) for 1–2 focal elements, stars, and small accents per view.
- **Don't** put white text on `--metal-grad` or `--promo-grad` — always use `--accent-ink` (`#06121B`) or `#0A2234`.
- **Don't** flood cards with bright blue borders or place a light Alpine Summit card inside a dark Alpenglow section; let hairline ice opacity (`0.12`–`0.26`) define depth.
