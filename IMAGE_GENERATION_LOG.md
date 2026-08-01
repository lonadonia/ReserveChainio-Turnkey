# ReserveChain Image Generation Log

## Scope and provenance

This log covers the 20 original raster assets generated for the ReserveChain working draft. Every image was created with the OpenAI built-in `imagegen` tool and then copied into the repository under `source-assets/generated/`. The built-in tool's non-portable working directory was:

`C:\Users\Admin\.codex\generated_images\019faee7-f425-7b83-bd8f-3e583a922822`

The repository copies, not that working directory, are the authoritative project sources. Public PNG masters live under `public/images/generated/`.

All generated imagery is conceptual and illustrative. It must never be used as evidence of asset ownership, inventory, provenance, verification, custody, insurance, valuation, certification, reserves, tokenization, partnerships, or redemption availability. Generated screens, labels, instruments, buildings, people, containers, QR-like elements, and documents do not represent live ReserveChain records or contracted service providers.

## Delivery pipeline

Each source has the following delivery set, produced by `scripts/process_generated_images.py`:

| Variant | Aspect ratio | Verified dimensions | Formats |
| --- | --- | ---: | --- |
| Original | Preserves source ratio | Source-specific, maximum width 1920 px | WebP + AVIF |
| Wide | 16:9 | 1600 × 900 | WebP + AVIF |
| Card | 4:5 | 1000 × 1250 | WebP + AVIF |
| Square | 1:1 | 1000 × 1000 | WebP + AVIF |
| Mobile | 3:4 | 900 × 1200 | WebP + AVIF |

The public file convention is:

`/images/generated/{category}/{public-base}-{original|wide|card|square|mobile}.{webp|avif}`

The public PNG master is:

`/images/generated/{category}/{public-base}.png`

The processor uses focal anchors for selected wide compositions, Lanczos resizing, WebP quality 84–86, and AVIF quality 66–68. The original generation files remain lossless PNGs in `source-assets/generated/`.

## Verification summary

- Verified on: 2026-07-29
- Generated source PNGs: 20
- Public PNG masters: 20
- Optimized WebP files: 100
- Optimized AVIF files: 100
- Expected source and delivery files present: yes
- File decoding check: passed for every PNG, WebP, and AVIF
- Dimension check: passed for every source and derivative
- Machine-readable inventory: `public/images/generated/manifest.json`

## Asset records

### 1. ReserveChain institutional RWA hero

- **Generated asset:** `reservechain-home-industrial-rwa-hero-source.png`
- **Purpose:** Primary institutional homepage visual connecting physical industrial materials, secure handling, and a restrained digital identity layer.
- **Prompt summary:** Photorealistic dark-navy institutional composition with copper powder, ultrafine nickel wire, secure industrial containers, and subtle data infrastructure; restrained warm-gold accents; headline-safe negative space; no coins, charts, fake labels, or embedded claims.
- **Illustrative status:** `ILLUSTRATIVE / CONCEPT IMAGE`
- **Likely pages:** `/`, `/assets`, `/platform/infrastructure`
- **Source:** `source-assets/generated/reservechain-home-industrial-rwa-hero-source.png` — 1672 × 941 PNG
- **Public delivery:** `/images/generated/home/reservechain-home-industrial-rwa-hero.png`; variants follow `/images/generated/home/reservechain-home-industrial-rwa-hero-{variant}.{webp|avif}`.
- **Generation method:** OpenAI built-in `imagegen`; responsive variants generated locally by `scripts/process_generated_images.py`.
- **Limitations:** The scene is a conceptual composite. Containers, materials, lighting, and data motifs are not depictions of a ReserveChain facility, inventory, or live platform.
- **Non-evidence note:** This image is not evidence of ownership, verification, custody, reserves, tokenization, or availability.

### 2. Copper powder macro

- **Generated asset:** `copper-powder-macro-illustrative-source.png`
- **Purpose:** Material-led hero and gallery imagery for the proposed Ultrafine Copper Powder program.
- **Prompt summary:** Photorealistic macro view of fine copper-red metallic powder in a controlled laboratory/industrial presentation, with credible container and measurement context, dark technical surroundings, safe handling cues, and no labels or invented specifications.
- **Illustrative status:** `ILLUSTRATIVE / DEMO VISUAL`
- **Likely pages:** `/assets/copper-powder`, `/assets/copper-powder/gallery`, `/assets/programs`, `/`
- **Source:** `source-assets/generated/copper-powder-macro-illustrative-source.png` — 1672 × 941 PNG
- **Public delivery:** `/images/generated/copper/copper-powder-macro-illustrative.png`; variants follow `/images/generated/copper/copper-powder-macro-illustrative-{variant}.{webp|avif}`.
- **Generation method:** OpenAI built-in `imagegen`; responsive variants generated locally by `scripts/process_generated_images.py`.
- **Limitations:** Particle morphology, grade, purity, particle size, packaging, apparatus, and handling setup are visual approximations and are not technical measurements.
- **Non-evidence note:** This image is not evidence that any copper powder is owned, tested, certified, in custody, reserve-eligible, or available.

