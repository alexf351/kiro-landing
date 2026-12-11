"""Make a private, portable Summit review. No app services, build or auth required."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
root = Path(__file__).resolve().parent
assets = root.parents[1] / 'assets'
files = [root / name for name in ['index.html','summit.css','summit.js','catalog.js','twilight.webp']]
files += [root.parent / name for name in ['valley.webp','fonts/italic.woff2','fonts/fraunces-LICENSE.txt']]
files += [assets / name for name in ['kiro-app-icon-128.webp','fonts/geist-v5-latin.woff2','fonts/jetbrains-mono-v24-latin.woff2','fonts/OFL.txt']]
files += [assets / f'{name}-96.webp' for name in ('chatgpt','perplexity','copilot','gemini','claude')]
files += [assets / 'iro' / f'{name}.webp' for name in ['brand-mark','bronze-wave','bronze-cheer','bronze-rest','silver-rest','gold-rest','platinum-rest','diamond-rest','iridescent-rest']]
files += [assets / 'screens' / f'{name}.webp' for name in ['learning-path','path-list','prompt-builder','train-world','ask-iro','create-path','operator-build','certificate']]
files += list((root / 'media').glob('*'))
with ZipFile(root / 'Iro-Summit.zip','w',ZIP_DEFLATED) as bundle:
    for f in sorted(files):
        bundle.write(f,f.relative_to(root.parents[1]))
    bundle.writestr('START.txt','Open design_handoff_home/summit/index.html in your browser. Keep the extracted folders together. App, store and website links open real services. The sample lesson and all videos work locally.')
