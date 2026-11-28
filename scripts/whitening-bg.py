"""Place product photos on clean white backgrounds."""
from __future__ import annotations

from pathlib import Path

from PIL import Image
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parents[1]
IMG_DIR = ROOT / "public" / "media" / "images"
THUMB_DIR = ROOT / "public" / "media" / "thumbs"


def fit(im: Image.Image, max_edge: int) -> Image.Image:
    w, h = im.size
    scale = min(1.0, max_edge / max(w, h))
    if scale >= 1:
        return im
    return im.resize((int(w * scale), int(h * scale)), Image.Resampling.LANCZOS)


def main() -> None:
    THUMB_DIR.mkdir(parents=True, exist_ok=True)
    session = new_session("u2net")
    files = sorted(IMG_DIR.glob("*.jpg"))
    for path in files:
        with Image.open(path) as im:
            rgba = remove(im.convert("RGBA"), session=session)
        white = Image.new("RGBA", rgba.size, (255, 255, 255, 255))
        composed = Image.alpha_composite(white, rgba).convert("RGB")

        full = fit(composed, 1800)
        full.save(path, "JPEG", quality=88, optimize=True)

        thumb = fit(composed, 640)
        thumb.save(THUMB_DIR / path.name, "JPEG", quality=80, optimize=True)
        print(f"OK {path.name}")



if __name__ == "__main__":
    main()
