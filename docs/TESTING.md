# TESTING.md — Testing Strategy for a Maximalist Artifact

> Testing a chaotic site is not about asserting perfection — it's about guarding against catastrophic failure while permitting visual entropy.

---

## 1. Testing Philosophy

| Traditional Site Test | Adapted for yyyyyyyy.info |
|-----------------------|---------------------------|
| Pixel-perfect snapshot | **Smoke test** — does site paint, not is it pixel identical |
| Unit tests for functions | **Contract test** — Do selectors exist? Do layers render? Does title loop run? |
| Linter must pass strict | **Lint docs & scripts**, allow `index.html` generative block to stay unlinted |
| Accessibility 100 score | **Accessibility with intent** — reduced-motion toggle present, alt for meaningful images, not texture dictatorial |

---

## 2. Levels of Testing

### L0 — Static Audit (CI, 10s)

- **HTML validity** (non-gating, informational):
  ```bash
  npx html-validate index.html # warnings expected for blink etc
  ```
- **Link audit** (`scripts/audit-links.mjs`):
  - Checks `images/*` existence
  - Checks `/l/*` not 404 (if mapping known)
  - Checks Foundation.app links not 404
  - Checks `css/layout.css` present / optional
  ```bash
  node scripts/audit-links.mjs
  # Expected output: list of missing images (informational), broken Foundation links (must fail)
  ```

- **File size budgets:**
  - `index.html` < 250KB (currently ~90KB ✓)
  - `adsbygoogle.js` must NOT grow beyond 160KB without review
  - No image > 2MB raw

### L1 — Rendering Smoke (Playwright, 30s)

```js
// tests/smoke.spec.js pseudo
import { test, expect } from '@playwright/test';
test('layers render', async ({ page })=> {
  await page.goto('http://localhost:8000');
  await expect(page.locator('#layer-1')).toBeVisible();
  await expect(page.locator('#layer-2')).toBeVisible();
  await expect(page.locator('#primitives a')).toHaveCount(4);
});
test('title animates', async ({ page })=>{
  await page.goto('http://localhost:8000');
  const t1 = await page.title();
  await page.waitForTimeout(300);
  const t2 = await page.title();
  expect(t1).not.toEqual(t2); // title should have mutated
});
```

Run:
```bash
npx playwright test --project=chromium
```

### L2 — Visual Regression (Percy / Playwright Screenshot, manual)

Not strict pixel diff — use human-in-loop.

```bash
npx playwright screenshot http://localhost:8000 screenshot.png --full-page
# Compare side-by-side with prior screenshot via ImageMagick or visual
```

**Threshold:** Allow 15% diff due to float reflow per viewport. Only fail if >70% blank or primitives missing.

### L3 — Performance Baseline (Lighthouse, informational)

```bash
npx lighthouse http://localhost:8000 --only-categories=performance,accessibility,best-practices --output=json --output-path=report.json
```

Expect Performance ~20-40 (due to filters, images). Track delta — fail if drops >15 points from baseline stored in `docs/performance-baseline.json`.

### L4 — Accessibility Pass (axe-core + manual)

```bash
npx axe-cli http://localhost:8000 --save results.json
```

Manual checklist:

- [ ] Can navigate primitives via Tab?
- [ ] Is there reduced-motion toggle or media query?
- [ ] Do decorative `txt-s*` spans with 6px have `aria-hidden=true`?
- [ ] Does alt text for primitives meaningfully describe?

---

## 3. Script Implementations

### `scripts/audit-links.mjs` skeleton

```js
import { readFileSync, existsSync } from 'fs';
const html = readFileSync('index.html','utf8');
const imgSrcs = [...html.matchAll(/src="([^"]+)"/g)].map(m=>m[1]);
let missing=0;
for(const src of imgSrcs){
  if(src.startsWith('http')) continue;
  if(!existsSync(src)) { console.warn(`MISSING ${src}`); missing++; }
}
console.log(`Audit: ${imgSrcs.length} assets, ${missing} missing (expected some)`);
if(missing > 50) process.exit(1); // too many missing = broken deploy
```

### `scripts/capture.mjs` for visual record

```js
import { chromium } from 'playwright';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }});
await page.goto('http://localhost:8000');
await page.screenshot({ path: 'archive/screenshot-'+Date.now()+'.png', fullPage:true });
await browser.close();
```

---

## 4. CI Configuration (Proposed)

`.github/workflows/ci.yml`:

```yaml
name: ci
on: pull_request:
jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci --ignore-scripts
      - run: npm run lint
      - run: node scripts/audit-links.mjs
      - run: npx playwright install chromium
      - run: npx playwright test tests/smoke.spec.js
```

CI must NOT gate on Lighthouse score — informational artifact.

---

## 5. Test Data — Known Truths

| Selector | Expected Count | Assertion |
|----------|----------------|-----------|
| `img-s*` definitions in `<style>` | ~100 | `grep -c ".img-s" index.html` >= 90 |
| `txt-s*` definitions | ~100 | >=90 |
| `#layer-*` | 5 | fixed |
| `#primitives a` | 4 | fixed |
| `animateTitle` function | 1 | present |
| `backgroundScroll` keyframe | 1 | present |
| `video` source | 1 | src `media/ballbounce.ogg` |

---

## 6. What NOT to Test

- Do not test that `blink` renders blinking — browser dependent.
- Do not test exact matrix values — they are chaotic.
- Do not test adsbygoogle injection success — we aim to *prevent* it.

---

## 7. Manual QA Ritual (Before deploy, 5 minutes)

1. Open in Chrome, Firefox, Safari — resize 320→1920
2. Watch title mutate
3. Scroll top-bottom — any layer invisible?
4. Tab through site — primitives reachable?
5. Enable `prefers-reduced-motion` in DevTools emulation — verify reduced motion toggle if present.
6. Check Network tab — any 500, or mixed content warnings?

If all pass, ship.

---

*Tests are love letters to future maintainers who will wonder: is this chaos intentional or broken? Tests answer: intentional where flagged, broken where unflagged.*
