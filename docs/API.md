# API.md — Public Surface & Contract Documentation

> The site has no REST API, but has **implicit APIs**: DOM hooks, JS globals, third-party bridges, and URL short-links. Documented here for integrators, remixers, and archivists.

---

## 1. DOM API — Selectors as Contract

These selectors are stable interfaces for tooling, testing, CSS overrides, and JS extensions.

| Selector | Type | Stability | Description |
|----------|------|-----------|-------------|
| `.container` | div | Stable | Root collage container |
| `#layer-1` ... `#layer-5` | div.layer | Stable | Layer compositor entry points |
| `#video video` | video | Stable | Ambient loop element |
| `#primitives` | div | Stable | NFT primitive bridge container |
| `#primitives a` | anchor | Semi-stable (URLs may change) | Outbound to Foundation.app |
| `.img-s1` ... `.img-s100` | class | Stable (200 classes) | Generative image treatments |
| `.txt-s1` ... `.txt-s100` | class | Stable | Text treatments |
| `.welcome` | div | Stable | Hero identity with drop-shadow |
| `title` | document.title | Dynamic | Mutated by `animateTitle()` |

**Usage Example — Sanity Mode Toggle:**

```js
// Override all generative treatments via higher specificity
document.querySelectorAll('[class^="img-s"],[class^="txt-s"]').forEach(el=>{
  el.style.transform='none'; el.style.filter='none'; el.style.float='none';
});
```

**CSS Override Hook:**

```css
/* Consumer-facing theme override */
body.sanity-mode .layer * {
  animation: none !important;
  filter: none !important;
  transform: none !important;
  float: none !important;
  clear: both !important;
}
```

---

## 2. JavaScript API — Global Functions

### 2.1 `animateTitle()`

**Signature:**

```js
function animateTitle(): void
```

**Globals it depends on:**

```js
var message: string[] // 12 frames
var i: number // current index
```

**Behavior:**

- Mutates `document.title` to `message[i]`
- Increments `i` modulo length
- Schedules self via `setTimeout('animateTitle()', 200)` (legacy eval string)

**Public Extraction Proposal (non-breaking):**

```js
window.YYYYYYY = window.YYYYYYY || {};
window.YYYYYYY.titleFrames = message;
window.YYYYYYY.stopTitle = () => clearTimeout(nextTimeout);
```

**Remix Example:**

```js
// Custom tempo
const original = animateTitle;
let speed = 500;
function slowMarquee(){
  i = (i+1)%message.length;
  document.title = message[i];
  setTimeout(slowMarquee, speed);
}
```

### 2.2 Ad Runtime Globals

`adsbygoogle.js` introduces:

```js
window.adsbygoogle : Array | Object
```

And at tail, creates:

```js
// obfuscated injection vars
o.f : decoder function
o.b : signature string
o.c : condition bool
o.s : injected script element
```

**Status:** Untrusted. Do NOT depend. See SECURITY.md.

### 2.3 Cloudflare Beacon

```js
// loaded defer, exposes:
window.__cfBeaconData? // internal
```

Telemetry payload defined in `data-cf-beacon` attr:

```json
{"rayid":"846b4ef4cd7d0df4","version":"2023.10.0","r":1,"token":"76c14761b5004a4db7e0ea34db8637a4","b":1}
```

---

## 3. URL Short-Link API `/l/*`

Observed routes:

| Path | Expected Behavior (Hypothesis) | Type |
|------|-------------------------------|------|
| `/l/iii` | Possibly interactive index / iii.links? | internal labyrinth |
| `/l/data` | Data dump, maybe JSON / archive | data portal |
| `/l/gv` | Likely "gallery viewer"? | viewer |
| `/l/x` | Experimental / close / delete? | easter egg |
| `/l/link` | Links page mentioned in span | link farm |
| `/l/teapot` | References HTCPCP 418 "I'm a teapot" | RFC homage |
| `/l/p` | "Please take a calm walk and remember the people here are real" anchor | poetic pause |

**Contract:**

- Short-links are opaque; they are part of UX as mystery.
- They may redirect to external or internal content.
- Depict as internal API — no guarantee stable, but pattern `/l/{token}` is reserve.

**If re-implementing (proposal):**

```js
// vite / cloudflare worker
app.get('/l/:slug', (req,res)=>{
  const map = { iii: '/archive.html', data: '/data.json', ... };
  res.redirect(map[slug] || '/');
});
```

---

## 4. Media API

### Video

```html
<video autoplay muted loop disablepictureinpicture>
  <source src="media/ballbounce.ogg" type="video/mp4">
</video>
```

**Methods exposed via DOM:**

```js
document.querySelector('#video video').pause()
document.querySelector('#video video').playbackRate = 0.5
```

**Note:** MIME mismatch — file `.ogg` served as `video/mp4`. For robustness, accept both.

### Images

No API; but `src` attributes constitute content API. Inventory script could fetch list:

```js
[...document.images].map(i=>i.getAttribute('src'))
```

---

## 5. CSS API — Custom Properties (Proposed)

Currently none. Proposal for future theme toggling:

```css
:root{
  --yyyy-bg: url('images/Japanese Candy Box Collage 1.jpg');
  --yyyy-scroll-duration: 900s;
  --yyyy-blur-max: 30px;
}
```

Consumers could override via inline style.

---

## 6. NFT Primitive Bridge — External API

HTML contains anchors to Foundation.app:

```
https://foundation.app/@yyyyyyyinfo/foundation/12251 → sphere
https://foundation.app/@yyyyyyyinfo/foundation/19041 → cone
https://foundation.app/@yyyyyyyinfo/foundation/99300 → torus
https://foundation.app/@yyyyyyyinfo/yyyyyyyinfo/1 → pyramid
```

**Foundation.app API:**

- Foundation exposes no public REST for metadata without auth, but IPFS metadata possibly via `https://foundation.app/api/...` — undocumented.
- For integration, use opensea or foundation subgraph if migrating to decentralized pinning.

**Proposed structured data (to be added):**

```html
<script type="application/ld+json">
{
  "@context":"https://schema.org",
  "@type":"VisualArtwork",
  "name":"yyyyyyy.info — sphere",
  "url":"https://foundation.app/.../12251",
  "artMedium":"PNG + On-chain ERC-721"
}
</script>
```

---

## 7. Events

No custom events dispatched currently.

Proposed:

```js
// dispatch when layer enters viewport
const ev = new CustomEvent('yyyyyyy:layerVisible',{detail:{id:'layer-2'}});
window.dispatchEvent(ev);
```

---

## 8. Versioning & Compatibility

- HTML file is self-versioned via git commit & filename variant (second snapshot file = v0.2?).
- API stability: **DOM selectors are semver-major** — removing `#primitives` is breaking.
- Title marquee frames are **minor** — additions okay, removal changes identity.

---

## 9. CLI / Tooling API (scripts/)

- `scripts/generate-classes.mjs` proposed interface:

```bash
node scripts/generate-classes.mjs --seed yyyyyyy --count 100 --out generated.css
```

- `scripts/audit-links.mjs`:

```bash
node scripts/audit-links.mjs --file index.html --check-external
# outputs dead links, Foundation.app 404s, images/missing
```

---

*An API is not only endpoints. It is any surface that another human or machine chooses to build upon. Document those surfaces even if they were unintentional.*
