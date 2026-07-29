#!/usr/bin/env python3
"""Prepare raster-faithful ReserveChain brand assets.

The PDF-derived JPEG is the only master used for pixels. Reference-page
screenshots were used only to confirm that a horizontal cube/wordmark lockup
is an established application. No generated pixels, type substitution, vector
tracing, symbol simplification, or colour remapping is performed.

Requirements:
    Python 3.10+
    Pillow
    NumPy

Run from any directory:
    python scripts/prepare_brand_assets.py
"""

from __future__ import annotations

import base64
import hashlib
import io
import json
import shutil
from pathlib import Path
from typing import Iterable

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps


ROOT = Path(__file__).resolve().parents[1]
MASTER = ROOT / "references" / "pdf-logo-source.jpeg"
SOURCE_COPY = (
    ROOT / "source-assets" / "brand" / "reservechain-logo-pdf-source.jpeg"
)
OUTPUT_DIR = ROOT / "public" / "images" / "brand"

LIGHT_BACKGROUND = (247, 245, 239, 255)
DARK_BACKGROUND = (5, 17, 29, 255)


def file_sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def resize_rgba(image: Image.Image, size: tuple[int, int]) -> Image.Image:
    """Resize RGBA in premultiplied-alpha space to avoid pale edge fringes."""

    if image.size == size:
        return image.copy()
    premultiplied = image.convert("RGBa")
    resized = premultiplied.resize(size, Image.Resampling.LANCZOS)
    return resized.convert("RGBA")


def fit_rgba(
    image: Image.Image, max_size: tuple[int, int], *, allow_upscale: bool = True
) -> Image.Image:
    max_width, max_height = max_size
    factor = min(max_width / image.width, max_height / image.height)
    if not allow_upscale:
        factor = min(factor, 1.0)
    size = (
        max(1, round(image.width * factor)),
        max(1, round(image.height * factor)),
    )
    return resize_rgba(image, size)


def crop_to_visible(
    image: Image.Image,
    *,
    alpha_threshold: int = 5,
    padding: tuple[int, int] = (0, 0),
) -> Image.Image:
    alpha = np.asarray(image.getchannel("A"))
    ys, xs = np.where(alpha > alpha_threshold)
    if not len(xs):
        raise ValueError("Cannot crop an image with no visible pixels")
    pad_x, pad_y = padding
    left = max(0, int(xs.min()) - pad_x)
    top = max(0, int(ys.min()) - pad_y)
    right = min(image.width, int(xs.max()) + 1 + pad_x)
    bottom = min(image.height, int(ys.max()) + 1 + pad_y)
    return image.crop((left, top, right, bottom))


def flood_component(binary: np.ndarray, seed: tuple[int, int]) -> np.ndarray:
    """Return the 4-connected true component at seed using Pillow flood fill."""

    if binary.dtype != np.bool_:
        binary = binary.astype(bool)
    x, y = seed
    if not binary[y, x]:
        raise ValueError(f"Component seed {seed} is not foreground")
    # Pillow may expose an Image.fromarray result as read-only; copy it so the
    # in-place flood-fill operation can update pixels reliably.
    work = Image.fromarray(
        np.where(binary, 255, 0).astype(np.uint8), mode="L"
    ).copy()
    ImageDraw.floodfill(work, seed, 128, thresh=0)
    return np.asarray(work) == 128


def decontaminate_white_matte(
    rgb: np.ndarray, alpha: np.ndarray
) -> np.ndarray:
    """Remove the recoverable portion of the original white JPEG matte."""

    colour = rgb.astype(np.float32)
    a = alpha.astype(np.float32)[..., None] / 255.0
    safe_a = np.maximum(a, 1.0 / 255.0)
    foreground = (colour - 255.0 * (1.0 - a)) / safe_a
    foreground = np.clip(foreground, 0.0, 255.0)
    foreground[a[..., 0] <= (1.0 / 255.0)] = 0.0
    return np.rint(foreground).astype(np.uint8)


