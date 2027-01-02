#!/usr/bin/env python3
"""Verify PDF deliverables, documentation links, diagrams and roadmap completeness."""
from __future__ import annotations

import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import unquote, urlsplit

from PIL import Image
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "dist" / "project-docs"

PDF_SPECS = [
    (OUTPUT / "README.pdf", 3, ("Zain's Serenity", "Project at a glance")),
    (OUTPUT / "docs" / "PROJECT-HANDBOOK.pdf", 12, ("Executive brief", "CEO / property owner", "Engineering architecture")),
    (OUTPUT / "docs" / "DEVELOPER-HANDOFF.pdf", 5, ("Handoff summary", "Clone and start", "Final handoff")),
]

def fail(message: str) -> None:
    raise SystemExit(f"DOCUMENTATION VERIFICATION FAILED: {message}")

# All three PDFs must be readable, substantive, current and branded to the author.
for path, minimum_pages, required_phrases in PDF_SPECS:
    if not path.is_file() or path.stat().st_size < 10_000:
        fail(f"missing or implausibly small PDF: {path}")
    reader = PdfReader(str(path))
    if len(reader.pages) < minimum_pages:
        fail(f"{path.name} has {len(reader.pages)} pages; expected at least {minimum_pages}")
    extracted = "\n".join(page.extract_text() or "" for page in reader.pages)
    if len(extracted.strip()) < 2_000:
        fail(f"{path.name} contains too little extractable text")
    for phrase in required_phrases:
        if phrase.casefold() not in extracted.casefold():
            fail(f"{path.name} is missing expected section text: {phrase}")
    if "ceylivo" in extracted.casefold():
        fail(f"{path.name} contains an unrequested maintainer attribution")
    print(f"PDF OK: {path.name} | {len(reader.pages)} pages | {len(extracted):,} characters")

# Every Markdown local link and image target must resolve in the checked-out repository.
LINK_RE = re.compile(r"!?>?\[[^\]]*\]\(([^)\s]+)(?:\s+[^)]*)?\)")
markdown_files = [ROOT / "README.md", *sorted((ROOT / "docs").rglob("*.md"))]
for source in markdown_files:
    if not source.is_file():
        fail(f"missing Markdown source: {source}")
    source_text = source.read_text(encoding="utf-8")
    if "ceylivo" in source_text.casefold():
        fail(f"{source.relative_to(ROOT)} contains an unrequested maintainer attribution")
    for raw_target in LINK_RE.findall(source_text):
        target = raw_target.strip().strip("<>")
        parsed = urlsplit(target)
        if parsed.scheme or parsed.netloc or not parsed.path:
            continue
        local_target = (source.parent / unquote(parsed.path)).resolve()
        if not local_target.exists():
            fail(f"broken local link in {source.relative_to(ROOT)}: {target}")
print(f"LINKS OK: {len(markdown_files)} Markdown files checked")

# Roadmap must express actual priorities and testable acceptance evidence, not empty headings.
roadmap = (ROOT / "docs" / "ROADMAP.md").read_text(encoding="utf-8")
for phrase in ("P0", "P1", "P2", "P3", "Acceptance evidence", "Explicitly outside current scope", "Definition of done"):
    if phrase.casefold() not in roadmap.casefold():
        fail(f"roadmap is missing decision/acceptance content: {phrase}")
if re.search(r"(?im)^\s*(?:TODO|TBD|coming soon|to be added)\s*$", roadmap):
    fail("roadmap contains an empty placeholder")
print("ROADMAP OK: priorities, dependencies, scope boundaries and acceptance evidence")

# These exact five SVGs are the diagrams linked from README and the documentation index.
assets = ROOT / "docs" / "assets"
svg_names = (
    "product-at-a-glance.svg",
    "system-architecture.svg",
    "booking-lifecycle.svg",
    "analytics-data-flow.svg",
    "domain-model-map.svg",
)
legacy_colors = ("#D9FB62", "#E47A5F", "#17211B", "#0E1510", "#223129")
for name in svg_names:
    path = assets / name
    if not path.is_file() or path.stat().st_size < 1_500:
        fail(f"missing or empty diagram: {path}")
    raw = path.read_text(encoding="utf-8")
    try:
        root = ET.fromstring(raw)
    except ET.ParseError as error:
        fail(f"invalid SVG {name}: {error}")
    if not root.tag.endswith("svg") or not re.search(r"<title\b", raw) or not re.search(r"<desc\b", raw):
        fail(f"{name} must include an SVG root, accessible title and description")
    if any(color.casefold() in raw.casefold() for color in legacy_colors):
        fail(f"{name} still uses the hospitality UI palette")
print(f"SVG OK: {len(svg_names)} accessible, neutral technical diagrams")

gif_path = assets / "serenity-workflow-overview.gif"
if not gif_path.is_file() or gif_path.stat().st_size < 8_000:
    fail(f"missing or empty workflow animation: {gif_path}")
with Image.open(gif_path) as gif:
    if gif.format != "GIF" or not getattr(gif, "is_animated", False) or gif.n_frames < 4:
        fail("workflow overview must be an animated GIF with at least four stages")
print(f"GIF OK: {gif_path.stat().st_size:,} bytes | {gif.n_frames} frames")

# README and index must expose the roadmap and each generated deliverable.
readme = (ROOT / "README.md").read_text(encoding="utf-8")
index = (ROOT / "docs" / "README.md").read_text(encoding="utf-8")
for marker, source_name in ((readme, "README"), (index, "documentation index")):
    if "ROADMAP.md" not in marker:
        fail(f"{source_name} does not link the roadmap")
for link in ("README.pdf", "PROJECT-HANDBOOK.pdf", "DEVELOPER-HANDOFF.pdf"):
    if not any(path.name == link for path in ROOT.rglob(link)):
        fail(f"generated deliverable is not present in the checked-out source: {link}")
print("INDEX OK: roadmap and generated PDFs are discoverable")
print("All documentation, visual asset and release-evidence checks passed.")
