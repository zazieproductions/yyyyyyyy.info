# ARCHITECTURE.md — System Design of yyyyyyyy.info

> **Classification:** Static maximalist artifact with generative styling compositor. No backend. No SPA router. DOM = canvas.

## TL;DR

- **Entry:** single `index.html` self-contained (inline generative `<style>` + external `css/layout.css` stub)
- **Rendering Model:** 5-layer float-based collage compositor with filter/graphic-accelerated composite layers
- **Identity:** JS title marquee loop (12 frames @ 200ms) = living logotype
- **Asset Bus:** `images/*` (GIF/JPEG/PNG heterogeneous) + `media/ballbounce.ogg` + `js/adsbygoogle.js` + `css/layout.css`
- **External Bridge:** `#primitives` → Foundation.app ERC-721 NFTs
- **Deployment:** Static CDN (Cloudflare) + cache-immutable assets

This doc is senior-architect precision for a seemingly chaotic site: the chaos is engineered.

---

## 1. C4-ish Overview (Level 1 & 2)

### Level 1 — Context

```mermaid
flowchart LR
    User((User / Browser)) --> CF[Cloudflare CDN + Insights Beacon]
    CF --> Origin[Static Origin: index.html + adsbygoogle.js + images/*]
    Origin --> NFT[Foundation.app NFT primitive contracts]
    Origin --> GA[Google AdSense runtime]
    User -.->|Mutates| Title[document.title marquee]
```

- User requests `yyyyyyyy.info` → Cloudflare edge serves `index.html`
- Browser parses generative CSS, constructs 200+ floated nodes, starts background scroll & title marquee
- Optional third-party: AdSense stub, Cloudflare beacon, Foundation.app deep-links

### Level 2 — Containers

```mermaid
graph TD
    HTML[index.html : 90KB HTML + 15KB inline generative CSS] --> L1[#layer-1.welcome: hero identity]
    HTML --> L2[#layer-2: core collage 100+ txt-s/img-s nodes]
    HTML --> L3[#layer-3: secondary dump — graphs, motion capture, SSTV]
    HTML --> L4[#layer-4: narrative street / town WIP]
    HTML --> L5[#layer-5: archival / code / exploit PoC]
    HTML --> VID[#video: ballbounce.ogg muted loop]
    HTML --> PRIM[#primitives: 4 anchor NFTs]
    HTML --> CSS[css/layout.css: presumed grid/reset stub]
    HTML --> JS1[animateTitle() : 12 frames, 200ms setTimeout loop]
    HTML --> JS2[adsbygoogle.js : AdSense loader + legacy injection shim - audited in SECURITY.md]
    HTML --> BEACON[Cloudflare Insights Beacon: perf telemetry]

    L2 --> AssetsA[images/free_motion-2.gif etc]
    L3 --> AssetsB[images/graph.png / monkey_motion_capture.jpeg]
    PRIM --> Ext[https://foundation.app/@yyyyyyyinfo/*]
```

---

## 2. Component Taxonomy (Layer Compositor)

### Layer Strategy — Photoshop Mental Model

| Layer | ID | Purpose | Density | Overflow Strategy |
|-------|----|---------|---------|-------------------|
| **L1** | `layer-1` | Welcome / hero / identity | Low | `filter: drop-shadow` — establishes depth |
| **L2** | `layer-2` | Primary collage — text-as-texture | Very High (~60 img + 40 txt) | `float` hell + `clear` permutations |
| **L3** | `layer-3` | Data/artifact dump — graphs, scans, SSTV | High | Heavy filter chain `blur() drop-shadow() invert()` |
| **Video** | `video` | Ambient loop — ball bounce | Low | `autoplay muted loop disablepictureinpicture` |
| **L4** | `layer-4` | Narrative — street/town, boards | High | `background-image` reused as texture |
| **L5** | `layer-5` | Archive — reiserfs PoC, old meme | Medium | Minimal clear — vertical spill |
| **Primitives** | `primitives` | Economic exit — NFTs | Low | Flex? Actually plain anchor+img |

