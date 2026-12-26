"""Storage, theme discovery, metadata fetching, and screenshot helpers for Taste Studio."""

from __future__ import annotations

import ipaddress
import json
import mimetypes
import os
import re
import socket
import subprocess
import tempfile
import threading
import uuid
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from typing import Any
from urllib.parse import urljoin, urlparse

import httpx

REPO_ROOT = Path(__file__).resolve().parents[2]
THEMES_DIR = REPO_ROOT / "themes"
SKILL_FILE = REPO_ROOT / "SKILL.md"
DATA_DIR = REPO_ROOT / "studio" / "data"
PROTOTYPES_DIR = DATA_DIR / "prototypes"
MEDIA_DIR = DATA_DIR / "media"
GALLERY_FILE = DATA_DIR / "gallery.json"
CHROME_BIN = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

_ID_RE = re.compile(r"^[a-zA-Z0-9_-]{4,64}$")
_HEX_COLOR_RE = re.compile(r"#[0-9a-fA-F]{6}\b")
_CSS_BLOCK_RE = re.compile(r"```css\s*(.*?)\s*```", re.DOTALL)
_MOOD_RE = re.compile(r"\*\*Mood:\*\*\s*(.+)")
_PAIR_RE = re.compile(r"\*\*Best Paired With:\*\*\s*\[([^\]]+)\]\(([^)]+)\)")
_TITLE_MD_RE = re.compile(r"^#\s+([^—\n]+?)(?:\s+—.*)?$", re.MULTILINE)
_ALLOWED_IMAGE_EXTS = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"}
_MAX_UPLOAD_BYTES = 15 * 1024 * 1024
_MAX_FETCH_BYTES = 512 * 1024
_MAX_REDIRECTS = 5
_LOCK = threading.Lock()


def _ensure_dirs() -> None:
    PROTOTYPES_DIR.mkdir(parents=True, exist_ok=True)
    MEDIA_DIR.mkdir(parents=True, exist_ok=True)


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def validate_id(item_id: str) -> str:
    if not item_id or not _ID_RE.match(item_id):
        raise ValueError(f"Invalid item id: {item_id!r}")
    return item_id


def _new_id(prefix: str = "item") -> str:
    return f"{prefix}_{uuid.uuid4().hex[:12]}"


def normalize_tags(tags: str | list[str] | None) -> list[str]:
    if not tags:
        return []
    raw = tags.split(",") if isinstance(tags, str) else list(tags)
    seen: set[str] = set()
    out: list[str] = []
    for item in raw:
        t = str(item).strip().lower()
        if t and t not in seen:
            seen.add(t)
            out.append(t)
    return out[:20]


def normalize_palette(palette: str | list[str] | None) -> list[str]:
    if not palette:
        return []
    raw = re.split(r"[,\s]+", palette) if isinstance(palette, str) else list(palette)
    seen: set[str] = set()
    out: list[str] = []
    for item in raw:
        c = str(item).strip()
        if not c:
            continue
        if re.match(r"^#[0-9a-fA-F]{3,8}$", c):
            c = c.upper()
        key = c.lower()
        if key not in seen:
            seen.add(key)
            out.append(c)
    return out[:12]


def _public_media_url(path_str: str | None) -> str | None:
    if not path_str:
        return None
    return f"/media/{Path(path_str).name}"


def _public_preview_url(path_str: str | None) -> str | None:
    if not path_str:
        return None
    return f"/prototypes/{Path(path_str).name}"


def enrich_item(item: dict[str, Any]) -> dict[str, Any]:
    out = dict(item)
    out["image_url"] = _public_media_url(item.get("image_file"))
    out["preview_url"] = _public_preview_url(item.get("prototype_file"))
    out["has_prototype"] = bool(
        item.get("prototype_file") and (PROTOTYPES_DIR / Path(item["prototype_file"]).name).is_file()
    )
    out["has_image"] = bool(
        item.get("image_file") and (MEDIA_DIR / Path(item["image_file"]).name).is_file()
    )
    return out


