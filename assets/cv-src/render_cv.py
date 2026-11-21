#!/usr/bin/env python3
"""Render cv.md (simple conventions below) to a one-page A4 PDF via headless Chrome.

Conventions in cv.md:
  # Name
  tagline: <one line under the name>            (optional)
  contact: <item> · <item> · ...                 (links auto-detected)
  ## Section
  ### Left text || Right text                    entry header (bold left, dates right)
  #### Left text || Right text                   sub-line (role / detail, dates right)
  - bullet text                                  bullets; **bold** and [text](url) allowed
  skill: Label || items                          two-column skills row
  any other line                                 plain paragraph
Usage: render_cv.py cv.md out.html out.pdf fonts_dir
"""
import html, re, sys, pathlib

src, out_html, out_pdf, fonts = sys.argv[1:5]
lines = pathlib.Path(src).read_text(encoding="utf-8").replace("&amp;", "&").splitlines()


def keep_hyphens(t):
    # keep words like "per-client" on one line (browsers otherwise break after the hyphen)
    return re.sub(r"(\w+(?:-\w+)+)", r'<span class="nb">\1</span>', t)


def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t)
    parts = re.split(r"(\[.+?\]\(.+?\))", t)
    out = []
    for part in parts:
        m = re.fullmatch(r"\[(.+?)\]\((.+?)\)", part)
        out.append(f'<a href="{m.group(2)}">{keep_hyphens(m.group(1))}</a>' if m else keep_hyphens(part))
    return "".join(out)


def contact_item(t):
    t = t.strip()
    if "@" in t and " " not in t:
        return f'<a href="mailto:{t}">{html.escape(t)}</a>'
    if re.match(r"^(github\.com|linkedin\.com|[\w-]+\.github\.io)", t):
        return f'<a href="https://{t}">{html.escape(t)}</a>'
    return html.escape(t)


body, in_list = [], False
def close_list():
    global in_list
    if in_list:
        body.append("</ul>"); in_list = False

for raw in lines:
    line = raw.rstrip()
    if not line.strip():
        close_list(); continue
    if line.startswith("# "):
        close_list(); body.append(f'<h1>{inline(line[2:])}</h1>')
    elif line.startswith("tagline:"):
        body.append(f'<p class="tagline">{inline(line[8:].strip())}</p>')
    elif line.startswith("contact:"):
        items = [contact_item(x) for x in line[8:].split("·")]
        body.append('<p class="contact">' + ' <span class="sep">·</span> '.join('<span class="ci">' + i + '</span>' for i in items) + "</p>")
    elif line.startswith("## "):
        close_list(); body.append(f'<h2>{inline(line[3:])}</h2>')
    elif line.startswith("### ") or line.startswith("#### "):
        close_list()
        lvl = "entry" if line.startswith("### ") else "sub"
        txt = line.split(" ", 1)[1]
        left, _, right = txt.partition("||")
        body.append(f'<div class="{lvl}"><span class="l">{inline(left.strip())}</span>'
                    f'<span class="r">{inline(right.strip())}</span></div>')
    elif line.startswith("- "):
        if not in_list:
            body.append("<ul>"); in_list = True
        body.append(f"<li>{inline(line[2:])}</li>")
    elif line.startswith("skill:"):
        close_list()
        k, _, v = line[6:].partition("||")
        body.append(f'<div class="skill"><span class="k">{inline(k.strip())}</span><span class="v">{inline(v.strip())}</span></div>')
    else:
        close_list(); body.append(f"<p>{inline(line.strip())}</p>")
close_list()

