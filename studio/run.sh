#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
VENV_DIR="$SCRIPT_DIR/.venv"

export OLLAMA_API_BASE="${OLLAMA_API_BASE:-http://localhost:11434}"
export OLLAMA_MODEL="${OLLAMA_MODEL:-qwen3.8:27b-mlx}"
PORT="${PORT:-8080}"

if [[ ! -x "$VENV_DIR/bin/python" ]]; then
  echo "Missing virtualenv at $VENV_DIR. Run setup first." >&2
  exit 1
fi

MODE="${1:-server}"

case "$MODE" in
  server|"")
    echo "Starting HazelWolf Taste Studio on http://127.0.0.1:${PORT}"
    echo "  OLLAMA_API_BASE=${OLLAMA_API_BASE}"
    echo "  OLLAMA_MODEL=${OLLAMA_MODEL}"
    cd "$REPO_ROOT"
    exec "$VENV_DIR/bin/python" -m uvicorn studio.server:app --host 127.0.0.1 --port "$PORT"
    ;;
  adk-web)
    echo "Starting Google ADK Dev UI for taste_agent..."
    cd "$SCRIPT_DIR"
    exec "$VENV_DIR/bin/adk" web .
    ;;
  adk-run)
    echo "Starting Google ADK CLI for taste_agent..."
    cd "$SCRIPT_DIR"
    exec "$VENV_DIR/bin/adk" run taste_agent
    ;;
  *)
    echo "Usage: $0 [server|adk-web|adk-run]" >&2
    exit 1
    ;;
esac