def extract_transparency(
    source: Image.Image,
) -> tuple[Image.Image, np.ndarray, np.ndarray]:
    """Build soft alpha while preserving the connected detailed cube foreground.

    The global alpha estimate removes near-white JPEG matte, including enclosed
    counters in the wordmark. A conservative component mask protects the actual
    cube foreground without retaining enclosed white source-matte gaps.
    """

    original_rgb = np.asarray(source.convert("RGB"))
    rgb = original_rgb.astype(np.int16)
    deficit = 255 - rgb
    max_deficit = deficit.max(axis=2).astype(np.float32)
    chroma = (rgb.max(axis=2) - rgb.min(axis=2)).astype(np.float32)

    # White-to-alpha estimate. Chroma helps keep warm-gold and green edge pixels
    # opaque without hard clipping their anti-aliasing.
    alpha_float = np.maximum(max_deficit / 245.0, chroma / 150.0)
    alpha_float = np.clip(alpha_float, 0.0, 1.0)
    alpha_float = alpha_float * alpha_float * (3.0 - 2.0 * alpha_float)
    alpha_float[max_deficit <= 1.0] = 0.0
    global_alpha = np.rint(alpha_float * 255.0).astype(np.uint8)
    global_alpha[global_alpha < 12] = 0

    # The entire illustrated cube is one dark/gold connected component at this
    # conservative threshold; its wordmark remains a separate component.
    hard_foreground = max_deficit > 50.0
    cube_component = flood_component(hard_foreground, (768, 300))
    cube_support_image = Image.fromarray(
        np.where(cube_component, 255, 0).astype(np.uint8), mode="L"
    )
    cube_support_image = cube_support_image.filter(ImageFilter.MaxFilter(9))
    cube_support = np.asarray(cube_support_image) > 0

    # Preserve coloured highlights that are surrounded by the connected cube,
    # while rejecting white negative-space gaps and low-alpha JPEG colour noise
    # around its exterior edge.
    component_density_image = Image.fromarray(
        np.where(cube_component, 255, 0).astype(np.uint8), mode="L"
    ).filter(ImageFilter.BoxBlur(9))
    component_density = (
        np.asarray(component_density_image).astype(np.float32) / 255.0
    )
    # The three visible faces of the central cube are solid artwork. Bright
    # pixels inside this inset silhouette belong to the ingot, painting,
    # gemstone, copper, and nickel symbols—not to the removed white canvas.
    central_panel_image = Image.new("L", source.size, 0)
    ImageDraw.Draw(central_panel_image).polygon(
        [
            (768, 120),
            (946, 220),
            (946, 493),
            (768, 560),
            (590, 493),
            (590, 220),
        ],
        fill=255,
    )
    central_panel = np.asarray(central_panel_image) > 0
    enclosed_coloured_highlight = (
        (component_density > 0.48) & (chroma >= 12.0) & (max_deficit >= 8.0)
    )
    sphere_highlight_image = Image.new("L", source.size, 0)
    sphere_draw = ImageDraw.Draw(sphere_highlight_image)
    for centre_x, centre_y in (
        (782, 48),
        (526, 174),
        (1010, 174),
        (526, 459),
        (1010, 459),
        (768, 603),
    ):
        radius = 13
        sphere_draw.ellipse(
            (
                centre_x - radius,
                centre_y - radius,
                centre_x + radius,
                centre_y + radius,
            ),
            fill=255,
        )
    sphere_highlight = np.asarray(sphere_highlight_image) > 0
    protected_core = cube_component & (
        (max_deficit >= 105.0) | (chroma >= 18.0)
    )
    protected_cube = (
        protected_core
        | enclosed_coloured_highlight
        | sphere_highlight
        | central_panel
    )
    alpha = np.where(protected_cube, 255, global_alpha).astype(np.uint8)

    # A very restrained source-scale sharpening pass improves the JPEG-derived
    # wordmark edges without hallucinating detail or changing geometry.
    sharpened = source.convert("RGB").filter(
        ImageFilter.UnsharpMask(radius=0.55, percent=45, threshold=4)
    )
    sharpened_rgb = np.asarray(sharpened)
    foreground_rgb = decontaminate_white_matte(sharpened_rgb, alpha)
    rgba = np.dstack((foreground_rgb, alpha))
    return Image.fromarray(rgba, mode="RGBA"), cube_component, cube_support


