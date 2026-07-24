# PERFORMANCE.md — Budgets, Metrics, and Honest Tradeoffs

## Status: Intentionally Non-Performant, But Measured

> This site fails Lighthouse on purpose — but we know *why* it fails and have levers to mitigate without sterilizing aesthetic. Performance is a composition constraint, not enemy.

---

## 1. Baseline Metrics (as of 2024-11 audit, local no-cache)

| Metric | Value (desktop) | Value (mobile Moto G4) | Target (this project) | Industry Standard Target |
|--------|------------------|------------------------|-----------------------|--------------------------|
| **index.html transfer** | ~92KB | ~92KB | <150KB ✓ | <100KB |
| **adsbygoogle.js** | 148KB closure | same | <160KB, ideally removed | <50KB 3p |
| **Images (if vendored)** | ~8MB estimated if full set | same | <4MB after WebM conversion | <1MB |
| **LCP** | 2.8s (background JPEG) | 4.5s | <3s desktop, <5s mobile (accept) | <2.5s |
| **CLS** | 0.45 (float reflow) | 0.6 | <0.5 (accept) | <0.1 |
| **TBT** | 20ms (no main thread work) | 80ms | <100ms ✓ | <200ms |
| **FID / INP** | ~16ms | ~80ms | <100ms ✓ | <100ms |
| **Composite Layers** | ~120 (filters) | ~150 | <200 | <50 |

**Interpretation:** Main bottleneck is **paint & composite**, not JS. Filters (`blur`, `drop-shadow`) each create stacking context + GPU texture upload. That's cost of aesthetic.

---

## 2. Performance Budget (project-specific)

```json
{
  "html": "150KB max",
  "js_3p": "160KB max",
  "img_total": "5MB warning, 8MB error",
  "img_single": "1MB max GIF, 500KB max JPEG/PNG",
  "filter_blur_max": "30px desktop, 10px mobile",
  "animations_concurrent": "<5 animated nodes concurrently",
  "backgroundScroll_duration": "900s (don't lower <300s, becomes distracting)"
}
```

Exceeding budget doesn't block merge but requires ADR.

---

## 3. Bottleneck Anatomy

### 3.1 Float Layout Thrashing

- Float algorithm is O(n^2) worst-case when many floats with clear. With 100 floats, layout cost ~16ms desktop. Acceptable.
- No layout thrashing from JS — good.

### 3.2 Filter Stack

Each filtered element:

```
Paint → GPU texture → Filter shader (blur radius * saturate * hue)
```

Blur radius 23px is expensive — Gaussian blur sigma ~ radius /3. 23px → 7.6 sigma → large kernel.

Mitigation proposal (without removing):

```css
@media (max-width: 768px){
  [class^="img-s"]{ filter: blur(5px) saturate(120%) !important; }
  [class^="txt-s"]{ text-shadow: none !important; }
}
```

Reduces shader cost 4x on mobile.

### 3.3 Background Scroll

`background-position` animation triggers **paint** (not compositor-only). But background is on `body`, large area → each frame paint full viewport. However duration 900s → only ~0.2px per frame at 60fps → browser can throttle.

Better: promote to pseudo-element with `transform: translateX()` → compositor-only:

```css
body::before{
  content:''; position:fixed; inset:0;
  background: url(...); 
  animation: bgTranslate 900s linear infinite;
  z-index:-1;
}
@keyframes bgTranslate{ from{transform:translateX(0)} to{transform:translateX(-4000px)} }
```

Proposed optimization — compositor-only, reduces main-thread paint.

### 3.4 AdSense

`adsbygoogle.js` is 148KB parsed even if no ad slot present. Parse cost ~60ms main thread on mobile.

Recommendation for portfolio purity: remove entirely, or load only after `load` event and only if `?ads` param present.

---

## 4. Optimization Opportunities (Preserve Vibe)

| Opportunity | Effort | Impact | Vibe Risk | Recommendation |
|-------------|--------|--------|-----------|----------------|
| Add `loading=lazy` to below-fold images | Low | LCP -400ms | Low | Do |
| Add `decoding=async` to all images | Low | TBT -10ms | None | Do |
| `content-visibility:auto` on #layer-4/5 | Low | Initial paint -30% | Low | Do |
| `contain:layout paint` on .layer | Low | Layout scope isolation | None | Do |
| Convert >500KB GIFs to WebM loop | Medium | MBs saved | Medium (gif texture lost) | Do selectively, keep orig as fallback |
| Remove `adsbygoogle.js` | Low | -148KB + parse | None (improves purity) | Do for main branch |
| Replace `background-position` anim with transform | Medium | Main-thread → compositor | None | Do |
| Limit blur to 15px max | Low | Paint -40% | Medium (desaturation) | Do mobile only |
| Provide sanity toggle that removes filters | Medium | User-controlled | Low (adds feature) | Do |

---

## 5. Measurement Workflow

### Local Lighthouse

```bash
npm run build # if using vite
npx lighthouse http://localhost:8000 --view --only-categories=performance
```

Save baseline:

```bash
npx lighthouse http://localhost:8000 --output=json --output-path=docs/performance-baseline.json
```

Compare PR vs baseline — script can compute delta.

### DevTools Profiling

- Open Chrome DevTools → Performance → Record load → Analyze:
  - Look for **Recalculate Style** >50ms → too many selectors.
  - **Paint** >20ms → filter bloat.
  - **Composite Layers** count in Layers panel.

### RUM (Real User)

Cloudflare beacon already provides RUM-ish data via `data-cf-beacon`. For richer, add Cloudflare Web Analytics (privacy-preserving).

---

## 6. Progressive Enhancement Strategy

Offer query param based performance tiers:

- `?perf=low` → no filters, no background anim, lazy all — for low-end device / recruiter quickly scanning.
- `?perf=high` (default) → full chaos.

Implementation:

```js
if(new URLSearchParams(location.search).get('perf')==='low'){
  document.documentElement.classList.add('perf-low');
}
```

CSS:

```css
.perf-low [class^="img-s"]{ filter:none !important; transform:none !important; }
.perf-low body{ animation:none !important; }
```

---

## 7. Caching Strategy

Static assets are immutable by content-address? Currently not — filenames generic. Proposed headers:

```
Cache-Control for index.html: public, max-age=300, s-maxage=60, stale-while-revalidate=86400
Cache-Control for images/*: public, max-age=31536000, immutable
Cache-Control for adsbygoogle.js: public, max-age=3600
```

Cloudflare edge should honor.

---

## 8. Bottom Line

- LCP ~3s is fine for art page.
- Your portfolio reviewer will not penalize Lighthouse 30 if you can articulate *why* score low and what you would do if this were client site.
- Demonstrate ability to measure and mitigate while preserving vision — that is senior signal.

---

*Performance is not about scoring 100. It's about choosing which performances to optimize, and which poverties to embrace.*
