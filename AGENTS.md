# Agent Guidelines — hazelwolf.get-taste

Read [SKILL.md](./SKILL.md) before doing any styling, theming, or UI design work.

## Commits & Secret Safety

- **Never bypass git hooks** (`--no-verify`). All commits run `gitleaks`, `detect-private-key`, `ruff`, `biome`, `typecheck`, and the `prepare-commit-msg` co-author hook.
- **Install hooks once per clone:**
  ```bash
  pre-commit install --hook-type pre-commit --hook-type prepare-commit-msg --install-hooks
  ```
- **Always attribute AI co-authorship:** Include an accurate `Co-authored-by:` trailer identifying the active agent/model in every commit message (if omitted, `scripts/prepare-commit-msg.sh` appends one automatically when running under Antigravity, Claude Code, Cursor, Codex, or Gemini CLI):
  - `Co-authored-by: Antigravity (Gemini) <antigravity@google.com>`
  - `Co-authored-by: Claude <noreply@anthropic.com>`
  - `Co-authored-by: Cursor <cursoragent@cursor.com>`
  - `Co-authored-by: Codex <noreply@openai.com>`
  - `Co-authored-by: Gemini CLI <gemini@google.com>`
- Never commit `.env` files, API keys, passwords, tokens, or macOS metadata (`.DS_Store`, `design.zip`).

## Checks

- Run `pre-commit run --all-files` after significant changes.
- JS/TS/CSS/JSON: `npm run lint`, `npm run format`, `npm run typecheck`, `npm run check`.
- Python (`studio/`): `ruff check` and `ruff format` (configured in [ruff.toml](./ruff.toml)).
