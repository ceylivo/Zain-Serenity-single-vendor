#!/usr/bin/env python3
"""Fail a docs build if expected PDF deliverables are missing or empty."""
from pathlib import Path
import sys
from pypdf import PdfReader

root = Path(__file__).resolve().parents[1]
out = Path(sys.argv[1]) if len(sys.argv) > 1 else root / "dist" / "project-docs"
files = [
    out / "README.pdf",
    out / "docs" / "PROJECT-HANDBOOK.pdf",
    out / "docs" / "DEVELOPER-HANDOFF.pdf",
]
for path in files:
    if not path.is_file() or path.stat().st_size < 10_000:
        raise SystemExit(f"Missing or implausibly small PDF: {path}")
    reader = PdfReader(str(path))
    if len(reader.pages) < 2:
        raise SystemExit(f"PDF has too few pages: {path}")
    text = "\n".join(page.extract_text() or "" for page in reader.pages)
    if len(text) < 1_000:
        raise SystemExit(f"PDF text extraction is unexpectedly sparse: {path}")
    print(f"OK: {path.name} | {len(reader.pages)} pages | {len(text):,} extracted characters")
