"""
STARCORE — source image → web asset pipeline.

Reads the archived originals in  _source/images/  (crawled from starcore.team)
and writes resized / cropped / WebP-encoded assets to  public/img/ .

Run:  python tools/build_assets.py
Requires: Pillow, numpy
"""
import os, sys, json
from pathlib import Path
from PIL import Image, ImageOps, ImageDraw, ImageFilter
import numpy as np

Image.MAX_IMAGE_PIXELS = None
ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "_source" / "images"
OUT = ROOT / "public" / "img"
MANIFEST = {}


def out(rel):
    p = OUT / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    return p


def save_webp(im, rel, max_w=1400, max_h=None, q=80, src=None):
    im = im.convert("RGB")
    if max_h is None:
        max_h = max_w * 4
    im.thumbnail((max_w, max_h), Image.LANCZOS)
    p = out(rel)
    im.save(p, "WEBP", quality=q, method=6)
    MANIFEST[rel] = {"src": src, "size": im.size}
    return im.size


def open_src(rel):
    return Image.open(SRC / rel)


# ---------------------------------------------------------------- partners
PARTNERS = [
    ("2024/08/내방오디션-플랫폼-3.jpg", "YG Entertainment"),
    ("2024/07/내방오디션-플랫폼-3.jpg", "JYP Entertainment"),
    ("2024/03/내방오디션-플랫폼-5.jpg", "THEBLACKLABEL"),
    ("2023/07/제목을-입력하세요-2-2.jpg", "BIGHIT MUSIC"),
    ("2024/01/내방오디션-플랫폼.jpg", "PLEDIS Entertainment"),
    ("2024/03/내방오디션-플랫폼-6.jpg", "SOURCE MUSIC"),
    ("2024/03/내방오디션-플랫폼-4-1.jpg", "KQ Entertainment"),
    ("2024/06/내방오디션-플랫폼-6.jpg", "Fantagio"),
    ("2023/11/제목을-입력하세요-8.jpg", "ADOR"),
    ("2024/03/내방오디션-플랫폼-2.jpg", "KOZ Entertainment"),
    ("2024/03/내방오디션-플랫폼-4.jpg", "BE:LIFT LAB"),
    ("2023/08/제목을-입력하세요-3.jpg", "WAKEONE"),
    ("2023/08/제목을-입력하세요-6.jpg", "CUBE Entertainment"),
    ("2023/11/제목을-입력하세요-6.jpg", "TOP Media"),
    ("2023/11/제목을-입력하세요-4.jpg", "MNH Entertainment"),
    ("2024/03/내방오디션-플랫폼-1.jpg", "S2 Entertainment"),
    ("2024/06/내방오디션-플랫폼-2.jpg", "FNC Entertainment"),
    ("2023/08/제목을-입력하세요-4.jpg", "Hi-Hat Entertainment"),
    ("2024/06/내방오디션-플랫폼-7.jpg", "HIGH UP Entertainment"),
    ("2023/07/제목을-입력하세요-3-2.jpg", "BRANDNEW MUSIC"),
    ("2023/07/제목을-입력하세요-5-2.jpg", "P NATION"),
    ("2023/11/제목을-입력하세요-7.jpg", "Leanbranding"),
    ("2023/08/제목을-입력하세요-5.jpg", "ATRP"),
    ("2024/08/내방오디션-플랫폼-1.jpg", "ANDYOU Entertainment"),
    ("2024/07/내방오디션-플랫폼-4.jpg", "DN Entertainment"),
    ("2023/07/제목을-입력하세요-2.jpg", "n.CH Entertainment"),
    ("2024/07/내방오디션-플랫폼-2.jpg", "TR Entertainment"),
    ("2024/07/내방오디션-플랫폼-1.jpg", "ATTRAKT"),
    ("2023/11/제목을-입력하세요-5.jpg", "INKODE"),
    ("2024/06/내방오디션-플랫폼.jpg", "IST Entertainment"),
    ("2023/07/제목을-입력하세요-6.jpg", "MORE VISION"),
    ("2024/06/내방오디션-플랫폼-5.jpg", "CTD E&M"),
    ("2024/03/내방오디션-플랫폼-3.jpg", "EDEN Entertainment"),
    ("2024/01/내방오디션-플랫폼-2.jpg", "MZMC"),
    ("2024/01/내방오디션-플랫폼-1.jpg", "PARASHINE"),
    ("2023/11/내방오디션-플랫폼-2.jpg", "MODHAUS"),
    ("2023/11/제목을-입력하세요-3.jpg", "WM Entertainment"),
    ("2023/08/제목을-입력하세요-7.jpg", "OUI Entertainment"),
    ("2023/07/제목을-입력하세요-4-2.jpg", "GOLD DUST"),
]


