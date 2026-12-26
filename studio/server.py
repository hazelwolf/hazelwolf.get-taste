"""FastAPI server for HazelWolf Taste Studio (Google ADK + Ollama)."""

from __future__ import annotations

import os
import re
import uuid
from pathlib import Path
from typing import Any

import httpx
from fastapi import FastAPI, File, Form, HTTPException, Query, UploadFile
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from google.adk.runners import Runner
from google.adk.sessions import InMemorySessionService
from google.genai import types
from pydantic import BaseModel, Field

from .taste_agent import storage
from .taste_agent.agent import DEFAULT_MODEL, create_agent, normalize_model_name

os.environ.setdefault("OLLAMA_API_BASE", "http://localhost:11434")

APP_NAME = "hazelwolf_taste_studio"
STUDIO_DIR = Path(__file__).resolve().parent
STATIC_DIR = STUDIO_DIR / "static"
STUDIO_USER_ID = "studio_user"

_MUTATING_TOOLS = {
    "save_prototype",
    "save_website_reference",
    "save_design_reference",
    "update_gallery_item",
}
_RASTER_EXTS = {".png", ".jpg", ".jpeg", ".webp", ".gif"}
_THINK_RE = re.compile(r"<think>(.*?)</think>", re.DOTALL | re.IGNORECASE)

app = FastAPI(title="HazelWolf Taste Studio")

# Ensure data directories exist before mounting StaticFiles.
storage.PROTOTYPES_DIR.mkdir(parents=True, exist_ok=True)
storage.MEDIA_DIR.mkdir(parents=True, exist_ok=True)

app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")
app.mount("/theme-assets", StaticFiles(directory=str(storage.THEMES_DIR)), name="theme-assets")
app.mount("/media", StaticFiles(directory=str(storage.MEDIA_DIR)), name="media")
app.mount("/prototypes", StaticFiles(directory=str(storage.PROTOTYPES_DIR)), name="prototypes")

session_service = InMemorySessionService()
_runners: dict[str, Runner] = {}
_model_details_cache: dict[str, dict[str, Any]] = {}


def _ollama_base() -> str:
    return os.environ.get("OLLAMA_API_BASE", "http://localhost:11434").rstrip("/")


def _get_runner(model_name: str) -> Runner:
    clean = normalize_model_name(model_name)
    if clean not in _runners:
        agent = create_agent(clean)
        _runners[clean] = Runner(
            agent=agent,
            app_name=APP_NAME,
            session_service=session_service,
        )
    return _runners[clean]


async def get_ollama_models() -> dict[str, Any]:
    base = _ollama_base()
    try:
        async with httpx.AsyncClient(timeout=8.0) as client:
            resp = await client.get(f"{base}/api/tags")
            resp.raise_for_status()
            raw_models = resp.json().get("models", [])
            models: list[dict[str, Any]] = []
            for entry in raw_models:
                name = entry.get("name") or entry.get("model") or ""
                if not name:
                    continue
                digest = entry.get("digest") or name
                size_bytes = entry.get("size") or 0
                details = _model_details_cache.get(digest)
                if details is None:
                    details = {
                        "capabilities": [],
                        "parameter_size": "",
                        "quantization": "",
                        "context_length": None,
                        "family": "",
                    }
                    try:
                        show_resp = await client.post(f"{base}/api/show", json={"model": name}, timeout=8.0)
                        if show_resp.status_code == 200:
                            show_data = show_resp.json()
                            meta = show_data.get("details") or {}
                            model_info = show_data.get("model_info") or {}
                            ctx_len = None
                            for k, v in model_info.items():
                                if k.endswith(".context_length") and isinstance(v, int):
                                    ctx_len = v
                                    break
                            details = {
                                "capabilities": list(show_data.get("capabilities") or []),
                                "parameter_size": meta.get("parameter_size") or "",
                                "quantization": meta.get("quantization_level") or "",
                                "context_length": ctx_len,
                                "family": meta.get("family") or "",
                            }
                    except Exception:
                        pass
                    _model_details_cache[digest] = details

                models.append(
                    {
                        "name": name,
                        "size_gb": round(size_bytes / (1024**3), 1) if size_bytes else 0.0,
                        "capabilities": details["capabilities"],
                        "parameter_size": details["parameter_size"],
                        "quantization": details["quantization"],
                        "context_length": details["context_length"],
                        "family": details["family"],
                    }
                )
    except Exception as exc:
        return {
            "online": False,
            "api_base": base,
            "default_model": normalize_model_name(DEFAULT_MODEL),
            "models": [],
            "error": str(exc),
        }

    names = [m["name"] for m in models]
    env_model = normalize_model_name(os.getenv("OLLAMA_MODEL", "")) if os.getenv("OLLAMA_MODEL") else ""
    if env_model and env_model in names:
        default_model = env_model
    elif "qwen3.8:27b-mlx" in names:
        default_model = "qwen3.8:27b-mlx"
    else:
        qwen_candidates = [n for n in names if "qwen" in n.lower()]
        default_model = (
            qwen_candidates[0] if qwen_candidates else (names[0] if names else normalize_model_name(DEFAULT_MODEL))
        )

    return {
        "online": True,
        "api_base": base,
        "default_model": default_model,
        "models": models,
        "error": "",
    }


