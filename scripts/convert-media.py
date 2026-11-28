"""Convert gallery media into web-ready assets under public/media."""
from __future__ import annotations

import json
import shutil
import subprocess
import sys
from pathlib import Path

from PIL import Image
from pillow_heif import register_heif_opener

register_heif_opener()

SRC = Path(r"H:\My Drive\sivajyothi_balloon_artistry_gallery")
ROOT = Path(__file__).resolve().parents[1]
OUT_IMG = ROOT / "public" / "media" / "images"
OUT_VID = ROOT / "public" / "media" / "videos"
OUT_THUMB = ROOT / "public" / "media" / "thumbs"
MANIFEST = ROOT / "src" / "data" / "mediaManifest.json"

OUT_IMG.mkdir(parents=True, exist_ok=True)
OUT_VID.mkdir(parents=True, exist_ok=True)
OUT_THUMB.mkdir(parents=True, exist_ok=True)

MAX_IMAGE_EDGE = 1800
JPEG_QUALITY = 82
# Prefer smaller videos for the site; skip giant originals unless converted.
MAX_COPY_BYTES = 25 * 1024 * 1024


def find_ffmpeg() -> str | None:
    for candidate in [
        ROOT / "tools" / "ffmpeg" / "bin" / "ffmpeg.exe",
        *[p for p in (ROOT / "tools" / "ffmpeg").rglob("ffmpeg.exe")],
    ]:
        if candidate.exists():
            return str(candidate)
    which = shutil.which("ffmpeg")
    return which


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
    return slug or "media"


def convert_image(path: Path) -> dict | None:
    stem = slugify(path.stem.replace("_Original", "").replace("Original", ""))
    out = OUT_IMG / f"{stem}.jpg"
    thumb = OUT_THUMB / f"{stem}.jpg"
    try:
        with Image.open(path) as im:
            im = im.convert("RGB")
            w, h = im.size
            scale = min(1.0, MAX_IMAGE_EDGE / max(w, h))
            if scale < 1:
                im = im.resize((int(w * scale), int(h * scale)), Image.Resampling.LANCZOS)
            im.save(out, "JPEG", quality=JPEG_QUALITY, optimize=True)
            tw, th = im.size
            tscale = min(1.0, 640 / max(tw, th))
            tim = im.resize((int(tw * tscale), int(th * tscale)), Image.Resampling.LANCZOS)
            tim.save(thumb, "JPEG", quality=75, optimize=True)
        return {
            "id": stem,
            "type": "image",
            "src": f"/media/images/{out.name}",
            "thumb": f"/media/thumbs/{thumb.name}",
            "title": path.stem.replace("_Original", "").replace("-", " ").strip(),
            "sourceName": path.name,
        }
    except Exception as exc:  # noqa: BLE001
        print(f"IMAGE FAIL {path.name}: {exc}", file=sys.stderr)
        return None


def convert_video(path: Path, ffmpeg: str | None) -> dict | None:
    stem = slugify(path.stem)
    out = OUT_VID / f"{stem}.mp4"
    ext = path.suffix.lower()

    if ext == ".mp4" and path.stat().st_size <= MAX_COPY_BYTES:
        shutil.copy2(path, out)
    elif ffmpeg:
        # Cap runtime assets: 720p, reasonable bitrate, first 45s for very large files.
        duration_limit = []
        if path.stat().st_size > 40 * 1024 * 1024:
            duration_limit = ["-t", "45"]
        cmd = [
            ffmpeg,
            "-y",
            "-i",
            str(path),
            *duration_limit,
            "-vf",
            "scale='min(1280,iw)':-2",
            "-c:v",
            "libx264",
            "-preset",
            "veryfast",
            "-crf",
            "28",
            "-c:a",
            "aac",
            "-b:a",
            "96k",
            "-movflags",
            "+faststart",
            str(out),
        ]
        try:
            subprocess.run(cmd, check=True, capture_output=True)
        except Exception as exc:  # noqa: BLE001
            print(f"VIDEO FAIL {path.name}: {exc}", file=sys.stderr)
            return None
    elif ext == ".mp4":
        # Still copy larger mp4s if no ffmpeg; browsers can stream them.
        shutil.copy2(path, out)
    else:
        print(f"VIDEO SKIP (no ffmpeg) {path.name}", file=sys.stderr)
        return None

    if not out.exists():
        return None

    return {
        "id": stem,
        "type": "video",
        "src": f"/media/videos/{out.name}",
        "title": path.stem.replace("-", " ").replace("_", " ").strip(),
        "sourceName": path.name,
        "bytes": out.stat().st_size,
    }


def main() -> None:
    ffmpeg = find_ffmpeg()
    print(f"ffmpeg: {ffmpeg or 'NOT FOUND'}")

    images: list[dict] = []
    videos: list[dict] = []

    seen = set()
    for path in sorted((SRC / "Images").iterdir()):
        if not path.is_file():
            continue
        if path.suffix.lower() not in {".jpg", ".jpeg", ".png", ".heic", ".webp"}:
            continue
        key = path.name.lower().replace("copy of ", "")
        if key in seen:
            continue
        seen.add(key)
        item = convert_image(path)
        if item:
            images.append(item)
            print(f"OK image {item['src']}")

    for path in sorted((SRC / "Videos").iterdir()):
        if not path.is_file():
            continue
        if path.suffix.lower() not in {".mp4", ".mov", ".m4v"}:
            continue
        # skip obvious duplicates
        if "(1)" in path.name:
            continue
        item = convert_video(path, ffmpeg)
        if item:
            videos.append(item)
            print(f"OK video {item['src']} ({item['bytes']} bytes)")

    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST.write_text(
        json.dumps({"images": images, "videos": videos}, indent=2),
        encoding="utf-8",
    )
    print(f"Wrote {MANIFEST} with {len(images)} images and {len(videos)} videos")


if __name__ == "__main__":
    main()
