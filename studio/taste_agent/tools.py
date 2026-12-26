"""Google ADK function tools for HazelWolf Taste Studio."""

from __future__ import annotations

from typing import Any

from . import storage


def list_themes() -> dict[str, Any]:
    """List all available HazelWolf design themes with their slug, mode, name, mood, and recommended pair."""
    themes = storage.discover_themes()
    return {
        "count": len(themes),
        "themes": [
            {
                "slug": t["slug"],
                "mode": t["mode"],
                "name": t["name"],
                "mood": t["mood"],
                "pair_name": t["pair_name"],
                "pair_slug": t["pair_slug"],
            }
            for t in themes
        ],
    }


def get_theme_spec(theme_slug: str) -> dict[str, Any]:
    """Read the full DESIGN.md specification and CSS tokens for a HazelWolf theme.

    Args:
        theme_slug: Theme slug (e.g. 'alpine-alpenglow', 'alpine-summit', 'titanium-nebula',
            'alabaster-chrome', 'eclipse-mercury', 'warm-stone-satin') or display name.
    """
    theme, markdown = storage.get_theme_markdown(theme_slug)
    if not theme:
        available = [t["slug"] for t in storage.discover_themes()]
        return {"error": f"Theme '{theme_slug}' not found.", "available_themes": available}
    return {
        "slug": theme["slug"],
        "mode": theme["mode"],
        "name": theme["name"],
        "pair_slug": theme["pair_slug"],
        "design_md": markdown,
    }


def save_prototype(
    title: str,
    theme_slug: str,
    html_code: str,
    description: str = "",
    tags: str = "",
    based_on_id: str = "",
) -> dict[str, Any]:
    """Save a complete, self-contained HTML prototype into the Studio gallery and capture a preview screenshot.

    Args:
        title: Short descriptive title for the prototype.
        theme_slug: HazelWolf theme slug used in the prototype (e.g. 'alpine-summit').
        html_code: Complete self-contained HTML document including inline <style> with the theme CSS variables.
        description: Brief summary of the prototype layout and design choices.
        tags: Optional comma-separated tags (e.g. 'landing, saas, pricing').
        based_on_id: Optional ID of the gallery reference or prototype this builds on top of.
    """
    try:
        item = storage.save_prototype_record(
            title=title,
            theme_slug=theme_slug,
            html_code=html_code,
            description=description,
            tags=tags,
            based_on_id=based_on_id,
        )
    except Exception as exc:
        return {"error": str(exc)}
    return {
        "status": "saved",
        "id": item["id"],
        "kind": item["kind"],
        "title": item["title"],
        "theme_slug": item["theme_slug"],
        "preview_url": item["preview_url"],
        "image_url": item["image_url"],
        "based_on_id": item["based_on_id"],
        "screenshot_captured": item["has_image"],
    }


def read_prototype(item_id: str) -> dict[str, Any]:
    """Read the metadata and HTML source of a saved prototype so you can iterate on top of it.

    Args:
        item_id: The gallery item ID of the prototype (e.g. 'proto_a1b2c3d4e5f6').
    """
    try:
        item, html_code, truncated = storage.read_prototype_source(item_id)
    except ValueError as exc:
        return {"error": str(exc)}
    if not item:
        return {"error": f"Gallery item '{item_id}' not found."}
    if not html_code:
        return {"error": f"Item '{item_id}' does not have readable prototype HTML."}
    return {
        "id": item["id"],
        "title": item["title"],
        "theme_slug": item["theme_slug"],
        "notes": item["notes"],
        "tags": item["tags"],
        "based_on_id": item["based_on_id"],
        "truncated": truncated,
        "html_code": html_code,
    }


def save_website_reference(
    url: str,
    title: str = "",
    notes: str = "",
    tags: str = "",
    theme_slug: str = "",
) -> dict[str, Any]:
    """Save a public website URL as an inspiration reference in the gallery with metadata and a screenshot.

    Args:
        url: Public http/https URL of the website to save.
        title: Optional custom title; defaults to the page title.
        notes: Optional design notes explaining what to borrow from this website.
        tags: Optional comma-separated tags (e.g. 'editorial, pricing, glass').
        theme_slug: Optional matching HazelWolf theme slug.
    """
    try:
        item = storage.save_website_record(
            url=url,
            title=title,
            notes=notes,
            tags=tags,
            theme_slug=theme_slug,
        )
    except Exception as exc:
        return {"error": str(exc)}
    return {
        "status": "saved",
        "id": item["id"],
        "kind": item["kind"],
        "title": item["title"],
        "url": item["url"],
        "theme_slug": item["theme_slug"],
        "palette": item["palette"],
        "image_url": item["image_url"],
        "screenshot_captured": item["has_image"],
    }