def _strip_thinking(text: str) -> tuple[str, list[str]]:
    thoughts: list[str] = []

    def _collect(match: re.Match[str]) -> str:
        t = match.group(1).strip()
        if t:
            thoughts.append(t)
        return ""

    cleaned = _THINK_RE.sub(_collect, text)
    return cleaned.strip(), thoughts


def _resolve_reference(ref_id: str) -> dict[str, Any] | None:
    if ref_id.startswith("theme:"):
        slug = ref_id.split(":", 1)[1]
        theme, _ = storage.get_theme_markdown(slug)
        if not theme:
            return None
        dash = Path(theme["dashboard_path"])
        return {
            "id": theme["id"],
            "kind": "theme",
            "title": f"{theme['name']} ({theme['mode'].title()} Theme)",
            "theme_slug": theme["slug"],
            "url": "",
            "notes": theme["mood"],
            "palette": [],
            "tags": [theme["mode"], "built-in-theme"],
            "has_prototype": False,
            "image_path": dash if dash.is_file() else None,
        }

    try:
        item = storage.get_item(ref_id)
    except ValueError:
        return None
    if not item:
        return None
    img_path: Path | None = None
    if item.get("image_file"):
        candidate = (storage.MEDIA_DIR / Path(item["image_file"]).name).resolve()
        if candidate.parent == storage.MEDIA_DIR.resolve() and candidate.is_file():
            img_path = candidate
    return {
        "id": item["id"],
        "kind": item["kind"],
        "title": item["title"],
        "theme_slug": item["theme_slug"],
        "url": item["url"],
        "notes": item["notes"],
        "palette": item["palette"],
        "tags": item["tags"],
        "has_prototype": item["has_prototype"],
        "image_path": img_path,
    }


def _extract_created_ids(response_payload: Any) -> list[str]:
    if (
        isinstance(response_payload, dict)
        and response_payload.get("id")
        and response_payload.get("status") in ("saved", "updated")
    ):
        return [str(response_payload["id"])]
    return []


# ---------------------------------------------------------------------------
# Request Schemas
# ---------------------------------------------------------------------------


class WebsiteRefRequest(BaseModel):
    url: str
    title: str = ""
    notes: str = ""
    tags: str = ""
    theme_slug: str = ""


class UpdateGalleryRequest(BaseModel):
    title: str | None = None
    notes: str | None = None
    tags: str | None = None
    theme_slug: str | None = None


class ChatRequest(BaseModel):
    session_id: str | None = None
    message: str
    model: str | None = None
    theme_slug: str = ""
    reference_ids: list[str] = Field(default_factory=list)


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------


@app.get("/")
async def index() -> FileResponse:
    return FileResponse(STATIC_DIR / "index.html")


@app.get("/api/health")
async def health() -> dict[str, Any]:
    ollama = await get_ollama_models()
    return {
        "status": "ok",
        "ollama_online": ollama["online"],
        "api_base": ollama["api_base"],
        "default_model": ollama["default_model"],
        "themes_count": len(storage.discover_themes()),
        "gallery_count": len(storage.load_gallery()),
    }


@app.get("/api/models")
async def list_models() -> dict[str, Any]:
    return await get_ollama_models()


@app.get("/api/themes")
async def list_themes_api() -> dict[str, Any]:
    themes = storage.discover_themes()
    return {
        "themes": [
            {
                "id": t["id"],
                "slug": t["slug"],
                "mode": t["mode"],
                "name": t["name"],
                "mood": t["mood"],
                "pair_name": t["pair_name"],
                "pair_slug": t["pair_slug"],
                "dashboard_url": t["dashboard_url"],
                "color_flow_url": t["color_flow_url"],
            }
            for t in themes
        ]
    }


@app.get("/api/gallery")
async def get_gallery_api(
    kind: str = Query(default=""),
    theme_slug: str = Query(default=""),
    q: str = Query(default=""),
) -> dict[str, Any]:
    items = storage.filter_gallery(kind=kind, theme_slug=theme_slug, query=q)
    return {"items": items, "count": len(items)}


