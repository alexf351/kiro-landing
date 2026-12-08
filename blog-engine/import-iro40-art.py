#!/usr/bin/env python3
"""import-iro40-art.py — pull the Iro 4.0 mascot, rank and world art from the app repo.

    python3 blog-engine/import-iro40-art.py <Kiro-App checkout>

The homepage's world is the app's own art, not redrawn for the site:

    assets/iro/     Iro in each of the six ranks (the app's share poses)
    assets/ranks/   the six 3D rank emblems
    assets/world/   the Train map with its animated waterfalls and torches, the three
                    studio interiors, the path covers used as tool "worlds", the six
                    Operator skill icons, and the hero backdrop (derived from
                    assets/world/hero-world-master.webp, which is the source plate)
    assets/kiro-app-icon-*, favicon-64.png, apple-touch-icon.png   the live app icon

Everything is resized and re-encoded here; nothing in the app repo is changed.
Run it again after the app's art changes, then check the homepage.
"""
import shutil
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets"
RANKS = ["bronze", "silver", "gold", "platinum", "diamond", "iridescent"]
COVERS = ["chatgpt", "claude", "gemini", "perplexity", "grok", "copilot", "cursor", "notebooklm",
          "deepseek", "elevenlabs", "suno", "prompting", "agents", "automation", "vibe-coding",
          "ai-image-generation"]
SKILLS = ["strategy", "research", "prompting", "execution", "automation", "writing"]


def webp(im, dest, size=None, q=84, **kw):
    if size:
        im = im.copy()
        im.thumbnail((size, size), Image.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, "WEBP", quality=q, method=6, **kw)
    return dest.stat().st_size


def main(app):
    app = Path(app)
    a = app / "assets"
    if not (a / "mascot" / "share").is_dir():
        sys.exit(f"not a Kiro-App checkout: {app}")
    total = 0

    # Iro, six ranks. rest = neutral stand (rank ladder, Operator build); the rest are one-offs.
    for r in RANKS:
        total += webp(Image.open(a / "mascot/share" / f"{r}-rest.png").convert("RGBA"), OUT / "iro" / f"{r}-rest.webp", 480)
        total += webp(Image.open(a / "ranks" / f"{r}_still.png").convert("RGBA"), OUT / "ranks" / f"{r}.webp", 256, q=90)
    total += webp(Image.open(a / "mascot/share/bronze-wave.png").convert("RGBA"), OUT / "iro/bronze-wave.webp", 512, q=88)
    total += webp(Image.open(a / "mascot/share/bronze-cheer.png").convert("RGBA"), OUT / "iro/bronze-cheer.webp", 640)
    total += webp(Image.open(a / "mascot/share/gold-proud.png").convert("RGBA"), OUT / "iro/gold-proud.webp", 400)
    total += webp(Image.open(a / "mascot/share/brand-mark.png").convert("RGBA"), OUT / "iro/brand-mark.webp", 160, q=90)

    # The Train map and its ambient sprites (already web-sized by the app's own encoder).
    for f in ["academy.webp", "falls-left.webp", "falls-right.webp", "falls-thin.webp", "torch-west.webp", "torch-east.webp",
              "library-lights.webp", "studio-lab.webp", "studio-arena.webp", "studio-archive.webp", "manifest.json"]:
        shutil.copyfile(a / "training-grounds" / f, OUT / "world" / f)
        total += (OUT / "world" / f).stat().st_size

    for c in COVERS:
        total += webp(Image.open(a / "path-covers" / f"{c}.webp").convert("RGB"), OUT / "world/covers" / f"{c}.webp", 512, q=74)
    for s in SKILLS:
        total += webp(Image.open(a / "operator-icons" / f"{s}_still.png").convert("RGBA"), OUT / "world/skills" / f"{s}.webp", 160, q=88)
    total += webp(Image.open(a / "reward/gem_still.png").convert("RGBA"), OUT / "world/gem.webp", 192, q=88)

    # Hero backdrop: the master plate, plus a smaller copy for phones.
    plate = Image.open(OUT / "world/hero-world-master.webp").convert("RGB")
    total += webp(plate, OUT / "world/hero-world.webp", q=80)
    small = plate.resize((1100, round(1100 * plate.height / plate.width)), Image.LANCZOS)
    total += webp(small, OUT / "world/hero-world-1100.webp", q=78)

    # The live app icon, in every size the site references.
    icon = Image.open(a / "kiro-app-icon.png").convert("RGB")
    for name, size in [("kiro-app-icon-512.png", 512), ("kiro-app-icon-256.png", 256), ("apple-touch-icon.png", 180), ("favicon-64.png", 64)]:
        icon.resize((size, size), Image.LANCZOS).save(OUT / name, "PNG", optimize=True)
    for name, size in [("kiro-app-icon-256.webp", 256), ("kiro-app-icon-128.webp", 128)]:
        icon.resize((size, size), Image.LANCZOS).save(OUT / name, "WEBP", quality=90, method=6)

    # Homepage social card (1200x630) from the 4.0 store header, which already
    # carries the headline. 256 colours keeps it small enough for chat previews.
    header = OUT / "iro-4.0/headers/en/product-page-header.png"
    if header.exists():
        h = Image.open(header).convert("RGB")
        cw = round(h.height * 1200 / 630)
        card = h.crop((560, 0, 560 + cw, h.height)).resize((1200, 630), Image.LANCZOS)
        card.quantize(colors=256, method=Image.Quantize.MEDIANCUT, kmeans=2, dither=Image.Dither.FLOYDSTEINBERG).save(OUT / "og/index.png", "PNG", optimize=True)
        # The sitewide fallback card (pages with no card of their own, iro.json) is the same image.
        shutil.copyfile(OUT / "og/index.png", OUT / "og-card.png")

    print(f"imported Iro 4.0 art: {total / 1024:.0f} KB under assets/iro, assets/ranks, assets/world (+ app icon)")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
