#!/usr/bin/env bash
# Adds a `Co-authored-by:` trailer for the active AI assistant/model if none is present.
#
# Opt out:  NO_COAUTHOR=1 git commit -m "..."
# Override: CO_AUTHOR="Name <email@example.com>" git commit -m "..."
# Repo default: git config hazelwolf.coauthor "Name <email@example.com>"
set -euo pipefail

MSG_FILE="${1:-}"
MSG_SOURCE="${2:-}"

if [[ -z "$MSG_FILE" || ! -f "$MSG_FILE" ]]; then
  exit 0
fi

# Respect explicit opt-out and skip merge/squash commits.
if [[ "${NO_COAUTHOR:-0}" == "1" || "$MSG_SOURCE" == "merge" || "$MSG_SOURCE" == "squash" ]]; then
  exit 0
fi

# Preserve any explicit Co-authored-by trailer already present.
if grep -qiE '^Co-authored-by:' "$MSG_FILE"; then
  exit 0
fi

COAUTHOR=""
if [[ -n "${CO_AUTHOR:-}" ]]; then
  COAUTHOR="$CO_AUTHOR"
elif [[ -n "${ANTIGRAVITY_AGENT:-}" || -n "${ANTIGRAVITY_CONVERSATION_ID:-}" ]]; then
  # Checked before Claude vars because T3 Code exports CLAUDE_AGENT_SDK_VERSION globally.
  COAUTHOR="Antigravity${AI_MODEL:+ ($AI_MODEL)} <antigravity@google.com>"
elif [[ -n "${CLAUDECODE:-}" || -n "${CLAUDE_CODE_ENTRYPOINT:-}" ]]; then
  COAUTHOR="Claude${AI_MODEL:+ ($AI_MODEL)} <noreply@anthropic.com>"
elif [[ -n "${CURSOR_AGENT:-}" || -n "${CURSOR_TRACE_ID:-}" || "${TERM_PROGRAM:-}" == "cursor" ]]; then
  COAUTHOR="Cursor${AI_MODEL:+ ($AI_MODEL)} <cursoragent@cursor.com>"
elif [[ -n "${CODEX_THREAD_ID:-}" || -n "${CODEX_SANDBOX:-}" ]]; then
  COAUTHOR="Codex${AI_MODEL:+ ($AI_MODEL)} <noreply@openai.com>"
elif [[ -n "${GEMINI_CLI:-}" ]]; then
  COAUTHOR="Gemini CLI${AI_MODEL:+ ($AI_MODEL)} <gemini@google.com>"
else
  COAUTHOR="$(git config --get hazelwolf.coauthor || true)"
fi

if [[ -n "$COAUTHOR" ]]; then
  git interpret-trailers --in-place --trailer "Co-authored-by: $COAUTHOR" "$MSG_FILE"
fi