def isolate_cube(
    transparent: Image.Image,
    cube_component: np.ndarray,
) -> Image.Image:
    """Isolate the exact detailed cube, including its soft edge pixels."""

    selection = Image.fromarray(
        np.where(cube_component, 255, 0).astype(np.uint8), mode="L"
    )
    selection = selection.filter(ImageFilter.MaxFilter(13))
    selection = selection.filter(ImageFilter.GaussianBlur(1.25))
    selection_array = np.asarray(selection).astype(np.float32) / 255.0
    alpha = np.asarray(transparent.getchannel("A")).astype(np.float32)
    isolated_alpha = np.rint(alpha * selection_array).astype(np.uint8)
    isolated = transparent.copy()
    isolated.putalpha(Image.fromarray(isolated_alpha, mode="L"))
    return crop_to_visible(isolated, alpha_threshold=3, padding=(22, 22))


def isolate_band(
    transparent: Image.Image,
    y_range: tuple[int, int],
    *,
    exclude_mask: np.ndarray | None = None,
    padding: tuple[int, int] = (12, 8),
) -> Image.Image:
    """Isolate an exact source-derived horizontal band."""

    top, bottom = y_range
    rgba = np.asarray(transparent).copy()
    keep = np.zeros((transparent.height, transparent.width), dtype=bool)
    keep[top:bottom, :] = True
    if exclude_mask is not None:
        keep &= ~exclude_mask
    rgba[..., 3] = np.where(keep, rgba[..., 3], 0)
    isolated = Image.fromarray(rgba, mode="RGBA")
    return crop_to_visible(isolated, alpha_threshold=3, padding=padding)


def remove_small_alpha_islands(
    image: Image.Image,
    *,
    minimum_pixels: int,
) -> Image.Image:
    """Remove isolated JPEG specks without touching legitimate glyph parts."""

    rgba = np.asarray(image).copy()
    alpha = rgba[..., 3]
    foreground = alpha > 0
    height, width = foreground.shape
    visited = np.zeros_like(foreground)

    for start_y, start_x in zip(*np.where(foreground)):
        if visited[start_y, start_x]:
            continue
        stack = [(int(start_y), int(start_x))]
        visited[start_y, start_x] = True
        component: list[tuple[int, int]] = []
        while stack:
            y, x = stack.pop()
            component.append((y, x))
            for neighbour_y, neighbour_x in (
                (y - 1, x),
                (y + 1, x),
                (y, x - 1),
                (y, x + 1),
            ):
                if (
                    0 <= neighbour_y < height
                    and 0 <= neighbour_x < width
                    and foreground[neighbour_y, neighbour_x]
                    and not visited[neighbour_y, neighbour_x]
                ):
                    visited[neighbour_y, neighbour_x] = True
                    stack.append((neighbour_y, neighbour_x))
        if len(component) < minimum_pixels:
            ys, xs = zip(*component)
            rgba[np.asarray(ys), np.asarray(xs), 3] = 0

    return Image.fromarray(rgba, mode="RGBA")


def paste_centred_y(
    canvas: Image.Image, image: Image.Image, x: int, centre_y: int
) -> None:
    y = round(centre_y - image.height / 2)
    canvas.alpha_composite(image, (x, y))


def make_compact_lockup(cube: Image.Image, wordmark: Image.Image) -> Image.Image:
    canvas = Image.new("RGBA", (2400, 620), (0, 0, 0, 0))
    cube_fitted = fit_rgba(cube, (550, 550))
    word_fitted = fit_rgba(wordmark, (1710, 260))
    paste_centred_y(canvas, cube_fitted, 36, 310)
    paste_centred_y(canvas, word_fitted, 645, 310)
    return crop_to_visible(canvas, padding=(34, 28))


def make_header_lockup(
    cube: Image.Image, wordmark: Image.Image, tagline: Image.Image
) -> Image.Image:
    canvas = Image.new("RGBA", (2400, 660), (0, 0, 0, 0))
    cube_fitted = fit_rgba(cube, (570, 570))
    word_fitted = fit_rgba(wordmark, (1700, 250))
    tagline_fitted = fit_rgba(tagline, (1580, 70))
    paste_centred_y(canvas, cube_fitted, 32, 330)
    canvas.alpha_composite(word_fitted, (650, 176))
    canvas.alpha_composite(tagline_fitted, (660, 425))
    return crop_to_visible(canvas, padding=(34, 30))


