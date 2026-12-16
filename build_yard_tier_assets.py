"""
Generate 16 distinct Lv.2 & Lv.3 transparent PNG sprites for modular Town Yard props
from defringed Lv.1 sprites in src/assets/prop_*.png and update window.CPNS_OFFLINE_ASSETS
inside CPNS-Master-2026-Offline.html.
"""
import base64
import io
import json
import math
import pathlib
import random
import re
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

ROOT = pathlib.Path(r"C:\Users\farir\.gemini\antigravity\scratch\cpns-master")
ASSETS_DIR = ROOT / "src" / "assets"
HTML_PATH = ROOT / "CPNS-Master-2026-Offline.html"

PROP_BASES = [
    "prop_gazebo_wood",
    "prop_sakura_tree",
    "prop_fountain_mini",
    "prop_fence_white",
    "prop_flowers_cluster",
    "prop_lamp_warm",
    "prop_mailbox_asn",
    "prop_scooter_cute",
]


def get_opaque_bbox(img: Image.Image, alpha_thresh: int = 24):
    alpha = img.getchannel("A")
    mask = alpha.point(lambda a: 255 if a >= alpha_thresh else 0)
    bbox = mask.getbbox()
    return bbox or (0, 0, img.width, img.height)


def draw_star(draw: ImageDraw.ImageDraw, cx: float, cy: float, r: float, color):
    pts = [
        (cx, cy - r),
        (cx + r * 0.28, cy - r * 0.28),
        (cx + r, cy),
        (cx + r * 0.28, cy + r * 0.28),
        (cx, cy + r),
        (cx - r * 0.28, cy + r * 0.28),
        (cx - r, cy),
        (cx - r * 0.28, cy - r * 0.28),
    ]
    draw.polygon(pts, fill=color)


def draw_blossom(draw: ImageDraw.ImageDraw, cx: float, cy: float, r: float, petal_col, center_col=(254, 240, 138, 255)):
    for k in range(5):
        ang = (math.pi * 2 * k) / 5 - math.pi / 2
        px = cx + math.cos(ang) * r * 0.55
        py = cy + math.sin(ang) * r * 0.55
        pr = r * 0.45
        draw.ellipse((px - pr, py - pr, px + pr, py + pr), fill=petal_col)
    cr = r * 0.28
    draw.ellipse((cx - cr, cy - cr, cx + cr, cy + cr), fill=center_col)


def draw_lantern(draw: ImageDraw.ImageDraw, cx: float, cy: float, r: float, body_col, glow_col):
    # soft glow
    for mult, a in [(2.4, 38), (1.7, 72)]:
        gr = r * mult
        draw.ellipse((cx - gr, cy - gr, cx + gr, cy + gr), fill=(glow_col[0], glow_col[1], glow_col[2], a))
    # string & lantern body
    draw.line((cx, cy - r * 1.4, cx, cy - r * 0.7), fill=(120, 53, 15, 240), width=max(2, int(r * 0.16)))
    draw.rounded_rectangle((cx - r * 0.72, cy - r * 0.75, cx + r * 0.72, cy + r * 0.75), radius=max(2, int(r * 0.45)), fill=body_col, outline=(251, 191, 36, 255), width=max(1, int(r * 0.15)))
    draw.rectangle((cx - r * 0.45, cy - r * 0.85, cx + r * 0.45, cy - r * 0.65), fill=(146, 64, 14, 255))
    draw.rectangle((cx - r * 0.45, cy + r * 0.65, cx + r * 0.45, cy + r * 0.85), fill=(146, 64, 14, 255))


def draw_leaf_vine(draw: ImageDraw.ImageDraw, pts, leaf_col, blossom_col=None):
    for i in range(len(pts) - 1):
        draw.line((pts[i], pts[i + 1]), fill=(22, 163, 74, 235), width=4)
    for idx, (px, py) in enumerate(pts):
        draw.ellipse((px - 5, py - 3, px + 5, py + 4), fill=leaf_col)
        if blossom_col and idx % 2 == 0:
            draw_blossom(draw, px, py - 2, 6.5, blossom_col)


