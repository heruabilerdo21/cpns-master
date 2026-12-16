"""
Step 4: Build & extract cohesive 2.5D Bold-Ink Cel-Shaded assets:
1. Resize & sharpen Town Base Map (1600x900) and Room Shells Lv.1..5 (1440x810).
2. Extract modular Houses Lv.1..4 from #FF00FF magenta grid & House Lv.5 from #00FF00 green
   using flood-fill chroma keying + edge spill suppression (ZERO pink/green/white halos!).
3. Apply crisp 2.5D dark-ink contour + cel-tone warmth polish to the 8 cleaned yard prop_*.png
   and rebuild all 16 _lv2/_lv3 yard sprites.
4. Detect exact floor diamond bounds on Room Lv.1..5 so SIMS_ROOM_LAYOUTS aligns cleanly.
"""
from __future__ import annotations

import base64
import json
import re
import shutil
from collections import deque
from pathlib import Path
from PIL import Image, ImageFilter, ImageEnhance, ImageOps

import build_yard_tier_assets as tier_builder

ROOT = Path(r"C:\Users\farir\.gemini\antigravity\scratch\cpns-master")
ASSETS_DIR = ROOT / "src" / "assets"
ARTIFACT_DIR = Path(r"C:\Users\farir\.gemini\antigravity\brain\8d02be25-49e4-45e3-8b0e-df84e0e8fb9b")
BACKUP_3D_DIR = ROOT / "src" / "assets_backup_3d"

SRC_TOWN = ARTIFACT_DIR / "isometric_town_game_map_1797338745508.jpg"
SRC_ROOMS = {
    1: ARTIFACT_DIR / "cozy_starter_room_shell_1797338745086.jpg",
    2: ARTIFACT_DIR / "cozy_apartment_shell_empty_1797338866114.jpg",
    3: ARTIFACT_DIR / "villa_room_shell_1797338744001.jpg",
    4: ARTIFACT_DIR / "mansion_hall_shell_v2_1797338928265.jpg",
    5: ARTIFACT_DIR / "royal_palace_hall_shell_1797338967749.jpg",
}
SRC_HOUSES_1_4 = ARTIFACT_DIR / "isometric_houses_sprite_grid_1797339019743.jpg"
SRC_HOUSE_5 = ARTIFACT_DIR / "royal_mythic_palace_lv5_1797339071408.jpg"


def backup_existing_assets():
    BACKUP_3D_DIR.mkdir(parents=True, exist_ok=True)
    for p in ASSETS_DIR.glob("*"):
        if p.is_file():
            dst = BACKUP_3D_DIR / p.name
            if not dst.exists():
                shutil.copy2(p, dst)


def chroma_extract_border_flood(img: Image.Image, mode: str, target_max_w: int = 280) -> Image.Image:
    """
    Flood-fill background ONLY from outer image borders + strong edge despill.
    mode='magenta' (#FF00FF) or 'green' (#00FF00).
    """
    rgba = img.convert("RGBA")
    w, h = rgba.size
    px = rgba.load()

    def chroma_strength(r: int, g: int, b: int) -> int:
        if mode == "magenta":
            # Distance toward pure magenta minus green contamination
            return min(r, b) - g
        else:
            return g - max(r, b)

    visited = [[False] * h for _ in range(w)]
    q = deque()

    # Seed from all 4 borders
    for x in range(w):
        for y in (0, h - 1):
            r, g, b, _ = px[x, y]
            if chroma_strength(r, g, b) >= 24:
                visited[x][y] = True
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if not visited[x][y]:
                r, g, b, _ = px[x, y]
                if chroma_strength(r, g, b) >= 24:
                    visited[x][y] = True
                    q.append((x, y))

    bg_mask = [[False] * h for _ in range(w)]
    while q:
        x, y = q.popleft()
        bg_mask[x][y] = True
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nx, ny = x + dx, y + dy
            if 0 <= nx < w and 0 <= ny < h and not visited[nx][ny]:
                r, g, b, _ = px[nx, ny]
                if chroma_strength(r, g, b) >= 20:
                    visited[nx][ny] = True
                    q.append((nx, ny))

    # Zero out outer border background pixels
    for y in range(h):
        for x in range(w):
            if bg_mask[x][y]:
                px[x, y] = (0, 0, 0, 0)

    # Also remove any trapped interior strong-chroma pockets (e.g. inside porch/balcony railings)
    interior_thresh = 42 if mode == "magenta" else 78
    for y0 in range(h):
        for x0 in range(w):
            r, g, b, a = px[x0, y0]
            if a > 0 and chroma_strength(r, g, b) >= interior_thresh:
                iq = deque([(x0, y0)])
                seen = {(x0, y0)}
                while iq:
                    cx, cy = iq.popleft()
                    px[cx, cy] = (0, 0, 0, 0)
                    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nx, ny = cx + dx, cy + dy
                        if 0 <= nx < w and 0 <= ny < h and (nx, ny) not in seen:
                            nr, ng, nb, na = px[nx, ny]
                            if na > 0 and chroma_strength(nr, ng, nb) >= (22 if mode == "magenta" else 55):
                                seen.add((nx, ny))
                                iq.append((nx, ny))

    # Edge cleanup: remove color spill and ramp alpha cleanly on 2px perimeter
    for _pass in range(2):
        rim = []
        for y in range(h):
            for x in range(w):
                r, g, b, a = px[x, y]
                if a == 0:
                    continue
                adj_zero = any(
                    0 <= x + dx < w and 0 <= y + dy < h and px[x + dx, y + dy][3] == 0
                    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))
                )
                if not adj_zero:
                    continue
                cs = chroma_strength(r, g, b)
                if cs >= 12:
                    rim.append((x, y, 0))
                elif cs > -12 and _pass == 0:
                    # Slight tint suppress on ink outline rim
                    if mode == "magenta":
                        nr = min(r, g + 26)
                        nb = min(b, g + 26)
                        na = max(0, min(255, int(255 * (1.0 - max(0, cs + 8) / 28.0))))
                        rim.append((x, y, (nr, g, nb, na)))
                    else:
                        ng = min(g, max(r, b) + 18)
                        na = max(0, min(255, int(255 * (1.0 - max(0, cs + 8) / 28.0))))
                        rim.append((x, y, (r, ng, b, na)))
        for x, y, val in rim:
            px[x, y] = (0, 0, 0, 0) if val == 0 else val

    # Tight crop & crisp Lanczos downscale
    bbox = rgba.getchannel("A").getbbox()
    if bbox:
        pad = 2
        x0 = max(0, bbox[0] - pad)
        y0 = max(0, bbox[1] - pad)
        x1 = min(w, bbox[2] + pad)
        y1 = min(h, bbox[3] + pad)
        rgba = rgba.crop((x0, y0, x1, y1))

    if rgba.width > target_max_w:
        nh = max(1, round(rgba.height * (target_max_w / rgba.width)))
        rgba = rgba.resize((target_max_w, nh), Image.Resampling.LANCZOS)
    return rgba