**Design Intent:** Each layer scrolls together (no parallax JS), but distinct filter entropies create *perceived* parallax. This is cheaper than JS scroll listeners and more archival.

### Generative Class System — `img-s*` & `txt-s*`

- **100 img classes** (`img-s1`..`img-s100`), **100 txt classes** (`txt-s1`..`txt-s100`) each unique.
- Dimensions: set inline via `width`/`height` attrs (not CSS) — pre-CSS performance trick.
- Styling params:
  - `float: left|right|none`
  - `clear: left|right|both|none`
  - `vertical-align`, `text-align`, `border-*` irregularities
  - `filter`: `blur(px) drop-shadow(rgba) hue-rotate(deg) invert() saturate(%) opacity()`
  - `transform: matrix(a,b,c,d,e,f)` — values 0.1-5.0 range, often non-invertible, intentionally breaking rectilinear layout.

This is not a design system; it's a **chaos system with fixed seed** — reminiscent of Triennale generative posters.

**Generation hypothesis (see TECHNICAL.md):**

Pseudo-code of original generator likely was:

```js
for i in 1..100:
  float = choice(['left','right','none'])
  blur = rand(0,30)
  matrix = [rand(0.1,5), rand(0.1,5), ...]
  emit `.img-s${i}{float:${float}; filter:blur(${blur}px)...; transform:matrix(${matrix})}`
```

Manual curation layered atop.

---

## 3. Rendering Pipeline — Why Floats?

Modern sites use Flex/Grid for predictability. This uses **float + clear as stochastic layout engine**:

```
1. HTML Parser → DOM nodes (images w/ eager decode)
2. CSS Parser → 200 unique float rules → Style Recalc O(n)
3. Layout → Float placement algorithm (1990s spec) → emergent waterfall/masonry
4. Paint → filter: blur/drop-shadow triggers GPU layer per node
5. Composite → backgroundScroll keyframe animates background-position 0→4000px over 900s (linear infinite)
```

**Cost:** High paint count, layer bloat. Chrome DevTools will show ~150+ composite layers if forced.

**Benefit:** No JS layout. Viewer resize = reflow as performance art. Every viewport width = unique edition.

### Animations

| Animation | Technique | Duration | GPU? |
|-----------|-----------|----------|------|
| `backgroundScroll` | `background-position` shift | 900s infinite | No — but main thread cheap |
| `img-s*` matrix anim `anim-1`..`anim-25` | `transform: matrix()` interpolated in `@keyframes` | 2.3-5.7s random easings | Yes — transform composited |
| `animateTitle` | `setTimeout` mutation of `document.title` | 200ms loop 12 frames | Main thread, trivial |

### Title Marquee Engine