def add_ambient_glow(canvas: Image.Image, cx: float, cy: float, radius: float, rgb, alpha: int = 90):
    glow = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse((cx - radius, cy - radius, cx + radius, cy + radius), fill=(rgb[0], rgb[1], rgb[2], alpha))
    glow = glow.filter(ImageFilter.GaussianBlur(radius=max(4, radius * 0.35)))
    return Image.alpha_composite(glow, canvas)


def create_tiered_sprite(base_name: str, lv: int) -> Image.Image:
    src_path = ASSETS_DIR / f"{base_name}.png"
    base = Image.open(src_path).convert("RGBA")
    w, h = base.size
    x0, y0, x1, y1 = get_opaque_bbox(base)
    bw = max(16, x1 - x0)
    bh = max(16, y1 - y0)
    cx = (x0 + x1) / 2.0
    cy = (y0 + y1) / 2.0

    # Color & contrast polish
    sat = ImageEnhance.Color(base).enhance(1.12 if lv == 2 else 1.22)
    con = ImageEnhance.Contrast(sat).enhance(1.05 if lv == 2 else 1.09)
    styled = ImageEnhance.Brightness(con).enhance(1.01 if lv == 2 else 1.06)

    # Render overlay at 2x resolution for crisp antialiased details
    scale = 2
    ov = Image.new("RGBA", (w * scale, h * scale), (0, 0, 0, 0))
    od = ImageDraw.Draw(ov)

    sx = lambda v: v * scale
    sr = max(4.0, min(bw, bh) * 0.045) * scale

    if lv == 3:
        styled = add_ambient_glow(styled, cx, cy, max(bw, bh) * 0.42, (251, 191, 36), alpha=42)

    if base_name == "prop_gazebo_wood":
        # Eaves hanging lanterns + blossom clusters + lv3 gold ridge & fairy lights
        draw_lantern(od, sx(x0 + bw * 0.24), sx(y0 + bh * 0.43), sr * 1.15, (254, 215, 170, 248), (251, 191, 36))
        draw_lantern(od, sx(x0 + bw * 0.76), sx(y0 + bh * 0.43), sr * 1.15, (254, 215, 170, 248), (251, 191, 36))
        draw_leaf_vine(od, [(sx(x0 + bw * 0.22), sx(y0 + bh * 0.72)), (sx(x0 + bw * 0.25), sx(y0 + bh * 0.56)), (sx(x0 + bw * 0.30), sx(y0 + bh * 0.42))], (34, 197, 94, 240), (249, 168, 212, 250))
        draw_leaf_vine(od, [(sx(x0 + bw * 0.78), sx(y0 + bh * 0.72)), (sx(x0 + bw * 0.75), sx(y0 + bh * 0.56)), (sx(x0 + bw * 0.70), sx(y0 + bh * 0.42))], (34, 197, 94, 240), (249, 168, 212, 250))
        if lv == 3:
            # Golden finial spire + festive string of warm fairy bulbs + extra blossoms
            od.polygon([
                (sx(cx), sx(y0 + bh * 0.02)),
                (sx(cx - bw * 0.04), sx(y0 + bh * 0.11)),
                (sx(cx + bw * 0.04), sx(y0 + bh * 0.11)),
            ], fill=(250, 204, 21, 255), outline=(180, 83, 9, 255))
            for t in range(7):
                fx = sx(x0 + bw * (0.20 + t * 0.10))
                fy = sx(y0 + bh * (0.37 + 0.04 * math.sin(t * math.pi / 6)))
                od.ellipse((fx - sr * 0.45, fy - sr * 0.45, fx + sr * 0.45, fy + sr * 0.45), fill=(254, 240, 138, 255), outline=(245, 158, 11, 255))
            draw_star(od, sx(cx), sx(y0 + bh * 0.03), sr * 1.4, (254, 249, 195, 255))
            draw_blossom(od, sx(x0 + bw * 0.48), sx(y0 + bh * 0.85), sr * 1.25, (251, 113, 133, 255))
            draw_blossom(od, sx(x0 + bw * 0.56), sx(y0 + bh * 0.87), sr * 1.15, (244, 114, 182, 255))

    elif base_name == "prop_sakura_tree":
        # Floating blossoms + hanging lantern + stone garden ring
        draw_lantern(od, sx(x0 + bw * 0.34), sx(y0 + bh * 0.56), sr * 1.05, (254, 226, 226, 245), (251, 146, 60))
        for bx, by, rmult in [(0.26, 0.28, 1.1), (0.68, 0.24, 1.0), (0.50, 0.18, 1.15), (0.76, 0.42, 0.95), (0.20, 0.44, 0.9)]:
            draw_blossom(od, sx(x0 + bw * bx), sx(y0 + bh * by), sr * rmult, (251, 182, 206, 248))
        # Fallen petals on base
        for px, py in [(0.42, 0.88), (0.58, 0.90), (0.49, 0.92), (0.65, 0.86)]:
            od.ellipse((sx(x0 + bw * px) - sr * 0.45, sx(y0 + bh * py) - sr * 0.25, sx(x0 + bw * px) + sr * 0.45, sx(y0 + bh * py) + sr * 0.25), fill=(249, 168, 212, 240))
        if lv == 3:
            draw_lantern(od, sx(x0 + bw * 0.67), sx(y0 + bh * 0.54), sr * 1.1, (254, 243, 199, 252), (250, 204, 21))
            for bx, by in [(0.38, 0.12), (0.60, 0.13), (0.82, 0.30), (0.16, 0.32), (0.46, 0.40)]:
                draw_star(od, sx(x0 + bw * bx), sx(y0 + bh * by), sr * 1.1, (254, 240, 138, 245))
            # Shrine stone rim flowers
            draw_blossom(od, sx(x0 + bw * 0.39), sx(y0 + bh * 0.87), sr * 1.1, (244, 114, 182, 255))
            draw_blossom(od, sx(x0 + bw * 0.62), sx(y0 + bh * 0.87), sr * 1.1, (253, 186, 116, 255))

    elif base_name == "prop_fountain_mini":
        # Water splash sparkles + cyan rim droplets + flower trim
        for px, py in [(0.44, 0.20), (0.56, 0.19), (0.36, 0.34), (0.64, 0.34), (0.50, 0.13)]:
            od.ellipse((sx(x0 + bw * px) - sr * 0.5, sx(y0 + bh * py) - sr * 0.5, sx(x0 + bw * px) + sr * 0.5, sx(y0 + bh * py) + sr * 0.5), fill=(186, 230, 253, 245), outline=(56, 189, 248, 255))
        draw_blossom(od, sx(x0 + bw * 0.26), sx(y0 + bh * 0.80), sr * 1.05, (244, 114, 182, 250))
        draw_blossom(od, sx(x0 + bw * 0.74), sx(y0 + bh * 0.80), sr * 1.05, (96, 165, 250, 250))
        if lv == 3:
            # Golden crest crown & bright golden firefly glints
            draw_star(od, sx(cx), sx(y0 + bh * 0.10), sr * 1.5, (254, 240, 138, 255))
            for px, py in [(0.22, 0.45), (0.78, 0.45), (0.32, 0.18), (0.68, 0.18), (0.50, 0.56)]:
                draw_star(od, sx(x0 + bw * px), sx(y0 + bh * py), sr * 1.05, (254, 249, 195, 250))
            draw_blossom(od, sx(x0 + bw * 0.50), sx(y0 + bh * 0.88), sr * 1.15, (250, 204, 21, 255), (255, 255, 255, 255))

    elif base_name == "prop_fence_white":
        # Flower vines draped across top pickets
        vine_pts = [
            (sx(x0 + bw * 0.14), sx(y0 + bh * 0.36)),
            (sx(x0 + bw * 0.30), sx(y0 + bh * 0.44)),
            (sx(x0 + bw * 0.50), sx(y0 + bh * 0.38)),
            (sx(x0 + bw * 0.70), sx(y0 + bh * 0.46)),
            (sx(x0 + bw * 0.86), sx(y0 + bh * 0.36)),
        ]
        draw_leaf_vine(od, vine_pts, (34, 197, 94, 245), (251, 113, 133, 250))
        if lv == 3:
            # Golden picket caps + end mini-lanterns
            for px in [0.12, 0.31, 0.50, 0.69, 0.88]:
                gx, gy = sx(x0 + bw * px), sx(y0 + bh * 0.22)
                od.polygon([(gx, gy - sr * 0.8), (gx - sr * 0.5, gy + sr * 0.3), (gx + sr * 0.5, gy + sr * 0.3)], fill=(250, 204, 21, 255), outline=(180, 83, 9, 255))
            draw_lantern(od, sx(x0 + bw * 0.14), sx(y0 + bh * 0.24), sr * 0.95, (254, 243, 199, 250), (250, 204, 21))
            draw_lantern(od, sx(x0 + bw * 0.86), sx(y0 + bh * 0.24), sr * 0.95, (254, 243, 199, 250), (250, 204, 21))

    elif base_name == "prop_flowers_cluster":
        # Extra pastel tulips/blossoms & butterfly pair
        for bx, by, col in [(0.25, 0.38, (244, 114, 182, 255)), (0.74, 0.36, (167, 139, 250, 255)), (0.50, 0.28, (251, 146, 60, 255))]:
            draw_blossom(od, sx(x0 + bw * bx), sx(y0 + bh * by), sr * 1.25, col)
        # Cute sky-blue butterfly
        bfx, bfy = sx(x0 + bw * 0.66), sx(y0 + bh * 0.20)
        od.ellipse((bfx - sr * 0.9, bfy - sr * 0.6, bfx, bfy + sr * 0.3), fill=(125, 211, 252, 245))
        od.ellipse((bfx, bfy - sr * 0.6, bfx + sr * 0.9, bfy + sr * 0.3), fill=(56, 189, 248, 245))
        if lv == 3:
            # Golden rim sparks + glowing lavender orchid + second golden butterfly
            for bx, by, col in [(0.18, 0.64, (250, 204, 21, 255)), (0.82, 0.62, (251, 113, 133, 255))]:
                draw_blossom(od, sx(x0 + bw * bx), sx(y0 + bh * by), sr * 1.2, col)
            bf2x, bf2y = sx(x0 + bw * 0.30), sx(y0 + bh * 0.16)
            od.ellipse((bf2x - sr * 0.9, bf2y - sr * 0.6, bf2x, bf2y + sr * 0.3), fill=(253, 224, 71, 250))
            od.ellipse((bf2x, bf2y - sr * 0.6, bf2x + sr * 0.9, bf2y + sr * 0.3), fill=(251, 191, 36, 250))
            for sxp, syp in [(0.50, 0.15), (0.78, 0.25), (0.20, 0.28)]:
                draw_star(od, sx(x0 + bw * sxp), sx(y0 + bh * syp), sr * 1.15, (254, 249, 195, 255))

    elif base_name == "prop_lamp_warm":
        # Warm halo + planter flowers around foot
        styled = add_ambient_glow(styled, sx(cx) / scale, y0 + bh * 0.24, bw * 0.55, (253, 224, 71), alpha=78 if lv == 2 else 118)
        draw_blossom(od, sx(x0 + bw * 0.34), sx(y0 + bh * 0.86), sr * 1.15, (244, 114, 182, 252))
        draw_blossom(od, sx(x0 + bw * 0.66), sx(y0 + bh * 0.86), sr * 1.15, (251, 191, 36, 252))
        if lv == 3:
            # Hanging flower basket on top crossarm + bright stars around lantern
            draw_blossom(od, sx(x0 + bw * 0.24), sx(y0 + bh * 0.38), sr * 1.05, (249, 168, 212, 255))
            draw_blossom(od, sx(x0 + bw * 0.76), sx(y0 + bh * 0.38), sr * 1.05, (196, 181, 253, 255))
            for px, py in [(0.24, 0.14), (0.76, 0.14), (0.50, 0.06)]:
                draw_star(od, sx(x0 + bw * px), sx(y0 + bh * py), sr * 1.25, (254, 240, 138, 255))

    elif base_name == "prop_mailbox_asn":
        # Ribbon flag + flowers around mailbox post
        draw_blossom(od, sx(x0 + bw * 0.32), sx(y0 + bh * 0.86), sr * 1.15, (250, 204, 21, 255))
        draw_blossom(od, sx(x0 + bw * 0.68), sx(y0 + bh * 0.87), sr * 1.15, (244, 114, 182, 255))
        # Cute official letter peeking out
        lx, ly = sx(x0 + bw * 0.72), sx(y0 + bh * 0.36)
        od.rounded_rectangle((lx - sr * 1.0, ly - sr * 0.7, lx + sr * 1.0, ly + sr * 0.7), radius=4, fill=(255, 255, 255, 245), outline=(59, 130, 246, 255), width=2)
        if lv == 3:
            # Golden crown emblem & ribbon parcel + sparkles
            draw_star(od, sx(x0 + bw * 0.50), sx(y0 + bh * 0.22), sr * 1.35, (250, 204, 21, 255))
            px, py = sx(x0 + bw * 0.24), sx(y0 + bh * 0.74)
            od.rounded_rectangle((px - sr * 1.1, py - sr * 0.9, px + sr * 1.1, py + sr * 0.9), radius=4, fill=(251, 146, 60, 250), outline=(254, 240, 138, 255), width=2)
            od.line((px, py - sr * 0.9, px, py + sr * 0.9), fill=(254, 240, 138, 255), width=3)
            draw_star(od, sx(x0 + bw * 0.78), sx(y0 + bh * 0.22), sr * 1.1, (254, 249, 195, 255))

    elif base_name == "prop_scooter_cute":
        # Flower basket upfront + stylish blossoms
        bx, by = sx(x0 + bw * 0.32), sx(y0 + bh * 0.42)
        od.rounded_rectangle((bx - sr * 1.2, by - sr * 0.7, bx + sr * 1.2, by + sr * 0.8), radius=5, fill=(180, 120, 60, 245), outline=(120, 53, 15, 245), width=2)
        draw_blossom(od, bx - sr * 0.5, by - sr * 0.7, sr * 0.95, (249, 168, 212, 255))
        draw_blossom(od, bx + sr * 0.5, by - sr * 0.7, sr * 0.95, (253, 224, 71, 255))
        if lv == 3:
            # Gold trim halo & VIP stars
            draw_blossom(od, bx, by - sr * 1.15, sr * 1.0, (196, 181, 253, 255))
            for sxp, syp in [(0.18, 0.28), (0.76, 0.30), (0.54, 0.18)]:
                draw_star(od, sx(x0 + bw * sxp), sx(y0 + bh * syp), sr * 1.25, (254, 240, 138, 255))

    ov_small = ov.resize((w, h), Image.Resampling.LANCZOS)
    return Image.alpha_composite(styled, ov_small)