### 3. Nickel wire laboratory measurement

- **Generated asset:** `nickel-wire-lab-measurement-illustrative-source.png`
- **Purpose:** Material-led hero and gallery imagery for the proposed Ultrafine Nickel Wire 0.025 mm program.
- **Prompt summary:** Photorealistic silver-toned ultrafine nickel wire and spool in a precision laboratory measurement setting, conveying extremely small scale without fake readings, thick cable forms, labels, brands, or unsupported specifications.
- **Illustrative status:** `ILLUSTRATIVE / DEMO VISUAL`
- **Likely pages:** `/assets/nickel-wire`, `/assets/nickel-wire/gallery`, `/assets/programs`, `/`
- **Source:** `source-assets/generated/nickel-wire-lab-measurement-illustrative-source.png` — 1672 × 941 PNG
- **Public delivery:** `/images/generated/nickel/nickel-wire-lab-measurement-illustrative.png`; variants follow `/images/generated/nickel/nickel-wire-lab-measurement-illustrative-{variant}.{webp|avif}`.
- **Generation method:** OpenAI built-in `imagegen`; responsive variants generated locally by `scripts/process_generated_images.py`.
- **Limitations:** The exact 0.025 mm diameter, material composition, coil geometry, measurement equipment, and packaging cannot be validated from generated imagery.
- **Non-evidence note:** This image is not evidence that any nickel wire has been measured, verified, certified, acquired, held, or made available.

### 4. Asset verification and chain of evidence

- **Generated asset:** `asset-verification-chain-of-evidence-source.png`
- **Purpose:** Illustrate a proposed evidence-first workflow spanning sampling, measurement, documentation, and record linkage.
- **Prompt summary:** Institutional laboratory chain-of-evidence scene with controlled material sampling, measurement instrumentation, tamper-aware handling, and restrained digital document linkage; no laboratory brands, certification seals, fake IDs, or claims.
- **Illustrative status:** `ILLUSTRATIVE / PROCESS CONCEPT`
- **Likely pages:** `/platform/verification`, `/platform/how-it-works`, `/assets/copper-powder`, `/assets/nickel-wire`, `/`
- **Source:** `source-assets/generated/asset-verification-chain-of-evidence-source.png` — 1672 × 941 PNG
- **Public delivery:** `/images/generated/platform/asset-verification-chain-of-evidence-illustrative.png`; variants follow `/images/generated/platform/asset-verification-chain-of-evidence-illustrative-{variant}.{webp|avif}`.
- **Generation method:** OpenAI built-in `imagegen`; responsive variants generated locally by `scripts/process_generated_images.py`.
- **Limitations:** People, tools, samples, seals, and document cues are fictional workflow representations and do not identify an appointed laboratory or completed test.
- **Non-evidence note:** This image is not evidence of independent verification, laboratory engagement, provenance, certification, or an approved evidence record.

### 5. Laboratory inspection and materials analysis

- **Generated asset:** `laboratory-inspection-materials-analysis-source.png`
- **Purpose:** Support technical content about proposed inspection, sampling, and analytical review.
- **Prompt summary:** Photorealistic controlled materials laboratory with inspection equipment, carefully handled industrial sample, measurement workflow, and documentation context; neutral institutional styling with no visible brands, fake certificates, or invented results.
- **Illustrative status:** `ILLUSTRATIVE / PROCESS CONCEPT`
- **Likely pages:** `/platform/verification`, `/assets/copper-powder`, `/assets/nickel-wire`, `/platform/digital-asset-passports`
- **Source:** `source-assets/generated/laboratory-inspection-materials-analysis-source.png` — 1536 × 1024 PNG
- **Public delivery:** `/images/generated/platform/laboratory-inspection-materials-analysis-illustrative.png`; variants follow `/images/generated/platform/laboratory-inspection-materials-analysis-illustrative-{variant}.{webp|avif}`.
- **Generation method:** OpenAI built-in `imagegen`; responsive variants generated locally by `scripts/process_generated_images.py`.
- **Limitations:** The laboratory, staff, instruments, samples, procedures, and results are synthetic and may not match a final approved verification protocol.
- **Non-evidence note:** This image is not evidence of testing, laboratory verification, analysis results, certification, or a commercial relationship.