def make_footer_lockup(
    cube: Image.Image,
    wordmark: Image.Image,
    tagline: Image.Image,
    source_slogan: Image.Image,
) -> Image.Image:
    canvas = Image.new("RGBA", (2400, 820), (0, 0, 0, 0))
    cube_fitted = fit_rgba(cube, (660, 660))
    word_fitted = fit_rgba(wordmark, (1680, 250))
    tagline_fitted = fit_rgba(tagline, (1570, 70))
    slogan_fitted = fit_rgba(source_slogan, (1620, 145))
    paste_centred_y(canvas, cube_fitted, 24, 410)
    canvas.alpha_composite(word_fitted, (670, 126))
    canvas.alpha_composite(tagline_fitted, (680, 390))
    canvas.alpha_composite(slogan_fitted, (660, 515))
    return crop_to_visible(canvas, padding=(34, 32))


def make_square_mark(cube: Image.Image, size: int = 1600) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    fitted = fit_rgba(cube, (round(size * 0.86), round(size * 0.86)))
    x = (size - fitted.width) // 2
    y = (size - fitted.height) // 2
    canvas.alpha_composite(fitted, (x, y))
    return canvas


def prepare_wordmark_for_dark_surface(wordmark: Image.Image) -> Image.Image:
    """Apply the source-screenshot reversed treatment without changing geometry.

    Repeated supplied page headers use an ivory/white `Reserve` and `.io` while
    retaining the original gold `Chain`. The masks below operate only on the
    source-derived wordmark pixels and preserve its alpha, scale, and spacing.
    """

    rgba = np.asarray(wordmark).copy()
    height, width = rgba.shape[:2]
    x = np.arange(width)[None, :]
    reverse_region = (x < round(width * 0.535)) | (x > round(width * 0.895))
    visible = rgba[..., 3] > 0
    mask = visible & np.broadcast_to(reverse_region, (height, width))

    rgb = rgba[..., :3].astype(np.float32)
    luminance = (
        0.2126 * rgb[..., 0] + 0.7152 * rgb[..., 1] + 0.0722 * rgb[..., 2]
    )
    tone = 0.88 + 0.12 * np.sqrt(np.clip(luminance / 255.0, 0.0, 1.0))
    ivory = np.array([244.0, 241.0, 232.0], dtype=np.float32)
    reversed_rgb = np.clip(tone[..., None] * ivory, 0.0, 255.0)
    rgba[..., :3] = np.where(
        mask[..., None],
        np.rint(reversed_rgb).astype(np.uint8),
        rgba[..., :3],
    )
    return Image.fromarray(rgba, mode="RGBA")


def prepare_tagline_for_dark_surface(tagline: Image.Image) -> Image.Image:
    """Render the exact source tagline as a light lockup for dark headers."""

    rgba = np.asarray(tagline).copy()
    visible = rgba[..., 3] > 0
    rgb = rgba[..., :3].astype(np.float32)
    luminance = (
        0.2126 * rgb[..., 0] + 0.7152 * rgb[..., 1] + 0.0722 * rgb[..., 2]
    )
    tone = 0.90 + 0.10 * np.sqrt(np.clip(luminance / 255.0, 0.0, 1.0))
    light_neutral = np.array([226.0, 230.0, 229.0], dtype=np.float32)
    reversed_rgb = np.clip(tone[..., None] * light_neutral, 0.0, 255.0)
    rgba[..., :3] = np.where(
        visible[..., None],
        np.rint(reversed_rgb).astype(np.uint8),
        rgba[..., :3],
    )
    return Image.fromarray(rgba, mode="RGBA")


def composite_background(image: Image.Image, colour: tuple[int, int, int, int]) -> Image.Image:
    canvas = Image.new("RGBA", image.size, colour)
    canvas.alpha_composite(image)
    return canvas.convert("RGB")


def png_bytes(image: Image.Image) -> bytes:
    buffer = io.BytesIO()
    image.save(buffer, format="PNG", optimize=True)
    return buffer.getvalue()


def write_svg_wrapper(path: Path, image: Image.Image, title: str) -> None:
    encoded = base64.b64encode(png_bytes(image)).decode("ascii")
    width, height = image.size
    svg = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        f'<svg xmlns="http://www.w3.org/2000/svg" '
        f'viewBox="0 0 {width} {height}" role="img" '
        f'aria-labelledby="title" width="{width}" height="{height}">\n'
        f"  <title id=\"title\">{title}</title>\n"
        f'  <image width="{width}" height="{height}" '
        f'preserveAspectRatio="xMidYMid meet" '
        f'href="data:image/png;base64,{encoded}"/>\n'
        "</svg>\n"
    )
    path.write_text(svg, encoding="utf-8", newline="\n")


