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
| `--border-strong` | `rgba(213, 173, 98, 0.42)` | selected emphasis |

Positive color never converts a pending or illustrative fact into an affirmative
claim. Components receive the state definition from `lib/config/statuses.ts`.

### Typography

| Role | Stack |
|---|---|
| Display/editorial | Iowan Old Style, Palatino Linotype, Book Antiqua, Palatino, Georgia, serif |
| Interface/body | Inter, Segoe UI, Roboto, Helvetica, Arial, sans-serif |
| IDs/data | SFMono-Regular, Consolas, Liberation Mono, monospace |

Headlines use fluid sizing with bounded maximums. Navigation, tables, forms,
disclosures, and status labels use the sans-serif stack. Asset IDs and event hashes
use the monospaced stack. Major information must never depend on tiny type.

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
| `--transition` | `180ms cubic-bezier(0.2, 0.75, 0.25, 1)` |

Motion is limited to short reveals, hover elevation, drawer/menu transitions, and
controlled diagram emphasis. Reduced-motion preferences disable nonessential motion.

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

Desktop and mobile navigation consume the same central navigation record. Information
is not removed on small screens.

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
