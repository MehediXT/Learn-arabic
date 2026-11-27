#!/usr/bin/env python3
"""Bundle src/ into one self-contained page.

  python3 build.py

Writes:
  index.html          full HTML document: double-click to open it offline
  dist/artifact.html  the same page without <html>/<head>/<body>, for publishing
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
DATA = ["letters.js", "book1.js", "book2.js", "book3.js", "grammar.js", "grammar_book1.js", "grammar_book2.js", "grammar_book3.js", "vocab.js", "qcore.js", "kidwords.js", "hadith.js", "hadith_counts.js", "audio_index.js"]


def read(name):
    return (SRC / name).read_text(encoding="utf-8")


body = (
    read("page.html")
    .replace("/*STYLE*/", read("style.css"))
    .replace("/*DATA*/", "\n".join(read(n) for n in DATA))
    .replace("/*APP*/", read("app.js"))
)

(ROOT / "dist").mkdir(exist_ok=True)
(ROOT / "dist" / "artifact.html").write_text(body, encoding="utf-8")

doc = (
    '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
    "<style>[hidden]{display:none!important}</style>\n"
    + body.replace("<div id=\"app\">", "</head>\n<body>\n<div id=\"app\">", 1)
    + "\n</body>\n</html>\n"
)
(ROOT / "index.html").write_text(doc, encoding="utf-8")
print("built index.html and dist/artifact.html,", len(body) // 1024, "KB")