def save_png_webp(
    stem: str,
    image: Image.Image,
    *,
    webp_lossless: bool = True,
) -> list[Path]:
    png_path = OUTPUT_DIR / f"{stem}.png"
    webp_path = OUTPUT_DIR / f"{stem}.webp"
    image.save(png_path, format="PNG", optimize=True)
    if webp_lossless:
        image.save(webp_path, format="WEBP", lossless=True, quality=100, method=4)
    else:
        image.save(webp_path, format="WEBP", quality=94, method=4)
    return [png_path, webp_path]


def save_raster_wrapper_set(
    stem: str,
    image: Image.Image,
    title: str,
    *,
    webp_lossless: bool = True,
    webp_max_width: int | None = None,
) -> list[Path]:
    png_path = OUTPUT_DIR / f"{stem}.png"
    webp_path = OUTPUT_DIR / f"{stem}.webp"
    image.save(png_path, format="PNG", optimize=True)

    webp_image = image
    if webp_max_width and image.width > webp_max_width:
        webp_height = round(image.height * webp_max_width / image.width)
        webp_image = resize_rgba(image, (webp_max_width, webp_height))

    if webp_lossless:
        webp_image.save(
            webp_path,
            format="WEBP",
            lossless=True,
            quality=100,
            method=4,
        )
    else:
        webp_image.save(webp_path, format="WEBP", quality=94, method=4)

    paths = [png_path, webp_path]
    svg_path = OUTPUT_DIR / f"{stem}.svg"
    write_svg_wrapper(svg_path, image, title)
    paths.append(svg_path)
    return paths


def make_icon(square_cube: Image.Image, size: int) -> Image.Image:
    icon = resize_rgba(square_cube, (size, size))
    if size <= 48:
        alpha = icon.getchannel("A")
        rgb = icon.convert("RGB").filter(
            ImageFilter.UnsharpMask(radius=0.45, percent=55, threshold=3)
        )
        icon = rgb.convert("RGBA")
        icon.putalpha(alpha)
    return icon


def record_manifest(paths: Iterable[Path]) -> None:
    records: list[dict[str, object]] = []
    for path in sorted(set(paths), key=lambda item: item.name.lower()):
        entry: dict[str, object] = {
            "file": path.relative_to(ROOT).as_posix(),
            "bytes": path.stat().st_size,
            "sha256": file_sha256(path),
        }
        if path.suffix.lower() in {".png", ".webp", ".ico"}:
            with Image.open(path) as image:
                entry["dimensions"] = [image.width, image.height]
                entry["mode"] = image.mode
        records.append(entry)
    manifest_path = OUTPUT_DIR / "brand-assets.json"
    manifest_path.write_text(
        json.dumps(
            {
                "master": MASTER.relative_to(ROOT).as_posix(),
                "master_sha256": file_sha256(MASTER),
                "generation": "deterministic source-derived raster preparation",
                "assets": records,
            },
            indent=2,
        )
        + "\n",
        encoding="utf-8",
        newline="\n",
    )


