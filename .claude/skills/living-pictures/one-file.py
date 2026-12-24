"""Put a page's own CSS and JS files inside its HTML. Usage: python3 one-file.py index.html page.html"""
import re, sys
from pathlib import Path

src, out = Path(sys.argv[1]), Path(sys.argv[2])
read = lambda name: (src.parent / name).read_text(encoding="utf-8")
html = src.read_text(encoding="utf-8")
html = re.sub(r'<link rel="stylesheet" href="(?!https?:)([^"]+)">', lambda m: f"<style>\n{read(m[1])}</style>", html)
html = re.sub(r'<script src="(?!https?:)([^"]+)"></script>', lambda m: f"<script>\n{read(m[1])}</script>", html)
left = re.findall(r'<(?:script|link)[^>]+(?:src|href)="(?!https?:)[^"]+"', html)
assert not left, f"still loads local files: {left}"
out.write_text(html, encoding="utf-8")
print(f"{out}: {len(html)} characters")