def save_design_reference(
    title: str,
    notes: str = "",
    source_url: str = "",
    palette: str = "",
    tags: str = "",
    theme_slug: str = "",
) -> dict[str, Any]:
    """Save a design concept, style brief, or color palette note as an inspiration card in the gallery.

    Args:
        title: Title for the design reference card.
        notes: Detailed design notes, layout ideas, typography notes, or interaction cues.
        source_url: Optional public http/https link to the source inspiration.
        palette: Optional comma-separated hex color codes (e.g. '#06121B, #A4CAE0, #E2A94A').
        tags: Optional comma-separated tags.
        theme_slug: Optional matching HazelWolf theme slug.
    """
    try:
        item = storage.save_design_record(
            title=title,
            notes=notes,
            source_url=source_url,
            palette=palette,
            tags=tags,
            theme_slug=theme_slug,
        )
    except Exception as exc:
        return {"error": str(exc)}
    return {
        "status": "saved",
        "id": item["id"],
        "kind": item["kind"],
        "title": item["title"],
        "theme_slug": item["theme_slug"],
        "palette": item["palette"],
        "tags": item["tags"],
    }


def list_gallery(
    kind: str = "",
    theme_slug: str = "",
    query: str = "",
) -> dict[str, Any]:
    """Search and list saved gallery items (prototypes, websites, and design references).

    Args:
        kind: Optional filter: 'prototype', 'website', 'design', or '' for all.
        theme_slug: Optional filter by HazelWolf theme slug.
        query: Optional case-insensitive text search across titles, notes, URLs, and tags.
    """
    items = storage.filter_gallery(kind=kind, theme_slug=theme_slug, query=query)
    return {
        "count": len(items),
        "items": [
            {
                "id": it["id"],
                "kind": it["kind"],
                "title": it["title"],
                "theme_slug": it["theme_slug"],
                "url": it["url"],
                "tags": it["tags"],
                "palette": it["palette"],
                "based_on_id": it["based_on_id"],
                "has_prototype": it["has_prototype"],
                "has_image": it["has_image"],
                "notes": (it["notes"][:220] + "...") if len(it["notes"]) > 220 else it["notes"],
            }
            for it in items
        ],
    }


def get_gallery_item(item_id: str) -> dict[str, Any]:
    """Get full details for a single saved gallery item (notes, URL, palette, tags, prototype availability).

    Args:
        item_id: Gallery item ID.
    """
    try:
        item = storage.get_item(item_id)
    except ValueError as exc:
        return {"error": str(exc)}
    if not item:
        return {"error": f"Gallery item '{item_id}' not found."}
    return {
        "id": item["id"],
        "kind": item["kind"],
        "title": item["title"],
        "notes": item["notes"],
        "url": item["url"],
        "theme_slug": item["theme_slug"],
        "tags": item["tags"],
        "palette": item["palette"],
        "based_on_id": item["based_on_id"],
        "has_prototype": item["has_prototype"],
        "has_image": item["has_image"],
        "preview_url": item["preview_url"],
        "image_url": item["image_url"],
        "created_at": item["created_at"],
    }


def update_gallery_item(
    item_id: str,
    title: str = "",
    notes: str = "",
    tags: str = "",
) -> dict[str, Any]:
    """Update the title, notes, or tags on an existing gallery item.

    Args:
        item_id: Gallery item ID to update.
        title: Optional new title (leave empty to keep existing).
        notes: Optional new notes (leave empty to keep existing).
        tags: Optional comma-separated replacement tags (leave empty to keep existing).
    """
    try:
        item = storage.update_item(
            item_id=item_id,
            title=title if title.strip() else None,
            notes=notes if notes.strip() else None,
            tags=tags if tags.strip() else None,
        )
    except ValueError as exc:
        return {"error": str(exc)}
    if not item:
        return {"error": f"Gallery item '{item_id}' not found."}
    return {
        "status": "updated",
        "id": item["id"],
        "title": item["title"],
        "notes": item["notes"],
        "tags": item["tags"],
    }


ALL_TOOLS = [
    list_themes,
    get_theme_spec,
    save_prototype,
    read_prototype,
    save_website_reference,
    save_design_reference,
    list_gallery,
    get_gallery_item,
    update_gallery_item,
]
