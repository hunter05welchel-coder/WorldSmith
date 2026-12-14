"""Turns picture links in the world files into pictures stored in the repo.

An entry can point at a picture anywhere on the web with `- **Picture:** https://...`.
This downloads each one, shrinks it to at most 1024 pixels, saves it as world/images/<name>.jpg,
and points the entry at the saved copy. Run by the "Import pictures" workflow on GitHub.
"""
import io, os, re, sys, urllib.request
from PIL import Image

root = sys.argv[1] if len(sys.argv) > 1 else "world"
img_dir = os.path.join(root, "images")
os.makedirs(img_dir, exist_ok=True)
PIC = re.compile(r"^(- \*\*Picture:\*\* )(https?://\S+)\s*$")
HEAD = re.compile(r"^#{3,4} (.+?)\s+`\[\w+\]`")
slug = lambda s: re.sub(r"[^a-z0-9]+", "-", s.lower().replace("'", "").replace("’", "")).strip("-")[:50] or "picture"
done = failed = 0
for base, _, names in os.walk(root):
    for n in sorted(names):
        if not n.endswith(".md"):
            continue
        path = os.path.join(base, n)
        lines = open(path, encoding="utf-8").read().split("\n")
        name, changed = "picture", False
        for i, line in enumerate(lines):
            h = HEAD.match(line)
            if h:
                name = h.group(1)
            m = PIC.match(line)
            if not m:
                continue
            try:
                req = urllib.request.Request(m.group(2), headers={"User-Agent": "Worldsmith"})
                im = Image.open(io.BytesIO(urllib.request.urlopen(req, timeout=60).read())).convert("RGB")
                im.thumbnail((1024, 1024))
                out, k = slug(name), 2
                while os.path.exists(os.path.join(img_dir, out + ".jpg")):
                    out, k = f"{slug(name)}-{k}", k + 1
                im.save(os.path.join(img_dir, out + ".jpg"), "JPEG", quality=85, optimize=True)
                lines[i] = m.group(1) + "images/" + out + ".jpg"
                changed, done = True, done + 1
            except Exception as e:
                print("couldn't import", m.group(2), "-", e)
                failed += 1
        if changed:
            open(path, "w", encoding="utf-8").write("\n".join(lines))
print(f"imported {done} picture(s), {failed} failed")
