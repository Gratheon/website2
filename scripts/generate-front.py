#!/usr/bin/env python3
"""Build the homepage template of every language.

Input:  scripts/front/front.html, front.css and strings/<lang>.json
Output: templates/front-<lang>.html

Run it after changing any of the inputs: python3 scripts/generate-front.py

The 3D hive is bundled separately, only when scripts/front/hive.js changes:
    npm i three@0.180 esbuild   # in a folder outside this repo
    NODE_PATH=$PWD/node_modules npx esbuild <repo>/scripts/front/hive.js \\
      --bundle --minify --format=esm --outfile=<repo>/content/triangle/home/hive.js
"""
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "scripts" / "front"
PLAY_URL = "https://play.google.com/store/apps/details?id=com.gratheon.app.twa"
RTL = {"ar", "he"}
# Their menu labels are longer, so the header folds into one "Menu" button earlier.
LONG_MENU = {"de", "es", "fr", "lt", "nl", "ru", "uk"}


def product_url(lang, path):
    """Localized product page when it exists and is not a redirect stub, otherwise the English one."""
    tail = f"products/{path}/" if path else "products/"
    if lang != "en":
        base = ROOT / "content" / lang / "products" / path
        for page in (base / "index.md", base.with_suffix(".md")):
            if page.is_file() and "redirectUrl" not in page.read_text(encoding="utf-8")[:800]:
                return f"/{lang}/{tail}"
    return "/" + tail


def render(lang, text, page, css):
    values = {
        "lang": lang,
        "dir": "rtl" if lang in RTL else "ltr",
        "css": css.replace("@@menu_break@@", "1360px" if lang in LONG_MENU else "1180px"),
        "root": "/" if lang == "en" else f"/{lang}/",
        "play_url": PLAY_URL,
        "web_url": f"https://app.gratheon.com/account/register?lang={lang}",
        "one": f' data-one="{html.escape(text["one"])}"' if "one" in text else "",
    }

    def fill(match):
        key = match[1]
        if key.startswith("url:"):
            return product_url(lang, key[4:])
        if key.startswith("plan:"):
            return html.escape(text["plan"].replace("{plan}", key[5:]), quote=False)
        return values[key] if key in values else html.escape(text[key])

    return re.sub(r"@@([a-z0-9_]+|url:[a-z0-9_/-]*|plan:\w+)@@", fill, page)


def main():
    page = (SRC / "front.html").read_text(encoding="utf-8")
    css = (SRC / "front.css").read_text(encoding="utf-8").strip()
    english = json.loads((SRC / "strings" / "en.json").read_text(encoding="utf-8"))
    for file in sorted((SRC / "strings").glob("*.json")):
        text = json.loads(file.read_text(encoding="utf-8"))
        missing = english.keys() - text.keys() - {"one"}
        if missing:
            raise SystemExit(f"{file.name}: missing {', '.join(sorted(missing))}")
        (ROOT / "templates" / f"front-{file.stem}.html").write_text(render(file.stem, text, page, css), encoding="utf-8")
        print(file.stem, end=" ")
    print()


if __name__ == "__main__":
    main()