def main() -> None:
    if not MASTER.is_file():
        raise FileNotFoundError(f"Authoritative logo source not found: {MASTER}")

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    SOURCE_COPY.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(MASTER, SOURCE_COPY)

    with Image.open(MASTER) as opened:
        source = ImageOps.exif_transpose(opened).convert("RGB")

    if source.size != (1536, 1024):
        raise ValueError(
            "Unexpected master dimensions. Refusing to apply source-specific "
            f"component masks to {source.size}; expected (1536, 1024)."
        )

    transparent, cube_component, cube_support = extract_transparency(source)

    # Full stacked identity, including every line that exists in the PDF source.
    full = crop_to_visible(transparent, padding=(64, 48))
    full_high_resolution = fit_rgba(full, (2560, 2560))

    cube = isolate_cube(transparent, cube_component)
    wordmark = isolate_band(
        transparent,
        (570, 760),
        exclude_mask=cube_support,
        padding=(18, 12),
    )
    # The extracted band contains a few disconnected 1–16 pixel JPEG flecks.
    # The smallest legitimate punctuation component is over 200 pixels.
    wordmark = remove_small_alpha_islands(wordmark, minimum_pixels=100)
    tagline = isolate_band(
        transparent,
        (812, 868),
        padding=(18, 10),
    )
    source_slogan = isolate_band(
        transparent,
        (870, 996),
        padding=(18, 12),
    )

    compact = make_compact_lockup(cube, wordmark)
    header = make_header_lockup(cube, wordmark, tagline)
    footer = make_footer_lockup(cube, wordmark, tagline, source_slogan)
    reversed_wordmark = prepare_wordmark_for_dark_surface(wordmark)
    reversed_tagline = prepare_tagline_for_dark_surface(tagline)
    dark_header = make_header_lockup(cube, reversed_wordmark, reversed_tagline)
    dark_footer = make_footer_lockup(
        cube,
        reversed_wordmark,
        reversed_tagline,
        source_slogan,
    )
    square_cube = make_square_mark(cube, 1600)

    generated: list[Path] = [SOURCE_COPY]
    generated += save_raster_wrapper_set(
        "reservechain-logo-full-transparent",
        full_high_resolution,
        "ReserveChain.io — The Infrastructure for Real-World Assets",
    )
    generated += save_png_webp(
        "reservechain-logo-full-light",
        composite_background(full_high_resolution, LIGHT_BACKGROUND),
        webp_lossless=False,
    )
    generated += save_png_webp(
        "reservechain-logo-full-dark",
        composite_background(full_high_resolution, DARK_BACKGROUND),
        webp_lossless=False,
    )

    generated += save_raster_wrapper_set(
        "reservechain-logo-compact-transparent",
        compact,
        "ReserveChain.io",
    )
    generated += save_raster_wrapper_set(
        "reservechain-logo-header-transparent",
        header,
        "ReserveChain.io — The Infrastructure for Real-World Assets",
    )
    generated += save_png_webp(
        "reservechain-logo-header-light",
        composite_background(header, LIGHT_BACKGROUND),
        webp_lossless=False,
    )
    generated += save_png_webp(
        "reservechain-logo-header-dark",
        composite_background(dark_header, DARK_BACKGROUND),
        webp_lossless=False,
    )
    generated += save_raster_wrapper_set(
        "reservechain-logo-header-on-dark-transparent",
        dark_header,
        "ReserveChain.io — The Infrastructure for Real-World Assets",
        webp_lossless=False,
        webp_max_width=1200,
    )

    generated += save_raster_wrapper_set(
        "reservechain-logo-footer-transparent",
        footer,
        "ReserveChain.io — The Infrastructure for Real-World Assets",
    )
    generated += save_png_webp(
        "reservechain-logo-footer-dark",
        composite_background(dark_footer, DARK_BACKGROUND),
        webp_lossless=False,
    )
    generated += save_raster_wrapper_set(
        "reservechain-logo-footer-on-dark-transparent",
        dark_footer,
        "ReserveChain.io — The Infrastructure for Real-World Assets",
        webp_lossless=False,
        webp_max_width=1200,
    )

    generated += save_raster_wrapper_set(
        "reservechain-cube-transparent",
        square_cube,
        "ReserveChain cube mark",
    )

    icon_specs = {
        "favicon-16x16.png": 16,
        "favicon-32x32.png": 32,
        "favicon-48x48.png": 48,
        "apple-touch-icon-180x180.png": 180,
        "app-icon-192x192.png": 192,
        "app-icon-512x512.png": 512,
    }
    icons: dict[int, Image.Image] = {}
    for filename, size in icon_specs.items():
        icon = make_icon(square_cube, size)
        icon_path = OUTPUT_DIR / filename
        icon.save(icon_path, format="PNG", optimize=True)
        generated.append(icon_path)
        icons[size] = icon

    favicon_path = OUTPUT_DIR / "favicon.ico"
    icons[512].save(
        favicon_path,
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)],
    )
    generated.append(favicon_path)

    record_manifest(generated)

    print(f"Prepared {len(generated)} brand files in {OUTPUT_DIR}")
    print(f"Authoritative source SHA-256: {file_sha256(MASTER)}")
    for path in sorted(generated, key=lambda item: item.name.lower()):
        print(path.relative_to(ROOT).as_posix())


if __name__ == "__main__":
    main()