### 6. Secure custody and segregated storage

- **Generated asset:** `secure-custody-segregated-storage-source.png`
- **Purpose:** Visualize a proposed institutional custody framework with controlled access and segregated physical inventory.
- **Prompt summary:** Secure industrial storage environment with separated asset containers, controlled-access architecture, inventory-identification cues, auditability, dark navy surfaces, and restrained metallic light; no facility names, live identifiers, or custody claims.
- **Illustrative status:** `ILLUSTRATIVE / CUSTODY CONCEPT`
- **Likely pages:** `/platform/custody`, `/platform/infrastructure`, `/assets/copper-powder`, `/assets/nickel-wire`, `/`
- **Source:** `source-assets/generated/secure-custody-segregated-storage-source.png` — 1672 × 941 PNG
- **Public delivery:** `/images/generated/platform/secure-custody-segregated-storage-illustrative.png`; variants follow `/images/generated/platform/secure-custody-segregated-storage-illustrative-{variant}.{webp|avif}`.
- **Generation method:** OpenAI built-in `imagegen`; responsive variants generated locally by `scripts/process_generated_images.py`.
- **Limitations:** The facility, containers, access systems, labels, and security controls are conceptual and do not document an actual custodian or storage site.
- **Non-evidence note:** This image is not evidence of possession, custody, segregation, insurance, inventory, security certification, or reserve status.

### 7. Digital Asset Passport interface demo

- **Generated asset:** `digital-asset-passport-interface-demo-source.png`
- **Purpose:** Provide art direction for a sample Digital Asset Passport and its evidence timeline.
- **Prompt summary:** Clean institutional interface concept with physical asset thumbnail, unique-ID region, document links, status history, evidence timeline, and QR-style element, all clearly demo-oriented and without a live blockchain transaction or authoritative record.
- **Illustrative status:** `ILLUSTRATIVE / DEMO DATA`
- **Likely pages:** `/platform/digital-asset-passports`, `/passports/[passportId]`, `/registry/assets/[assetId]`, `/`
- **Source:** `source-assets/generated/digital-asset-passport-interface-demo-source.png` — 1592 × 988 PNG
- **Public delivery:** `/images/generated/platform/digital-asset-passport-interface-demo-illustrative.png`; variants follow `/images/generated/platform/digital-asset-passport-interface-demo-illustrative-{variant}.{webp|avif}`.
- **Generation method:** OpenAI built-in `imagegen`; responsive variants generated locally by `scripts/process_generated_images.py`.
- **Limitations:** Any text, QR-like geometry, identifiers, status marks, and interface values inside the raster are decorative. Accessible HTML must provide the actual demo data and warnings.
- **Non-evidence note:** This image is not a Digital Asset Passport, blockchain record, certificate, registry entry, or proof of any asset state.

### 8. Proof of Reserves reconciliation demo

- **Generated asset:** `proof-of-reserves-reconciliation-demo-source.png`
- **Purpose:** Illustrate a future reconciliation dashboard connecting physical inventory states, eligible reserve, token state, history, and exceptions.
- **Prompt summary:** Restrained institutional reconciliation dashboard with physical-inventory structure, reserve eligibility, token-supply relationship, historical snapshots, document support, and exception states; explicitly conceptual, with no credible-looking live totals or attestation.
- **Illustrative status:** `ILLUSTRATIVE / DEMO DATA`
- **Likely pages:** `/platform/proof-of-reserves`, `/portal`, `/registry`, `/`
- **Source:** `source-assets/generated/proof-of-reserves-reconciliation-demo-source.png` — 1536 × 1024 PNG
- **Public delivery:** `/images/generated/platform/proof-of-reserves-reconciliation-demo-illustrative.png`; variants follow `/images/generated/platform/proof-of-reserves-reconciliation-demo-illustrative-{variant}.{webp|avif}`.
- **Generation method:** OpenAI built-in `imagegen`; responsive variants generated locally by `scripts/process_generated_images.py`.
- **Limitations:** Dashboard values, charts, statuses, documents, and reconciliation relationships are graphical placeholders and are not connected to approved inventory or token records.
- **Non-evidence note:** This image is not Proof of Reserves, an attestation, an audit, a reserve-coverage statement, or evidence of token supply.

### 9. Tokenization control architecture