@app.post("/api/gallery/website")
async def add_website_api(payload: WebsiteRefRequest) -> dict[str, Any]:
    try:
        item = storage.save_website_record(
            url=payload.url,
            title=payload.title,
            notes=payload.notes,
            tags=payload.tags,
            theme_slug=payload.theme_slug,
        )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc
    return {"item": item}


@app.post("/api/gallery/upload")
async def upload_design_api(
    file: UploadFile = File(...),
    title: str = Form(default=""),
    notes: str = Form(default=""),
    tags: str = Form(default=""),
    theme_slug: str = Form(default=""),
    source_url: str = Form(default=""),
    palette: str = Form(default=""),
) -> dict[str, Any]:
    content_type = (file.content_type or "").lower()
    if content_type and not content_type.startswith("image/") and content_type != "application/octet-stream":
        raise HTTPException(status_code=400, detail=f"Only image uploads are allowed (got {content_type}).")
    data = await file.read()
    try:
        item = storage.save_uploaded_image_record(
            filename=file.filename or "upload.png",
            content_bytes=data,
            title=title,
            notes=notes,
            tags=tags,
            theme_slug=theme_slug,
            source_url=source_url,
            palette=palette,
        )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    return {"item": item}


@app.patch("/api/gallery/{item_id}")
async def update_gallery_api(item_id: str, payload: UpdateGalleryRequest) -> dict[str, Any]:
    try:
        item = storage.update_item(
            item_id=item_id,
            title=payload.title,
            notes=payload.notes,
            tags=payload.tags,
            theme_slug=payload.theme_slug,
        )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    if not item:
        raise HTTPException(status_code=404, detail="Gallery item not found.")
    return {"item": item}


@app.delete("/api/gallery/{item_id}")
async def delete_gallery_api(item_id: str) -> dict[str, Any]:
    try:
        deleted = storage.delete_item(item_id)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    if not deleted:
        raise HTTPException(status_code=404, detail="Gallery item not found.")
    return {"deleted": True, "id": item_id}


@app.get("/api/prototypes/{item_id}/source")
async def prototype_source_api(item_id: str) -> dict[str, Any]:
    try:
        item, code, _ = storage.read_prototype_source(item_id, max_chars=250000)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    if not item or not code:
        raise HTTPException(status_code=404, detail="Prototype not found.")
    return {"id": item["id"], "title": item["title"], "theme_slug": item["theme_slug"], "html_code": code}


@app.post("/api/sessions/reset")
async def reset_session_api() -> dict[str, str]:
    new_session_id = f"sess_{uuid.uuid4().hex[:12]}"
    await session_service.create_session(
        app_name=APP_NAME,
        user_id=STUDIO_USER_ID,
        session_id=new_session_id,
    )
    return {"session_id": new_session_id}


