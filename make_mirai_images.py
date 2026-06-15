"""
未来コンパス — Image Generator
Requires: pip install Pillow
Run: python make_mirai_images.py
"""
from PIL import Image, ImageDraw, ImageFont
import os, math

BASE = os.path.dirname(os.path.abspath(__file__))

DIRS = [
    "assets/images/main",
    "assets/images/icons",
    "assets/images/categories",
    "assets/images/ui",
]
for d in DIRS:
    os.makedirs(os.path.join(BASE, d), exist_ok=True)

# ── Helper ────────────────────────────────────────────────────────
def hex2rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

def gradient_bg(size, c1, c2, angle=135):
    w, h = size
    img = Image.new("RGB", size)
    px  = img.load()
    r1,g1,b1 = hex2rgb(c1)
    r2,g2,b2 = hex2rgb(c2)
    rad = math.radians(angle)
    cos_a, sin_a = math.cos(rad), math.sin(rad)
    for y in range(h):
        for x in range(w):
            t = (x*cos_a + y*sin_a) / (w*cos_a + h*sin_a + 0.0001)
            t = max(0.0, min(1.0, t))
            px[x,y] = (int(r1+(r2-r1)*t), int(g1+(g2-g1)*t), int(b1+(b2-b1)*t))
    return img

def draw_text_center(draw, text, y, size, color, font_path=None):
    try:
        font = ImageFont.truetype(font_path, size) if font_path else ImageFont.load_default()
    except Exception:
        font = ImageFont.load_default()
    bbox = draw.textbbox((0, 0), text, font=font)
    w = bbox[2] - bbox[0]
    img_w = draw.im.size[0]
    draw.text(((img_w - w) / 2, y), text, fill=color, font=font)

def add_stars(draw, count, w, h, alpha=80):
    import random
    random.seed(42)
    for _ in range(count):
        x, y = random.randint(0, w), random.randint(0, h)
        r = random.choice([1, 1, 2])
        draw.ellipse([x-r, y-r, x+r, y+r], fill=(255,255,255,alpha))

def make_icon_circle(draw, cx, cy, r, color, glow=True):
    if glow:
        for i in range(6, 0, -1):
            alpha = int(40 * i / 6)
            draw.ellipse([cx-r-i*3, cy-r-i*3, cx+r+i*3, cy+r+i*3],
                         fill=(*hex2rgb(color), alpha))
    draw.ellipse([cx-r, cy-r, cx+r, cy+r], fill=hex2rgb(color))

# Try to find a Japanese-capable font
def find_font(size):
    candidates = [
        "C:/Windows/Fonts/YuGothM.ttc",
        "C:/Windows/Fonts/meiryo.ttc",
        "C:/Windows/Fonts/msgothic.ttc",
        "/System/Library/Fonts/Hiragino Sans GB.ttc",
        "/usr/share/fonts/truetype/noto/NotoSansCJK-Regular.ttc",
    ]
    for p in candidates:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()

# ── Main Images (1200×675 WebP, 16:9) ────────────────────────────
MAIN_IMAGES = [
    {"name":"hero",       "title":"未来コンパス",      "sub":"高校生の進路探究アプリ",    "c1":"#0d1b2a","c2":"#1a3050","icon":"🧭"},
    {"name":"quiz",       "title":"性格タイプ診断",    "sub":"16タイプで自分を知ろう",    "c1":"#1a0533","c2":"#0d1b2a","icon":"🧭"},
    {"name":"career",     "title":"職業ワールド",      "sub":"8つの分野・50以上の職種",   "c1":"#0d2137","c2":"#0d1b2a","icon":"🌍"},
    {"name":"future",     "title":"未来シミュレーション","sub":"5年後・20年後を見てみよう", "c1":"#0d1433","c2":"#1a0533","icon":"🔮"},
    {"name":"advisor",    "title":"コンパス博士",      "sub":"進路のAI先生に相談しよう",  "c1":"#1a1a3a","c2":"#0d1b2a","icon":"🦉"},
    {"name":"skills",     "title":"スキルレベル",      "sub":"RPG風に強みを見える化",     "c1":"#1a1033","c2":"#0d2137","icon":"⚔️"},
    {"name":"study",      "title":"学びと仕事",        "sub":"教科と職業のつながり",      "c1":"#0d2137","c2":"#0d1b2a","icon":"📘"},
    {"name":"self_tree",  "title":"自己理解の木",      "sub":"あなたの強みを木で表す",    "c1":"#0d2a1a","c2":"#0d1b2a","icon":"🌳"},
    {"name":"why_work",   "title":"なぜ働くのか",      "sub":"仕事の意味を3つの視点で",   "c1":"#2a1a0d","c2":"#0d1b2a","icon":"🤔"},
    {"name":"ending",     "title":"まとめ・振り返り",  "sub":"探究の記録を確認しよう",    "c1":"#1a2a0d","c2":"#0d1b2a","icon":"🏁"},
]

W, H = 1200, 675
DOT_COLORS = ["#4fc3f7","#ffd700","#ff9800","#81c784","#ce93d8","#ef5350"]