def stylize_prop_bold_ink_cel(path: Path) -> None:
    """
    Give existing clean prop_*.png sprites a cohesive 2.5D Bold-Ink Cel look:
    clean warm cel balance + crisp dark #2A2229 ink silhouette ONLY on true outer/structural rims
    (replacing pale rim fringe RGB cleanly with dark ink so no hairline halo forms).
    """
    img = Image.open(path).convert("RGBA")
    w, h = img.size

    warm = ImageEnhance.Color(img).enhance(1.14)
    warm = ImageEnhance.Contrast(warm).enhance(1.08)

    # First patch tiny 1-3px transparent pinholes in water basin of prop_fountain_mini
    wpx = warm.load()
    if "fountain" in path.name:
        for y in range(int(h * 0.28), int(h * 0.78)):
            for x in range(int(w * 0.14), int(w * 0.86)):
                if wpx[x, y][3] < 80:
                    # Check if surrounded by opaque pixels horizontally/vertically (tiny splash pinhole)
                    nbrs = [wpx[x + dx, y + dy] for dx, dy in ((-3, 0), (3, 0), (0, -3), (0, 3)) if 0 <= x + dx < w and 0 <= y + dy < h]
                    opaque_nbrs = [n for n in nbrs if n[3] > 200]
                    if len(opaque_nbrs) >= 3:
                        avg_r = sum(n[0] for n in opaque_nbrs) // len(opaque_nbrs)
                        avg_g = sum(n[1] for n in opaque_nbrs) // len(opaque_nbrs)
                        avg_b = sum(n[2] for n in opaque_nbrs) // len(opaque_nbrs)
                        wpx[x, y] = (avg_r, avg_g, avg_b, 255)

    # Tint semi-transparent pale edge pixels into dark ink tone & add crisp 1px outer contour
    for y in range(h):
        for x in range(w):
            r, g, b, a = wpx[x, y]
            if 15 <= a < 210 and (r + g + b) / 3 > 165:
                wpx[x, y] = (46, 36, 42, min(220, int(a * 1.15)))

    alpha = warm.getchannel("A")
    solid_mask = alpha.point(lambda a: 255 if a >= 150 else 0)
    dilated = solid_mask.filter(ImageFilter.MaxFilter(3))
    rim_mask = Image.new("L", (w, h), 0)
    sm_px = solid_mask.load()
    dl_px = dilated.load()
    rm_px = rim_mask.load()
    for y in range(h):
        for x in range(w):
            if dl_px[x, y] > 0 and sm_px[x, y] == 0:
                rm_px[x, y] = 165

    ink_layer = Image.new("RGBA", (w, h), (42, 34, 41, 0))
    ink_layer.putalpha(rim_mask)
    out = Image.alpha_composite(ink_layer, warm)
    out.save(path, format="PNG", optimize=True)


