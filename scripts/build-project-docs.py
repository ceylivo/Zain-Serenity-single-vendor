#!/usr/bin/env python3
"""Build styled executive, product/engineering, and developer PDFs from Markdown."""
from __future__ import annotations

import os
import re
import subprocess
from pathlib import Path
from html import escape
from weasyprint import HTML

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = Path(os.environ.get("PROJECT_DOCS_OUTPUT", ROOT / "dist" / "project-docs"))
OUTPUT.mkdir(parents=True, exist_ok=True)

CSS = r"""
@font-face { font-family: Lato; src: local('Lato'); }
@page {
  size: A4; margin: 18mm 17mm 20mm;
  @top-left { content: "ZAIN'S SERENITY  /  STILL · SOLA"; color: #58635A; font: 700 7.5pt Lato, sans-serif; letter-spacing: 1.2pt; }
  @top-right { content: string(section); color: #58635A; font: 7pt Lato, sans-serif; }
  @bottom-left { content: "DESIGNED & DEVELOPED BY ZAIN SHAH  ·  MIT LICENSE"; color: #58635A; font: 7pt Lato, sans-serif; letter-spacing: .4pt; }
  @bottom-right { content: counter(page); color: #17211B; font: 700 8pt Lato, sans-serif; }
}
@page cover { size: A4; margin: 0; @top-left { content: none; } @top-right { content: none; } @bottom-left { content: none; } @bottom-right { content: none; } }
@page:first { @top-left { content: none; } @top-right { content: none; } @bottom-left { content: none; } @bottom-right { content: none; } }
:root { color: #17211B; font-family: Lato, Arial, sans-serif; font-size: 9.2pt; line-height: 1.48; }
* { box-sizing: border-box; }
body { margin: 0; color: #17211B; }
.cover { page: cover; break-after: page; height: 297mm; margin: 0; padding: 28mm 19mm 22mm; background: #0E1510; color: #F1EFE6; position: relative; overflow: hidden; }
.cover::before { content: ''; display: block; width: 100%; height: 3mm; background: #D9FB62; position: absolute; top: 0; left: 0; }
.cover h1 { color: #F1EFE6; font-size: 36pt; font-weight: 700; line-height: 1.05; letter-spacing: -1pt; max-width: 155mm; margin: 0 0 8mm; border: 0; }
.cover .eyebrow { color: #D9FB62; font-size: 9pt; font-weight: 700; letter-spacing: 2.2pt; text-transform: uppercase; margin: 0 0 18mm; }
.cover .subtitle { max-width: 145mm; color: #C8D0C5; font-size: 15pt; line-height: 1.35; margin-bottom: 18mm; }
.cover .metric-row { display: flex; gap: 4mm; flex-wrap: wrap; margin: 9mm 0 14mm; }
.cover .metric { border: 1px solid #455448; border-radius: 3mm; padding: 5mm 5mm 4mm; min-width: 33mm; background: #17211B; }
.cover .metric strong { display: block; font-size: 24pt; color: #D9FB62; line-height: 1; }
.cover .metric span { display: block; margin-top: 2mm; color: #A8B2A4; font-size: 7pt; text-transform: uppercase; letter-spacing: .7pt; }
.cover .author { margin-top: 16mm; padding-top: 7mm; border-top: 1px solid #455448; color: #F1EFE6; font-size: 10pt; }
.cover .author small { color: #A8B2A4; font-size: 8pt; }
.cover .stamp { position: absolute; right: 18mm; top: 42mm; width: 30mm; height: 30mm; border-radius: 50%; background: #D9FB62; color: #0E1510; display: flex; align-items: center; justify-content: center; font-size: 9pt; font-weight: 700; letter-spacing: 1.5pt; }
main { counter-reset: h1counter; }
h1 { string-set: section content(); font-size: 23pt; line-height: 1.12; color: #17211B; margin: 0 0 5mm; padding-bottom: 3mm; border-bottom: 2pt solid #D9FB62; page-break-after: avoid; }
h2 { font-size: 14pt; color: #17211B; margin: 9mm 0 3mm; padding-left: 3mm; border-left: 3pt solid #D9FB62; page-break-after: avoid; }
h3 { font-size: 10.5pt; color: #334138; margin: 6mm 0 2mm; page-break-after: avoid; }
p { margin: 0 0 3.4mm; orphans: 3; widows: 3; }
ul, ol { margin: 2mm 0 4mm 5mm; padding-left: 4mm; }
li { padding-left: 1mm; margin: 1.4mm 0; }
strong { color: #17211B; }
a { color: #334F3B; text-decoration: none; }
blockquote { margin: 4mm 0; padding: 4mm 5mm; border-left: 3pt solid #E47A5F; background: #F7EDE8; color: #334138; }
table { border-collapse: collapse; width: 100%; margin: 3mm 0 6mm; font-size: 8pt; line-height: 1.35; }
thead { display: table-header-group; }
th { background: #17211B; color: #F1EFE6; text-align: left; font-size: 7.4pt; letter-spacing: .35pt; text-transform: uppercase; padding: 2.5mm; }
td { border-bottom: .5pt solid #D9DED3; padding: 2.2mm 2.5mm; vertical-align: top; }
tr:nth-child(even) td { background: #FBFAF5; }
tr { page-break-inside: avoid; }
pre, code { font-family: "DejaVu Sans Mono", monospace; }
pre { white-space: pre-wrap; word-break: break-word; background: #17211B; color: #F1EFE6; border-left: 3pt solid #D9FB62; padding: 4mm; border-radius: 2mm; font-size: 7.4pt; line-height: 1.45; page-break-inside: avoid; }
code { font-size: .88em; background: #E8E7DC; padding: .3mm .8mm; border-radius: 1mm; }
pre code { background: transparent; padding: 0; color: inherit; }
img { display: block; max-width: 100%; max-height: 128mm; object-fit: contain; margin: 4mm auto 6mm; page-break-inside: avoid; }
hr { border: 0; border-top: 1px solid #D9DED3; margin: 8mm 0; }
.toc { page-break-after: always; }
.toc h1 { margin-bottom: 7mm; }
.toc ul { list-style: none; padding: 0; margin: 0; }
.toc li { border-bottom: .5pt solid #D9DED3; padding: 2mm 0; margin: 0; }
.small-note { color: #58635A; font-size: 8pt; }
@media print { h1, h2, h3 { break-after: avoid; } img, table, blockquote, pre { break-inside: avoid; } }
"""

