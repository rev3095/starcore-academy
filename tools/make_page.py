"""Tiny page scaffolder: shares one <head> across all HTML pages.
usage: python tools/make_page.py <name> "<title>" "<description>" <page-id> <body-file>
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "public"
name, title, desc, page, body_file = sys.argv[1:6]
body = Path(body_file).read_text(encoding="utf-8")
head = f"""<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>{title}</title>
  <meta name="description" content="{desc}">
  <meta name="theme-color" content="#ffffff">
  <link rel="icon" href="/img/brand/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+JP:wght@400;500;700&family=Noto+Sans+TC:wght@400;500;700&display=swap">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body data-page="{page}">
  <div id="site-header"></div>
{body}
  <div id="site-footer"></div>
  <script type="module" src="/js/pages/{page}.js"></script>
</body>
</html>
"""
(ROOT / f"{name}.html").write_text(head, encoding="utf-8")
print("wrote", name + ".html")