- **Generated asset:** `tokenization-control-architecture-source.png`
- **Purpose:** Visualize the proposed control layers between approved physical evidence and future token lifecycle functions.
- **Prompt summary:** Technical enterprise architecture showing staged physical evidence, eligibility controls, issuance controls, reconciliation, compliance gates, and system boundaries in a dark institutional environment; no token price, contract address, live chain activity, or speculative graphics.
- **Illustrative status:** `ILLUSTRATIVE / ARCHITECTURE CONCEPT`
- **Likely pages:** `/platform/tokenization`, `/platform/technology`, `/enterprise/tokenization`, `/platform/infrastructure`
- **Source:** `source-assets/generated/tokenization-control-architecture-source.png` — 1659 × 948 PNG
- **Public delivery:** `/images/generated/platform/tokenization-control-architecture-illustrative.png`; variants follow `/images/generated/platform/tokenization-control-architecture-illustrative-{variant}.{webp|avif}`.
- **Generation method:** OpenAI built-in `imagegen`; responsive variants generated locally by `scripts/process_generated_images.py`.
- **Limitations:** The visual is not a deployed systems diagram, smart-contract specification, security review, control audit, or definitive technical architecture.
- **Non-evidence note:** This image is not evidence that tokens exist, have been issued, are transferable, or are supported by deployed smart contracts.

### 10. Physical redemption and logistics workflow

- **Generated asset:** `physical-redemption-logistics-workflow-source.png`
- **Purpose:** Illustrate a possible future controlled workflow for request review, custody release, documentation, and logistics.
- **Prompt summary:** Institutional logistics scene with secured industrial container, controlled handoff, documentation, custody-release cues, and transport preparation; calm technical lighting, no live tracking data, shipment labels, customer details, or claim that redemption is active.
- **Illustrative status:** `ILLUSTRATIVE / PLANNED WORKFLOW`
- **Likely pages:** `/platform/redemption`, `/portal/redemption`, `/assets/copper-powder`, `/assets/nickel-wire`
- **Source:** `source-assets/generated/physical-redemption-logistics-workflow-source.png` — 1672 × 941 PNG
- **Public delivery:** `/images/generated/platform/physical-redemption-logistics-workflow-illustrative.png`; variants follow `/images/generated/platform/physical-redemption-logistics-workflow-illustrative-{variant}.{webp|avif}`.
- **Generation method:** OpenAI built-in `imagegen`; responsive variants generated locally by `scripts/process_generated_images.py`.
- **Limitations:** Facility, package, staff, documents, release controls, and transport arrangements are fictional and may differ from any approved future process.
- **Non-evidence note:** This image is not evidence that redemption, custody release, settlement, shipment, or logistics services are active or available.

### 11. Enterprise RWA infrastructure

- **Generated asset:** `enterprise-rwa-infrastructure-source.png`
- **Purpose:** Establish an enterprise-scale visual for platform infrastructure, managed services, and controlled data operations.
- **Prompt summary:** Premium institutional industrial-infrastructure composition linking physical assets, secure operations, structured data, and enterprise controls; restrained navy, steel, and warm-gold palette; no cryptocurrency motifs, company logos, fake dashboards, or partner claims.
- **Illustrative status:** `ILLUSTRATIVE / ENTERPRISE CONCEPT`
- **Likely pages:** `/enterprise`, `/enterprise/tokenization`, `/platform/infrastructure`, `/platform/technology`
- **Source:** `source-assets/generated/enterprise-rwa-infrastructure-source.png` — 1536 × 1024 PNG
- **Public delivery:** `/images/generated/enterprise/enterprise-rwa-infrastructure-illustrative.png`; variants follow `/images/generated/enterprise/enterprise-rwa-infrastructure-illustrative-{variant}.{webp|avif}`.
- **Generation method:** OpenAI built-in `imagegen`; responsive variants generated locally by `scripts/process_generated_images.py`.
- **Limitations:** Facilities, systems, equipment, and integrations are conceptual. The composition is not a deployment topology or representation of contracted infrastructure.
- **Non-evidence note:** This image is not evidence of operating infrastructure, enterprise customers, integrations, service availability, or production readiness.

### 12. Asset-owner onboarding and inspection

