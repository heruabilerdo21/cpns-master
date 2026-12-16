"""
Clean enclosed studio-background pockets trapped inside interior holes of
prop_*.png sprites (e.g., gazebo archways, fence picket gaps, lamp arm loop,
sakura trunk fork, scooter step-through gap, fountain top spire).

After cleaning Lv.1 sprites in src/assets/, runs defringe on newly exposed rims,
updates Lv.1 entries in window.CPNS_OFFLINE_ASSETS, and regenerates Lv.2 & Lv.3
via build_yard_tier_assets.py.
"""
from __future__ import annotations

import base64
import json
from collections import deque
from pathlib import Path
from PIL import Image

import build_yard_tier_assets as tier_builder
import fix_white_halo as halo_fixer

ROOT = Path(__file__).resolve().parent
ASSETS_DIR = ROOT / "src" / "assets"
BACKUP_DIR = ROOT / "src" / "assets_backup"


def is_cool_backdrop_pixel(r: int, g: int, b: int, a: int, strict_white_ok: bool = False) -> bool:
    if a < 180:
        return False
    hi = max(r, g, b)
    lo = min(r, g, b)
    # Studio backdrop in these cutouts is cool pale blue-gray/white (B >= R - 2)
    if (hi - lo) <= 40 and lo >= 182 and (b - r) >= 1:
        return True
    if strict_white_ok and lo >= 234 and (hi - lo) <= 14:
        return True
    return False


def remove_interior_backdrop(img: Image.Image, min_comp_size: int = 8, allow_pure_white_top_frac: float = 0.0, exclude_box=None) -> tuple[Image.Image, int]:
    w, h = img.size
    px = img.load()

    visited = [[False] * h for _ in range(w)]
    cleared_coords = []

    for y0 in range(h):
        for x0 in range(w):
            if visited[x0][y0]:
                continue
            r, g, b, a = px[x0, y0]
            top_white = allow_pure_white_top_frac > 0 and (y0 < h * allow_pure_white_top_frac)
            if not is_cool_backdrop_pixel(r, g, b, a, strict_white_ok=top_white):
                continue

            q = deque([(x0, y0)])
            visited[x0][y0] = True
            comp = []
            touches_transparent = False
            while q:
                x, y = q.popleft()
                comp.append((x, y))
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < w and 0 <= ny < h:
                        if px[nx, ny][3] < 40:
                            touches_transparent = True
                        if not visited[nx][ny]:
                            nr, ng, nb, na = px[nx, ny]
                            tw = allow_pure_white_top_frac > 0 and (ny < h * allow_pure_white_top_frac)
                            if is_cool_backdrop_pixel(nr, ng, nb, na, strict_white_ok=tw):
                                visited[nx][ny] = True
                                q.append((nx, ny))

            if len(comp) < min_comp_size:
                continue

            if exclude_box is not None:
                ex0, ey0, ex1, ey1 = exclude_box
                inside_excl = sum(1 for cx, cy in comp if ex0 <= cx <= ex1 and ey0 <= cy <= ey1)
                if inside_excl > len(comp) * 0.5:
                    continue

            if touches_transparent or len(comp) >= min_comp_size:
                for cx, cy in comp:
                    cleared_coords.append((cx, cy))

    out = img.copy()
    opx = out.load()
    cleared_set = set(cleared_coords)
    for cx, cy in cleared_coords:
        opx[cx, cy] = (0, 0, 0, 0)

    # Feather 1px boundary around newly cleared holes against bright pale edges
    for cx, cy in cleared_coords:
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (-1, -1), (1, -1), (-1, 1)):
            nx, ny = cx + dx, cy + dy
            if 0 <= nx < w and 0 <= ny < h and (nx, ny) not in cleared_set:
                nr, ng, nb, na = opx[nx, ny]
                if na > 0 and halo_fixer.is_nearly_white(nr, ng, nb):
                    nb_rgb, found = halo_fixer.find_nearest_solid_color(opx, w, h, nx, ny, max_radius=3)
                    if found and nb_rgb is not None:
                        opx[nx, ny] = (nb_rgb[0], nb_rgb[1], nb_rgb[2], int(na * 0.65))
                    else:
                        opx[nx, ny] = (nr, ng, nb, int(na * 0.35))

    return out, len(cleared_coords)


def main():
    # Restore prop_fountain_mini from backup first so basin white water foam isn't lost
    backup_fountain = BACKUP_DIR / "prop_fountain_mini.png"
    dst_fountain = ASSETS_DIR / "prop_fountain_mini.png"
    if backup_fountain.exists():
        halo_fixer.defringe_png(backup_fountain, dst_fountain)

    targets = {
        "prop_gazebo_wood.png": dict(min_comp_size=6, allow_pure_white_top_frac=0.0, exclude_box=None),
        "prop_fence_white.png": dict(min_comp_size=6, allow_pure_white_top_frac=0.0, exclude_box=None),
        "prop_sakura_tree.png": dict(min_comp_size=10, allow_pure_white_top_frac=0.0, exclude_box=None),
        "prop_lamp_warm.png": dict(min_comp_size=8, allow_pure_white_top_frac=0.0, exclude_box=None),
        "prop_scooter_cute.png": dict(min_comp_size=12, allow_pure_white_top_frac=0.0, exclude_box=(15, 20, 42, 48)),
        "prop_fountain_mini.png": dict(min_comp_size=10, allow_pure_white_top_frac=0.23, exclude_box=None),
    }

    updated_rels = []
    for fname, opts in targets.items():
        path = ASSETS_DIR / fname
        if not path.exists():
            continue
        img = Image.open(path).convert("RGBA")
        cleaned, cnt = remove_interior_backdrop(img, **opts)
        cleaned.save(path, format="PNG", optimize=True)
        updated_rels.append(f"src/assets/{fname}")
        print(f"Cleaned {fname}: removed {cnt} interior background pixels")

    if updated_rels:
        count_lv1 = halo_fixer.update_offline_html_assets(updated_rels)
        print(f"Updated {count_lv1} Lv.1 assets in CPNS_OFFLINE_ASSETS.")

    # Regenerate all 16 _lv2 and _lv3 sprites from the freshly cleaned Lv.1 sprites
    tier_builder.main()


if __name__ == "__main__":
    main()
