"""Restore full-room setup photos without cutouts; keep product shots whitened."""
from __future__ import annotations

from pathlib import Path

from PIL import Image
from pillow_heif import register_heif_opener

register_heif_opener()

SRC = Path(r"H:\My Drive\sivajyothi_balloon_artistry_gallery\Images")
ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "media" / "images"
THUMB = ROOT / "public" / "media" / "thumbs"

# Keep these as white-background product shots
PRODUCT_IDS = {
    "img-6641",
    "img-8024",
    "img-7980",
    "img-7658",
    "img-7445",
    "img-7811",
    "img-7057",
    "img-7469",
    "img-3707",
    "a76ef204-fed3-4617-891b-184ce3e2e9d1",
}


def slugify(name: str) -> str:
    keep = []
    for ch in name.lower():
        if ch.isalnum():
            keep.append(ch)
        elif ch in {" ", "-", "_", "."}:
            keep.append("-")
    slug = "".join(keep).strip("-")
    while "--" in slug:
        slug = slug.replace("--", "-")
    return slug


def fit_save(im: Image.Image, dest: Path, max_edge: int, quality: int) -> None:
    rgb = im.convert("RGB")
    w, h = rgb.size
    scale = min(1.0, max_edge / max(w, h))
    if scale < 1:
        rgb = rgb.resize((int(w * scale), int(h * scale)), Image.Resampling.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    rgb.save(dest, "JPEG", quality=quality, optimize=True)


def main() -> None:
    for path in sorted(SRC.iterdir()):
        if not path.is_file():
            continue
        if path.suffix.lower() not in {".jpg", ".jpeg", ".png", ".heic"}:
            continue
        if path.name.lower().startswith("copy of "):
            continue
        stem = slugify(path.stem.replace("_Original", "").replace("Original", ""))
        if stem in PRODUCT_IDS:
            continue
        with Image.open(path) as im:
            fit_save(im, OUT / f"{stem}.jpg", 1800, 88)
            fit_save(im, THUMB / f"{stem}.jpg", 640, 80)
        print(f"restored {stem}")


if __name__ == "__main__":
    main()
