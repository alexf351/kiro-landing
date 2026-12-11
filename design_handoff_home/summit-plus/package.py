"""Build the self-contained Summit refinement for private review."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parent
assets = root.parents[1] / "assets"
original = root.parent / "summit"
files = [root / name for name in (
    "index.html", "summit.css", "summit.js", "apple.svg", "display.woff2", "display-license.txt"
)]
files += [root.parent / "valley.webp", original / "catalog.js", original / "twilight.webp"]
files += [assets / name for name in (
    "kiro-app-icon-128.webp", "fonts/geist-v5-latin.woff2", "fonts/OFL.txt"
)]
files += [assets / f"{name}-96.webp" for name in ("chatgpt", "perplexity", "copilot", "gemini", "claude")]
files += [assets / "iro" / f"{name}.webp" for name in (
    "brand-mark", "bronze-wave", "bronze-cheer", "bronze-rest", "silver-rest", "gold-rest",
    "platinum-rest", "diamond-rest", "iridescent-rest"
)]
files += [assets / "screens" / f"{name}.webp" for name in (
    "learning-path", "path-list", "prompt-builder", "train-world",
    "ask-iro", "create-path", "operator-build", "certificate"
)]
files += list((original / "media").glob("*.mp4"))
files += [original / "media" / name for name in ("duel-rounds-dark.jpg", "prompt-lab-compare-light.jpg")]
files += [f for f in (root / "media").iterdir() if f.suffix in (".webp", ".jpg", ".mp4")]

archive = root / "Iro-Summit-Refined.zip"
with ZipFile(archive, "w", ZIP_DEFLATED) as bundle:
    for f in sorted(files):
        bundle.write(f, f.relative_to(root.parents[1]))
    bundle.writestr("START.txt", """Iro Summit | Private review

Extract the entire archive, keeping both folders together.
Open design_handoff_home/summit-plus/index.html in a browser.
If local files are restricted, run the following from this extracted folder.

python3 -m http.server 3014 --bind 127.0.0.1

Then visit http://127.0.0.1:3014/design_handoff_home/summit-plus/
The sample, gallery and videos work locally. The app, store and other outbound links go to real services.
""")
with ZipFile(archive) as bundle:
    assert bundle.testzip() is None
    for f in files:
        assert bundle.read(str(f.relative_to(root.parents[1]))) == f.read_bytes()
print(f"Verified {len(files)} local files in {archive.name} ({archive.stat().st_size:,} bytes)")