def mono_logo(im, ink=(28, 40, 37)):
    """White-background logo -> single-colour logo on transparent background."""
    g = np.asarray(ImageOps.grayscale(im.convert("RGB"))).astype(np.float32)
    alpha = np.clip((250 - g) * 1.6, 0, 255)          # darker pixels -> more opaque
    ys, xs = np.where(alpha > 24)
    pad = 8
    y0, y1 = max(ys.min() - pad, 0), min(ys.max() + pad, g.shape[0])
    x0, x1 = max(xs.min() - pad, 0), min(xs.max() + pad, g.shape[1])
    alpha = alpha[y0:y1, x0:x1]
    rgba = np.zeros((*alpha.shape, 4), np.uint8)
    rgba[..., 0], rgba[..., 1], rgba[..., 2] = ink
    rgba[..., 3] = alpha.astype(np.uint8)
    return Image.fromarray(rgba, "RGBA"), (x0, y0, x1, y1)


def build_partners():
    data = []
    for i, (rel, name) in enumerate(PARTNERS, 1):
        im = open_src(rel)
        logo, box = mono_logo(im)
        logo.thumbnail((360, 150), Image.LANCZOS)
        p = out(f"partners/p{i:02d}.png")
        logo.save(p, optimize=True)
        color = im.convert("RGB").crop(box)
        save_webp(color, f"partners/color/p{i:02d}.webp", 360, 150, 85, rel)
        data.append({"id": f"p{i:02d}", "name": name, "w": logo.size[0], "h": logo.size[1]})
    return data


# ---------------------------------------------------------------- alumni
ALUMNI = [  # (file number, name, group)
    (21, "CHOI HYUN WOOK", "ACTOR"), (2, "INA", "BADVILLAIN"), (5, "JEON WOONG", "AB6IX"),
    (3, "KO MING CHIEH", "BOYS II PLANET"), (4, "JANG TAE YOON", "BOYS II PLANET"), (1, "EUN BI", "TRACER"),
    (11, "YE YOUNG", "GIRLS PLANET 999"), (18, "DO HEE", "CIGNATURE"), (9, "BELLA", "ELRIS"),
    (8, "JI EUN", "PURPLE KISS"), (19, "CHANG KYOO", "UNVS"), (12, "YU JEONG", "ONLY ONEOF"),
    (6, "SOHEE", "ELRIS"), (13, "YONG GEUN", "D1CE"), (14, "KEVIN", "OMEGA X"),
    (15, "HALU", "HO1IDAY"), (16, "RIE", "ONLY ONEOF"), (17, "DO JIN", "ENOi"),
    (10, "JIN YUONG", "D1CE"), (20, "HYE SUNG", "ELRIS"), (7, "ZEN", "OMEGA X"),
]


def build_alumni():
    data = []
    for i, (n, name, group) in enumerate(ALUMNI, 1):
        rel = f"2026/01/복사본-수정-스타코어-출신-연예인-{n}.jpg"
        im = open_src(rel).convert("RGB")
        cx, cy, r = 1072, 2000, 630          # inside the gold ring of the award card
        c = im.crop((cx - r, cy - r, cx + r, cy + r)).resize((480, 480), Image.LANCZOS)
        save_webp(c, f"alumni/a{i:02d}.webp", 480, 480, 82, rel)
        data.append({"id": f"a{i:02d}", "name": name, "group": group})
    return data