- **Generated asset:** `asset-owner-onboarding-inspection-source.png`
- **Purpose:** Illustrate a proposed evidence-led onboarding workflow for industrial asset owners and originators.
- **Prompt summary:** Institutional inspection of a physical industrial asset with controlled sample handling, documentation review, provenance capture, and onboarding checkpoints; no identifiable companies, real documents, certification marks, or approvals.
- **Illustrative status:** `ILLUSTRATIVE / PROCESS CONCEPT`
- **Likely pages:** `/asset-owners`, `/enterprise`, `/platform/verification`, `/contact`
- **Source:** `source-assets/generated/asset-owner-onboarding-inspection-source.png` — 1672 × 941 PNG
- **Public delivery:** `/images/generated/enterprise/asset-owner-onboarding-inspection-illustrative.png`; variants follow `/images/generated/enterprise/asset-owner-onboarding-inspection-illustrative-{variant}.{webp|avif}`.
- **Generation method:** OpenAI built-in `imagegen`; responsive variants generated locally by `scripts/process_generated_images.py`.
- **Limitations:** People, site, materials, records, and inspection procedures are fictional and do not identify a client, owner, verifier, or completed onboarding.
- **Non-evidence note:** This image is not evidence of an asset-owner relationship, provenance, approval, verification, custody, or onboarding completion.

### 13. Industrial buyer material review

- **Generated asset:** `industrial-buyer-material-review-source.png`
- **Purpose:** Support the industrial-buyer journey with a credible procurement and technical-review setting.
- **Prompt summary:** Professional industrial procurement and materials review with sample observation, technical documentation, and measurement context; restrained Swiss-institutional styling; no buyer logos, endorsements, fake specifications, prices, or purchase activity.
- **Illustrative status:** `ILLUSTRATIVE / PROCESS CONCEPT`
- **Likely pages:** `/industrial-buyers`, `/enterprise`, `/assets/copper-powder`, `/assets/nickel-wire`
- **Source:** `source-assets/generated/industrial-buyer-material-review-source.png` — 1693 × 929 PNG
- **Public delivery:** `/images/generated/enterprise/industrial-buyer-material-review-illustrative.png`; variants follow `/images/generated/enterprise/industrial-buyer-material-review-illustrative-{variant}.{webp|avif}`.
- **Generation method:** OpenAI built-in `imagegen`; responsive variants generated locally by `scripts/process_generated_images.py`.
- **Limitations:** Individuals, organizations, samples, documents, instruments, and procurement activities are synthetic and do not represent a customer or transaction.
- **Non-evidence note:** This image is not evidence of industrial-buyer demand, an order, a relationship, product availability, specifications, or commercial terms.

### 14. Technology licensing and white-label infrastructure

- **Generated asset:** `technology-licensing-white-label-source.png`
- **Purpose:** Illustrate configurable enterprise platform infrastructure for a future licensing or white-label offering.
- **Prompt summary:** Modular institutional technology environment with controlled data modules, asset records, workflow orchestration, and configurable enterprise surfaces; minimal metallic accents; no third-party brands, live customer data, contract addresses, or deployment claims.
- **Illustrative status:** `ILLUSTRATIVE / PRODUCT CONCEPT`
- **Likely pages:** `/enterprise/licensing`, `/platform/technology`, `/enterprise`
- **Source:** `source-assets/generated/technology-licensing-white-label-source.png` — 1672 × 941 PNG
- **Public delivery:** `/images/generated/enterprise/technology-licensing-white-label-illustrative.png`; variants follow `/images/generated/enterprise/technology-licensing-white-label-illustrative-{variant}.{webp|avif}`.
- **Generation method:** OpenAI built-in `imagegen`; responsive variants generated locally by `scripts/process_generated_images.py`.
- **Limitations:** Modules, screens, integrations, and controls are art-direction concepts rather than a statement of currently licensed, deployed, or production-ready capabilities.
- **Non-evidence note:** This image is not evidence of licensees, customers, integrations, white-label deployments, certifications, or service availability.

### 15. Future precious-metals category

- **Generated asset:** `future-precious-metals-source.png`
- **Purpose:** Distinct category-card imagery for a possible future precious-metals program.
- **Prompt summary:** Premium portrait composition of securely presented precious-metal forms in an institutional inspection setting, with restrained gold and dark navy tones; no hallmarks, brands, serial numbers, weights, assay claims, or ownership cues.
- **Illustrative status:** `FUTURE CATEGORY / PRE-LAUNCH`
- **Likely pages:** `/assets/future-categories`, `/assets`, `/strategy/future-of-rwa`, `/`
- **Source:** `source-assets/generated/future-precious-metals-source.png` — 1122 × 1402 PNG
- **Public delivery:** `/images/generated/future-assets/future-precious-metals-illustrative.png`; variants follow `/images/generated/future-assets/future-precious-metals-illustrative-{variant}.{webp|avif}`.
- **Generation method:** OpenAI built-in `imagegen`; responsive variants generated locally by `scripts/process_generated_images.py`.
- **Limitations:** Material, bars, assay context, storage setting, and visual quality are conceptual; no specific metal, grade, mass, origin, or facility is represented.
- **Non-evidence note:** This image is not evidence of precious-metal ownership, holdings, assay, custody, insurance, reserves, or a planned launch date.

