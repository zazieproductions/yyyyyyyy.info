# DEVELOPMENT.md — Contributor & Maintainer Guide

## Philosophy

Develop this project like maintaining a **folk instrument** — respect its tuning (even if out-of-tune by modern standards), document its quirks, add new strings carefully.

---

## 1. Branch Strategy

- `main` — production equivalent, what `yyyyyyyy.info` serves
- `arena/*` — experimental forks (this session branch) for Arena AI tasks
- Feature branches: `feat/sanity-toggle`, `feat/generative-script`, `docs/architecture-expansion`

**Do not push directly to `main`** unless archival snapshot. Use PR.

---

## 2. Coding Conventions

### 2.1 HTML

- Keep single-file philosophy for canonical artifact.
- No `<div>` soup refactor to semantic `<section>` unless adding aria roles alongside existing.
- Attributes order: `src`, `class`, `width`, `height`, `alt`
- Inline `width/height` required for img-s* to preserve layout intent even if image broken.
- Preserve historical entities (`&nbsp;`) as texture.

### 2.2 CSS — Generative Classes

- Never reuse number for new class; invent new number or add suffix like `img-s101`.
- Order properties: `float`, `vertical-align`, `background-*`, `filter`, `opacity`, `border-*`, `transform`
- Filters order canonical: `blur() → drop-shadow() → hue-rotate() → saturate() → invert() → opacity()` — consistent order aids diffing.
- Values: prefer `rgba()` over hex for texture classes; named colors for legacy feel.
- `matrix()` values: document origin if possible (e.g., `/* derived from rotation 45deg + scale 3x */`)

### 2.3 JS

- Legacy `animateTitle` stays ES5, no arrow functions — preserves archival voice.
- Modern scripts in `scripts/` may use ES2022 modules.
- Never rely on bundler globals in `index.html`.

### 2.4 Assets

- Max GIF size: 1MB. Above, convert to silent MP4 loop:
  ```bash
  ffmpeg -i input.gif -movflags faststart -pix_fmt yuv420p -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" loop.mp4
  ```
- Use `loading="lazy"` and `decoding="async"` for images below first fold (layer-3+).

---

## 3. Generative Scripting — `scripts/generate-classes.mjs`

Proposed script (reference implementation) — creates `dist/generated.css` with seeded entropy.

**Why this matters:** Shows portfolio reviewer you can codify chaotic aesthetics — not just produce manually.

Reference snippet (create file if not present):

```js
import seedrandom from 'seedrandom'; // optional dep, or use simple LCG

function rng(seed){
  let s = 0; for(let c of seed) s = (s*31 + c.charCodeAt(0)) >>>0;
  return ()=> (s = (s*1664525 + 1013904223)>>>0)/4294967296
}

const rand = rng('yyyyyyy');
const pick = arr => arr[Math.floor(rand()*arr.length)];

const floats = ['left','right','none'];
const clears = ['left','right','both','none'];
const families = ['monospace','cursive','serif','sans-serif'];
const decorations = ['blink','overline','underline','line-through','none'];

for(let i=1;i<=100;i++){
  const f = pick(floats);
  const blur = (rand()*30).toFixed(1);
  const hue = Math.floor(rand()*360);
  const matrix = Array.from({length:6}, ()=> (rand()*4.9+0.1).toFixed(1)).join(',');
  console.log(`.img-s${i}{float:${f};filter:blur(${blur}px) hue-rotate(${hue}deg);transform:matrix(${matrix});}`);
}
```

**Usage:**

```bash
node scripts/generate-classes.mjs > generated.css
# Manually curate result into index.html
```

Document seed used for edition.

---

## 4. Debugging Float Chaos

Chrome DevTools has no float visualizer, but you can approximate:

```js
// Highlight float collisions
document.querySelectorAll('[class^="img-s"],[class^="txt-s"]').forEach(el=>{
  if(getComputedStyle(el).float !== 'none'){
    el.style.outline = '1px solid magenta';
  }
});
```

- Use **Rendering → Layout Shift Regions** to see reflow storms on resize.
- Resize viewport slowly 320px ↔ 1920px; watch emergent masonry — record video for portfolio.

---

## 5. Performance Guidelines While Preserving Art

- **Do:** Add `content-visibility:auto` to `#layer-4`, `#layer-5` — offscreen layers skip paint until near viewport.
- **Do:** Add `contain: layout paint;` to `.layer` to isolate reflow.
- **Don't:** Remove filters wholesale — instead reduce `blur()` max from 30px to 20px on mobile via media query.
- **Example media mitigation:**
  ```css
  @media (max-width: 600px){
    [class^="img-s"]{ filter: blur(5px) !important; }
  }
  ```

---

## 6. Accessibility Progressive Enhancement

Add file `css/sanity.css` (optional) and toggle:

```html
<button id="a11y-toggle" aria-pressed="false">Reduce motion</button>
<script>
  document.getElementById('a11y-toggle').addEventListener('click', e=>{
    document.body.classList.toggle('reduced-motion');
    e.target.setAttribute('aria-pressed', document.body.classList.contains('reduced-motion'));
  });
</script>
<style>
  body.reduced-motion *{ animation:none !important; transition:none !important; }
  body.reduced-motion [class^="img-s"]{ filter:none !important; transform:none !important; }
</style>
```

This demonstrates a11y care without bleaching original.

---

## 7. Testing Strategy (Refer TESTING.md)

- Link audit before each deploy.
- Visual snapshot diff with `playwright`.
- Manual screen reader pass: VoiceOver reading order vs visual order — note divergence, add `aria-hidden` where texture purely decorative.

---

## 8. Commit Message Conventions

Conventional Commits:

- `feat(layer): add ...`
- `fix(asset): lazyload gif`
- `docs(architecture): expand C4 diagram`
- `perf(filter): reduce blur on mobile`
- `a11y: add reduced-motion shim`
- `chore: vendor placeholder images`
- `refactor(gen): extract generate-classes script`

---

## 9. Release Tagging

- Tag snapshots as `v0.1.0-geocities`, `v1.0.0-brutalist`, `v1.2.0-nft-bridge` etc.
- Use annotated tags:
  ```bash
  git tag -a v1.2.0 -m "Sanity toggle + docs overhaul"
  git push origin v1.2.0
  ```

---

## 10. Code Review Checklist (For maintainer)

- [ ] Does PR preserve chaotic intent? (Ask: would this make site *too* clean?)
- [ ] Does PR add asset size >2MB without justification?
- [ ] Are new `img-s*` classes unique? No duplicate numbers unless intentional?
- [ ] Does docs PR update both README + relevant `docs/*.md`?
- [ ] Is `adsbygoogle.js` touched? If so, security review required.
- [ ] Have you checked `prefers-reduced-motion` impact?
- [ ] Screenshots included?

---

*Good development culture for experimental art respects that the artifact is both code and performance. Review the performance, not just the code.*