F = pathlib.Path(fonts).resolve().as_uri()
doc = f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Markos Karabinakis — CV</title>
<style>
@font-face {{ font-family: "Source Serif 4"; font-weight: 400; src: url("{F}/source-serif-4-latin-400-normal.woff2"); }}
@font-face {{ font-family: "Source Serif 4"; font-weight: 600; src: url("{F}/source-serif-4-latin-600-normal.woff2"); }}
@font-face {{ font-family: "Source Serif 4"; font-weight: 400; font-style: italic; src: url("{F}/source-serif-4-latin-400-italic.woff2"); }}
@font-face {{ font-family: "Oswald"; font-weight: 500; src: url("{F}/oswald-latin-500-normal.woff2"); }}
@page {{ size: A4; margin: 13mm 15mm 11mm 15mm; }}
* {{ box-sizing: border-box; }}
html {{ -webkit-print-color-adjust: exact; print-color-adjust: exact; }}
body {{ margin: 0; font-family: "Source Serif 4", Georgia, serif; font-size: var(--fs, 9.9pt); line-height: 1.38; color: #1f2329; }}
a {{ color: inherit; text-decoration: none; }}
li a {{ color: #2a5bb5; }}
b {{ font-weight: 600; color: #111; }}
h1 {{ font-family: "Oswald", sans-serif; font-weight: 500; font-size: 22pt; letter-spacing: .3pt; margin: 0 0 1pt; color: #111; line-height: 1.15; }}
.tagline {{ margin: 0 0 2pt; font-size: 10.6pt; color: #333; }}
.contact {{ margin: 0; font-size: 9.2pt; color: #444; }}
.contact + h2 {{ margin-top: 8pt; }}
.contact .sep {{ margin: 0 2pt; color: #999; }}
.contact .ci {{ white-space: nowrap; }}
.nb {{ white-space: nowrap; }}
h2 {{ font-family: "Oswald", sans-serif; font-weight: 500; font-size: 10.6pt; letter-spacing: 1.1pt; text-transform: uppercase;
      color: #2a5bb5; border-bottom: .7pt solid #c9d3e3; padding-bottom: 1.5pt; margin: var(--h2gap, 9pt) 0 4pt; }}
.entry, .sub {{ display: flex; justify-content: space-between; align-items: baseline; gap: 12pt; }}
.entry {{ margin-top: 4pt; }}
.entry .l {{ font-weight: 600; color: #111; }}
.entry .r, .sub .r {{ white-space: nowrap; color: #555; font-size: 9.2pt; }}
.sub .l {{ font-style: italic; color: #333; }}
p {{ margin: 1.5pt 0 2pt; }}
ul {{ margin: 2pt 0 2pt; padding-left: 12pt; }}
li {{ margin: 0 0 var(--li, 2.3pt); }}
li::marker {{ color: #8a94a3; }}
.skill {{ display: flex; gap: 8pt; margin: 0 0 1.6pt; }}
.skill .k {{ flex: 0 0 92pt; font-weight: 600; color: #111; }}
.skill .v {{ flex: 1; }}
</style></head><body>
{chr(10).join(body)}
</body></html>"""
pathlib.Path(out_html).write_text(doc, encoding="utf-8")

from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
    pg = b.new_page()
    pg.goto(pathlib.Path(out_html).resolve().as_uri()); pg.wait_for_timeout(400)
    # shrink spacing, then font, until it fits one page
    best = None
    for fs, li, h2 in [(9.9, 2.3, 9), (9.9, 1.8, 8), (9.7, 1.8, 8), (9.6, 1.5, 7.5), (9.5, 1.4, 7), (9.4, 1.2, 7)]:
        pg.evaluate(f"document.body.style.setProperty('--fs','{fs}pt');document.body.style.setProperty('--li','{li}pt');document.body.style.setProperty('--h2gap','{h2}pt')")
        pg.pdf(path=out_pdf, format="A4", print_background=True, prefer_css_page_size=True)
        from pypdf import PdfReader
        n = len(PdfReader(out_pdf).pages)
        best = (fs, li, h2, n)
        if n == 1:
            break
    print("font %.1fpt, item gap %.1fpt, section gap %.1fpt -> %d page(s)" % best)
    b.close()