# ---------------------------------------------------------------------------
# Gallery JSON Persistence (thread-safe, atomic writes)
# ---------------------------------------------------------------------------


def _load_gallery_unlocked() -> list[dict[str, Any]]:
    _ensure_dirs()
    if not GALLERY_FILE.exists():
        return []
    try:
        data = json.loads(GALLERY_FILE.read_text(encoding="utf-8"))
        return data if isinstance(data, list) else []
    except (OSError, json.JSONDecodeError):
        return []


def _save_gallery_unlocked(items: list[dict[str, Any]]) -> None:
    _ensure_dirs()
    fd, tmp_name = tempfile.mkstemp(dir=str(DATA_DIR), prefix=".gallery_", suffix=".tmp")
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            json.dump(items, f, indent=2, ensure_ascii=False)
            f.flush()
            os.fsync(f.fileno())
        os.replace(tmp_name, GALLERY_FILE)
    except Exception:
        if os.path.exists(tmp_name):
            os.unlink(tmp_name)
        raise


def load_gallery() -> list[dict[str, Any]]:
    with _LOCK:
        return [enrich_item(item) for item in _load_gallery_unlocked()]


def save_gallery(items: list[dict[str, Any]]) -> None:
    with _LOCK:
        _save_gallery_unlocked(items)


def add_item(item: dict[str, Any]) -> dict[str, Any]:
    with _LOCK:
        items = _load_gallery_unlocked()
        items.insert(0, item)
        _save_gallery_unlocked(items)
        return enrich_item(item)


def get_item(item_id: str) -> dict[str, Any] | None:
    validate_id(item_id)
    with _LOCK:
        for item in _load_gallery_unlocked():
            if item.get("id") == item_id:
                return enrich_item(item)
    return None


def update_item(
    item_id: str,
    title: str | None = None,
    notes: str | None = None,
    tags: str | list[str] | None = None,
    theme_slug: str | None = None,
) -> dict[str, Any] | None:
    validate_id(item_id)
    with _LOCK:
        items = _load_gallery_unlocked()
        for item in items:
            if item.get("id") == item_id:
                if title is not None and title.strip():
                    item["title"] = title.strip()
                if notes is not None:
                    item["notes"] = notes.strip()
                if tags is not None:
                    item["tags"] = normalize_tags(tags)
                if theme_slug is not None:
                    item["theme_slug"] = theme_slug.strip()
                item["updated_at"] = _now_iso()
                _save_gallery_unlocked(items)
                return enrich_item(item)
    return None


def delete_item(item_id: str) -> bool:
    validate_id(item_id)
    removed: dict[str, Any] | None = None
    with _LOCK:
        items = _load_gallery_unlocked()
        remaining = []
        for item in items:
            if item.get("id") == item_id:
                removed = item
            else:
                remaining.append(item)
        if removed is None:
            return False
        _save_gallery_unlocked(remaining)

    for folder, key in ((PROTOTYPES_DIR, "prototype_file"), (MEDIA_DIR, "image_file")):
        filename = removed.get(key)
        if filename:
            target = (folder / Path(filename).name).resolve()
            if target.parent == folder.resolve() and target.is_file():
                try:
                    target.unlink()
                except OSError:
                    pass
    return True


def filter_gallery(
    kind: str = "",
    theme_slug: str = "",
    query: str = "",
) -> list[dict[str, Any]]:
    items = load_gallery()
    kind_norm = kind.strip().lower()
    theme_norm = theme_slug.strip().lower()
    q_norm = query.strip().lower()

    results: list[dict[str, Any]] = []
    for item in items:
        if kind_norm and kind_norm != "all" and item.get("kind", "").lower() != kind_norm:
            continue
        if theme_norm and item.get("theme_slug", "").lower() != theme_norm:
            continue
        if q_norm:
            haystack = " ".join(
                [
                    item.get("title", ""),
                    item.get("notes", ""),
                    item.get("url", ""),
                    item.get("theme_slug", ""),
                    " ".join(item.get("tags", [])),
                ]
            ).lower()
            if q_norm not in haystack:
                continue
        results.append(item)
    return results


