"""Build the portable review ZIP from the preview and existing website assets."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

base = Path(__file__).resolve().parent
assets = base.parent / "assets"
files = [
    *base.glob("*.html"), *base.glob("*.css"), *base.glob("*.js"),
    *base.glob("*.webp"), *base.glob("fonts/*"), *base.glob("review/*-cover.jpg"),
    assets / "kiro-app-icon-128.webp", assets / "fonts/OFL.txt",
    assets / "fonts/geist-v5-latin.woff2", assets / "fonts/jetbrains-mono-v24-latin.woff2",
    *[assets / f"{name}-96.webp" for name in ("chatgpt", "claude", "gemini", "perplexity", "copilot")],
    *[assets / f"iro/{name}.webp" for name in ("brand-mark", "bronze-wave", "bronze-rest", "bronze-cheer")],
    *[assets / f"screens/{name}.webp" for name in ("learning-path", "create-path", "path-list",
                                                    "prompt-builder", "ask-iro", "operator-build")],
]
with ZipFile(base / "Iro-studies.zip", "w", ZIP_DEFLATED) as bundle:
    for file in sorted(files):
        bundle.write(file, file.relative_to(base.parent))
    bundle.writestr("START.txt", "Open design_handoff_home/index.html in your browser. Keep both folders together. External links go to the real site and app.")