# ---------------------------------------------------------------- teachers
TEACHER_FILES = "2026/02/강사진-1.jpg,2026/02/강사진-2.jpg,2026/02/강사진-3.jpg,2026/02/강사진-4.jpg,2026/02/강사진-5.jpg,2026/02/강사진-6.jpg,2026/02/강사진-7.jpg,2026/02/강사진-8.jpg,2026/02/강사진-9.jpg,2026/02/강사진-10.jpg,2026/02/강사진-11.jpg,2026/02/강사진-12.jpg,2026/02/강사진-13.jpg,2026/02/강사진-14.jpg,2026/02/강사진-15.jpg,2026/02/강사진-16.jpg,2026/02/강사진-17.jpg,2026/02/강사진-32.jpg,2026/02/강사진-31.jpg,2026/11/강사진.jpg,2026/02/강사진-35.jpg,2026/02/강사진-37.jpg,2026/02/강사진-38.jpg,2026/02/강사진-39.jpg,2026/02/강사진-36.jpg,2026/02/강사진-19.jpg,2026/02/강사진-20.jpg,2026/02/강사진-29.jpg,2026/02/강사진-27.jpg,2026/02/강사진-25.jpg,2026/02/강사진-28.jpg,2026/02/강사진-26.jpg,2026/02/강사진-18.jpg,2026/02/강사진-23.jpg,2026/02/강사진-34.jpg,2026/02/강사진-22.jpg,2026/02/강사진-24.jpg,2026/02/강사진-30.jpg,2026/02/강사진-21.jpg".split(",")


def crop_teacher_photo(im):
    """Find the portrait block on the left side of the profile card (exclude caption text)."""
    im = im.convert("RGB")
    w, h = im.size
    g = np.asarray(ImageOps.grayscale(im)).astype(np.int16)[:, : int(w * 0.40)]
    nonwhite = g < 236
    row_cov = nonwhite.mean(axis=1)
    rows = np.where(row_cov > 0.25)[0]            # portrait rows are densely non-white
    if len(rows) == 0:
        return im
    # largest contiguous run
    runs, start = [], rows[0]
    for a, b in zip(rows, rows[1:]):
        if b != a + 1:
            runs.append((start, a)); start = b
    runs.append((start, rows[-1]))
    y0, y1 = max(runs, key=lambda r: r[1] - r[0])
    cols = np.where(nonwhite[y0:y1].mean(axis=0) > 0.25)[0]
    x0, x1 = (cols.min(), cols.max()) if len(cols) else (0, 0)
    # fallback: light-background portraits defeat detection -> use the standard card layout box
    if (y1 - y0) < h * 0.5 or (x1 - x0) < w * 0.25:
        return im.crop((int(w * 0.019), int(h * 0.193), int(w * 0.358), int(h * 0.858)))
    return im.crop((x0, y0, x1 + 1, y1 + 1))


def build_teachers():
    for i, rel in enumerate(TEACHER_FILES, 1):
        ph = crop_teacher_photo(open_src(rel))
        save_webp(ph, f"teachers/t{i:02d}.webp", 640, 800, 82, rel)


# ---------------------------------------------------------------- gallery / academy
def build_gallery():
    for i in range(1, 43):
        rel = f"2026/02/홈페이지-사진-{i}.jpg"
        if (SRC / rel).exists():
            save_webp(open_src(rel), f"gallery/g{i:02d}.webp", 1400, None, 78, rel)
    for i in (1, 2, 3, 5, 6):
        rel = f"2026/09/KakaoTalk_20260911_190954615_{i:02d}.jpg"
        if (SRC / rel).exists():
            save_webp(open_src(rel), f"academy/ac{i:02d}.webp", 1400, None, 78, rel)
    save_webp(open_src("2026/02/메인-페이지-배너-3-1.jpg"), "academy/directors.webp", 1600, None, 80,
              "2026/02/메인-페이지-배너-3-1.jpg")