# ---------------------------------------------------------------------------
# Theme Discovery
# ---------------------------------------------------------------------------


def discover_themes() -> list[dict[str, Any]]:
    themes: list[dict[str, Any]] = []
    if not THEMES_DIR.is_dir():
        return themes

    for mode in ("dark", "light"):
        mode_dir = THEMES_DIR / mode
        if not mode_dir.is_dir():
            continue
        for theme_dir in sorted(mode_dir.iterdir()):
            design_md = theme_dir / "DESIGN.md"
            if not theme_dir.is_dir() or not design_md.is_file():
                continue
            text = design_md.read_text(encoding="utf-8")
            slug = theme_dir.name
            title_match = _TITLE_MD_RE.search(text)
            mood_match = _MOOD_RE.search(text)
            pair_match = _PAIR_RE.search(text)
            css_match = _CSS_BLOCK_RE.search(text)
            pair_name = pair_match.group(1).strip() if pair_match else ""
            pair_slug = ""
            if pair_match:
                pair_parts = Path(pair_match.group(2)).parts
                if len(pair_parts) >= 2:
                    pair_slug = pair_parts[-2]

            themes.append(
                {
                    "id": f"theme:{slug}",
                    "slug": slug,
                    "mode": mode,
                    "name": title_match.group(1).strip() if title_match else slug.replace("-", " ").title(),
                    "mood": mood_match.group(1).strip() if mood_match else "",
                    "pair_name": pair_name,
                    "pair_slug": pair_slug,
                    "css_block": css_match.group(1).strip() if css_match else "",
                    "design_md_path": str(design_md),
                    "dashboard_path": str(theme_dir / "assets" / "dashboard.png"),
                    "color_flow_path": str(theme_dir / "assets" / "color-flow.png"),
                    "dashboard_url": f"/theme-assets/{mode}/{slug}/assets/dashboard.png",
                    "color_flow_url": f"/theme-assets/{mode}/{slug}/assets/color-flow.png",
                }
            )
    return themes


def get_theme_markdown(theme_slug: str) -> tuple[dict[str, Any] | None, str]:
    needle = theme_slug.strip().lower()
    if needle.startswith("theme:"):
        needle = needle.split(":", 1)[1].strip()
    if not needle:
        return None, ""

    for theme in discover_themes():
        candidates = {
            theme["slug"].lower(),
            f"{theme['mode']}/{theme['slug']}".lower(),
            theme["name"].lower(),
            theme["name"].lower().replace(" ", "-"),
        }
        if needle in candidates:
            md_path = Path(theme["design_md_path"])
            return theme, md_path.read_text(encoding="utf-8")
    return None, ""


# ---------------------------------------------------------------------------
# URL Safety & Metadata Fetching
# ---------------------------------------------------------------------------


def is_safe_public_url(url: str) -> bool:
    try:
        parsed = urlparse(url.strip())
    except ValueError:
        return False
    if parsed.scheme not in ("http", "https"):
        return False
    hostname = parsed.hostname
    if not hostname:
        return False
    lowered = hostname.lower()
    if lowered in ("localhost", "localhost.localdomain") or lowered.endswith(".local"):
        return False
    try:
        infos = socket.getaddrinfo(hostname, parsed.port or (443 if parsed.scheme == "https" else 80))
    except socket.gaierror:
        return False
    if not infos:
        return False
    for info in infos:
        ip_str = info[4][0]
        try:
            ip_obj = ipaddress.ip_address(ip_str)
        except ValueError:
            return False
        if (
            ip_obj.is_private
            or ip_obj.is_loopback
            or ip_obj.is_link_local
            or ip_obj.is_multicast
            or ip_obj.is_reserved
            or ip_obj.is_unspecified
        ):
            return False
    return True


