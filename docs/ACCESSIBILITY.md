# ACCESSIBILITY.md — Aesthetics & Access Coexistence

## Thesis

Chaos is not an excuse for exclusion. `yyyyyyyy.info` is maximalist *by choice*, but accessibility is **negotiable polish**, not sacrificial. We can keep vibe + improve access 60% with low-effort additives.

> **WCAG 2.2 Target:** Level AA where feasible, with documented exceptions flagged as artistic intent, mitigated via toggle.

---

## 1. Current Barriers Audit

| Barrier | Severity (Deque) | User Impact | Cause |
|---------|------------------|-------------|-------|
| Missing alt text on >60 images | Critical | Screen reader announces filename, not meaning | Asset ingested without alt |
| Low contrast combos (lime on teal, aqua on transparent) | Serious | Low vision fails | Generative color randomness |
| `text-decoration:blink` | Moderate | Cognitive / seizure | Historical homage |
| No `prefers-reduced-motion` support | Serious | Vestibular | Background scroll 900s + anim 2-5s |
| Reading order vs visual order mismatch (floats) | Serious | SR linearizes differently than visual | Float chaos |
| Tiny fonts 6-8px | Moderate | Low vision | `txt-s57` 6px etc |
| Title marquee changes every 200ms | Moderate | SR may announce title changes | Live Title |
| Autoplaying video without controls | Moderate | Cognitive, data | `video` muted loop |
| No skip link, no landmark | Minor | Keyboard | Single-page artifact |

---

## 2. Mitigation Strategy — Additive, Not Reductive

### 2.1 Reduced Motion Shim (Must)

Add to `<head>` or `css/sanity.css`:

```css
@media (prefers-reduced-motion: reduce) {
  body, body::before { animation: none !important; }
  [class^="img-s"], [class^="txt-s"] { animation: none !important; transition: none !important; }
  #video video { display: none; } /* or pause */
}
```

JS counterpart:

```js
const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
if(mediaQuery.matches){
  document.querySelectorAll('video').forEach(v=>v.pause());
}
```

### 2.2 Toggle Button (Recommended Portfolio-Elevating Feature)

```html
<button id="a11y-toggle"
  aria-pressed="false"
  aria-label="Reduce motion and simplify filters for accessibility"
  style="position:fixed; top:1rem; right:1rem; z-index:9999; background:#000; color:#fff; border:2px solid #fff; padding:0.5rem;">
  ♿ Reduce chaos
</button>
```

JS:

```js
const btn = document.getElementById('a11y-toggle');
btn?.addEventListener('click', ()=>{
  const active = document.body.classList.toggle('a11y-reduced');
  btn.setAttribute('aria-pressed', active);
  localStorage.setItem('yyyy-a11y', active?'1':'0');
});
if(localStorage.getItem('yyyy-a11y')==='1') document.body.classList.add('a11y-reduced');
```

CSS:

```css
body.a11y-reduced *{
  animation:none !important;
  filter:none !important;
  transform:none !important;
}
body.a11y-reduced [class^="txt-s"]{
  background:black; color:white; opacity:1 !important;
  float:none !important; clear:both !important; 
  font-size:16px !important; line-height:1.5 !important;
}
body.a11y-reduced #video{ display:none; }
```

This demonstrates **dual-mode design** — crucial recruiter signal: you can serve chaos and calm from same codebase.

### 2.3 Alt Text — Poetic but Functional

Current:

```html
<img src="images/network.gif" alt="network.gif">
```

Presently filename, not description. Improvement template:

```html
<img src="images/network.gif" alt="low-res 90s internet iconography: globe with network lines, 64x54px, dithered">
```

For pure texture images (e.g., `delicious-icon.gif` reused as pattern):

```html
<img src="..." alt="" aria-hidden="true"> <!-- decorative -->
```

Guideline:

- If image conveys content (graph.png, monkey_motion_capture.jpeg) → descriptive alt 5-12 words.
- If image is texture/border pattern → `alt="" aria-hidden="true"`.
- For NFT primitives — good already but add dimensions: `alt="3D sphere primitive, 512x512, white studio lighting, representing first 3D exercise"`

### 2.4 Contrast — Fix Worst 20%

Don't fix all — fix worst offenders where text intended to be legible.

Audit list (manual):

- `txt-s57` 6px red tiny + blink + dotted border → pure texture → mark `aria-hidden=true` and leave.
- `txt-s79` 25px cursive navy on unknown bg — likely legible but check ratio.
- `txt-s37` purple on unknown — add background if intended legible.

Proposal script:

```js
// Find low contrast via axe or manual: mark with data-contrast="low"
document.querySelectorAll('.txt-s*').forEach(el=>{
  // compute contrast vs computed background (heuristic)
});
```

Add `data-a11y="texture"` vs `data-a11y="content"` attributes to distinguish.

### 2.5 Semantic Landmarks (Low Hanging Fruit)

Add ARIA without structural change:

```html
<div id="layer-1" role="banner" aria-label="welcome identity"></div>
<div id="layer-2" role="main" aria-label="primary collage midden"></div>
<div id="primitives" role="navigation" aria-label="NFT primitive shrine"></div>
```

### 2.6 Reading Order — Float vs DOM

Screen reader reads DOM order, not float visual placement. Since DOM order == float entry order roughly, it's okay-ish. But to improve:

- Keep narrative anchors early in DOM even if floated far.
- Avoid `float:right` pulling preceding text out of logical flow if it's warning.

### 2.7 Video

Add:

```html
<video ... aria-label="ambient loop of bouncing blob, silent, decorative">
```

And ensure `muted` present (already) — no audio autoplay violation.

---

## 3. Screen Reader Testing Procedure

1. Enable VoiceOver (macOS Cmd+F5) → navigate with Tab
2. Verify primitives are announced as links with meaningful names
3. Verify toggle button announced
4. Verify decorative spans with `aria-hidden` not read
5. Verify no aria live title announcements annoy (title changes should NOT fire live region)

Check title marquee not exposed as live region — `document.title` changes generally not announced aggressively by SR unless focus on title; acceptable.

---

## 4. Keyboard Navigation

- All interactive elements must be reachable via Tab: `a`, `button`, `video` maybe.
- Ensure `primitives` links have visible focus:
```css
#primitives a:focus{ outline: 3px solid aqua; outline-offset: 2px; }
```

- Ensure toggle button reachable (fixed top-right).

---

## 5. Seizure & Vestibular

- No element flashes >3 times/sec — title marquee 5fps but title bar not content area, acceptable.
- Animations with `blink` may cause photosensitivity — hide under reduced-motion.
- `backgroundScroll` 900s is slow — not problematic.

---

## 6. Documentation & Statement

Include in README or footer:

```html
<p id="a11y-statement" style="position:fixed; bottom:0; left:0; font-size:12px; background:#fff; color:#000; padding:4px;">
  This site is intentionally maximalist. A reduced-motion / high-contrast mode is available via ♿ button or your OS setting.
</p>
```

Portfolio signal: you acknowledge accessibility critique and responded with design, not defensiveness.

---

## 7. Future Audit Checklist

- [ ] `axe-core` scan no critical for primitives
- [ ] Lighthouse Accessibility score >80 in `?perf=low` mode (even if normal mode ~50)
- [ ] Manual VoiceOver pass completed
- [ ] Reduced-motion toggle persists via localStorage
- [ ] Focus visible styles present
- [ ] All decorative images `alt=""`

---

*Accessibility is not sanitization. It's providing multiple on-ramps to same chaotic city. Some visitors take highway with clear signage; others parachute into downtown. Both are valid arrivals.*
