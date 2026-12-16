"""Regenerate the Android launcher icons and splash screens from public/icons.

Usage:  python scripts/android-assets.py
Needs:  Pillow  (pip install pillow)
"""
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
ICONS = ROOT / "public" / "icons"
RES = ROOT / "android" / "app" / "src" / "main" / "res"
BG = (247, 245, 255)  # --bg of the light theme

DENSITIES = {"mdpi": 1, "hdpi": 1.5, "xhdpi": 2, "xxhdpi": 3, "xxxhdpi": 4}
# Capacitor template sizes (in px) for the 9-patch-free splash images.
SPLASH = {
    "drawable/splash.png": (480, 320),
    "drawable-land-mdpi/splash.png": (480, 320),
    "drawable-land-hdpi/splash.png": (800, 480),
    "drawable-land-xhdpi/splash.png": (1280, 720),
    "drawable-land-xxhdpi/splash.png": (1600, 960),
    "drawable-land-xxxhdpi/splash.png": (1920, 1280),
    "drawable-port-mdpi/splash.png": (320, 480),
    "drawable-port-hdpi/splash.png": (480, 800),
    "drawable-port-xhdpi/splash.png": (720, 1280),
    "drawable-port-xxhdpi/splash.png": (960, 1600),
    "drawable-port-xxxhdpi/splash.png": (1280, 1920),
}


def rounded(im: Image.Image, radius_ratio: float) -> Image.Image:
    """Return an RGBA copy of `im` with rounded corners."""
    im = im.convert("RGBA")
    w, h = im.size
    mask = Image.new("L", (w * 4, h * 4), 0)
    ImageDraw.Draw(mask).rounded_rectangle(
        (0, 0, w * 4 - 1, h * 4 - 1), radius=int(w * 4 * radius_ratio), fill=255
    )
    mask = mask.resize((w, h), Image.LANCZOS)
    out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    out.paste(im, (0, 0), mask)
    return out


def circled(im: Image.Image) -> Image.Image:
    im = im.convert("RGBA")
    w, h = im.size
    mask = Image.new("L", (w * 4, h * 4), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, w * 4 - 1, h * 4 - 1), fill=255)
    mask = mask.resize((w, h), Image.LANCZOS)
    out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    out.paste(im, (0, 0), mask)
    return out


def main() -> None:
    square = Image.open(ICONS / "maskable-512.png").convert("RGB")
    for name, scale in DENSITIES.items():
        folder = RES / f"mipmap-{name}"
        size = int(48 * scale)
        rounded(square, 0.22).resize((size, size), Image.LANCZOS).save(folder / "ic_launcher.png")
        circled(square).resize((size, size), Image.LANCZOS).save(folder / "ic_launcher_round.png")
        fg = int(108 * scale)
        square.resize((fg, fg), Image.LANCZOS).save(folder / "ic_launcher_foreground.png")

    badge = rounded(square, 0.22)
    for rel, (w, h) in SPLASH.items():
        canvas = Image.new("RGB", (w, h), BG)
        side = int(min(w, h) * 0.30)
        icon = badge.resize((side, side), Image.LANCZOS)
        canvas.paste(icon, ((w - side) // 2, (h - side) // 2), icon)
        canvas.save(RES / rel)

    print(f"Android icons + {len(SPLASH)} splash screens regenerated.")


if __name__ == "__main__":
    main()
