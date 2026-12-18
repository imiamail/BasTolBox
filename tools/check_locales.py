#!/usr/bin/env python3
"""Read-only structural localization checks; Python 3.9+."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LANGS = {"en","ru","uk","fr","es","ar","hi","pa","ur","tl","zh-CN","zh-TW"}

def read_object(path, pattern):
    source = (ROOT / path).read_text(encoding="utf-8")
    match = re.search(pattern, source)
    if not match:
        raise ValueError(f"{path}: dictionary not recognized")
    return json.JSONDecoder().raw_decode(source[match.end():].lstrip())[0]

def main():
    errors = []
    try:
        data = read_object("professional-locales.js", r"window\.MB_PRO_TEXT\s*=\s*")
        if not isinstance(data, dict) or not data:
            raise ValueError("Empty or invalid professional dictionary")
        for key, values in data.items():
            if not isinstance(values, list) or len(values) != 11 or any(not isinstance(v, str) or not v.strip() for v in values):
                errors.append(f"Professional: invalid translation array for {key!r}")
        print(f"Professional: checked {len(data)} entries")
    except (OSError, ValueError) as exc:
        errors.append(str(exc))
    try:
        data = read_object("hvac-locales.js", r"window\.MB_HVAC_LOCALES\s*=\s*")
        expected = LANGS - {"en", "ru"}
        for module, locales in data.items():
            if set(locales) != expected:
                errors.append(f"HVAC {module}: unexpected supplemental locale set")
            lengths = {len(v) for v in locales.values() if isinstance(v, list)}
            if len(lengths) != 1 or 0 in lengths or any(not isinstance(v, list) for v in locales.values()):
                errors.append(f"HVAC {module}: inconsistent translation structure")
        print(f"HVAC: checked {len(data)} supplemental modules; English/Russian not checked here")
    except (OSError, ValueError, TypeError, AttributeError) as exc:
        errors.append(str(exc))
    for error in errors:
        print(error)
    print(f"{len(errors)} findings. Structural checks only; not a complete 12-language audit.")
    return int(bool(errors))

if __name__ == "__main__":
    raise SystemExit(main())