class _MetaHTMLParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.in_title = False
        self.title_parts: list[str] = []
        self.description = ""
        self.theme_color = ""

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        t = tag.lower()
        if t == "title":
            self.in_title = True
        elif t == "meta":
            attr_map = {k.lower(): (v or "").strip() for k, v in attrs}
            name = attr_map.get("name", "").lower()
            prop = attr_map.get("property", "").lower()
            content = attr_map.get("content", "")
            if content:
                if (name == "description" or prop == "og:description") and not self.description:
                    self.description = content
                if name == "theme-color" and not self.theme_color:
                    self.theme_color = content
                if prop == "og:title" and not self.title_parts:
                    self.title_parts.append(content)

    def handle_endtag(self, tag: str) -> None:
        if tag.lower() == "title":
            self.in_title = False

    def handle_data(self, data: str) -> None:
        if self.in_title:
            self.title_parts.append(data)


def fetch_website_metadata(url: str) -> dict[str, Any]:
    clean_url = url.strip()
    if not clean_url.startswith(("http://", "https://")):
        clean_url = "https://" + clean_url
    if not is_safe_public_url(clean_url):
        raise ValueError("Only public http/https URLs are allowed.")

    headers = {
        "User-Agent": (
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
            "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
        ),
        "Accept": "text/html,application/xhtml+xml,*/*;q=0.8",
    }

    current_url = clean_url
    body_chunks: list[bytes] = []
    with httpx.Client(timeout=12.0, follow_redirects=False, headers=headers) as client:
        for _ in range(_MAX_REDIRECTS + 1):
            if not is_safe_public_url(current_url):
                raise ValueError("Redirect target blocked (non-public address).")
            with client.stream("GET", current_url) as resp:
                if resp.status_code in (301, 302, 303, 307, 308) and resp.headers.get("location"):
                    current_url = urljoin(current_url, resp.headers["location"])
                    continue
                resp.raise_for_status()
                total = 0
                for chunk in resp.iter_bytes():
                    body_chunks.append(chunk)
                    total += len(chunk)
                    if total >= _MAX_FETCH_BYTES:
                        break
                break
        else:
            raise ValueError("Too many redirects while fetching URL.")

    html = b"".join(body_chunks).decode("utf-8", errors="replace")
    parser = _MetaHTMLParser()
    try:
        parser.feed(html)
    except Exception:
        pass

    title = " ".join("".join(parser.title_parts).split()).strip()
    if not title:
        title = urlparse(current_url).netloc or current_url

    seen_colors: set[str] = set()
    palette: list[str] = []
    if parser.theme_color and re.match(r"^#[0-9a-fA-F]{3,8}$", parser.theme_color):
        tc = parser.theme_color.upper()
        seen_colors.add(tc.lower())
        palette.append(tc)
    for match in _HEX_COLOR_RE.findall(html):
        low = match.lower()
        if low in ("#000000", "#ffffff") or low in seen_colors:
            continue
        seen_colors.add(low)
        palette.append(match.upper())
        if len(palette) >= 8:
            break

    return {
        "url": current_url,
        "title": title[:160],
        "description": parser.description[:500],
        "theme_color": parser.theme_color,
        "palette": palette,
    }


# ---------------------------------------------------------------------------
# Headless Chrome Screenshot Capture
# ---------------------------------------------------------------------------


def capture_screenshot(
    target: str,
    output_path: Path,
    width: int = 1280,
    height: int = 800,
) -> bool:
    if not Path(CHROME_BIN).is_file():
        return False
    _ensure_dirs()
    cmd = [
        CHROME_BIN,
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--hide-scrollbars",
        "--virtual-time-budget=4000",
        f"--window-size={width},{height}",
        f"--screenshot={output_path}",
        target,
    ]
    try:
        subprocess.run(
            cmd,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            timeout=25,
            check=False,
        )
    except (OSError, subprocess.SubprocessError):
        return False
    return output_path.is_file() and output_path.stat().st_size > 0


