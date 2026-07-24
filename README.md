# yyyyyyyy.info — Experimental Web Ecology & Brutalist Net Art Engine

> **A zero-build, maximalist web artifact exploring generative styling, layered composition, and intentional digital decay.**
> Live at **[yyyyyyyy.info](https://yyyyyyyy.info)** · NFTs at [Foundation.app/@yyyyyyyinfo](https://foundation.app/@yyyyyyyinfo)

[![License: MIT](https://img.shields.io/badge/License-MIT-7c3aed.svg)](LICENSE)
[![Live](https://img.shields.io/badge/Live-yyyyyyyy.info-000000.svg)](https://yyyyyyyy.info)
[![Type: Experimental](https://img.shields.io/badge/Type-Creative_Technology-critical.svg)](#)
[![Stack: Vanilla](https://img.shields.io/badge/Stack-0%25_JavaScript_Framework-white.svg)](#tech-stack)

---

## Executive Summary

`yyyyyyyy.info` is a portfolio flagship for a creative technologist — a deliberately anti-minimal, post-web 2.0 experiment in **computational collage**. It functions as:

1.  **Generative Styling Laboratory** — 200+ uniquely parameterized CSS classes (`img-s*`, `txt-s*`) produced via stochastic matrix transforms, filters, and float choreography.
2.  **Layered Compositor** — Five semantic layers (`#layer-1` through `#layer-5`) operating like Photoshop blend stacks with independent z-rhythms.
3.  **Kinetic Identity System** — Animate-title using block-element semigraphics `▁▂▃▄▅▆▇` to create a living favicon-less identity.
4.  **NFT Primitive Bridge** — Physical-to-digital primitives (sphere, cone, torus, pyramid) anchored to on-chain Foundation.app contracts.

Built with no bundler, no framework, no build step. Pure HTML/CSS/JS as raw material — the way the early web intended, then deconstructed.

---

## Table of Contents

- [Live](#live)
- [Highlights](#highlights)
- [Tech Stack](#tech-stack)
- [Architecture Snapshot](#architecture-snapshot)
- [Repository Structure](#repository-structure)
- [Quick Start](#quick-start)
- [Documentation Index](#documentation-index)
- [Design Rationale](#design-rationale)
- [Performance & Accessibility](#performance--accessibility)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [Author](#author)

## Live

| Environment | URL | Status |
|-------------|-----|--------|
| Production | https://yyyyyyyy.info | Active / Cloudflare proxied |
| Staging (this branch) | Local `index.html` | - |
| Archive | `▅▄▃▂▁▂▃ ^^^^^~ ░ ui▀┳╲ ☺ .info ▓.html` | Historical snapshot |

## Highlights

**For Recruiters / Collaborators in 30 seconds:**

- **0 Framework** — Hand-authored vanilla HTML/CSS/JS demonstrating deep browser primitive fluency. No React abstraction tax.
- **Generative Design System** — 100 image treatment classes + 100 text treatment classes each with unique `filter: blur() hue-rotate() drop-shadow()`, `transform: matrix()`, `float`, `clear`, `border-*-style` entropy.
- **Intentional Perf Chaos** — Tests critical rendering path under maximalist stress: 900s `backgroundScroll` animation on `4000px` tiled JPEG, 5 composite layers, `<video autoplay muted loop>`.
- **Culture-Native** — References Vaporwave, Geocities, ASCII art, cuneiform `𒅒𒈔`, hieroglyphs `𓂀𓆃`, Zalgo, and 2014 deep-web meme detritus as first-class materials.
- **Web3 Interop** — ` #primitives` maps IRL primitives to Foundation.app ERC-721.

**Engineering wizardry hidden in plain sight:**

```css
/* Example of generative class entropy - not hand-coded per class */
.img-s98{
  float:right;
  filter:blur(23px) drop-shadow(12px 29px 15px rgba(163,73,4,0.65)) saturate(175%);
  transform:matrix(3.7,3.6,1.6,2.1,1.8,3.9);
}
.txt-s81{
  float:right; text-align:center; font-size:17px;
  opacity:0.63; border:8px dashed rgba(184,69,214,0.7);
}
@keyframes backgroundScroll {
  from { background-position: 0 0; }
  to   { background-position: 4000px 0; }
}
```

## Tech Stack

| Layer | Technology | Justification |
|-------|------------|---------------|
| **Structure** | Semantic HTML5 + 5-layer compositor | No virtualization tax; direct DOM as canvas |
| **Styling** | Single-file generative CSS (100+ matrix transforms) | Procedural authorship over static stylesheets |
| **Motion** | CSS `@keyframes` + JS `setTimeout(animateTitle, 200)` | Sub-10-line kinetic identity, no library |
| **Media** | GIF, JPEG, PNG, OGG Video | Format heterogeneity as aesthetic |
| **Telemetry** | Cloudflare Insights Beacon | Lightweight perf/analytics |
| **Asset Orig** | `js/adsbygoogle.js` - Google AdSense stub + legacy injection point (audited in SECURITY.md) | 3rd party surface |
| **Hosting** | Static file host + Cloudflare CDN | Zero-ops, max cacheability |

No `node_modules`. No build. Intentionally.

> For a modern dev wrapper (Vite + lint + preview) see [`package.json`](package.json) and [`docs/SETUP.md`](docs/SETUP.md).

## Architecture Snapshot

```
[ Browser ] → [ index.html : Layer Compositor ]
                ├── #layer-1.welcome → identity / hero
                ├── #layer-2 → glitch collage core (100+ txt-s / img-s nodes)
                ├── #layer-3 → artifact dump / 3D scans / graphs / SSR artifacts
                ├── #video   → ballbounce.ogg / auto-play ambient loop
                ├── #layer-4 → narrative debris / second narrative loop
                ├── #layer-5 → archival fragment / code attack PoC
                └── #primitives → sphere / cone / torus / pyramid → Foundation.app
                        ↑
                [ css/layout.css + <style> generative block ]
                [ animateTitle() → document.title mutation loop ]
```

Detailed system diagram with data-flow, rendering pipeline, and asset graph:
→ [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)

```mermaid
graph TD
    A[Entry: index.html] --> B[CSSOM: generative 200 classes + keyframes]
    A --> C[DOM: 5-layer float composition]
    A --> D[JS: animateTitle loop 12 frames @200ms]
    A --> E[Media: images/* + media/ballbounce.ogg]
    C --> F[Paint: filter, transform, float, clear]
    F --> G[Composite: backgroundScroll 900s infinite]
    C --> H[Primitives: Foundation.app bridge]
    D --> I[document.title mutation]
```

## Repository Structure

```
yyyyyyyy.info/
├── index.html                          # Canonical artifact - production entry
├── ▅▄▃▂▁▂▃ ^^^^^~ ░ ui▀┳╲ ☺ .info ▓.html  # Archived variant / isotopic snapshot
├── adsbygoogle.js                      # AdSense runtime (150k, closure compiled)
├── package.json                        # Optional modern DX wrapper (Vite)
├── LICENSE                             # MIT
├── README.md                           # You are here
└── docs/
    ├── ARCHITECTURE.md                 # System design & component graph
    ├── TECHNICAL.md                    # Implementation internals
    ├── COMPONENTS.md                   # Layer & class taxonomy
    ├── API.md                          # DOM APIs, title marquee, beacon
    ├── WORKFLOWS.md                    # Artist → Code → Deploy loops
    ├── DESIGN_RATIONALE.md             # Why maximalist brutalism
    ├── ENGINEERING_DECISIONS.md        # ADRs 001-008
    ├── SETUP.md                        # Zero to local in 60s
    ├── DEVELOPMENT.md                  # DX, linting, generative tooling
    ├── TESTING.md                      # Visual regression & link audit
    ├── PERFORMANCE.md                  # Budgets, metrics, optimizations
    ├── ACCESSIBILITY.md                # A11y as artistic constraint
    ├── DEPLOYMENT.md                   # Static hosting + Cloudflare
    ├── MAINTAINABILITY.md              # Guardrails for chaotic codebase
    ├── SECURITY.md                     # Asset audit & injection note
    ├── ROADMAP.md                      # Phases 1-4
    └── CHANGELOG.md                    # Semantic versioning log
```

## Quick Start

**Zero dependencies required.** To simply view:

```bash
git clone https://github.com/zazieproductions/yyyyyyyy.info.git
cd yyyyyyyy.info
open index.html # or python -m http.server 8000
```

**With modern DX (optional):**

```bash
npm install        # installs vite + prettier
npm run dev        # → http://localhost:5173 with HMR
npm run preview
npm run lint
```

See [`docs/SETUP.md`](docs/SETUP.md) for full environment matrix.

## Documentation Index

| Doc | Purpose |
|-----|---------|
| [ARCHITECTURE](docs/ARCHITECTURE.md) | Layers, rendering pipeline, asset graph, mermaid diagrams |
| [TECHNICAL](docs/TECHNICAL.md) | CSS generator logic, matrix math, title marquee internals |
| [COMPONENTS](docs/COMPONENTS.md) | Taxonomy of `img-s*`, `txt-s*`, `layer-*`, `primitives` |
| [API](docs/API.md) | Public surface: DOM hooks, `animateTitle`, Cloudflare beacon |
| [WORKFLOWS](docs/WORKFLOWS.md) | Content ingestion → generative treatment → publish |
| [DESIGN_RATIONALE](docs/DESIGN_RATIONALE.md) | Brutalism, information overload, post-web aesthetics |
| [ENGINEERING_DECISIONS](docs/ENGINEERING_DECISIONS.md) | ADRs: No-build, Floats over Flex, etc. |
| [SETUP](docs/SETUP.md) | Local development |
| [DEVELOPMENT](docs/DEVELOPMENT.md) | Conventions, generative scripts, styleguide |
| [TESTING](docs/TESTING.md) | Visual diff, link checker, smoke |
| [PERFORMANCE](docs/PERFORMANCE.md) | LCP, CLS under chaos, budgets |
| [ACCESSIBILITY](docs/ACCESSIBILITY.md) | Contrast traps, alt strategy, motion respect |
| [DEPLOYMENT](docs/DEPLOYMENT.md) | Static deploy, cache headers, Cloudflare |
| [MAINTAINABILITY](docs/MAINTAINABILITY.md) | How to keep entropy intentional not accidental |
| [ROADMAP](docs/ROADMAP.md) | Past → Present → Future |
| [CHANGELOG](docs/CHANGELOG.md) | Version history |

## Design Rationale

**Thesis:** The modern web has over-optimized towards sameness. `yyyyyyyy.info` restores **friction, texture, and discovery** as first-class UX primitives.

- **Float Hell as Feature** — Using `float:left|right|none` + `clear` creates emergent, unrepeatable layouts per viewport width. It's layout as performance.
- **Generative Filter Stack** — `blur(23px) drop-shadow() saturate(175%) hue-rotate()` simulates analog degradation and photocopier memory.
- **Entropy as Authorship** — Matrix values like `matrix(3.7,3.6,1.6,2.1,1.8,3.9)` are purposefully outside sane UI bounds; they force browser's GPU path to reveal compositing seams.
- **Text as Texture** — ASCII, mojibake, Zalgo, ancient scripts interleaved — all become visual matter, not just content.

Full essay → [`docs/DESIGN_RATIONALE.md`](docs/DESIGN_RATIONALE.md)

## Performance & Accessibility

Yes, this site intentionally fails Lighthouse. And that's documented.

- **Performance:** See [`docs/PERFORMANCE.md`](docs/PERFORMANCE.md) for honest budgets: we track LCP degradation under 200 DOM nodes with filters, and propose progressive mitigation (`content-visibility`, lazy-decode).
- **Accessibility:** A11y audit in [`docs/ACCESSIBILITY.md`](docs/ACCESSIBILITY.md) — motion-reduction shim, alt tagging for primitives, keyboard access for Foundation links. We treat chaos as a theme that can be toggled, not an exclusion.

## Deployment

Static host agnostic. Deploy is `rsync ./` + Cloudflare cache purge.

```
npm run build  # optional: copies index.html → dist/ with asset minify
npm run deploy # placeholder - see docs/DEPLOYMENT.md for Cloudflare / IPFS / Vercel mappings
```

See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) for headers, cache, and rollback.

## Contributing

Burdened archive, open ephemera. PRs welcome for:

- A11y improvements without killing vibe
- Asset deduplication / lazy loading
- Documentation clarifications
- Generative tooling (`scripts/generate-classes.js`)

Read [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) first.

## Author

**Creative Technologist — zazieproductions / yyyyyyyy.info**

> Artist / Engineer building poetic systems, glitch ecologies, and tools that question their own interface. Portfolio as research artifact.

- Foundation: [@yyyyyyyinfo](https://foundation.app/@yyyyyyyinfo)
- Web: [yyyyyyyy.info](https://yyyyyyyy.info)

---

## License

MIT © 2024-present zazieproductions. See [LICENSE](LICENSE).

> **Nota Bene:** The `adsbygoogle.js` file is third-party Google code licensed by Google; it is included as an asset stub. All original creative markup/CSS/JS for `yyyyyyyy.info` in `index.html` is MIT (or CC0-equivalent intentionality — see LICENSE notes).

---

*Built with chaos, measured with care. If you understand why `matrix(0.5,1.7,3,1.9,4.5,4.1)` feels right, you'll feel at home.*
