#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real UI: deep indigo night, violet crescent moon, glass
cards, an arc of ~90-minute sleep cycles, big hygiene score and
component bars. Deterministic: fixed fictional demo values.
"""
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (7, 8, 24)
PANEL = (30, 28, 74)
PANEL2 = (20, 18, 52)
LINE = (88, 82, 180)
TEXT = (238, 240, 255)
MUTED = (165, 168, 216)
INDIGO = (99, 102, 241)
VIOLET = (168, 85, 247)
CYAN = (34, 211, 238)
AMBER = (251, 191, 36)
ROSE = (251, 113, 133)
MINT = (52, 211, 153)

# Same values as the fictional demo night (00:40 -> 06:50, score 39.5).
COMPONENTS = [
    ("Duration", 22.5, 30), ("Regular schedule", 7, 15), ("Caffeine timing", 6, 15),
    ("Screens before bed", 2, 15), ("Naps", 0, 10), ("Routine & room", 2, 15),
]
TIPS = [("WORTH CHANGING", "Sleeping less than the general range", AMBER),
        ("WORTH CHANGING", "Screens in the last hour", AMBER),
        ("WORTH KNOWING", "Persistent problems: see a health professional", CYAN)]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def rounded(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def crescent(img, cx, cy, r, glow=0):
    """Violet/indigo crescent via an alpha mask (circle minus offset circle)."""
    if glow:
        d = ImageDraw.Draw(img, "RGBA")
        d.ellipse([cx - r - glow, cy - r - glow, cx + r + glow, cy + r + glow],
                  fill=(124, 58, 237, 42))
    size = r * 2
    grad = Image.new("RGB", (size, size))
    gd = ImageDraw.Draw(grad)
    for y in range(size):
        f = y / size
        col = tuple(int(a + (b - a) * f) for a, b in zip((129, 140, 248), (168, 85, 247)))
        gd.line([(0, y), (size, y)], fill=col)
    mask = Image.new("L", (size, size), 0)
    md = ImageDraw.Draw(mask)
    md.ellipse([0, 0, size, size], fill=255)
    off = int(r * 0.52)
    md.ellipse([off, -int(r * 0.28), off + size, size - int(r * 0.28)], fill=0)
    img.paste(grad, (cx - r, cy - r), mask)


def draw_arc(d, cx, cy, r, sweep=1.0):
    """Arc of cycles: 3 full 90-min cycles + 45-min remainder (demo)."""
    blocks = [90, 90, 90, 45]
    total = sum(blocks)
    colors = [(129, 140, 248), VIOLET, CYAN]
    bbox = [cx - r, cy - r, cx + r, cy + r]
    d.arc(bbox, 180, 360, fill=(52, 50, 110), width=30)
    done = 0.0
    for mins in blocks:
        for share, col in zip((0.4, 0.35, 0.25), colors):
            span = mins * share
            f0, f1 = done / total, min(1.0, (done + span) / total)
            if f0 < sweep:
                a0 = 180 + 180 * f0
                a1 = 180 + 180 * min(f1, sweep)
                if a1 > a0 + 0.5:
                    d.arc(bbox, a0, a1, fill=col, width=26)
            done += span
        f = min(1.0, done / total)
        if f <= sweep:
            a = math.pi * (1 - f)
            x, y = cx + r * math.cos(a), cy - r * math.sin(a)
            d.ellipse([x - 5, y - 5, x + 5, y + 5], fill=TEXT)


def draw_frame(w=1280, h=800, sweep=1.0, pulse=0):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([w - 560, -300, w + 200, 320], fill=(88, 28, 135, 80))
    d.ellipse([-280, 320, 340, 820], fill=(49, 46, 129, 70))
    # deterministic stars, twinkling with the pulse
    for i in range(46):
        x = (i * 173) % w
        y = (i * 97) % 430
        a = 90 + ((i * 37 + pulse * 53) % 140)
        r = 1.6 if i % 5 else 2.6
        d.ellipse([x - r, y - r, x + r, y + r], fill=(238, 240, 255, a))
    # header
    rounded(d, [48, 38, 112, 102], 18, fill=(58, 52, 140), outline=LINE, width=2)
    crescent(img, 82, 70, 21)
    d = ImageDraw.Draw(img, "RGBA")
    d.text((132, 40), "ARA 1101 · Healthy Sleep Guide", font=font(38, True), fill=TEXT)
    d.text((134, 90), "Plain-language guidance: duration, ~90-min cycles, sleep-hygiene habits",
           font=font(18), fill=MUTED)
    x = w - 250
    rounded(d, [x, 42, x + 202, 86], 22, fill=PANEL2, outline=LINE, width=2)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        bx = x + 8 + i * 64
        if i == 0:
            rounded(d, [bx, 48, bx + 58, 80], 16, fill=VIOLET)
            d.text((bx + 16, 55), lab, font=font(17, True), fill=(255, 255, 255))
        else:
            d.text((bx + 16, 55), lab, font=font(17, True), fill=MUTED)
    # left glass card: moon + big duration + cycle arc
    rounded(d, [48, 132, 700, 646], 26, fill=PANEL, outline=LINE, width=2)
    crescent(img, 150, 226, 58, glow=10 + pulse * 7)
    d = ImageDraw.Draw(img, "RGBA")
    d.text((238, 168), "ESTIMATED SLEEP", font=font(15, True), fill=MUTED)
    d.text((236, 192), "5h 15min", font=font(56, True), fill=TEXT)
    d.text((238, 258), "00:40 -> 06:50 · fictional demo night", font=font(17), fill=CYAN)
    stats = [("6h10min", "Time in bed"), ("85.14%", "Efficiency"),
             ("3.5", "Cycles (~90 min)"), ("7h–9h", "General range")]
    sw = (700 - 48 - 44 - 3 * 12) // 4
    for i, (v, k) in enumerate(stats):
        x = 70 + i * (sw + 12)
        rounded(d, [x, 308, x + sw, 386], 16, fill=PANEL2, outline=LINE, width=1)
        d.text((x + 14, 322), v, font=font(25, True), fill=TEXT)
        d.text((x + 14, 356), k, font=font(13), fill=MUTED)
    draw_arc(d, 374, 606, 205, sweep=sweep)
    d.text((150, 612), "00:40", font=font(16, True), fill=TEXT)
    d.text((556, 612), "06:50", font=font(16, True), fill=TEXT)
    d.text((322, 516), "3.5 cycles", font=font(16, True), fill=MUTED)
    # right glass card: score + components
    rounded(d, [722, 132, 1232, 646], 26, fill=PANEL, outline=LINE, width=2)
    d.text((754, 156), "SLEEP-HYGIENE SCORE", font=font(15, True), fill=MUTED)
    d.text((752, 182), "39.5", font=font(64, True), fill=TEXT)
    d.text((928, 216), "/100", font=font(24, True), fill=MUTED)
    rounded(d, [754, 262, 1200, 278], 8, fill=(12, 11, 42))
    rounded(d, [754, 262, 754 + int(446 * 0.395 * sweep), 278], 8, fill=VIOLET)
    rounded(d, [754, 292, 906, 328], 18, fill=(76, 29, 149), outline=VIOLET, width=2)
    d.text((774, 300), "Needs care", font=font(17, True), fill=(233, 213, 255))
    y = 356
    for name, pts, mx in COMPONENTS:
        pct = pts / mx
        d.text((754, y), name, font=font(16), fill=TEXT)
        d.text((1140, y), f"{pts:g}/{mx}", font=font(16, True), fill=TEXT)
        rounded(d, [754, y + 24, 1200, y + 34], 5, fill=(12, 11, 42))
        if pct > 0:
            col = CYAN if pct >= 0.8 else (129, 140, 248) if pct >= 0.55 else VIOLET if pct >= 0.35 else ROSE
            rounded(d, [754, y + 24, 754 + int(446 * pct), y + 34], 5, fill=col)
        y += 48
    # tip pills row
    y = 668
    x = 48
    for sev, label, col in TIPS:
        full = f"{sev}  {label}"
        tw = int(d.textlength(full, font=font(15, True))) + 38
        if x + tw > w - 40:
            break
        rounded(d, [x, y, x + tw, y + 42], 14, fill=PANEL2, outline=LINE, width=2)
        d.ellipse([x + 14, y + 16, x + 24, y + 26], fill=col)
        d.text((x + 32, y + 11), full, font=font(15, True), fill=TEXT)
        x += tw + 14
    d.text((48, 734), "Local only · 127.0.0.1:11010 · fictional demo · does not replace a health professional",
           font=font(16), fill=MUTED)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame().save(ASSETS / "print.png")
    frames = []
    for i in range(24):  # ~2.4 s loop: arc sweeps, moon glows, stars twinkle
        sweep = min(1.0, 0.08 + i / 17)
        frames.append(draw_frame(sweep=sweep, pulse=i % 3)
                      .resize((768, 480)).convert("P", palette=Image.ADAPTIVE, colors=128))
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=100, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