def main():
    html_text = HTML_PATH.read_text(encoding="utf-8")
    m = re.search(r"window\.CPNS_OFFLINE_ASSETS\s*=\s*(\{.*?\});", html_text)
    if not m:
        raise RuntimeError("CPNS_OFFLINE_ASSETS block not found")
    assets = json.loads(m.group(1))

    random.seed(2026)
    updated = 0
    for base_name in PROP_BASES:
        for lv in (2, 3):
            out_name = f"{base_name}_lv{lv}.png"
            out_path = ASSETS_DIR / out_name
            img = create_tiered_sprite(base_name, lv)
            img.save(out_path, format="PNG", optimize=True)

            buf = io.BytesIO()
            img.save(buf, format="PNG", optimize=True)
            data_uri = "data:image/png;base64," + base64.b64encode(buf.getvalue()).decode("ascii")
            key = f"src/assets/{out_name}"
            assets[key] = data_uri
            updated += 1
            print(f"Generated {out_name}: {img.size}, base64 len={len(data_uri)}")

    new_json = json.dumps(assets, ensure_ascii=False, separators=(",", ":"))
    new_html = html_text[:m.start(1)] + new_json + html_text[m.end(1):]
    HTML_PATH.write_text(new_html, encoding="utf-8")
    print(f"\nUpdated {updated}/16 prop_lv2/lv3 assets inside CPNS-Master-2026-Offline.html.")


if __name__ == "__main__":
    main()
