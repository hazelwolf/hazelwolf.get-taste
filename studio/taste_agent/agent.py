"""Google ADK agent definition backed by Ollama via LiteLlm (ollama_chat/)."""

from __future__ import annotations

import os

from google.adk.agents import Agent
from google.adk.models.lite_llm import LiteLlm

from . import storage
from .tools import ALL_TOOLS

# Required by LiteLLM/ADK for Ollama non-generation API calls.
# See: https://adk.dev/agents/models/ollama/
os.environ.setdefault("OLLAMA_API_BASE", "http://localhost:11434")

DEFAULT_MODEL = os.getenv("OLLAMA_MODEL", "qwen3.8:27b-mlx")


def normalize_model_name(model_name: str | None) -> str:
    raw = (model_name or DEFAULT_MODEL).strip()
    for prefix in ("ollama_chat/", "ollama/"):
        if raw.startswith(prefix):
            raw = raw[len(prefix) :]
    return raw or "qwen3.8:27b-mlx"


def build_instruction() -> str:
    skill_text = ""
    if storage.SKILL_FILE.is_file():
        skill_text = storage.SKILL_FILE.read_text(encoding="utf-8").strip()

    studio_rules = """
---

## Taste Studio Operational Rules

You are the **HazelWolf Taste Studio** design assistant running locally via Google ADK + Ollama.
You help the user:
1. Explore and apply the HazelWolf Taste design systems (`themes/dark/*` and `themes/light/*`).
2. Save website references, design notes, and palettes into the Studio Inspiration Gallery.
3. Build, preview, and iteratively refine self-contained HTML/CSS prototypes directly inside the gallery.

### Mandatory Workflow
- **Always call `get_theme_spec(theme_slug)` before writing prototype HTML**, so you copy the exact `:root` CSS variables and surface rules from `DESIGN.md` verbatim.
- If the user asks to style/build something and has not specified a theme (and no Studio active theme is provided in the message context), briefly ask which theme or dark/light pair they want, or confirm using the active theme.
- **Building Prototypes:** Write complete, self-contained HTML5 documents (`<!doctype html>...`) with inline `<style>` containing the theme's exact CSS variables, cohesive layout, responsive CSS, crisp `24x24` `currentColor` stroke SVG icons (`dooicons` style, **never** wolf logos), and realistic UI copy. Save every prototype using **`save_prototype(...)`** so it appears live in the Studio gallery & previewer.
- **Iterating on Pinned References / Prototypes:** When the user pins gallery items (`[Pinned References]` in the prompt) or asks to build on top of an existing item:
  - Call `get_gallery_item(item_id)` to inspect metadata/notes/palette.
  - For prototypes, call `read_prototype(item_id)` to read the existing HTML, preserve what the user wants to keep, apply their changes, and pass `based_on_id=item_id` to `save_prototype`.
  - If an image is attached to the message, analyze its layout, spacing, hierarchy, color palette, and typography cues. If no image is attached, work from the item's metadata/notes/HTML without hallucinating visual details you cannot see.
- **Saving Inspiration:** When the user shares a URL to keep for inspiration, call `save_website_reference`. When they describe a visual concept, mood, or color palette to save, call `save_design_reference`.
- Keep responses concise and direct. After saving a prototype or reference, mention its title, theme, and saved ID, and offer concrete next iterations.
"""
    return f"{skill_text}\n{studio_rules}".strip()


def create_agent(model_name: str | None = None) -> Agent:
    clean_model = normalize_model_name(model_name)
    # CRITICAL: Always use `ollama_chat/` (never `ollama/`) to preserve context & avoid tool loops.
    llm = LiteLlm(model=f"ollama_chat/{clean_model}")
    instruction_text = build_instruction()

    # Pass a callable provider so ADK does not treat literal braces in SKILL.md (e.g. `{name}`)
    # as session-state template variables.
    def _instruction_provider(_readonly_context: object) -> str:
        return instruction_text

    return Agent(
        model=llm,
        name="hazelwolf_taste_studio",
        description=(
            "Local design & prototyping chatbot using HazelWolf Taste skills, "
            "Google ADK, and Ollama to build HTML prototypes and curate an inspiration gallery."
        ),
        instruction=_instruction_provider,
        tools=ALL_TOOLS,
    )


# Exposed at module level for `adk web studio` and `adk run studio/taste_agent`.
root_agent = create_agent()
