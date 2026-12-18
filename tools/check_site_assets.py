#!/usr/bin/env python3
"""Read-only static asset checks. Run: python3 tools/check_site_assets.py"""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        key = {"a": "href", "link": "href", "script": "src"}.get(tag)
        if key and attrs.get(key):
            self.links.append(attrs[key])

def local_path(raw, base):
    u = urlsplit(raw)
    if u.scheme or u.netloc or not u.path:
        return None
    path = unquote(u.path)
    target = (ROOT / path.lstrip("/") if path.startswith("/") else base / path).resolve()
    if not target.is_relative_to(ROOT):
        return None
    if target.is_dir():
        target = target / "index.html"
    return target

def main():
    errors = set()
    count = 0
    for page in sorted(ROOT.glob("*.html")):
        parser = Links()
        parser.feed(page.read_text(encoding="utf-8"))
        for raw in parser.links:
            target = local_path(raw, page.parent)
            if target is None:
                continue
            count += 1
            if not target.is_file():
                errors.add(f"{page.name}: missing {raw}")
    sw = ROOT / "sw.js"
    if sw.is_file():
        match = re.search(r"\bconst\s+PAGES\s*=\s*\[([^\]]*)\]", sw.read_text(encoding="utf-8"))
        if not match:
            errors.add("sw.js: PAGES array not recognized; update checker")
        else:
            for raw in re.findall(r"""['"]([^'"]+)['"]""", match.group(1)):
                target = local_path(raw, ROOT)
                if target is None or not target.is_file():
                    errors.add(f"sw.js: missing or unsupported precache path {raw}")
    else:
        errors.add("sw.js missing")
    print(f"Checked {count} local HTML references.")
    for error in sorted(errors):
        print(error)
    print(f"{len(errors)} distinct findings.")
    return int(bool(errors))

if __name__ == "__main__":
    sys.exit(main())
