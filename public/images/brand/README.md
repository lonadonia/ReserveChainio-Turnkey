# ReserveChain brand assets

## Provenance

All pixels in this directory are derived from
`references/pdf-logo-source.jpeg`, the logo raster extracted from the supplied
ReserveChain PDF. The unchanged source is retained at
`source-assets/brand/reservechain-logo-pdf-source.jpeg`.

The supplied website-page screenshots were used only to cross-check the
recognizable cube, `ReserveChain.io` wordmark, navy/gold relationship, and the
established horizontal header/footer arrangement. No screenshot pixels were
used in these deliverables.

The preparation is deterministic and reproducible:

```powershell
python scripts/prepare_brand_assets.py
```

The script requires Pillow and NumPy. It copies the master, removes the
near-white JPEG background with a soft alpha edge, performs restrained
source-scale sharpening, isolates the original detailed cube, and exports the
approved source-derived arrangements. It does not use image generation, redraw
the cube, replace the lettering, invent symbols, recolour the identity, expose
fonts, or trace the raster into altered vector geometry.

## Output guide

| Asset | Intended use |
| --- | --- |
| `reservechain-logo-full-transparent.{png,webp,svg}` | High-resolution complete stacked PDF-source lockup on transparency |
| `reservechain-logo-full-light.{png,webp}` | Complete lockup on a warm institutional light surface |
| `reservechain-logo-full-dark.{png,webp}` | Complete lockup on deep navy, without changing source colours |
| `reservechain-logo-compact-transparent.{png,webp,svg}` | Source-derived cube and wordmark in a compact horizontal lockup |
| `reservechain-logo-header-transparent.{png,webp,svg}` | Horizontal cube, wordmark, and exact source tagline |
| `reservechain-logo-header-{light,dark}.{png,webp}` | Header lockup on controlled light/dark surfaces; the dark version uses the supplied screenshot’s ivory/gold contrast treatment |
| `reservechain-logo-header-on-dark-transparent.{png,webp,svg}` | Ivory/gold header treatment on true transparency for dark website surfaces; WebP is delivery-sized |
| `reservechain-logo-footer-transparent.{png,webp,svg}` | Horizontal footer lockup retaining the exact source tagline and source slogan row |
| `reservechain-logo-footer-dark.{png,webp}` | Footer lockup on deep navy with the screenshot-supported ivory/gold contrast treatment |
| `reservechain-logo-footer-on-dark-transparent.{png,webp,svg}` | Ivory/gold footer treatment on true transparency for dark website surfaces; WebP is delivery-sized |
| `reservechain-cube-transparent.{png,webp,svg}` | Detailed cube-only mark on a square transparent canvas |
| `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png` | Faithful cube-only browser icons |
| `apple-touch-icon-180x180.png` | Apple touch icon |
| `app-icon-192x192.png`, `app-icon-512x512.png` | App/PWA icon sizes |
| `favicon.ico` | Multi-resolution ICO containing 16–256 px cube variants |
| `brand-assets.json` | Dimensions, byte sizes, source hash, and output hashes |

The SVG files are fidelity-preserving wrappers with an embedded transparent
PNG. They are intentionally not geometric traces. This avoids changing the
cube structure, internal asset symbols, metallic rendering, or exact wordmark.

## Important limitations

- The master is a 1536 × 1024 JPEG, not native vector artwork. Upscaling and
  careful sharpening improve delivery size and edge presentation but cannot
  recover detail that was never present in the source.
- Soft removal of a white JPEG matte is inherently approximate at the brightest
  metallic highlights. The detailed cube is component-protected to retain its
  internal symbols and light facets.
- The authoritative PDF raster uses dark navy lettering. The complete
  `full-dark` export preserves those colours exactly and therefore has lower
  wordmark contrast. The dark header/footer exports use the repeated supplied
  screenshot treatment: ivory `Reserve`/`.io`, original gold `Chain`, and a
  light tagline. This is a contrast adaptation of the source pixels only; it
  does not alter lettering geometry, proportions, spacing, cube details, or the
  transparent/light masters.
- `OWN. TRADE. REDEEM.` is retained only where it exists in the authoritative
  full source/footer derivation. Because ReserveChain is in prelaunch and no
  live ownership, trading, or redemption functionality should be implied, that
  source slogan should not be used publicly without explicit brand and legal
  approval. The header lockup excludes it.
- The icon exports preserve the detailed cube rather than replacing it with a
  newly simplified symbol. Fine internal detail naturally becomes less visible
  at 16 px.

These are identity assets only. Their imagery is not evidence of assets,
verification, custody, insurance, token issuance, reserves, or redemption.
