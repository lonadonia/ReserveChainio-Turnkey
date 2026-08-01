"""Create responsive WebP/AVIF delivery variants for generated ReserveChain imagery."""

from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parents[1]
PUBLIC_ROOT = ROOT / "public" / "images" / "generated"

VARIANTS = {
    "wide": (1600, 900),
    "card": (1000, 1250),
    "square": (1000, 1000),
    "mobile": (900, 1200),
}

# Keep the meaningful material or interface in frame while producing alternate crops.
ANCHORS = {
    "reservechain-home-industrial-rwa-hero": (0.64, 0.50),
    "ecosystem-multi-asset-hero": (0.72, 0.54),
    "institutional-metals-globe-hero": (0.72, 0.52),
    "document-governance-hero": (0.70, 0.52),
    "platform-emblem-hero": (0.70, 0.52),
    "vault-custody-hero": (0.72, 0.52),
    "platform-dashboard-hero": (0.72, 0.52),
    "copper-powder-product-hero": (0.72, 0.54),
    "nickel-wire-product-hero": (0.72, 0.54),
    "copper-powder-macro-illustrative": (0.62, 0.52),
    "nickel-wire-lab-measurement-illustrative": (0.64, 0.52),
    "asset-verification-chain-of-evidence-illustrative": (0.66, 0.52),
    "physical-redemption-logistics-workflow-illustrative": (0.62, 0.52),
    "enterprise-rwa-infrastructure-illustrative": (0.62, 0.52),
    "asset-owner-onboarding-inspection-illustrative": (0.60, 0.52),
    "industrial-buyer-material-review-illustrative": (0.58, 0.52),
    "technology-licensing-white-label-illustrative": (0.60, 0.52),
    "security-access-control-illustrative": (0.70, 0.50),
    "eligibility-review-workflow-illustrative": (0.69, 0.54),
    "jurisdiction-policy-gates-illustrative": (0.70, 0.50),
    "anti-fraud-channel-verification-illustrative": (0.68, 0.52),
    "copper-industrial-applications-illustrative": (0.67, 0.54),
    "nickel-industrial-applications-illustrative": (0.68, 0.52),
}


def normalized(image: Image.Image) -> Image.Image:
    image = ImageOps.exif_transpose(image)
    if image.mode not in {"RGB", "RGBA"}:
        image = image.convert("RGB")
    return image


def write_variant(source: Path, variant_name: str, size: tuple[int, int]) -> None:
    base = source.with_name(f"{source.stem}-{variant_name}")
    webp_path = base.with_suffix(".webp")
    avif_path = base.with_suffix(".avif")
    if webp_path.exists() and avif_path.exists():
        return
    with Image.open(source) as opened:
        image = normalized(opened)
        anchor = ANCHORS.get(source.stem, (0.5, 0.5))
        crop = ImageOps.fit(
            image,
            size,
            method=Image.Resampling.LANCZOS,
            centering=anchor,
        )
        if not webp_path.exists():
            crop.save(
                webp_path,
                "WEBP",
                quality=84,
                method=6,
                exact=True,
            )
        if not avif_path.exists():
            crop.save(
                avif_path,
                "AVIF",
                quality=66,
                speed=6,
            )


def write_original_delivery(source: Path) -> None:
    base = source.with_name(f"{source.stem}-original")
    webp_path = base.with_suffix(".webp")
    avif_path = base.with_suffix(".avif")
    if webp_path.exists() and avif_path.exists():
        return
    with Image.open(source) as opened:
        image = normalized(opened)
        if image.width > 1920:
            scale = 1920 / image.width
            image = image.resize(
                (1920, round(image.height * scale)),
                Image.Resampling.LANCZOS,
            )
        if not webp_path.exists():
            image.save(
                webp_path,
                "WEBP",
                quality=86,
                method=6,
                exact=True,
            )
        if not avif_path.exists():
            image.save(
                avif_path,
                "AVIF",
                quality=68,
                speed=6,
            )


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "category",
        nargs="?",
        help="Optional generated-image subdirectory such as home, platform, or future-assets.",
    )
    args = parser.parse_args()
    search_root = PUBLIC_ROOT / args.category if args.category else PUBLIC_ROOT
    sources = sorted(search_root.rglob("*.png"))
    if not sources:
        raise SystemExit(f"No generated PNG sources found under {PUBLIC_ROOT}")

    for source in sources:
        write_original_delivery(source)
        for variant_name, size in VARIANTS.items():
            write_variant(source, variant_name, size)
        print(source.relative_to(ROOT))

    print(f"Processed {len(sources)} source images.")


if __name__ == "__main__":
    main()
