# COMPONENTS.md — Component Taxonomy & Interface Inventory

This document inventories every reusable component/ visual class in the system. Think of it as a design-system doc for a system that rejects systems.

---

## 1. Atom Layer — Generative Classes

### 1.1 `img-s*` — Image Treatment Atoms (100 variants)

**API:**

```html
<img src="images/..." class="img-s{1..100}" width="..." height="...">
```

**Behavioral Contract:**

- Visual effect only — no JS hook.
- `float` determines document flow disruption.
- `filter` determines GPU layer + color shift.
- `transform: matrix()` determines scale/skew — can overflow container, cause scrollbars as texture.

**Example Matrix:**

| Class | float | filter signature | transform magnitude | Border dialect |
|-------|-------|------------------|---------------------|----------------|
| `img-s1` | none | `blur(15px) hue-rotate(30deg)` | null | `bg-image` gradi.png |
| `img-s9` | left | none | `matrix(2.1,4.4,1.1,0.8,2.4,4.1)` | none |
| `img-s53` | none | `drop-shadow() hue-rotate() saturate()` | none | `border-left:6px ridge rgba()` |
| `img-s98` | right | `blur(23px) drop-shadow() saturate(175%)` | extreme `3.7,3.6,...` | none |

**Usage Guideline:**

- Do not reuse same class twice in viewport proximity unless intentional echo.
- Pair high-blur `img-s*` with dense `txt-s*` for legibility contrast.

### 1.2 `txt-s*` — Text Block Atoms (100 variants)

```html
<span class="txt-s{1..100}"> ... content ... </span>
```

**Properties Varying:**

- `float`, `clear`, `text-align` (left/right/center/justify)
- `font-size` 6px–32px
- `font-family`: monospace (hacker), cursive (Geocities), serif (academic), sans-serif (corporate) — semantic clash
- `color`: named web-safe hues (aqua, fuchsia, lime, navy) — intentionally web216 palette
- `text-decoration`: `blink` (deprecated, homage), `overline`, `underline`, `line-through`
- `text-shadow`: large offsets 1–30px, often aqua/fuchsia/black → vaporwave ghosting
- `opacity`: 0.1–0.91
- `border-*`: dotted dashed ridge double, often partially transparent rgba

**Legibility Spectrum:**

- `txt-s92` font-size 8px + dotted border = almost unreadable — texture first
- `txt-s79` font-size 25px cursive navy = highly legible — narrative anchor

**Content Contract:** spans can contain plain text, `<br>`, ASCII art, mojibake — any inline content. They are styled as blocks via float/clear.

### 1.3 `anim-*` — Keyframe Atoms (25 variants)

```css
@keyframes anim-23{0%{transform:matrix(...)}100%{transform:matrix(...)}}
.img-s43{animation:anim-23 3.3s ease infinite reverse;}
```

- 2 classes linked to anim: `img-s43` + `txt-s57`(`anim-1`) + `txt-s45`(`anim-17`) — most static, few animated — selective emphasis.

**Design rule:** <5% animated at any time — avoids total motion vomit, creates focal restlessness.

---

## 2. Molecule Layer — Layer Containers

Each layer is a `<div id="layer-N" class="layer">`. Layers have no intrinsic styling except possibly via `css/layout.css` — they serve as grouping for future toggling.

### `layer-1` / `.welcome`

- Contains `network.gif` + `welcome.gif` — 90s guestbook signifiers.
- Has `filter: drop-shadow(15px 15px 3px rgba(0,0,0,0.75))` giving slight lift.

**Extendability:** Add `data-layer="welcome"` for JS toggling.

### `layer-2`

- Highest density, core collage.
- Mix of `/l/*` anchor-wrapped images.
- Chainmail/mojibake + conceptual statements.

### `layer-3`

- Data visualization / motion capture images.
- "Hey everyone, I have a bunch of objects (30+, each very simple geometry)..." — narrative of vortex.

### `layer-4`

- Street/town building narrative, bench, shooting, etc.
- Contains duplicate narrative of layer-2 but with expanded prose.

### `layer-5`

- Archival / code snippets: `#!/bin/sh reiserfs`, `4455073812_c...` images.

### `video` layer

- Single `<video>` element — ambient orb.

### `primitives`

- 4x `<a><img></a>` to Foundation.

**Interface:** Layers could implement:

```html
<div class="layer" data-visible="true" aria-label="primary collage">
```

JS could toggle visibility for performance / a11y.

---

## 3. Organism Layer — Composite Patterns

### Pattern: Glitch Callout

```html
<img class="img-s75" src="free_motion-2.gif">
<span class="txt-s98">● pattern + unicode</span>
```

- Image left/right floating, text wraps, filter clash.

### Pattern: Encoded Debris

```html
<span class="txt-s52">USE WITH CAREFULLY...</span>
<span class="txt-s46">██████ ???</span>
```

- All-caps warning + block art — error screen aesthetics.

### Pattern: Philosophical Flood (variant file only)

Long prose spanning many sentences with `𓂀` glyphs — narrative organism.

### Pattern: Primitive Shrine

```html
<div id="primitives">
  <a><img alt="yyyyyyy.info:sphere"></a> *4
</div>
```

- Minimalist orthogonal grid vs rest maximalist — visual palette cleanser, exit portal.

---

## 4. Behavioral Components — JS

### `animateTitle`

- **Type:** IIFE-ish global function
- **Input:** none (reads `message` array)
- **Side Effect:** Mutates `document.title`
- **Lifecycle:** infinite loop until tab close
- **Testability:** Extract to module `titleMarquee.js` with `export function nextFrame(i)`

```js
// proposed refactored API
export const FRAMES = [ '▁▂▃▄▅▆▇ ...', ... ];
export function getNextIndex(i){ return i >= FRAMES.length-1 ? 0 : i+1 }
```

### Ad & Beacon Scripts

- `adsbygoogle.js` — third-party, `async`
- `beacon.min.js` — `defer`, `data-cf-beacon` token — passive

Should be considered **untrusted components** with separate documentation in SECURITY.md.

---

## 5. Props / Slots Inventory

| Component | Props (HTML attrs) | Slots (children) |
|-----------|--------------------|------------------|
| `img-s*` | `src`, `width`, `height`, `alt` (often missing) | none |
| `txt-s*` | `class` | text, `<br>` |
| `layer-*` | `id`, `class` | any `img-s*` + `txt-s*` + `a` + `img` |
| `video` | `autoplay`, `muted`, `loop` | `<source src type>` |
| `#primitives a` | `href`, `target=_blank`, `rel=nofollow` | `<img>` |

---

## 6. State & Lifecycle

There is no state library.

- **Mount:** Browser parses HTML
- **Layout:** Float algorithm resolves
- **Paint:** Filters → GPU layers
- **Idle:** backgroundScroll + title marquee + video loop continue
- **Unmount:** tab close

**No unmount cleanup** required for current JS. Future WebGL enhancements should add cleanup.

---

## 7. Extensibility Checklist

When adding a new component:

- [ ] Does it use existing `img-s*` / `txt-s*` vocabulary or require new entropy?
- [ ] Is it layer-bound? Assign to layer 2/3/4/5 semantically.
- [ ] Does it add network requests? Document in PERFORMANCE.md.
- [ ] Does it respect `prefers-reduced-motion`?
- [ ] Does it have alt / aria?
- [ ] Is it link-wrapped to `/l/` or external? Ensure `rel` attrs.

---

*In brutalism, decoration is crime, but accumulation is method. These components accumulate rather than decorate.*
