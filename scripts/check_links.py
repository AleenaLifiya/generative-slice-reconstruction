"""Check that every local href/src in the site (HTML + site.js image names) resolves to a file."""
import os, re, sys, json
SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site")
bad = 0
for root, _, files in os.walk(SITE):
    for f in files:
        if not f.endswith(".html"):
            continue
        p = os.path.join(root, f); s = open(p).read()
        for u in re.findall(r'(?:href|src|data-a|data-b)="([^"#?]+)', s):
            if u.startswith(("http", "mailto:", "data:", "${")) or "${" in u:
                continue
            t = os.path.normpath(os.path.join(root, u))
            if not os.path.exists(t):
                bad += 1; print("MISSING", os.path.relpath(p, SITE), "->", u)
js = open(os.path.join(SITE, "assets/js/site.js")).read()
for n in re.findall(r"img: '([^']+)'", js):
    if not os.path.exists(os.path.join(SITE, "assets/img", n + ".webp")):
        bad += 1; print("MISSING project img", n)
for h in re.findall(r"href: '([^']+)'", js):
    if not os.path.exists(os.path.join(SITE, h)):
        bad += 1; print("MISSING project page", h)
for c in json.load(open(os.path.join(SITE, "assets/data/cases.json"))):
    for m in ("gt", "linear", "ours"):
        if not os.path.exists(os.path.join(SITE, "assets/vol", c["id"], m + ".u8.gz")):
            bad += 1; print("MISSING volume", c["id"], m)
print("missing:", bad)
sys.exit(1 if bad else 0)