### 16. Future gemstones category

- **Generated asset:** `future-gemstones-source.png`
- **Purpose:** Distinct category-card imagery for a possible future gemstone program.
- **Prompt summary:** Portrait gemological inspection composition with unbranded stones, precision tools, controlled lighting, and institutional documentation cues; no famous cuts, grading labels, certificates, values, or ownership claims.
- **Illustrative status:** `FUTURE CATEGORY / PRE-LAUNCH`
- **Likely pages:** `/assets/future-categories`, `/assets`, `/strategy/future-of-rwa`, `/`
- **Source:** `source-assets/generated/future-gemstones-source.png` — 1122 × 1402 PNG
- **Public delivery:** `/images/generated/future-assets/future-gemstones-illustrative.png`; variants follow `/images/generated/future-assets/future-gemstones-illustrative-{variant}.{webp|avif}`.
- **Generation method:** OpenAI built-in `imagegen`; responsive variants generated locally by `scripts/process_generated_images.py`.
- **Limitations:** Stones, tools, grading context, and appearance are synthetic and cannot establish species, origin, treatment, quality, authenticity, or value.
- **Non-evidence note:** This image is not evidence of gemstone ownership, grading, certification, custody, insurance, reserves, or program availability.

### 17. Future energy-assets category

- **Generated asset:** `future-energy-assets-source.png`
- **Purpose:** Distinct category-card imagery for possible future energy-related real-world assets.
- **Prompt summary:** Portrait institutional energy-infrastructure scene with modern generation/storage elements, engineering detail, and controlled data cues in a sober navy palette; no project names, capacity figures, meters, carbon claims, or operational statistics.
- **Illustrative status:** `FUTURE CATEGORY / PRE-LAUNCH`
- **Likely pages:** `/assets/future-categories`, `/assets`, `/strategy/future-of-rwa`, `/`
- **Source:** `source-assets/generated/future-energy-assets-source.png` — 1122 × 1402 PNG
- **Public delivery:** `/images/generated/future-assets/future-energy-assets-illustrative.png`; variants follow `/images/generated/future-assets/future-energy-assets-illustrative-{variant}.{webp|avif}`.
- **Generation method:** OpenAI built-in `imagegen`; responsive variants generated locally by `scripts/process_generated_images.py`.
- **Limitations:** Facilities, equipment, geography, output, storage capacity, environmental attributes, and operational state are conceptual and unverified.
- **Non-evidence note:** This image is not evidence of an energy project, ownership, generation, capacity, permits, environmental attributes, reserves, or participation availability.

### 18. Future real-estate category

- **Generated asset:** `future-real-estate-source.png`
- **Purpose:** Distinct category-card imagery for a possible future real-estate program.
- **Prompt summary:** Portrait institutional architectural composition with high-quality built environment, model/document review cues, and restrained materials; no identifiable property, address, title record, valuation, occupancy, or investment promise.
- **Illustrative status:** `FUTURE CATEGORY / PRE-LAUNCH`
- **Likely pages:** `/assets/future-categories`, `/assets`, `/strategy/future-of-rwa`, `/`
- **Source:** `source-assets/generated/future-real-estate-source.png` — 1122 × 1402 PNG
- **Public delivery:** `/images/generated/future-assets/future-real-estate-illustrative.png`; variants follow `/images/generated/future-assets/future-real-estate-illustrative-{variant}.{webp|avif}`.
- **Generation method:** OpenAI built-in `imagegen`; responsive variants generated locally by `scripts/process_generated_images.py`.
- **Limitations:** Architecture, property, documents, site, jurisdiction, ownership, condition, and value are fictional and do not correspond to a listed asset.
- **Non-evidence note:** This image is not evidence of real-estate ownership, title, valuation, insurance, custody, tokenization, offering, or availability.

### 19. Future art and collectibles category

- **Generated asset:** `future-art-collectibles-source.png`
- **Purpose:** Distinct category-card imagery for a possible future art and collectibles program.
- **Prompt summary:** Portrait museum-grade presentation of an original, non-identifiable collectible/art object with controlled handling, provenance-document cues, and dark institutional lighting; no artist names, signatures, certificates, values, or ownership claims.
- **Illustrative status:** `FUTURE CATEGORY / PRE-LAUNCH`
- **Likely pages:** `/assets/future-categories`, `/assets`, `/strategy/future-of-rwa`, `/`
- **Source:** `source-assets/generated/future-art-collectibles-source.png` — 1122 × 1402 PNG
- **Public delivery:** `/images/generated/future-assets/future-art-collectibles-illustrative.png`; variants follow `/images/generated/future-assets/future-art-collectibles-illustrative-{variant}.{webp|avif}`.
- **Generation method:** OpenAI built-in `imagegen`; responsive variants generated locally by `scripts/process_generated_images.py`.
- **Limitations:** The depicted object, display, handling, documents, origin, authorship, authenticity, condition, provenance, and value are fictional.
- **Non-evidence note:** This image is not evidence of ownership, provenance, authentication, valuation, custody, insurance, reserves, or program availability.