for img_def in MAIN_IMAGES:
    img  = gradient_bg((W, H), img_def["c1"], img_def["c2"])
    rgba = img.convert("RGBA")
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)

    # Stars
    add_stars(od, 120, W, H, 60)

    # Decorative circles (constellation style)
    import random
    random.seed(hash(img_def["name"]) % 1000)
    for i in range(8):
        cx = random.randint(50, W-50)
        cy = random.randint(50, H-50)
        r  = random.randint(2, 5)
        col = hex2rgb(random.choice(DOT_COLORS))
        od.ellipse([cx-r, cy-r, cx+r, cy+r], fill=(*col, 120))

    # Large glow circle behind icon area
    gx, gy = W//2, H//2 - 60
    for gi in range(10, 0, -1):
        ga = int(15 * gi / 10)
        od.ellipse([gx-gi*18, gy-gi*18, gx+gi*18, gy+gi*18], fill=(79, 195, 247, ga))

    rgba = Image.alpha_composite(rgba, overlay)
    draw = ImageDraw.Draw(rgba)

    # Icon (large centered emoji-style placeholder circle)
    icon_r = 80
    draw.ellipse([W//2-icon_r, gy-icon_r, W//2+icon_r, gy+icon_r],
                 fill=(27,42,65), outline=(79,195,247), width=3)

    # Title
    title_font = find_font(52)
    sub_font   = find_font(28)

    bbox = draw.textbbox((0,0), img_def["title"], font=title_font)
    tw   = bbox[2]-bbox[0]
    draw.text(((W-tw)//2, gy+icon_r+24), img_def["title"], fill=(255,255,255), font=title_font)

    bbox2 = draw.textbbox((0,0), img_def["sub"], font=sub_font)
    sw    = bbox2[2]-bbox2[0]
    draw.text(((W-sw)//2, gy+icon_r+88), img_def["sub"], fill=(144,164,174), font=sub_font)

    # Bottom bar
    bar_y = H - 6
    for xi in range(W):
        t = xi/W
        r = int(79 + (255-79)*t)
        g = int(195 + (152-195)*t)
        b = int(247 + (0-247)*t)
        draw.line([(xi, bar_y), (xi, H)], fill=(r,g,b))

    out = rgba.convert("RGB")
    out_path = os.path.join(BASE, f"assets/images/main/{img_def['name']}.webp")
    out.save(out_path, "WEBP", quality=85)
    print(f"  ✓ {out_path}")

# ── Icons (192×192 and 512×512 PNG) ──────────────────────────────
for size in [192, 512]:
    img  = gradient_bg((size, size), "#0d1b2a", "#1a3050", 135)
    rgba = img.convert("RGBA")
    draw = ImageDraw.Draw(rgba)

    cx, cy = size//2, size//2
    # Outer glow
    for gi in range(8, 0, -1):
        ga = int(20 * gi / 8)
        r  = int(size*0.42) + gi*3
        draw.ellipse([cx-r, cy-r, cx+r, cy+r], fill=(79,195,247,ga))
    # Main circle
    r = int(size*0.42)
    draw.ellipse([cx-r, cy-r, cx+r, cy+r], fill=(27,42,65), outline=(79,195,247), width=max(2,size//64))
    # Inner accent ring
    r2 = int(size*0.36)
    draw.ellipse([cx-r2, cy-r2, cx+r2, cy+r2], outline=(255,215,0), width=max(1,size//128))

    # "M C" text (Mirai Compass initials)
    font_sz = size//4
    font    = find_font(font_sz)
    text    = "MC"
    bbox    = draw.textbbox((0,0), text, font=font)
    tw      = bbox[2]-bbox[0]
    th      = bbox[3]-bbox[1]
    draw.text((cx-tw//2, cy-th//2-size//20), text, fill=(79,195,247), font=font)

    sub_font = find_font(size//10)
    sub_text = "未来"
    bbox2    = draw.textbbox((0,0), sub_text, font=sub_font)
    sw       = bbox2[2]-bbox2[0]
    draw.text((cx-sw//2, cy+th//2+size//20), sub_text, fill=(255,215,0), font=sub_font)

    out_path = os.path.join(BASE, f"assets/images/icons/icon-{size}.png")
    rgba.convert("RGB").save(out_path, "PNG")
    print(f"  ✓ {out_path}")

# ── Category thumbnails (400×300 WebP) ───────────────────────────
CATS = [
    ("tech",   "#4fc3f7","#0d1b2a","💻","IT・テクノロジー"),
    ("medical","#81c784","#0d2137","🏥","医療・福祉"),
    ("edu",    "#ffb74d","#1a1000","📚","教育・文化"),
    ("biz",    "#ce93d8","#1a0533","💼","経営・ビジネス"),
    ("art",    "#ff8a65","#1a0000","🎨","芸術・デザイン"),
    ("science","#80deea","#001a1a","🔬","理工・研究"),
    ("agri",   "#a5d6a7","#001a00","🌾","農業・環境"),
    ("public", "#ef9a9a","#1a0000","🏛️","公共・行政"),
]
for cid, color, bg, _icon, name in CATS:
    img  = gradient_bg((400,300), bg, "#0d1b2a", 135)
    rgba = img.convert("RGBA")
    draw = ImageDraw.Draw(rgba)
    r,g,b= hex2rgb(color)
    # Color bar top
    for xi in range(400):
        draw.line([(xi,0),(xi,6)], fill=(r,g,b))
    # Circle
    draw.ellipse([150,50,250,150], fill=(27,42,65), outline=(r,g,b), width=3)
    # Label
    font = find_font(24)
    bbox = draw.textbbox((0,0), name, font=font)
    tw   = bbox[2]-bbox[0]
    draw.text(((400-tw)//2, 165), name, fill=(255,255,255), font=font)
    p = os.path.join(BASE, f"assets/images/categories/{cid}.webp")
    rgba.convert("RGB").save(p, "WEBP", quality=85)
    print(f"  ✓ {p}")

print("\n画像生成完了！")
