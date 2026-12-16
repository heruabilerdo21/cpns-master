import base64
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent

CSS_FILES = [
    ROOT / "src/css/styles.css",
]

JS_FILES = [
    ROOT / "src/data/twk.js",
    ROOT / "src/data/tiu.js",
    ROOT / "src/data/tkp.js",
    ROOT / "src/data/questions_extra.js",
    ROOT / "src/data/questions_extra2.js",
    ROOT / "src/data/questions_tiered.js",
    ROOT / "src/data/fasttips.js",
    ROOT / "src/data/materials.js",
    ROOT / "src/js/storage.js",
    ROOT / "src/js/cloud.js",
    ROOT / "src/js/visuals.js",
    ROOT / "src/js/avatar.js",
    ROOT / "src/js/rpg_extras.js",
    ROOT / "src/js/fx.js",
    ROOT / "src/js/ytplayer.js",
    ROOT / "src/js/scratchpad.js",
    ROOT / "src/js/minigames.js",
    ROOT / "src/js/expansion.js",
    ROOT / "src/js/town.js",
    ROOT / "src/js/app.js",
]

css_bundle = "\n".join(p.read_text(encoding="utf-8") for p in CSS_FILES)
js_bundle = "\n\n".join(
    p.read_text(encoding="utf-8").replace("</script>", "<\\/script>")
    for p in JS_FILES
)

icon_b64 = ""
icon_path = ROOT / "icons/icon-192.png"
if icon_path.exists():
    icon_b64 = "data:image/png;base64," + base64.b64encode(icon_path.read_bytes()).decode("ascii")

# Inline 3D Isometric Town & Basecamp assets for standalone Offline HTML!
offline_assets = {}
assets_dir = ROOT / "src/assets"
if assets_dir.exists():
    for fp in sorted(assets_dir.iterdir()):
        if fp.is_file() and fp.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp"):
            mime = "image/jpeg" if fp.suffix.lower() in (".jpg", ".jpeg") else ("image/png" if fp.suffix.lower() == ".png" else "image/webp")
            rel = "src/assets/" + fp.name
            offline_assets[rel] = f"data:{mime};base64," + base64.b64encode(fp.read_bytes()).decode("ascii")
offline_assets_js = "window.CPNS_OFFLINE_ASSETS = " + json.dumps(offline_assets) + ";"

html = f"""<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#161618" />
  <title>CPNS Master 2026 — Belajar, Tryout CAT & Mini Games (Offline)</title>
  {f'<link rel="icon" type="image/png" href="{icon_b64}" />' if icon_b64 else ''}
  <style>
{css_bundle}
  </style>
</head>
<body>
  <div class="bg-canvas" aria-hidden="true">
    <div class="bg-orb orb-1"></div>
    <div class="bg-orb orb-2"></div>
    <div class="bg-orb orb-3"></div>
    <div class="bg-orb orb-4"></div>
    <div class="bg-grid"></div>
    <div class="bg-particles">
      <span style="--x:12%;--y:20%;--s:3px;--d:9s;--dl:0s"></span>
      <span style="--x:28%;--y:72%;--s:4px;--d:12s;--dl:-3s"></span>
      <span style="--x:45%;--y:35%;--s:2.5px;--d:11s;--dl:-5s"></span>
      <span style="--x:64%;--y:82%;--s:3.5px;--d:13s;--dl:-2s"></span>
      <span style="--x:78%;--y:26%;--s:3px;--d:10s;--dl:-6s"></span>
      <span style="--x:88%;--y:60%;--s:4px;--d:14s;--dl:-4s"></span>
      <span style="--x:18%;--y:52%;--s:2.5px;--d:15s;--dl:-7s"></span>
      <span style="--x:54%;--y:14%;--s:3px;--d:11s;--dl:-1s"></span>
      <span style="--x:36%;--y:88%;--s:3px;--d:12s;--dl:-8s"></span>
      <span style="--x:72%;--y:48%;--s:2.5px;--d:13s;--dl:-5s"></span>
    </div>
  </div>

  <div id="splash-screen" class="splash-screen" role="status" aria-label="Memuat CPNS Master 2026">
    <div class="splash-card">
      <div class="splash-glow"></div>
      <div class="splash-mascot">
        <img src="{icon_b64}" alt="CPNS Master 2026" class="splash-app-icon" width="124" height="124" />
      </div>
      <div class="splash-badge">✨ SKD CAT • Kepmen 674/2026</div>
      <h1 class="splash-title">CPNS Master <span class="hl-pill hl-peach">2026</span></h1>
      <p class="splash-sub">Belajar, Tryout CAT & Mini Games Offline</p>
      <div class="splash-bar"><div class="splash-bar-fill"></div></div>
      <div class="splash-creator">by <strong>Heru Abilerdo</strong> • @heruabilerd</div>
      <div class="splash-tap-hint">Ketuk layar untuk lewati</div>
    </div>
  </div>

  <div id="app" class="app-shell"></div>

  <script>
{offline_assets_js}
{js_bundle}
  </script>
</body>
</html>
"""

out_path = ROOT / "CPNS-Master-2026-Offline.html"
out_path.write_text(html, encoding="utf-8")
print(f"Created {out_path.name} ({out_path.stat().st_size / 1024:.1f} KB)")