### 20. Future other-assets category

- **Generated asset:** `future-other-assets-source.png`
- **Purpose:** Flexible category-card imagery for additional physical-asset classes that may be evaluated later.
- **Prompt summary:** Portrait institutional still life of diverse, non-branded physical-asset and technical-inspection cues, intentionally category-neutral and forward-looking; no company names, live IDs, values, certifications, or implication that a class has been selected.
- **Illustrative status:** `FUTURE CATEGORY / PRE-LAUNCH`
- **Likely pages:** `/assets/future-categories`, `/assets`, `/strategy/future-of-rwa`, `/`
- **Source:** `source-assets/generated/future-other-assets-source.png` — 1122 × 1402 PNG
- **Public delivery:** `/images/generated/future-assets/future-other-assets-illustrative.png`; variants follow `/images/generated/future-assets/future-other-assets-illustrative-{variant}.{webp|avif}`.
- **Generation method:** OpenAI built-in `imagegen`; responsive variants generated locally by `scripts/process_generated_images.py`.
- **Limitations:** Objects and inspection cues are synthetic. The visual does not define a supported asset category, approved onboarding standard, roadmap commitment, or commercial offering.
- **Non-evidence note:** This image is not evidence that any additional asset class is owned, approved, onboarded, verified, tokenized, or scheduled for launch.

## Reference-driven hero archetypes — 2026-07-31

These eight assets were generated with the OpenAI built-in `imagegen` tool from
the client-supplied full-page screenshots as composition references. The source
screenshots contain embedded UI and are not suitable production hero files, so
each scene was rebuilt at 1672 × 941 with a clean left text-safe area, no page
copy, no readable labels, and no unsupported operational claims.

| Asset | Final prompt summary | Source | Public delivery |
|---|---|---|---|
| `ecosystem-multi-asset-hero` | Copper powder, nickel wire, plain gold bars, emerald and framed landscape; exact homepage still-life hierarchy; dark 40% left safe area. | `source-assets/generated/hero-archetypes/ecosystem-multi-asset-hero.png` | `/images/generated/hero-archetypes/ecosystem-multi-asset-hero-{wide|mobile}.{avif|webp}` |
| `institutional-metals-globe-hero` | Matte controlled case/cube, copper powder, nickel coils, copper/nickel ingots and restrained network globe; no text or values. | `source-assets/generated/hero-archetypes/institutional-metals-globe-hero.png` | `/images/generated/hero-archetypes/institutional-metals-globe-hero-{wide|mobile}.{avif|webp}` |
| `document-governance-hero` | Unlettered institutional report, material references and subtle globe arc; document, resources and governance archetype. | `source-assets/generated/hero-archetypes/document-governance-hero.png` | `/images/generated/hero-archetypes/document-governance-hero-{wide|mobile}.{avif|webp}` |
| `platform-emblem-hero` | Architectural graphite cube on a pedestal with four unlabeled evidence/material callouts; no coin or blockchain branding. | `source-assets/generated/hero-archetypes/platform-emblem-hero.png` | `/images/generated/hero-archetypes/platform-emblem-hero-{wide|mobile}.{avif|webp}` |
| `vault-custody-hero` | Monumental open dark vault, controlled case, copper powder and nickel wire; no named facility or custody claim. | `source-assets/generated/hero-archetypes/vault-custody-hero.png` | `/images/generated/hero-archetypes/vault-custody-hero-{wide|mobile}.{avif|webp}` |
| `platform-dashboard-hero` | Conceptual dark platform monitor with abstract non-readable modules and material cues; no live values or statuses. | `source-assets/generated/hero-archetypes/platform-dashboard-hero.png` | `/images/generated/hero-archetypes/platform-dashboard-hero-{wide|mobile}.{avif|webp}` |
| `copper-powder-product-hero` | Ultrafine copper powder in a black bowl, plain ingot and small geometric cube; fine-particle texture refinement only. | `source-assets/generated/hero-archetypes/copper-powder-product-hero.png` | `/images/generated/hero-archetypes/copper-powder-product-hero-{wide|mobile}.{avif|webp}` |
| `nickel-wire-product-hero` | Tightly wound fine nickel wire, loose coil and precision instrument with a subtle globe halo; no specification labels. | `source-assets/generated/hero-archetypes/nickel-wire-product-hero.png` | `/images/generated/hero-archetypes/nickel-wire-product-hero-{wide|mobile}.{avif|webp}` |