```js
message = [
 '▁▂▃▄▅▆▇ `^^^^^~ ░ ui▀┳╲ ☺ .info ▓',
 '▂▁▂▃▄▅▆` ^^^^^~ ░ ui▀┳╲ ☺ .info ▓',
 // 12 frames total — block elements scroll left
]
function animateTitle(){
  i = (i>=len-1)?0:i+1
  document.title = message[i]
  setTimeout(animateTitle, 200)
}
```

This is **favicon replacement** for text-browsers / tab bar. Zero asset, pure unicode kinetic type.

---

## 4. Asset Graph & Dependencies

```mermaid
graph LR
    Index[index.html] --> BgImg[images/Japanese Candy Box Collage 1.jpg - tiled bg]
    Index --> NetGif[images/network.gif / welcome.gif]
    Index --> Collage[images/*.gif *.jpeg *.png ~80 files]
    Index --> Video[media/ballbounce.ogg]
    Index --> CSSFile[css/layout.css - legacy layout skeleton]
    Index --> AdJS[js/adsbygoogle.js → file: adsbygoogle.js in repo root]
    Index --> CFBeacon[Cloudflare beacon.min.js]
    Index --> Prims[images/sphere.png cone.png torus.png pyramid.png]
```

**Critical observation:** Many `images/*` paths do not exist in repo checkout (only HTML exists). This suggests asset host is external / prior deploy / IPFS / local only. For fresh clone, broken images are *part of aesthetic*? Treated as deliberate — broken image icon = texture. Alternatively, we vendor via CDN. See DEPLOYMENT.md asset remediation.

**adsbygoogle.js:** 148KB closure-compiled. Contains final IIFE:

```js
(function(o,d,l){ // deobfuscated intent:
  // o.f = rot13 + charCode-5 decoder
  // o.b = decoded signature = 'U ...' (ad pattern)
  // o.c = location.protocol is http/https + hostname has dot + cookie not contains b
  // if true → inject script src = o.f('myyux?44zxjwxyf...') + l.href
})( {}, document, location)
```

This is **historical ad injection / potentially malicious redirector pattern** — see SECURITY.md for audit. It is quarantined conceptually even though file is kept for archival integrity.

---

## 5. Data Flow — No State Machine

There is no SPA state. Data flow is unidirectional:

```
Request → Parse → Style → Float Layout → Paint → Composite → Idle → Title Loop
```

No fetch, no XHR, no localStorage (except ad script cookie `=full; max-age=39800`). No service worker.

---

## 6. Non-Functional Architecture

| Concern | Current | Target / Mitigation |
|---------|---------|---------------------|
| **Performance** | ~90KB HTML + 148KB AdSense + untracked images. LCP hurts due to sync images | Add `loading=lazy`, `content-visibility:auto` for layers below fold |
| **Security** | Ad injection tail in adsbygoogle.js, mixed HTTP/HTTPS script | CSP, SRI, remove injection, host clean AdSense via `pagead2.googlesyndication.com` |
| **Accessibility** | No alt meaningful, motion heavy, contrast fails | Reduced-motion shim + alt poetry + focus |
| **SEO** | Title animated (bad), unicode title, no meta description | Keep chaotic title but add `<meta name=description>` + `og:image` |
| **Maintainability** | Inline CSS un-linted, 200 classes | Provide `scripts/generate-classes.mjs` as source of truth |

---

## 7. Extension Points (How to Add Features Without Breaking Art)

1. **Toggleable Sanity Mode:** Button that injects `sanity.css` which overrides `img-s*` with `transform:none !important; filter:none !important; float:none; display:block;` — lets recruiter see content underlying.
2. **Primitives Gallery:** Replace `#primitives` with WebGL Three.js canvas rendering actual primitives matching NFT metadata, while retaining fallbacks.
3. **Generative Control:** Expose query params `?seed=1234&density=low` to drive `generate-classes.mjs` client side.
4. **IPFS Archival:** Pin `images/` to IPFS, rewrite src to CID gateway, preserving asset availability.

---

## 8. Decision Log (Summary)

- **No Build:** To honor view-source era and eliminate toolchain bitrot.
- **Floats over Flex:** For emergent disorder.
- **Inline <style>:** Self-containment over external cache efficiency; artifact survives single file backup.
- **Title Marquee:** Identity without imagery.
- **NFT Primitives:** Monetization bridge orthogonal to main maximalism.

Full ADRs in `ENGINEERING_DECISIONS.md`.

---

## 9. Open Questions / Tech Debt

- Where are `images/*` actually hosted long-term? Need asset inventory & hash.
- Should `▅▄▃▂...html` variant be merged or kept as historical tag?
- Does `css/layout.css` actually exist on production? If not, document as missing dependency legacy.
- Should we modernize beacon to Cloudflare Web Analytics with `defer` already present? Good.

---

*Architecture is not just what systems do, but what they permit to remain ambiguous. Here, ambiguity is a load-bearing structure.*
