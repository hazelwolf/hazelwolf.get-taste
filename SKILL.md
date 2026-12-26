---
name: hazelwolf-taste
description: HazelWolf Design Taste - curated, implementation-ready visual design systems (dark - Titanium Nebula, Eclipse Mercury, Alpine Alpenglow; light - Alabaster Chrome, Warm Stone Satin, Alpine Summit, Cloud Mist Glass) with color tokens, surface hierarchy and dashboard references. Use when the user asks to style, theme, restyle or design an application, website, landing page or AI workspace dashboard, asks for a dark or light theme or a dark/light toggle, or mentions HazelWolf, taste, Titanium Nebula, Eclipse Mercury, Alpine Alpenglow, Alabaster Chrome, Warm Stone Satin, Alpine Summit or Cloud Mist Glass.
---

# HazelWolf Design Taste

This repository holds curated, implementation-ready visual design systems (`DESIGN.md`) and visual reference assets (`assets/dashboard.png`, `assets/color-flow.png`).

When a user asks you to style, theme, or design an application, website, or AI workspace dashboard using this repo, **always follow the workflow below**.

---

## Available Theme Options

### Dark Themes

| Option | Path | Aesthetic | Accent & Metal | Recommended Light Pair |
|---|---|---|---|---|
| **Titanium Nebula** | [DESIGN.md](./themes/dark/titanium-nebula/DESIGN.md) | Pure obsidian cosmos, starlight neutrals, zero blue cast | Liquid Chrome (`#E6E8EE` / `#FFFFFF → #9AA2B2`) | **Alabaster Chrome** |
| **Eclipse Mercury** | [DESIGN.md](./themes/dark/eclipse-mercury/DESIGN.md) | Deep carbon black, warm ash mist, solar corona glow | Smoked Pewter (`#E5DFD5` / `#FAF7F2 → #A59D91`) | **Warm Stone Satin** |
| **Alpine Alpenglow** | [DESIGN.md](./themes/dark/alpine-alpenglow/DESIGN.md) | Night-ridge navy, pine treeline wash, ridgeline silhouette | Glacier Sky & Alpenglow (`#A4CAE0` + `#E2A94A`) | **Alpine Summit** |

### Light Themes

| Option | Path | Aesthetic | Accent & Metal | Recommended Dark Pair |
|---|---|---|---|---|
| **Alabaster Chrome** | [DESIGN.md](./themes/light/alabaster-chrome/DESIGN.md) | Silk alabaster daylight, caustic sheen, frosted pearl cards | Liquid Silver & Obsidian Ink (`#0B0C0E` + `#DFE2E8`) | **Titanium Nebula** |
| **Warm Stone Satin** | [DESIGN.md](./themes/light/warm-stone-satin/DESIGN.md) | Sunlit architectural plaster, satin ivory cards, warm taupe | Champagne Pearl & Espresso Ink (`#181512` + `#ECE6DB`) | **Eclipse Mercury** |
| **Alpine Summit** | [DESIGN.md](./themes/light/alpine-summit/DESIGN.md) | Snow-white summit light, frost glass over sky mesh, ridgeline silhouette | Alpine Blue & Gold Peak (`#1D6FA0` + `#C8943A`) | **Alpine Alpenglow** |
| **Cloud Mist Glass** | [DESIGN.md](./themes/light/cloud-mist-glass/DESIGN.md) | Pastel sky-blue & warm sand wash, translucent glass cards, crisp obsidian ink | Obsidian Ink & Cloud Aqua (`#0B0D10` + `#6EC7DF`) | **Titanium Nebula** |

---

## Agent Workflow

### Step 1 — Prompt the User for Design Options

Unless the user already explicitly named a theme in their prompt, **ask them to choose before writing any styling code**:

1. Ask whether they need **Dark only**, **Light only**, or a **paired Dark + Light toggle**:
   - **Cool Monochrome Pair (Recommended for tech/AI/product UI):** `Titanium Nebula` (Dark) + `Alabaster Chrome` (Light)
   - **Warm Editorial Pair (Recommended for hardware/studio/lifestyle UI):** `Eclipse Mercury` (Dark) + `Warm Stone Satin` (Light)
   - **Mountain Pair (Recommended for marketing, editorial, outdoor/wellness, calm productivity UI):** `Alpine Alpenglow` (Dark) + `Alpine Summit` (Light)
   - Or mix any Dark + Light option independently.
2. Briefly share the visual reference paths (`assets/dashboard.png` and `assets/color-flow.png`) if they want to inspect the dashboard look-and-feel first.

Example prompt for the user:
> Which theme option(s) would you like me to implement?
> - **Dark:** `Titanium Nebula` (pure obsidian + brushed chrome), `Eclipse Mercury` (carbon + warm smoked pewter), or `Alpine Alpenglow` (night ridge + pine + glacier sky)
> - **Light:** `Alabaster Chrome` (silk alabaster + liquid silver), `Warm Stone Satin` (warm plaster + champagne pearl), `Alpine Summit` (snow-white + frost glass + alpine blue), or `Cloud Mist Glass` (pastel sky/sand wash + frosted glass + `#0B0D10` ink)
> - **Pair:** Cool Monochrome (`Titanium Nebula` + `Alabaster Chrome`), Warm Editorial (`Eclipse Mercury` + `Warm Stone Satin`), or Mountain (`Alpine Alpenglow` + `Alpine Summit`)

### Step 2 — Read the Chosen `DESIGN.md`

Before editing CSS, Tailwind config, or component files:
1. Read the full `DESIGN.md` for each selected theme.
2. Inspect `./assets/dashboard.png` and `./assets/color-flow.png` inside that theme folder to see how surfaces layer across a multi-pane dashboard (sidebar, KPI cards, central assistant/chat stream, composer glow, right-rail widgets, and highlighted promo card).

### Step 3 — Implement Tokens & Surface Flow

1. **Define semantic CSS variables** on `:root` (or `[data-theme="dark"]` / `[data-theme="light"]`) using the exact variable names in `DESIGN.md` (`--bg`, `--bg-elev`, `--bg-sunk`, `--surface`, `--surface-hover`, `--glass`, `--border`, `--border-strong`, `--text`, `--text-dim`, `--text-faint`, `--accent`, `--accent-ink`, `--metal-grad`).
2. **Respect the 4-layer surface hierarchy:**
   - **Layer 01 (Base):** Low-glare canvas (`--bg`) and slightly recessed sidebar/composer (`--bg-sunk`).
   - **Layer 02 (Cards):** Elevated panels (`--bg-elev`) separated by subtle `1px` borders (`--border`), never heavy drop shadows on every tile.
   - **Layer 03 (Metallic Focus):** Reserve `--metal-grad` and `--promo-grad` strictly for the active sidebar item, primary CTA buttons, send/action circle, and one high-priority highlight card (e.g., *AI Suggestion*).
   - **Layer 04 (Semantic Signals):** Keep colored status dots/progress bars muted and scoped only to live deltas, progress tracks, and activity indicators.
3. **Verify contrast:** Ensure pill buttons using `--metal-grad` or `--promo-grad` always pair with high-contrast dark ink (`--accent-ink`), and test both modes if implementing a theme switcher.
4. **Iconography (`dooicons`):** Use `dooicons` (`https://dooicons.vercel.app/mcp` or `https://dooicons.vercel.app/icons.json` → `https://dooicons.vercel.app/svg/stroke/{name}.svg`) in the `stroke` style (`24×24`, `currentColor`) across navigation, KPIs, search, composer, and action chips.
