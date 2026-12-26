# Alpine Summit — Light Theme Specification

**Mood:** The mountain above the treeline. Snow-white summit light over a pale sky mesh, frost-glass cards, deep Ridge-navy ink, and glacier-blue controls, with a single thread of Gold Peak where sun hits the highest rock.

**Best Paired With:** [Alpine Alpenglow](../../dark/alpine-alpenglow/DESIGN.md)

---

## Visual References

### Dashboard Layout & Color Flow
![Alpine Summit Dashboard](./assets/dashboard.png)

### Surface Hierarchy & Swatches
![Alpine Summit Color Flow](./assets/color-flow.png)

---

## Color Tokens

| Role | Token | Value | Usage |
|---|---|---|---|
| Summit | `--bg` | `#FAFCFE` | Main canvas, always layered under `--sky-mesh` (never flat white) |
| Frost Card | `--bg-elev` | `rgba(255, 255, 255, 0.80)` | KPI cards, chat container, calendar/progress cards with `backdrop-filter: blur(var(--frost-blur))` |
| Snowfield | `--bg-sunk` | `#EDF3F8` | Left navigation rail, prompt composer well, progress tracks |
| Frost Surface | `--surface` | `rgba(255, 255, 255, 0.60)` | Search pill, quick chips, secondary buttons, feed rows |
| Surface Hover | `--surface-hover` | `rgba(255, 255, 255, 0.88)` | Hover states, user chat bubbles |
| Translucent Nav | `--glass` | `rgba(255, 255, 255, 0.80)` | App frame and floating bars with `backdrop-filter: blur(14px)` |
| Hairline Border | `--border` | `rgba(10, 34, 52, 0.08)` | Subtle slate-navy hairline dividers (darkest border allowed) |
| Strong Border | `--border-strong` | `rgba(29, 111, 160, 0.28)` | Search input, focused controls, ghost buttons (blue, never black) |
| Frost Edge | `--border-frost` | `rgba(255, 255, 255, 0.92)` | Crisp 1px top/edge highlight on frost cards |
| Ridge Ink | `--text` | `#0A2234` | Headings, KPI numerals, primary body text |
| Stone Dim | `--text-dim` | `#4F6A7C` | Subtitles, timestamps, inactive nav links |
| Stone Faint | `--text-faint` | `#587688` | Input placeholders, micro-labels |
| Alpine Blue | `--accent` | `#1D6FA0` | Links, section labels, focus rings, primary series accent |
| Ink on Accent | `--accent-ink` | `#FFFFFF` | Text & icons inside `--metal-grad` pills and solid Alpine fills |
| Gold Peak | `--warm` | `#C8943A` | Decorative stars, icon marks, callout markers (never body text or large fills) |
| Glacier Gradient | `--metal-grad` | `linear-gradient(125deg, #2377A9 0%, #1D6FA0 50%, #0F3D5C 100%)` | Active sidebar pill, primary CTA, circular send button |
| Highlight Card | `--promo-grad` | `radial-gradient(circle at 90% 6%, rgba(255,246,222,0.95) 0%, rgba(240,192,96,0.30) 26%, transparent 56%), linear-gradient(135deg, #EEF6FB 0%, #A4CAE0 55%, #5590B8 100%)` | Featured bottom-right suggestion card (sunrise on snow) |
| Sky Mesh | `--sky-mesh` | Four-stop radial backdrop (see CSS) | Fixed ambient sky & sunlit haze layer over `--bg` |
| Semantic Positive | `--status-ok` | `#2E7D5B` | Completion badges, positive deltas, primary progress bar |
| Semantic Attention | `--status-warn` | `#9A6412` | In-progress / attention progress bar & activity badge |
| Semantic Info | `--status-alt` | `#1D6FA0` | Tertiary progress bar |
| Ridge Layers | `--ridge-far` / `--ridge-mid` / `--ridge-near` | `rgba(164,202,224,0.50)` / `rgba(85,144,184,0.34)` / `rgba(15,61,92,0.30)` | Three-layer mountain silhouette at the foot of the sidebar (`--ridge-promo`: `rgba(15,61,92,0.26)`) |

---

## Ready-to-Use CSS Variables

