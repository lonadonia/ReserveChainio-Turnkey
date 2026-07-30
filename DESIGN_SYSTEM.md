# ReserveChain design system

## Design intent

The visual system combines Swiss financial-infrastructure restraint, industrial
materials science, and institutional asset documentation. It is deliberately not a
generic cryptocurrency aesthetic.

The governing principles are:

1. Evidence before claims.
2. Physical material before digital abstraction.
3. Status should be readable without relying on color alone.
4. Dense information should remain calm, legible, and responsive.
5. Gold is a control accent, not a decorative flood.
6. Imagery supports context and never serves as proof.
7. Planned or unavailable functionality must look deliberately inactive.

## Core tokens

The current CSS source of truth is `app/globals.css`.

### Color

| Token | Value | Role |
|---|---:|---|
| `--ink-1000` | `#03070a` | deepest background |
| `--ink-975` | `#05090d` | primary page background |
| `--ink-950` | `#071019` | raised background |
| `--ink-925` | `#09141d` | navigation and glass support |
| `--ink-900` | `#0b1720` | primary surface |
| `--ink-850` | `#101e28` | strong surface |
| `--ink-800` | `#162630` | tertiary surface |
| `--ink-700` | `#253640` | structural neutral |
| `--paper` | `#f2efe8` | primary text |
| `--paper-soft` | `#d8d9d5` | secondary light text |
| `--muted` | `#a9b4bc` | supporting copy |
| `--muted-strong` | `#c3cbd0` | high-contrast muted copy |
| `--brass` | `#d5ad62` | institutional accent |
| `--brass-strong` | `#f0ca78` | interactive/highlight accent |
| `--brass-deep` | `#8d6b34` | restrained metallic depth |
| `--copper` | `#bf6b42` | Copper program identity |
| `--copper-soft` | `#dd926a` | Copper emphasis |
| `--nickel` | `#b7c3cb` | Nickel program identity |
| `--info` | `#69a7c5` | informational state |
| `--pending` | `#d6a350` | caution/pending state |
| `--positive` | `#68a982` | approved UI state only |
| `--danger` | `#d86f68` | blocked, suspended, or error |
| `--border` | `rgba(185, 199, 207, 0.17)` | default rule |
| `--border-soft` | `rgba(185, 199, 207, 0.1)` | internal divider inside a surface |
| `--border-strong` | `rgba(213, 173, 98, 0.42)` | selected emphasis |
| `--surface-raised` | `rgba(13, 29, 39, 0.58)` | panel inside a dashboard |
| `--sheen` | top-left white gradient | shared 4% surface highlight |

Positive color never converts a pending or illustrative fact into an affirmative
claim. Components receive the state definition from `lib/config/statuses.ts`.

### Typography

| Role | Family | Fallback stack |
|---|---|---|
| Display/editorial | Source Serif 4 (variable, optical sizing) | Iowan Old Style, Palatino Linotype, Book Antiqua, Georgia, serif |
| Interface/body | Inter (variable) | Segoe UI, Roboto, Helvetica, Arial, sans-serif |
| IDs/data | JetBrains Mono (variable) | SFMono-Regular, Consolas, Liberation Mono, monospace |

All three families are self-hosted variable fonts loaded through `next/font` in
`app/fonts.ts`, so there is no third-party request, no layout shift, and no change
to the `font-src 'self' data:` policy. The documented stacks remain the declared
fallbacks, so the institutional character survives a font-load failure.

Headlines use fluid sizing with bounded maximums from the `--text-*` scale, and
each level carries its own leading and tracking. Headings set `text-wrap: balance`
and body copy sets `text-wrap: pretty`, so ragging is resolved by the browser
rather than by hand-tuned widths. Navigation, tables, forms, disclosures, and
status labels use the sans-serif stack against the `--label-*` scale. Asset IDs,
event hashes, and reserve figures use the monospaced stack, and tabular data sets
`font-variant-numeric: tabular-nums` so columns align. Major information must
never depend on tiny type.

### Shape, spacing, and motion