# ---------------------------------------------------------------- festivals
FESTIVAL_PHOTOS = {
    "f01": "2026/02/역대-페스티벌-단체사진-29.jpg", "f02": "2026/02/역대-페스티벌-단체사진-28.jpg",
    "f03": "2026/02/역대-페스티벌-단체사진-27.jpg", "f04": "2026/02/역대-페스티벌-단체사진-26.jpg",
    "f05": "2026/02/역대-페스티벌-단체사진-25.jpg", "f06": "2026/02/역대-페스티벌-단체사진-24.jpg",
    "f07": "2026/02/역대-페스티벌-단체사진-23.jpg", "f08": "2026/02/역대-페스티벌-단체사진-22.jpg",
    "f09": "2026/02/역대-페스티벌-단체사진-21.jpg", "f10": "2026/02/역대-페스티벌-단체사진-20.jpg",
    "f12": "2026/02/역대-페스티벌-단체사진-19.jpg", "f13": "2026/02/역대-페스티벌-단체사진-18.jpg",
    "f14": "2026/02/역대-페스티벌-단체사진-17.jpg",
    "f15": "2026/02/제목을-입력하세요-15.jpg", "f16": "2026/02/제목을-입력하세요-14-2.jpg",
    "g2023": "2026/02/제목을-입력하세요-13-3.jpg", "f17": "2026/02/제목을-입력하세요-12-2.jpg",
    "f18": "2026/02/제목을-입력하세요-11-2.jpg", "f19": "2026/02/제목을-입력하세요-10-2.jpg",
    "g2024": "2026/02/제목을-입력하세요-9.jpg", "s2024": "2026/02/제목을-입력하세요-8.jpg",
    "f20": "2026/02/제목을-입력하세요-7.jpg",
    "f21": "2026/02/제목을-입력하세요-5-1.jpg", "f22": "2026/02/제목을-입력하세요-4-2.jpg",
    "g2025": "2026/02/제목을-입력하세요-3-2.jpg", "f23": "2026/02/제목을-입력하세요-2-3.jpg",
    "f24": "2026/02/제목을-입력하세요-1-3.jpg", "soon": "2026/02/제목을-입력하세요-13-1.jpg",
    "makeup": "2026/02/역대-페스티벌-단체사진-29-1.jpg", "backstage": "2026/02/역대-페스티벌-단체사진-30.jpg",
}
POSTERS = {
    "p01": "2026/02/1.png", "p02": "2026/02/2.png", "p03": "2026/02/3.png", "p04": "2026/02/4.png",
    "p05": "2026/02/5.png", "p06": "2026/02/6.jpg", "p07": "2026/02/7.jpg", "p08": "2026/02/8.png",
    "p10": "2026/02/10.jpg", "p12": "2026/02/1112.jpg", "p21": "2026/02/2025.2.7.jpg",
    "p22": "2026/02/2025.7.17.jpg", "pg25": "2026/02/2025.8.17.jpg", "p23": "2026/02/2025.11.jpg",
    "p24": "2026/02/2026.1.27.jpg",
}


def build_festivals():
    for k, rel in FESTIVAL_PHOTOS.items():
        if (SRC / rel).exists():
            save_webp(open_src(rel), f"festival/{k}.webp", 1400, None, 78, rel)
        else:
            print("missing", rel)
    for k, rel in POSTERS.items():
        if (SRC / rel).exists():
            save_webp(open_src(rel), f"festival/posters/{k}.webp", 900, None, 80, rel)
        else:
            print("missing poster", rel)


# ---------------------------------------------------------------- curriculum / misc
MISC = {
    "curriculum/training-01.webp": "2026/02/제목을-입력하세요-1.jpg",
    "curriculum/training-02.webp": "2026/02/제목을-입력하세요-2.jpg",
    "curriculum/training-03.webp": "2026/02/제목을-입력하세요-3.jpg",
    "curriculum/training-04.webp": "2026/02/제목을-입력하세요-4.jpg",
    "curriculum/camp.webp": "2026/02/스크린샷-2026-02-05-180410.png",
    "curriculum/diary.webp": "2026/02/온라인-클래스.jpg",
    "curriculum/feedback.webp": "2026/02/온라인-클래스-1.jpg",
}


def build_misc():
    for dst, rel in MISC.items():
        save_webp(open_src(rel), dst, 1400, None, 80, rel)


# ---------------------------------------------------------------- products
def build_products():
    prod_json = ROOT / "_source" / "store_products.json"
    products = json.loads(prod_json.read_text(encoding="utf-8"))
    for p in products:
        rel = p.get("image_src")
        if rel and (SRC / rel).exists():
            save_webp(open_src(rel), f"products/{p['id']}.webp", 900, 900, 80, rel)


