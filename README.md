# HazelWolf Taste

Curated design systems (`themes/<dark|light>/<name>/DESIGN.md` + reference images) packaged as an agent skill. `SKILL.md` at the repo root is the entry point.

## Install

Easiest, for all three tools (symlinks, so `git pull` updates everywhere):

```bash
./install.sh                     # global
./install.sh --project ~/my-app  # one project only
./install.sh --only claude       # one tool (claude | cursor | antigravity)
```

Or by hand, pointing each tool at this folder (the skill must be named `hazelwolf-taste`):

| Tool | Global | Per project |
|---|---|---|
| Claude Code | `~/.claude/skills/hazelwolf-taste` | `<project>/.claude/skills/hazelwolf-taste` |
| Cursor | `~/.cursor/skills/hazelwolf-taste` | `<project>/.cursor/skills/hazelwolf-taste` |
| Antigravity | `~/.gemini/antigravity/global_skills/hazelwolf-taste` | `<project>/.agent/skills/hazelwolf-taste` |

Example: `ln -s "$PWD" ~/.claude/skills/hazelwolf-taste`

## Use

Ask the agent to "style this app with HazelWolf taste" (or name a theme). It will ask Dark / Light / paired toggle, read the chosen `DESIGN.md`, then apply the tokens.

## Themes

| Mode | Themes |
|---|---|
| Dark | Titanium Nebula, Eclipse Mercury, Alpine Alpenglow |
| Light | Alabaster Chrome, Warm Stone Satin, Alpine Summit, Cloud Mist Glass |

## Taste Studio (Google ADK + Ollama)

Local design chatbot and inspiration gallery powered by **Google ADK** (`LiteLlm` with `ollama_chat/`) and **Ollama** (defaulting to `qwen3.8:27b-mlx`).

```bash
./studio/run.sh          # Launch Studio gallery + chat UI at http://127.0.0.1:8080
./studio/run.sh adk-web  # Launch standard Google ADK Dev UI
./studio/run.sh adk-run  # Launch Google ADK CLI
```

Override the default model or Ollama endpoint via environment variables:

```bash
OLLAMA_MODEL=gemma4:31b-mlx OLLAMA_API_BASE=http://localhost:11434 ./studio/run.sh
```

Recommended local models on a 48 GB Apple Silicon Mac:
- **`qwen3.8:27b-mlx`** (default) — best overall balance of vision, tool calling, and UI code generation.
- **`qwen3.6:35b-mlx`** — fast MoE alternative with vision + tools for rapid iteration.
- **`gemma4:31b-mlx`** — strong visual critique & design reasoning (with vision + tools).
- **`gemma4:12b`** — lightweight fast drafts & quick layout tweaks.
- **`ornith:35b`** — great for code-only HTML/CSS refactoring (no vision; cannot inspect screenshots).

## Wayfarer Examples (Web + React Native)

Responsive React web app (`examples/web`, port `3000`) and React Native Expo mobile app (`examples/mobile`, port `8081`) sharing one canonical tokens file and realistic sample data (`examples/shared/`).

```bash
npm install   # install workspace dependencies once
npm run dev   # run Web (http://127.0.0.1:3000) and Mobile (http://127.0.0.1:8081) together
```

Individual commands:
- `npm run dev:web` — React + Vite app on port `3000`
- `npm run dev:mobile` — React Native + Expo Web (Metro) on port `8081`
- `npm run typecheck` — TypeScript check across both apps
- `npm run build:web` — Production web build

**Single tokens file:** [examples/shared/tokens.ts](./examples/shared/tokens.ts) holds all colors, fonts, spacing, radii, and shadows (`placeholder-light`/`placeholder-dark` plus all 7 HazelWolf Taste themes). Swap values there to re-skin both apps at once.

**Hidden Components showcase:**
- Web: open `/components`, press **`Shift+C`**, or select **Components** from the profile dropdown / footer.
- Mobile: open **Profile & Settings → Components Showcase (Hidden)**.

## Development Checks & Hooks

This repo mirrors the `hazelwolf.tools` pre-commit setup with secret scanning (`gitleaks`, `detect-private-key`), Python linting/formatting (`ruff`), JS/TS/CSS/JSON linting/formatting (`biome`), TypeScript typechecking, and automatic AI `Co-authored-by:` commit trailers.

```bash
pre-commit install --hook-type pre-commit --hook-type prepare-commit-msg --install-hooks
pre-commit run --all-files   # run all checks manually
npm run check                # biome check + TypeScript typecheck
```

The `prepare-commit-msg` hook ([scripts/prepare-commit-msg.sh](./scripts/prepare-commit-msg.sh)) automatically appends a `Co-authored-by:` trailer when committing from Antigravity, Claude Code, Cursor, Codex, or Gemini CLI (without duplicating an existing trailer).
- Override manually: `CO_AUTHOR="Name <email@example.com>" git commit -m "..."`
- Set a repo default: `git config hazelwolf.coauthor "Name <email@example.com>"`
- Opt out for a single commit: `NO_COAUTHOR=1 git commit -m "..."`