| Token | Value |
|---|---:|
| `--radius-xs` | `0.35rem` |
| `--radius-sm` | `0.6rem` |
| `--radius-md` | `0.9rem` |
| `--radius-lg` | `1.25rem` |
| `--radius-xl` | `1.75rem` |
| `--container` | `90rem` |
| `--container-narrow` | `72rem` |
| `--gutter` | `clamp(1.15rem, 3vw, 3.5rem)` |
| `--section-space` | `clamp(4.5rem, 8vw, 8.5rem)` |
| `--grid-gap` | `clamp(0.9rem, 1.35vw, 1.5rem)` |
| `--card-pad` | `clamp(1.2rem, 2.1vw, 1.85rem)` |
| `--dur-fast` / `--dur-base` / `--dur-slow` | `140ms` / `220ms` / `340ms` |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--ease-entrance` | `cubic-bezier(0.16, 0.84, 0.24, 1)` |
| `--transition` | `var(--dur-base) var(--ease-out)` |

Elevation is layered rather than a single wide blur: `--shadow-card`,
`--shadow-lift`, `--shadow-soft`, and `--shadow-overlay` each combine a contact
shadow with a diffuse one, so a raised surface reads as lifted instead of smudged.

### Sticky geometry

`--banner-h`, `--header-h`, and `--stack-h` are the single source for every offset
that depends on the fixed chrome. The in-page navigation, the legal sub-navigation,
and `scroll-padding-top` all derive from them, so an anchor target can never land
underneath the header. `--header-h` shrinks while the document carries
`data-scrolled="true"`, which condenses the header on scroll.

### Motion

Motion is limited to short reveals, hover elevation, drawer/menu transitions, and
controlled diagram emphasis.

Structural blocks reveal on scroll through CSS `animation-timeline: view()` behind
an `@supports` guard. No observer, no layout measurement, and no hydration-time DOM
mutation is involved; a browser without scroll-driven animation simply renders the
content in place. Reveals animate `translate` rather than `transform`, so an
entrance and a hover lift compose instead of overwriting one another.

The reveal block is scoped to `@media screen`, because a printed page has neither
a scrollport nor elapsed time and would otherwise freeze at the opening frame.
Reduced-motion preferences disable all nonessential motion.

## Layout system

- Content uses a 90rem maximum container with fluid gutters.
- Long-form and legal content use the 72rem narrow container.
- Section spacing is architectural and generous rather than ornamental.
- Two-, three-, and four-column grids collapse based on content, not screenshot
  scaling.
- Wide evidence tables become labelled mobile record lists.
- Horizontal lifecycles become vertical steppers.
- Forms retain full labels, hints, errors, and disclosures at every width.
- No essential control relies on hover.

Manual review targets are 1440, 1280, 1024, 768, 430, 390, and 360 pixels.

## Component inventory

### Global shell

- `PrelaunchBanner` - prominent global development status
- `SiteHeader` - brand, desktop mega menu, mobile navigation, and primary CTAs
- `SiteFooter` - complete information architecture and legal disclosure
- `Breadcrumbs` - route context for deep evidence pages
- `InteractionLayer` - flags the scrolled state on the document element only

Desktop and mobile navigation consume the same central navigation record. Information
is not removed on small screens.

The mega menu is positioned against the header itself rather than against a measured
offset, so it tracks the header through the scrolled-state height change.
`components/layout/navigation-icons.ts` resolves a destination-specific icon by
longest-href-prefix. That mapping is presentation, so it deliberately lives beside
the header instead of in `lib/content/navigation.ts`, which stays the single source
of labels, order, and destinations.

### Content and status

- `PageHero`
- `SectionHeading`
- `StatusBadge`
- `DemoDataBanner`
- `DisclosurePanel`
- `CtaBlock`

`ILLUSTRATIVE / DEMO DATA` and `FUTURE CATEGORY / PRE-LAUNCH` are persistent visible
labels. They must not be reduced to tooltips.

### Evidence and program interfaces

- `ProgramCard`
- `DocumentCard`
- `ReserveSnapshot`
- `AuditTimeline`
- `Lifecycle`
- Registry tables and mobile data lists
- Digital Asset Passport record sections
- gallery and technical-field structures

Pending metrics render labels and reason states instead of zero. Zero would be a
factual value and could be misread as a measured result.

### Forms and operational previews

- `WaitlistForm`
- `ContactForm`
- `FormErrorSummary`
- `PortalPreview`
- `AdminWorkflowClient`

Inputs use explicit labels, native semantics, visible focus, inline errors, and a
summary for invalid submission. Planned portal actions are disabled and described as
read-only.

### System states

- loading UI
- no-data UI
- record-pending UI
- document-unavailable UI
- restricted-jurisdiction content
- feature-inactive content
- maintenance page
- 404, route error, and global error views

## Status visual language

| Tone | Use | Prohibited use |
|---|---|---|
| Muted | archived, inactive, unpublished | implying a completed control |
| Informative | in progress, under review | implying approval |
| Caution | pending, illustrative, awaiting information | hiding demo status |
| Positive | explicitly approved/completed UI scope | implying verified asset facts from publication alone |
| Critical | suspended, disputed, failed, blocked | decorative emphasis |

Every badge includes text. Tone is supplemental.

## Brand usage

The ReserveChain identity was restored from the clearest embedded PDF source and
cross-checked against reference headers. It was not redesigned.

Prepared outputs in `public/images/brand/` include:

- full stacked logo;
- compact lockup;
- header and footer lockups;
- cube-only mark;
- dark, light, and transparent presentations;
- PNG, WebP, and SVG-wrapper formats; and
- favicon, Apple touch, and application icons.

The directory contains 33 production outputs plus a manifest and usage notes.

Rules:

- preserve cube geometry, internal asset symbols, wordmark, proportions, and
  navy/gold relationship;
- use raster-detail wrappers when automatic tracing would reduce fidelity;
- do not substitute a generic cube or crypto mark;
- do not alter the wording;
- do not expose source fonts; and
- do not use the source slogan as a default participation claim without explicit
  legal and brand approval.

## Imagery

The generated family contains 20 high-resolution scene masters. Each scene has
WebP/AVIF variants for original, 16:9 wide, 4:5 card, 1:1 square, and 3:4 mobile
crops. Source masters are retained under `source-assets/generated/`.

Imagery rules:

- no embedded claims, numbers, addresses, certificate text, company names, or
  contract references;
- no floating coins, speculative charts, neon HUD clichés, or casino styling;
- Copper uses credible powder texture and warm copper-red material emphasis;
- Nickel uses fine-wire, spool, and measurement cues without depicting a thick
  cable;
- laboratory, custody, Passport, reserve, tokenization, and logistics scenes are
  conceptual;
- every evidence-adjacent generated image carries an illustrative caption; and
- future-category imagery is always paired with the required prelaunch label.

See `IMAGE_GENERATION_LOG.md` for asset-by-asset provenance and use.

## Accessibility requirements

The component contract requires:

- semantic landmarks and heading order;
- skip link and logical tab sequence;
- visible keyboard focus;
- buttons for actions and links for navigation;
- accessible mega-menu and drawer state;
- persistent form labels and instructions;
- error summary plus field-level errors;
- sufficient foreground/background contrast;
- non-color status text;
- meaningful image alternative text;
- decorative icons hidden from assistive technology;
- readable disclosures without collapsed legal text; and
- reduced-motion behavior.

Automated checks are passing. Full hosted browser, keyboard, zoom, contrast, and
screen-reader review remains pending before a production release.

## Contribution rules

When adding a component:

1. Consume tokens rather than introducing one-off colors.
2. Use the central status catalog.
3. Preserve the illustrative label when demo records are present.
4. Ensure mobile reflow is deliberate.
5. Provide loading, empty, unavailable, and error behavior where applicable.
6. Test keyboard focus and reduced motion.
7. Do not introduce a factual value in presentation code.
