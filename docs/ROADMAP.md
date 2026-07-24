# ROADMAP.md — Past, Present, Future Editions

> Roadmap for an artifact that is never finished — editioning model, not versioning.

---

## Edition vs Version

- **Edition** = aesthetic shift, new layers, new content midden. Like print edition.
- **Version** = engineering / docs / performance improvement without aesthetic shift.

We tag with hybrid: `v{major}.{minor}.{patch}-{edition}` e.g., `v1.2.0-brutalist`, `v2.0.0-nft-bridge`.

---

## Past — Archaeology (Estimated)

### v0.1 — Geocities Residue (2014?)

- `images/welcome.gif`, `network.gif`, tiled candy collage background.
- Single layer, basic float.
- Title `yyyyyyyy.info` plain.

### v0.5 — Collage Overflow (2014-2015)

- Addition of `layer-2` chainmail debris, `free_motion-2.gif`, mojibake.
- Generative CSS block emerges, 100 classes.
- SSTV, graphs added to layer-3.
- First appearance of `adsbygoogle.js` (monetization attempt?).

### v0.9 — Narrative Contamination (2015-2016)

- Street/town narrative introduced layer-4.
- `Please take a calm walk...` anchor appears.
- Second snapshot file with `𓂀` and long philosophical prose added — artist statement encoded.

### v1.0 — Foundation Bridge (2021)

- NFT primitives integration `#primitives`.
- Links to Foundation.app minted.
- Cloudflare beacon added.

### v1.1 — Archival Awareness (2023-2024)

- Repo pushed to GitHub `zazieproductions/yyyyyyyy.info`.
- Only HTML + ads file, images omitted — shift to conceptual repo.

---

## Present — v1.2 (This Overhaul, 2024-11 / 2026-07)

Focus: **Legibility for recruiters without sterilizing chaos**.

- [x] Complete docs suite: ARCHITECTURE, TECHNICAL, COMPONENTS, API, WORKFLOWS, DESIGN_RATIONALE, ENGINEERING_DECISIONS, SETUP, DEVELOPMENT, TESTING, PERFORMANCE, ACCESSIBILITY, DEPLOYMENT, MAINTAINABILITY, SECURITY, ROADMAP, CHANGELOG
- [x] README recruiter-ready with badges, mermaid diagram, quick start
- [x] LICENSE MIT + third-party notice
- [x] CODE_OF_CONDUCT + CONTRIBUTING
- [x] `package.json` optional DX wrapper (Vite + Prettier)
- [x] `.gitignore`
- [ ] `scripts/generate-classes.mjs` stub (future PR)
- [ ] `scripts/audit-links.mjs` stub (future PR)
- [ ] Visual regression smoke test `tests/smoke.spec.js` (future)
- [ ] `_headers` CSP for deployment hardening

Status: Docs done, DX wrapper done, hardening proposals documented.

---

## Near Future — v1.3 Sanity Toggle (Q1-2026 Planned)

**Theme:** Accessibility & Dual-Mode Experience.

- [ ] Implement reduced-motion media query
- [ ] Add fixed-position toggle button `#a11y-toggle` that applies `.a11y-reduced` class
- [ ] Implement `sanity.css` alternate stylesheet that overrides filters/transforms
- [ ] Add alt text pass for primitives + meaningful graphs — PRs welcome
- [ ] Add `aria-hidden` for pure texture nodes (those with font-size <10px)
- [ ] Add focus-visible styles for `#primitives a`
- [ ] Add performance mitigation: `content-visibility:auto` for #layer-4/5, `contain:layout paint` for .layer
- [ ] Convert top 5 largest GIFs to MP4/WebM loop with fallback
- [ ] Replace `background-position` scroll with transform translate on pseudo-element (compositor optimization)

**Outcome:** Lighthouse Accessibility 80+ in reduced mode, Performance +15 points, while full chaos mode preserved as default.

---

## Mid Future — v1.4 Generative Control (Q2-2026 Planned)

**Theme:** Viewer as Co-Author.

- [ ] Expose query param seeded generativity: `?seed=aaaa&density=high&motion=full`
- [ ] Implement `scripts/generate-classes.mjs` that runs client-side (if `?gen`) to regenerate CSSOM dynamically — edition on demand
- [ ] Add palette extraction JSON endpoint: `?palette` returns used colors
- [ ] Implement print stylesheet `@media print` that flattens to linear essay — surprise print artifact for portfolio review
- [ ] IPFS archival: pin full site + each edition snapshot, publish CID in README
- [ ] Add `security.txt` + `_headers` CSP deployed on Cloudflare Pages

**Outcome:** Site becomes interactive generative engine while preserving archival snapshot.

---

## Long Future — v2.0 Ecological Rewrite (2026+ Conceptual)

**Theme:** Permacomputing & Ecological Impact.

- [ ] Three.js / WebGL canvas for primitives — rotate sphere/cone/torus/pyramid, link still works
- [ ] WebGPU compute filter alternative for blur (show shader fluency)
- [ ] Carbon budget: measure bytes transferred via beacon, display footprint "this page cost Xg CO2"
- [ ] `?perf=low` mode default for low-end devices detected via `navigator.deviceMemory` + `connection.effectiveType`
- [ ] Offline-first: Service Worker caches core HTML + critical 20 images — works offline
- [ ] DAT / Hypercore alternative distribution — proof of beyond HTTP survival
- [ ] Zine: Export site to physical A3 poster fold — HTML to print pagination research

**Non-goals for v2.0:** Never become SPA. Never add React. Never become "clean". Maintain brutalist lineage.

---

## Wishlist — Community Proposals (Unprioritized)

- [ ] Audio layer: embed howling of dial-up + ambient sound toggle
- [ ] Cursor takeover: custom cursor that is glitched candy box fragment
- [ ] konami code easter egg: reveals clean reading order
- [ ] Collaborative collage: allow visitors to submit `txt-s*` via PR that appends to layer-5 after curation
- [ ] Physical installation: raspberry pi looping site in gallery + CRT

---

## How to Contribute to Roadmap

- Open Issue with label `roadmap` — proposal for new edition concept.
- Include moodboard + technical feasibility + reference to DESIGN_RATIONALE.
- Maintainer approves and tags milestone `v1.3`, `v1.4`, etc.
- PRs welcome for any unchecked box above — include screenshot + updated docs.

---

## Metrics for Roadmap Success

| Metric | v1.1 | v1.2 Target | v1.3 Target |
|--------|------|-------------|-------------|
| Docs pages | 0 | 15 | 16 |
| Generative class count documented | none | 100% | 100% |
| Accessibility (reduced mode) Lighthouse | ~40 | ~40 (unchanged) | >80 |
| Performance (mobile) | ~25 | ~30 | >45 |
| Asset total (if vendored) | 8MB | 8MB | <5MB |
| Test coverage (smoke) | 0 | 0-1 tests | 3 tests |
| IPFS pin | no | no | yes |
| Sanity toggle presence | no | docs only | implemented |

*Roadmap is promise; archive is proof.*

---

*Editions accumulate like sediments. Version numbers are sediment labels.*