def measure_room_floor_bounds(img: Image.Image) -> dict:
    """Estimate bright oak/marble floor bounding diamond inside room shell 1440x810."""
    rgb = img.convert("RGB")
    w, h = rgb.size
    px = rgb.load()
    pts = []
    # Background is ~#14121d (r<40, g<40, b<50); walls are vertical high y; floor diamond is y >= 310 & warm tan/cream
    for y in range(300, h - 40, 4):
        for x in range(140, w - 140, 4):
            r, g, b = px[x, y]
            if r > 140 and g > 110 and b > 65:
                pts.append((x, y))
    if not pts:
        return {"minX": 350, "maxX": 1090, "minY": 400, "maxY": 680}
    xs = [p[0] for p in pts]
    ys = [p[1] for p in pts]
    return {"minX": min(xs), "maxX": max(xs), "minY": min(ys), "maxY": max(ys)}


def main():
    backup_existing_assets()

    # 1. Town Map -> 1600x900
    town_img = Image.open(SRC_TOWN).convert("RGB").resize((1600, 900), Image.Resampling.LANCZOS)
    town_img = town_img.filter(ImageFilter.UnsharpMask(radius=0.8, percent=45, threshold=3))
    town_img.save(ASSETS_DIR / "town_map_3d.jpg", format="JPEG", quality=90, optimize=True)
    print("Saved 2.5D Bold-Ink Cel town_map_3d.jpg (1600x900)")

    # 2. Room Shells Lv.1..5 -> 1440x810
    for lv, src_p in SRC_ROOMS.items():
        rm = Image.open(src_p).convert("RGB").resize((1440, 810), Image.Resampling.LANCZOS)
        rm = rm.filter(ImageFilter.UnsharpMask(radius=0.7, percent=35, threshold=3))
        out_p = ASSETS_DIR / f"room_lv{lv}.jpg"
        rm.save(out_p, format="JPEG", quality=89, optimize=True)
        bounds = measure_room_floor_bounds(rm)
        print(f"Saved room_lv{lv}.jpg (1440x810) | bright region bounds={bounds}")

    # 3. Extract Houses 1..4 from 2x2 #FF00FF grid
    grid = Image.open(SRC_HOUSES_1_4).convert("RGBA")
    gw, gh = grid.size
    hx, hy = gw // 2, gh // 2
    crops = {
        1: grid.crop((0, 0, hx, hy)),
        2: grid.crop((hx, 0, gw, hy)),
        3: grid.crop((0, hy, hx, gh)),
        4: grid.crop((hx, hy, gw, gh)),
    }
    for lv, crop_img in crops.items():
        out_h = chroma_extract_border_flood(crop_img, "magenta", target_max_w=260)
        out_h.save(ASSETS_DIR / f"house_{lv}.png", format="PNG", optimize=True)
        print(f"Extracted house_{lv}.png: {out_h.size}")

    # Extract House 5 from #00FF00 green
    h5_raw = Image.open(SRC_HOUSE_5).convert("RGBA")
    out_h5 = chroma_extract_border_flood(h5_raw, "green", target_max_w=280)
    out_h5.save(ASSETS_DIR / "house_5.png", format="PNG", optimize=True)
    print(f"Extracted house_5.png: {out_h5.size}")

    # 4. Stylize cleaned Lv.1 yard props cleanly from backup (idempotent) & rebuild Lv.2/Lv.3
    for base in tier_builder.PROP_BASES:
        p = ASSETS_DIR / f"{base}.png"
        bk = BACKUP_3D_DIR / f"{base}.png"
        if bk.exists():
            shutil.copy2(bk, p)
        if p.exists():
            stylize_prop_bold_ink_cel(p)
            print(f"Stylized {p.name} with 2.5D ink rim")

    # Note: calling tier_builder.main() updates all 16 _lv2/_lv3 props in CPNS_OFFLINE_ASSETS
    tier_builder.main()

    # Now also update town_map_3d.jpg, room_lv1..5.jpg, house_1..5.png, and Lv.1 prop_*.png in CPNS_OFFLINE_ASSETS
    html_path = ROOT / "CPNS-Master-2026-Offline.html"
    html_text = html_path.read_text(encoding="utf-8")
    m = re.search(r"window\.CPNS_OFFLINE_ASSETS\s*=\s*(\{.*?\});", html_text)
    if not m:
        raise RuntimeError("CPNS_OFFLINE_ASSETS block not found")
    payload = json.loads(m.group(1))

    extra_files = (
        ["src/assets/town_map_3d.jpg"]
        + [f"src/assets/room_lv{lv}.jpg" for lv in range(1, 6)]
        + [f"src/assets/house_{lv}.png" for lv in range(1, 6)]
        + [f"src/assets/{b}.png" for b in tier_builder.PROP_BASES]
    )
    cnt = 0
    for rel in extra_files:
        fp = ROOT / rel
        if fp.exists():
            mime = "image/jpeg" if rel.endswith(".jpg") else "image/png"
            payload[rel] = f"data:{mime};base64," + base64.b64encode(fp.read_bytes()).decode("ascii")
            cnt += 1

    new_json = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    html_path.write_text(html_text[:m.start(1)] + new_json + html_text[m.end(1):], encoding="utf-8")
    print(f"Updated {cnt} core 2.5D Bold-Ink Cel assets (town, rooms 1-5, houses 1-5, props Lv.1) inside CPNS_OFFLINE_ASSETS.")


if __name__ == "__main__":
    main()