```css
:root[data-theme='light'] {
  color-scheme: light;
  --bg: #fafcfe;
  --bg-elev: rgba(255, 255, 255, 0.80);
  --bg-sunk: #edf3f8;
  --surface: rgba(255, 255, 255, 0.60);
  --surface-hover: rgba(255, 255, 255, 0.88);
  --glass: rgba(255, 255, 255, 0.80);
  --border: rgba(10, 34, 52, 0.08);
  --border-strong: rgba(29, 111, 160, 0.28);
  --border-frost: rgba(255, 255, 255, 0.92);
  --text: #0a2234;
  --text-dim: #4f6a7c;
  --text-faint: #587688;
  --accent: #1d6fa0;
  --accent-ink: #ffffff;
  --warm: #c8943a;
  --metal-grad: linear-gradient(125deg, #2377a9 0%, #1d6fa0 50%, #0f3d5c 100%);
  --promo-grad: radial-gradient(circle at 90% 6%, rgba(255, 246, 222, 0.95) 0%, rgba(240, 192, 96, 0.30) 26%, transparent 56%),
                linear-gradient(135deg, #eef6fb 0%, #a4cae0 55%, #5590b8 100%);
  --sky-mesh: radial-gradient(ellipse 80% 55% at 4% 4%, rgba(144, 196, 220, 0.38) 0%, transparent 62%),
              radial-gradient(ellipse 70% 65% at 92% 10%, rgba(210, 232, 244, 0.55) 0%, transparent 58%),
              radial-gradient(ellipse 55% 45% at 55% 100%, rgba(200, 148, 58, 0.07) 0%, transparent 55%),
              radial-gradient(ellipse 50% 60% at 78% 62%, rgba(85, 144, 184, 0.14) 0%, transparent 50%);
  --frost-blur: 36px;
  --shadow-card: 0 8px 40px rgba(10, 34, 52, 0.07), 0 2px 8px rgba(10, 34, 52, 0.04);
  --shadow-card-hover: 0 12px 56px rgba(10, 34, 52, 0.10), 0 3px 12px rgba(10, 34, 52, 0.06);
  --input-glow: 0 8px 26px -10px rgba(10, 34, 52, 0.16), 0 0 0 1px rgba(29, 111, 160, 0.18);
  --status-ok: #2e7d5b;
  --status-warn: #9a6412;
  --status-alt: #1d6fa0;
  --ridge-far: rgba(164, 202, 224, 0.50);
  --ridge-mid: rgba(85, 144, 184, 0.34);
  --ridge-near: rgba(15, 61, 92, 0.30);
  --ridge-promo: rgba(15, 61, 92, 0.26);
}
```

---

## Dashboard Component Flow

1. **Sky Daylight Canvas:** Layer `--sky-mesh` on a fixed `::before` pseudo-element over `#FAFCFE` so 80%-white frost-glass cards float cleanly above glacial blue and sunlit gold haze.
2. **Sidebar Rail (`--bg-sunk`):** Snowfield `#EDF3F8` pairs with `dooicons` (`stroke` icons plus `sunrise-up` `duo-stroke` as the brand mark). Active dashboard tab takes `--metal-grad` glacier blue with `#FFFFFF` bold typography, anchored by the three-layer ridge silhouette at the foot of the rail.
3. **KPI Cards & Chat (`--bg-elev`):** White frost surfaces (`rgba(255,255,255,0.80)`, `--border-frost`, `--shadow-card`, `blur(36px)`) frame `Playfair Display` (600) numerals in `#0A2234`, `DM Sans` (300/400) UI copy, and `Space Mono` micro-labels.
4. **Prompt Composer:** Recessed `#EDF3F8` well with soft elevation shadow (`--input-glow`) and a `--metal-grad` circular send button.
5. **Featured Card:** Uses `--promo-grad` sunrise-on-snow gradient paired with `#0A2234` text, a solid `#0A2234` pill button (`#FAFCFE` ink), and the `--ridge-promo` mountain silhouette along its base.

---

## Do / Don't

- **Do** keep `#0A2234` as the primary ink and use `--border-strong` (glacier blue) rather than black borders for emphasis.
- **Do** keep frost fills white-dominant (60–82%) with `--shadow-card` and reserve Gold Peak (`#C8943A`) for small decorative stars and markers.
- **Don't** render `--bg` as flat `#FFFFFF` without `--sky-mesh`, or tint frost cards with saturated colours.
- **Don't** use Gold Peak `#C8943A` for body text on white, or introduce saturated blues like `#0066FF`.