# ---------------------------------------------------------------------------
# Shared Record Creators (used by ADK tools and FastAPI endpoints)
# ---------------------------------------------------------------------------


def save_prototype_record(
    title: str,
    theme_slug: str,
    html_code: str,
    description: str = "",
    tags: str | list[str] | None = None,
    based_on_id: str = "",
) -> dict[str, Any]:
    _ensure_dirs()
    if not html_code or not html_code.strip():
        raise ValueError("html_code cannot be empty.")

    resolved_theme, _ = get_theme_markdown(theme_slug)
    clean_theme_slug = resolved_theme["slug"] if resolved_theme else theme_slug.strip()

    item_id = _new_id("proto")
    html_filename = f"{item_id}.html"
    html_path = PROTOTYPES_DIR / html_filename
    html_path.write_text(html_code, encoding="utf-8")

    img_filename = f"{item_id}.png"
    img_path = MEDIA_DIR / img_filename
    screenshot_ok = capture_screenshot(f"file://{html_path.resolve()}", img_path, width=1280, height=800)

    clean_based_on = ""
    if based_on_id and based_on_id.strip():
        clean_based_on = based_on_id.strip()

    now = _now_iso()
    record = {
        "id": item_id,
        "kind": "prototype",
        "title": title.strip() or "Untitled Prototype",
        "notes": description.strip(),
        "url": "",
        "theme_slug": clean_theme_slug,
        "tags": normalize_tags(tags),
        "palette": [],
        "prototype_file": html_filename,
        "image_file": img_filename if screenshot_ok else None,
        "based_on_id": clean_based_on,
        "created_at": now,
        "updated_at": now,
    }
    return add_item(record)


def read_prototype_source(item_id: str, max_chars: int = 40000) -> tuple[dict[str, Any] | None, str, bool]:
    item = get_item(item_id)
    if not item or not item.get("prototype_file"):
        return item, "", False
    path = (PROTOTYPES_DIR / Path(item["prototype_file"]).name).resolve()
    if path.parent != PROTOTYPES_DIR.resolve() or not path.is_file():
        return item, "", False
    content = path.read_text(encoding="utf-8", errors="replace")
    truncated = len(content) > max_chars
    if truncated:
        content = content[:max_chars]
    return item, content, truncated


def save_website_record(
    url: str,
    title: str = "",
    notes: str = "",
    tags: str | list[str] | None = None,
    theme_slug: str = "",
) -> dict[str, Any]:
    _ensure_dirs()
    clean_url = url.strip()
    if not clean_url.startswith(("http://", "https://")):
        clean_url = "https://" + clean_url
    if not is_safe_public_url(clean_url):
        raise ValueError("Only public http/https URLs are allowed.")

    meta_error = ""
    meta: dict[str, Any] = {
        "url": clean_url,
        "title": urlparse(clean_url).netloc or clean_url,
        "description": "",
        "palette": [],
    }
    try:
        meta = fetch_website_metadata(clean_url)
    except Exception as exc:
        meta_error = str(exc)

    final_url = meta.get("url") or clean_url
    item_id = _new_id("web")
    img_filename = f"{item_id}.png"
    img_path = MEDIA_DIR / img_filename
    screenshot_ok = False
    if is_safe_public_url(final_url):
        screenshot_ok = capture_screenshot(final_url, img_path, width=1280, height=800)

    resolved_theme, _ = get_theme_markdown(theme_slug) if theme_slug else (None, "")
    clean_theme_slug = resolved_theme["slug"] if resolved_theme else theme_slug.strip()

    combined_notes = notes.strip() or meta.get("description", "")
    if meta_error and not combined_notes:
        combined_notes = f"Saved reference (metadata fetch note: {meta_error})"

    now = _now_iso()
    record = {
        "id": item_id,
        "kind": "website",
        "title": (title.strip() or meta.get("title") or final_url)[:160],
        "notes": combined_notes,
        "url": final_url,
        "theme_slug": clean_theme_slug,
        "tags": normalize_tags(tags),
        "palette": meta.get("palette", []),
        "prototype_file": None,
        "image_file": img_filename if screenshot_ok else None,
        "based_on_id": "",
        "created_at": now,
        "updated_at": now,
    }
    return add_item(record)


