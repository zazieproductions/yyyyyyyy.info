# CHANGELOG.md

All notable changes to `yyyyyyyy.info` documented here. Format follows **Keep a Changelog** + **Semantic Versioning** with edition suffixes.

---

## [Unreleased]

### Added
- Proposals for `scripts/generate-classes.mjs`, `scripts/audit-links.mjs`, `tests/smoke.spec.js` (documented but not yet implemented)
- Planned CSP headers `_headers` file spec

### Changed
- N/A

---

## [1.2.0-brutalist-docs] — 2026-07-24 (this overhaul)

**Theme:** Documentation as portfolio-elevating artifact.

### Added
- **15 docs** in `docs/`: ARCHITECTURE, TECHNICAL, COMPONENTS, API, WORKFLOWS, DESIGN_RATIONALE, ENGINEERING_DECISIONS, SETUP, DEVELOPMENT, TESTING, PERFORMANCE, ACCESSIBILITY, DEPLOYMENT, MAINTAINABILITY, SECURITY, ROADMAP + CHANGELOG itself
- `README.md` complete overhaul: recruiter-ready, badges, mermaid diagram, tech stack table, repo structure, quick start, design philosophy teaser
- `LICENSE` MIT with third-party notice for adsbygoogle.js
- `CODE_OF_CONDUCT.md` (Contributor Covenant adapted)
- `CONTRIBUTING.md` with branch strategy, commit conventions, a11y guidance
- `package.json` optional DX wrapper (Vite + Prettier) — does not alter canonical artifact
- `.gitignore` curated for Node + media

### Changed
- Repository now described as portfolio flagship for creative technologist, not just static dump
- Implicit architecture documented as intentional, not accidental

### Security
- Audited `adsbygoogle.js` tail injection — documented in SECURITY.md with CSP mitigation, no code removal yet for archival integrity

### Deprecated
- None

### Removed
- None (variant snapshot HTML preserved)

### Fixed
- N/A docs-only edition

---

## [1.1.0-archive-github] — 2023-?? (commit 354f5ee "Add files via upload")

### Added
- Initial GitHub repo push with `index.html`, variant snapshot `▅▄▃▂▁▂▃ ^^^^^~ ░ ui▀┳╲ ☺ .info ▓.html`, `adsbygoogle.js`
- Git history starts here (shallow clone)

### Known Issues
- `images/*` missing in repo → many broken img src (intentional texture or oversight)
- `css/layout.css` missing
- No docs, no LICENSE, no README

---

## [1.0.0-nft-bridge] — Est. 2021

### Added
- `#primitives` section with sphere, cone, torus, pyramid PNGs linked to Foundation.app
- Foundation.app handles: 12251, 19041, 99300, yyyy-info/1
- Cloudflare beacon `beacon.min.js`

### Changed
- Site becomes bridge between experimental web and web3 market

---

## [0.9.0-narrative-contamination] — Est. 2015-2016

### Added
- Layer-4 street/town narrative, bench, shooting images
- Long philosophical prose (post-tradition) variant snapshot
- Hieroglyph overload `𓂀𓂀𓋹` floods
- `Fantasy Ocean`, occult/religion paragraph

### Changed
- Text content density doubles
- Prose becomes more theoretical, referencing Debord, post-black, etc.

---

## [0.5.0-collage-overflow] — Est. 2014-2015

### Added
- Core generative CSS block 200 classes (`img-s*`, `txt-s*`, `anim-*`)
- Background scroll animation 900s on Japanese candy collage
- Layer-2 and Layer-3 with graphs, motion capture, SSTV images
- Title marquee `animateTitle()` 12 frames
- `/l/*` short-link labyrinth
- `welcome.gif`, `network.gif` hero

### Changed
- From simple to maximalist
- Float collision as layout engine established

---

## [0.1.0-geocities-residue] — Est. 2014

### Added
- Initial single file with tiled background, welcome.gif, few images

---

## Versioning Philosophy

- **Major** = brutalist lineage break or NFT/economic model change
- **Minor** = new layer or substantial aesthetic accumulation
- **Patch** = asset swap, typo preservation, perf mitigation
- **Edition suffix** = conceptual tag (`-brutalist`, `-nft-bridge`, `-geocities`)

Tags should be annotated: `git tag -a v1.2.0-brutalist-docs -m "..."`

---

## How to Log New Changes

1. Add to `## [Unreleased]` section as you work.
2. On edition release, move unreleased to new version heading with date.
3. Include links compared? For single file artifact, link commit diff.

---

*Changelog is memory. For a site that performs forgetting as aesthetic, changelog remembers.*
