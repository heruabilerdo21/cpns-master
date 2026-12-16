"""Fix semi-transparent white edge halos on item_* and prop_* PNG sprites.

For every RGBA PNG matching item_*.png or prop_*.png in src/assets/:
1. Backs up the untouched original PNG into src/assets_backup/ (first run only).
2. For edge pixels with 10 <= alpha <= 245 that are nearly white:
   - Replaces RGB with the nearest solid (alpha >= 246) non-white pixel color (within radius 4px)
     and softly attenuates alpha on bright rims;
   - If no non-white solid neighbor exists nearby, strongly lowers alpha.
3. Saves the updated PNG and updates matching entries in window.CPNS_OFFLINE_ASSETS
   inside CPNS-Master-2026-Offline.html without altering any other code or data.
"""

from __future__ import annotations

import base64
import json
import shutil
from collections import deque
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent
ASSETS_DIR = ROOT / "src" / "assets"
BACKUP_DIR = ROOT / "src" / "assets_backup"
HTML_PATH = ROOT / "CPNS-Master-2026-Offline.html"
ASSET_PREFIX = "window.CPNS_OFFLINE_ASSETS = "


def is_nearly_white(r: int, g: int, b: int) -> bool:
    """Return True if an RGB color looks like a bright neutral/white halo."""
    hi = max(r, g, b)
    lo = min(r, g, b)
    avg = (r + g + b) / 3.0
    return lo >= 190 or (avg >= 205 and (hi - lo) <= 45)


def find_nearest_solid_color(pixels, width: int, height: int, sx: int, sy: int, max_radius: int = 4):
    """Find nearest solid (a >= 246) non-nearly-white pixel color within max_radius."""
    visited = {(sx, sy)}
    queue = deque([(sx, sy, 0)])
    fallback_solid = None

    while queue:
        x, y, dist = queue.popleft()
        if dist > 0:
            r, g, b, a = pixels[x, y]
            if a >= 246:
                if not is_nearly_white(r, g, b):
                    return (r, g, b), True
                if fallback_solid is None:
                    fallback_solid = (r, g, b)
        if dist >= max_radius:
            continue
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (-1, -1), (1, -1), (-1, 1)):
            nx, ny = x + dx, y + dy
            if 0 <= nx < width and 0 <= ny < height and (nx, ny) not in visited:
                visited.add((nx, ny))
                queue.append((nx, ny, dist + 1))

    return fallback_solid, False


def defringe_png(src_path: Path, dst_path: Path) -> int:
    """Clean white fringe pixels (10 <= alpha <= 245) and save result to dst_path."""
    img = Image.open(src_path).convert("RGBA")
    width, height = img.size
    src_px = img.load()
    out_img = img.copy()
    dst_px = out_img.load()
    changed = 0

    for y in range(height):
        for x in range(width):
            r, g, b, a = src_px[x, y]
            if 10 <= a <= 245 and is_nearly_white(r, g, b):
                neighbor_rgb, found_colored = find_nearest_solid_color(src_px, width, height, x, y)
                if found_colored and neighbor_rgb is not None:
                    nr, ng, nb = neighbor_rgb
                    new_a = int(a * 0.72) if min(r, g, b) >= 225 else a
                    dst_px[x, y] = (nr, ng, nb, new_a)
                else:
                    new_a = 0 if a < 90 else int(a * 0.25)
                    dst_px[x, y] = (r, g, b, new_a)
                changed += 1

    out_img.save(dst_path, format="PNG", optimize=True)
    return changed


def update_offline_html_assets(updated_rel_paths: list[str]) -> int:
    """Update only matching keys in window.CPNS_OFFLINE_ASSETS inside offline HTML."""
    lines = HTML_PATH.read_text(encoding="utf-8").splitlines(keepends=True)
    target_idx = None
    for i, line in enumerate(lines):
        if line.startswith(ASSET_PREFIX):
            target_idx = i
            break
    if target_idx is None:
        raise RuntimeError("window.CPNS_OFFLINE_ASSETS line not found in offline HTML")

    raw_line = lines[target_idx].rstrip("\r\n")
    newline = lines[target_idx][len(raw_line):]
    if not raw_line.endswith(";"):
        raise RuntimeError("Unexpected ending on window.CPNS_OFFLINE_ASSETS line")

    payload = json.loads(raw_line[len(ASSET_PREFIX):-1])
    updated_count = 0
    for rel in updated_rel_paths:
        png_path = ROOT / rel
        if png_path.exists():
            b64 = base64.b64encode(png_path.read_bytes()).decode("ascii")
            payload[rel] = f"data:image/png;base64,{b64}"
            updated_count += 1

    lines[target_idx] = ASSET_PREFIX + json.dumps(payload) + ";" + newline
    HTML_PATH.write_text("".join(lines), encoding="utf-8")
    return updated_count


def main() -> None:
    BACKUP_DIR.mkdir(parents=True, exist_ok=True)
    targets = sorted(
        list(ASSETS_DIR.glob("item_*.png")) + list(ASSETS_DIR.glob("prop_*.png"))
    )
    if not targets:
        print("No item_*.png or prop_*.png files found.")
        return

    updated_rel_paths: list[str] = []
    for png_path in targets:
        backup_path = BACKUP_DIR / png_path.name
        if not backup_path.exists():
            shutil.copy2(png_path, backup_path)
        fixed = defringe_png(backup_path, png_path)
        rel = f"src/assets/{png_path.name}"
        updated_rel_paths.append(rel)
        print(f"{png_path.name}: {fixed} halo pixels cleaned (backup: src/assets_backup/{png_path.name})")

    count = update_offline_html_assets(updated_rel_paths)
    print(f"Updated {count} entries in window.CPNS_OFFLINE_ASSETS ({HTML_PATH.name}).")


if __name__ == "__main__":
    main()