def build(source: Path, dest: Path, title: str, subtitle: str, eyebrow: str) -> None:
    converted = subprocess.run(
        ["pandoc", "--from=gfm+pipe_tables", "--to=html5", "--standalone", "--toc", "--toc-depth=3", str(source)],
        cwd=ROOT, check=True, capture_output=True, text=True,
    ).stdout
    body_match = re.search(r"<body[^>]*>(.*?)</body>", converted, flags=re.I | re.S)
    if not body_match:
        raise RuntimeError(f"Pandoc did not produce a body for {source}")
    body = body_match.group(1)
    cover = f"""
    <section class="cover">
      <div class="stamp">STILL</div>
      <p class="eyebrow">{escape(eyebrow)}  /  ZAIN'S SERENITY</p>
      <h1>{escape(title)}</h1>
      <p class="subtitle">{escape(subtitle)}</p>
      <div class="metric-row">
        <div class="metric"><strong>17</strong><span>Guest routes</span></div>
        <div class="metric"><strong>22</strong><span>Admin workspaces</span></div>
        <div class="metric"><strong>15</strong><span>Domain models</span></div>
        <div class="metric"><strong>44</strong><span>API route files</span></div>
      </div>
      <div class="author"><b>Designed and developed by Zain Shah</b><br/>
      <small>github.com/zainshah3464/Zain-Serenity<br/>MIT License  /  January 2027</small></div>
    </section>
    """
    html = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"/><title>{escape(title)}</title>
    <style>{CSS}</style></head><body>{cover}<main>{body}</main></body></html>"""
    dest.parent.mkdir(parents=True, exist_ok=True)
    HTML(string=html, base_url=str(source.parent)).write_pdf(str(dest), presentational_hints=True)
    print(f"Built {dest.relative_to(OUTPUT)} ({dest.stat().st_size:,} bytes)")

build(ROOT / "README.md", OUTPUT / "README.pdf", "Zain's Serenity", "Hospitality experience. Property operations. One connected application.", "Executive overview")
build(ROOT / "docs" / "PROJECT-HANDBOOK.md", OUTPUT / "docs" / "PROJECT-HANDBOOK.pdf", "Project & Engineering Handbook", "A decision-ready guide for product, leadership, engineering, adoption and release.", "Product and engineering")
build(ROOT / "docs" / "DEVELOPER-HANDOFF.md", OUTPUT / "docs" / "DEVELOPER-HANDOFF.pdf", "Developer Handoff", "From repository clone to a configured, tested and maintainable installation.", "Implementation guide")
