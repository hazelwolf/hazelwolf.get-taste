#!/usr/bin/env bash
# Installs this repo as the "hazelwolf-taste" skill for Claude Code, Cursor and Antigravity
# by symlinking it, so `git pull` here updates every tool at once.
#
#   ./install.sh                 # global install for all three tools
#   ./install.sh --project DIR   # install into one project (DIR/.claude, DIR/.cursor, DIR/.agent)
#   ./install.sh --only claude   # claude | cursor | antigravity (repeatable)
set -euo pipefail

NAME="hazelwolf-taste"
SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT=""; ONLY=()

while [[ $# -gt 0 ]]; do
  case "$1" in
    --project) PROJECT="$(cd "$2" && pwd)"; shift 2 ;;
    --only)    ONLY+=("$2"); shift 2 ;;
    -h|--help) sed -n '2,8p' "$0"; exit 0 ;;
    *) echo "Unknown option: $1" >&2; exit 1 ;;
  esac
done

want() { [[ ${#ONLY[@]} -eq 0 ]] || [[ " ${ONLY[*]} " == *" $1 "* ]]; }

link() {
  local dir="$1" target="$1/$NAME"
  mkdir -p "$dir"
  if [[ -L "$target" ]]; then rm "$target"
  elif [[ -e "$target" ]]; then echo "  skip: $target exists and is not a symlink" >&2; return; fi
  ln -s "$SRC" "$target"
  echo "  linked $target -> $SRC"
}

if [[ -n "$PROJECT" ]]; then
  want claude      && link "$PROJECT/.claude/skills"
  want cursor      && link "$PROJECT/.cursor/skills"
  want antigravity && link "$PROJECT/.agent/skills"
else
  want claude      && link "$HOME/.claude/skills"
  want cursor      && link "$HOME/.cursor/skills"
  want antigravity && link "$HOME/.gemini/antigravity/global_skills"
fi
echo "Done. Restart the tool (or start a new chat) to pick up the skill."