# ---------------------------------------------------------------- brand (otter mascot)
def build_brand(otter_path):
    src = Image.open(otter_path).convert("RGBA")
    im = Image.new("RGBA", src.size, (255, 255, 255, 255))
    im.alpha_composite(src)                         # transparent bg -> white (not black)
    im = im.convert("RGB")
    g = np.asarray(ImageOps.grayscale(im)).astype(np.float32)
    alpha = np.clip((245 - g) * 2.2, 0, 255).astype(np.uint8)
    ys, xs = np.where(alpha > 20)
    box = (xs.min() - 6, ys.min() - 6, xs.max() + 7, ys.max() + 7)
    rgba = np.zeros((*g.shape, 4), np.uint8)
    rgba[..., 0], rgba[..., 1], rgba[..., 2] = (22, 36, 33)
    rgba[..., 3] = alpha
    line = Image.fromarray(rgba, "RGBA").crop(box)
    # filled version: white body inside the outline (flood-fill from outside, invert)
    fill = Image.new("L", im.size, 0)
    closed = ImageOps.grayscale(im).filter(ImageFilter.MinFilter(5))   # thicken lines so the outline is closed
    outside = (np.asarray(closed) > 200).astype(np.uint8) * 255
    tmp = Image.fromarray(outside).copy()      # writable copy (fromarray buffers are read-only)
    ImageDraw.floodfill(tmp, (0, 0), 128)
    body = (np.asarray(tmp) != 128).astype(np.uint8) * 255          # body + lines
    filled = np.zeros((*g.shape, 4), np.uint8)
    filled[..., :3] = 255
    filled[..., 3] = body
    lines = alpha > 60
    filled[lines, 0], filled[lines, 1], filled[lines, 2] = (22, 36, 33)
    filled_im = Image.fromarray(filled, "RGBA").crop(box)
    for name, img in (("otter-line", line), ("otter", filled_im)):
        img2 = img.copy(); img2.thumbnail((360, 360), Image.LANCZOS)
        img2.save(out(f"brand/{name}.png"), optimize=True)


# ---------------------------------------------------------------- camps (crawled from starcorecamp.com)
# sheet index (0-based, sorted file list in _source/camp/<edition>/) → web asset
CAMP = {
    "c2701": ("c2607", [3, 11, 20, 23, 31, 36]),   # 2027 winter (camp-site home page) + 2026.01 gallery
    "c2601": ("c2601", [3, 12, 13, 22, 38, 45]),   # posters, team stages, training, make-up, agency visit
    "c2507": ("c2507", [5, 14, 18, 20, 27, 32]),
    "c2502": ("c2502", [18, 4, 5, 6, 7, 19]),
    "c2407": ("c2407", [2, 3, 4, 5, 10, 13]),
}


def build_camps():
    base = ROOT / "_source" / "camp"
    for key, (folder, idxs) in CAMP.items():
        files = sorted((base / folder).iterdir())
        for n, i in enumerate(idxs):
            if i < len(files):
                save_webp(Image.open(files[i]), f"camp/{key}-{n}.webp", 1200, 1500, 80, f"starcorecamp.com/{folder}/{files[i].name}")


if __name__ == "__main__":
    otter = sys.argv[1] if len(sys.argv) > 1 else str(ROOT / "_source" / "brand" / "otter.png")
    steps = sys.argv[2].split(",") if len(sys.argv) > 2 else ["brand", "partners", "alumni", "teachers", "gallery", "festivals", "misc", "products", "camps"]
    result = {}
    if "brand" in steps: build_brand(otter); print("brand ok")
    if "partners" in steps: result["partners"] = build_partners(); print("partners ok")
    if "alumni" in steps: result["alumni"] = build_alumni(); print("alumni ok")
    if "teachers" in steps: build_teachers(); print("teachers ok")
    if "gallery" in steps: build_gallery(); print("gallery ok")
    if "festivals" in steps: build_festivals(); print("festivals ok")
    if "misc" in steps: build_misc(); print("misc ok")
    if "products" in steps: build_products(); print("products ok")
    if "camps" in steps: build_camps(); print("camps ok")
    (ROOT / "_source" / "asset_manifest.json").write_text(json.dumps({"assets": MANIFEST, **result}, ensure_ascii=False, indent=1), encoding="utf-8")
    total = sum(f.stat().st_size for f in OUT.rglob("*") if f.is_file())
    print(f"done: {len(MANIFEST)} webp + pngs, public/img = {total/1e6:.1f} MB")