def save_design_record(
    title: str,
    notes: str = "",
    source_url: str = "",
    palette: str | list[str] | None = None,
    tags: str | list[str] | None = None,
    theme_slug: str = "",
) -> dict[str, Any]:
    _ensure_dirs()
    clean_url = source_url.strip()
    if clean_url and not clean_url.startswith(("http://", "https://")):
        clean_url = "https://" + clean_url
    if clean_url and not is_safe_public_url(clean_url):
        raise ValueError("source_url must be a public http/https URL.")

    resolved_theme, _ = get_theme_markdown(theme_slug) if theme_slug else (None, "")
    clean_theme_slug = resolved_theme["slug"] if resolved_theme else theme_slug.strip()

    now = _now_iso()
    record = {
        "id": _new_id("des"),
        "kind": "design",
        "title": title.strip() or "Untitled Design Reference",
        "notes": notes.strip(),
        "url": clean_url,
        "theme_slug": clean_theme_slug,
        "tags": normalize_tags(tags),
        "palette": normalize_palette(palette),
        "prototype_file": None,
        "image_file": None,
        "based_on_id": "",
        "created_at": now,
        "updated_at": now,
    }
    return add_item(record)


def save_uploaded_image_record(
    filename: str,
    content_bytes: bytes,
    title: str = "",
    notes: str = "",
    tags: str | list[str] | None = None,
    theme_slug: str = "",
    source_url: str = "",
    palette: str | list[str] | None = None,
) -> dict[str, Any]:
    _ensure_dirs()
    if not content_bytes:
        raise ValueError("Uploaded file is empty.")
    if len(content_bytes) > _MAX_UPLOAD_BYTES:
        raise ValueError("Uploaded file exceeds 15 MB limit.")

    ext = Path(filename or "upload.png").suffix.lower()
    if ext not in _ALLOWED_IMAGE_EXTS:
        raise ValueError(f"Unsupported image extension {ext!r}. Allowed: {', '.join(sorted(_ALLOWED_IMAGE_EXTS))}")

    clean_url = source_url.strip()
    if clean_url and not clean_url.startswith(("http://", "https://")):
        clean_url = "https://" + clean_url
    if clean_url and not is_safe_public_url(clean_url):
        raise ValueError("source_url must be a public http/https URL.")

    item_id = _new_id("des")
    img_filename = f"{item_id}{ext}"
    (MEDIA_DIR / img_filename).write_bytes(content_bytes)

    resolved_theme, _ = get_theme_markdown(theme_slug) if theme_slug else (None, "")
    clean_theme_slug = resolved_theme["slug"] if resolved_theme else theme_slug.strip()

    fallback_title = Path(filename or "Design Upload").stem.replace("-", " ").replace("_", " ").title()
    now = _now_iso()
    record = {
        "id": item_id,
        "kind": "design",
        "title": (title.strip() or fallback_title)[:160],
        "notes": notes.strip(),
        "url": clean_url,
        "theme_slug": clean_theme_slug,
        "tags": normalize_tags(tags),
        "palette": normalize_palette(palette),
        "prototype_file": None,
        "image_file": img_filename,
        "based_on_id": "",
        "created_at": now,
        "updated_at": now,
    }
    return add_item(record)


def guess_image_mime(path: Path) -> str:
    mime, _ = mimetypes.guess_type(str(path))
    if mime and mime.startswith("image/"):
        return mime
    return "image/png"