@app.post("/api/chat")
async def chat_api(payload: ChatRequest) -> dict[str, Any]:
    user_message = payload.message.strip()
    if not user_message:
        raise HTTPException(status_code=400, detail="Message cannot be empty.")

    ollama_info = await get_ollama_models()
    if not ollama_info["online"]:
        raise HTTPException(
            status_code=503,
            detail=f"Ollama is unreachable at {ollama_info['api_base']}. Start Ollama and try again.",
        )

    requested_model = normalize_model_name(payload.model or ollama_info["default_model"])
    model_meta = next((m for m in ollama_info["models"] if m["name"] == requested_model), None)
    supports_vision = bool(model_meta and "vision" in (model_meta.get("capabilities") or []))

    session_id = (payload.session_id or "").strip() or f"sess_{uuid.uuid4().hex[:12]}"
    existing_session = await session_service.get_session(
        app_name=APP_NAME,
        user_id=STUDIO_USER_ID,
        session_id=session_id,
    )
    if existing_session is None:
        await session_service.create_session(
            app_name=APP_NAME,
            user_id=STUDIO_USER_ID,
            session_id=session_id,
        )

    # Assemble context header & optional multimodal image attachments.
    context_lines: list[str] = []
    if payload.theme_slug.strip():
        theme, _ = storage.get_theme_markdown(payload.theme_slug)
        if theme:
            context_lines.append(
                f"[Active Studio Theme] {theme['name']} (slug: {theme['slug']}, mode: {theme['mode']})"
            )

    image_parts: list[types.Part] = []
    skipped_image_note = False
    if payload.reference_ids:
        ref_lines: list[str] = ["[Pinned References]"]
        attached_count = 0
        for ref_id in payload.reference_ids[:5]:
            ref = _resolve_reference(ref_id)
            if not ref:
                continue
            detail_bits = [f"id={ref['id']}", f"kind={ref['kind']}", f"title={ref['title']!r}"]
            if ref["theme_slug"]:
                detail_bits.append(f"theme={ref['theme_slug']}")
            if ref["url"]:
                detail_bits.append(f"url={ref['url']}")
            if ref["palette"]:
                detail_bits.append(f"palette={','.join(ref['palette'][:6])}")
            if ref["has_prototype"]:
                detail_bits.append("has_prototype=true (use read_prototype)")
            if ref["notes"]:
                detail_bits.append(f"notes={ref['notes'][:220]!r}")
            ref_lines.append("- " + ", ".join(detail_bits))

            img_path: Path | None = ref.get("image_path")
            if img_path is not None and attached_count < 3 and img_path.suffix.lower() in _RASTER_EXTS:
                if supports_vision:
                    try:
                        img_bytes = img_path.read_bytes()
                        if len(img_bytes) <= 8 * 1024 * 1024:
                            image_parts.append(
                                types.Part.from_bytes(
                                    data=img_bytes,
                                    mime_type=storage.guess_image_mime(img_path),
                                )
                            )
                            attached_count += 1
                    except OSError:
                        pass
                else:
                    skipped_image_note = True

        if len(ref_lines) > 1:
            if skipped_image_note:
                ref_lines.append(
                    "(Note: the currently selected model does not support vision; "
                    "images were omitted — rely on metadata, notes, and read_prototype/get_theme_spec.)"
                )
            elif attached_count > 0:
                ref_lines.append(f"({attached_count} screenshot image(s) attached for visual inspection.)")
            context_lines.extend(ref_lines)

    full_prompt = ("\n".join(context_lines) + "\n\n" + user_message) if context_lines else user_message
    parts: list[types.Part] = [types.Part.from_text(text=full_prompt), *image_parts]
    new_message = types.Content(role="user", parts=parts)

    runner = _get_runner(requested_model)
    final_texts: list[str] = []
    all_texts: list[str] = []
    thoughts: list[str] = []
    tool_events: list[dict[str, Any]] = []
    created_ids: list[str] = []
    gallery_updated = False

    try:
        async for event in runner.run_async(
            user_id=STUDIO_USER_ID,
            session_id=session_id,
            new_message=new_message,
        ):
            # Track tool calls.
            try:
                calls = event.get_function_calls() or []
            except Exception:
                calls = []
            for call in calls:
                tool_events.append(
                    {
                        "type": "call",
                        "name": getattr(call, "name", "tool"),
                        "args": dict(getattr(call, "args", {}) or {}),
                    }
                )

            # Track tool responses.
            try:
                responses = event.get_function_responses() or []
            except Exception:
                responses = []
            for resp in responses:
                name = getattr(resp, "name", "tool")
                payload_resp = getattr(resp, "response", None)
                if name in _MUTATING_TOOLS and isinstance(payload_resp, dict) and not payload_resp.get("error"):
                    gallery_updated = True
                    created_ids.extend(_extract_created_ids(payload_resp))
                summary: Any = payload_resp
                if isinstance(payload_resp, dict) and "design_md" in payload_resp:
                    summary = {k: (f"<{len(v)} chars>" if k == "design_md" else v) for k, v in payload_resp.items()}
                elif isinstance(payload_resp, dict) and "html_code" in payload_resp:
                    summary = {k: (f"<{len(v)} chars>" if k == "html_code" else v) for k, v in payload_resp.items()}
                tool_events.append({"type": "response", "name": name, "result": summary})

            # Collect text / reasoning parts.
            if event.content and event.content.parts:
                event_text_parts: list[str] = []
                for part in event.content.parts:
                    text_val = getattr(part, "text", None)
                    if not text_val:
                        continue
                    if getattr(part, "thought", False):
                        thoughts.append(text_val.strip())
                    else:
                        event_text_parts.append(text_val)
                if event_text_parts:
                    joined = "".join(event_text_parts)
                    all_texts.append(joined)
                    if getattr(event, "is_final_response", None) and event.is_final_response():
                        final_texts.append(joined)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Agent execution failed: {exc}") from exc

    raw_reply = "\n\n".join(t.strip() for t in (final_texts or all_texts) if t.strip())
    clean_reply, extracted_thoughts = _strip_thinking(raw_reply)
    thoughts.extend(extracted_thoughts)

    dedup_created: list[str] = []
    for cid in created_ids:
        if cid not in dedup_created:
            dedup_created.append(cid)

    created_items: list[dict[str, Any]] = []
    for cid in dedup_created:
        item = storage.get_item(cid)
        if item:
            created_items.append(item)

    return {
        "session_id": session_id,
        "model": requested_model,
        "vision_used": len(image_parts) > 0,
        "supports_vision": supports_vision,
        "reply": clean_reply or "(Done — no text response returned.)",
        "thinking": "\n\n".join(t for t in thoughts if t).strip(),
        "tool_events": tool_events,
        "gallery_updated": gallery_updated,
        "created_ids": dedup_created,
        "created_items": created_items,
    }