All assets are illustrative concepts. Responsive crops and AVIF/WebP derivatives
were created with `scripts/process_generated_images.py` using right-weighted crop
anchors so the subject survives mobile layouts.

## Reference-refresh supporting imagery — 2026-08-01

Six additional full-bleed scenes were generated with the OpenAI built-in
`imagegen` tool. The client screenshots in
`references/reservechain-pages/ReserveChain Website` were used only to match the
dark institutional palette, copper accents, composition and visual rhythm. No
embedded copy, logos, certificates, people, values, identifiers, approval states
or operational claims were extracted from the screenshots.

| Asset | Final prompt summary | Source | Public delivery |
|---|---|---|---|
| `security-access-control-illustrative` | Abstract shield and hardware-key access-control scene in dark navy, graphite and copper; no text, identity data or live security claim. | `source-assets/generated/security-access-control-illustrative-source.png` | `/images/generated/editorial/security-access-control-illustrative-{wide|card|square|mobile|original}.{avif|webp}` |
| `eligibility-review-workflow-illustrative` | Blank checklist, document holder, review tray and neutral shield; no personal data, approval or entitlement. | `source-assets/generated/eligibility-review-workflow-illustrative-source.png` | `/images/generated/editorial/eligibility-review-workflow-illustrative-{wide|card|square|mobile|original}.{avif|webp}` |
| `jurisdiction-policy-gates-illustrative` | Abstract globe, neutral policy gates and unreadable rules matrix; no named country, availability map or eligibility status. | `source-assets/generated/jurisdiction-policy-gates-illustrative-source.png` | `/images/generated/editorial/jurisdiction-policy-gates-illustrative-{wide|card|square|mobile|original}.{avif|webp}` |
| `anti-fraud-channel-verification-illustrative` | Sealed communication, magnifier and hardware-token cues; no real message, URL, email address or cryptocurrency motif. | `source-assets/generated/anti-fraud-channel-verification-illustrative-source.png` | `/images/generated/editorial/anti-fraud-channel-verification-illustrative-{wide|card|square|mobile|original}.{avif|webp}` |
| `copper-industrial-applications-illustrative` | Copper-colored powder with neutral additive, thermal and conductive cues; no specification, certificate or performance claim. | `source-assets/generated/copper-industrial-applications-illustrative-source.png` | `/images/generated/copper/copper-industrial-applications-illustrative-{wide|card|square|mobile|original}.{avif|webp}` |
| `nickel-industrial-applications-illustrative` | Fine wire spool with neutral sensor, mesh and microelectronic cues; no diameter, composition or supported-use claim. | `source-assets/generated/nickel-industrial-applications-illustrative-source.png` | `/images/generated/nickel/nickel-industrial-applications-illustrative-{wide|card|square|mobile|original}.{avif|webp}` |

Generation workspace:
`C:\Users\Admin\.codex\generated_images\019fb9d1-3020-7ef3-8a24-6fd96b286853`.
The built-in tool was used directly; no image-generation CLI was used. The
scenes were intentionally composed as opaque, full-bleed panels, so background
removal or transparency was neither needed nor applied. Responsive derivatives
were generated with `scripts/process_generated_images.py`; the complete
machine-readable inventory is in
`public/images/generated/reference-refresh-manifest.json`.

All six scenes are illustrative context only. They must not be treated as
evidence of security controls, eligibility, jurisdictional availability,
approved communications, material specifications, qualifications, ownership,
inventory, verification, custody or an operating program.

## Implementation rules

- Keep a persistent, visible `ILLUSTRATIVE` or `FUTURE CATEGORY / PRE-LAUNCH` label next to generated imagery. Alt text alone is insufficient.
- Prefer AVIF with WebP fallback. Do not ship source PNGs as the default page payload.
- Use the wide crop for full-width heroes, card crop for program/category cards, square crop for compact evidence modules, and mobile crop for narrow layouts.
- Do not extract factual values, identity records, QR targets, labels, or status claims from generated raster content.
- Provide real interface labels, legal warnings, data status, and accessibility text in HTML.
- Do not use these files in certificates, attestations, downloadable evidence bundles, registry source documents, or investor materials as proof of a factual condition.
- Re-run `python scripts/process_generated_images.py` after a source replacement, then repeat the file-existence and dimension checks before deployment.
