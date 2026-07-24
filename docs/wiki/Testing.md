> **Wiki navigation:** [[Home]] · [[Overview]] · [[System Architecture|System-Architecture]] · [[Setup]] · [[Configuration]] · [[Development Workflow|Development-Workflow]] · [[APIs & Interfaces|APIs-and-Interfaces]] · [[Deployment]] · [[Testing]] · [[Troubleshooting]] · [[Security]] · [[Contribution Guidelines|Contribution-Guidelines]] · [[Architecture Decisions|Architecture-Decisions]]

# Testing

## Testing philosophy

The site's visuals are intentionally unconventional, so automated tests should focus on invariants rather than aesthetic normalization. Pair machine checks with human visual review.

## Test pyramid for this repository

```mermaid
flowchart TD
  manual[Manual visual review] --> browser[Browser smoke tests]
  browser --> link[Link and asset integrity]
  link --> syntax[HTML/CSS/JS syntax checks]
  syntax --> git[Git diff hygiene]
```

## Minimum release gates

| Gate | Tooling | Blocks release when |
|---|---|---|
| HTML parses | Browser, validator, `tidy`/HTMLHint optional | Page is blank, malformed critical DOM, broken script syntax |
| Asset references | Custom script, DevTools network | Required local assets 404 unexpectedly |
| External links | Manual or link checker | Updated links are dead or unsafe |
| Console health | Browser DevTools | New uncaught exceptions appear |
| Visual smoke | Screenshots | Core composition regresses unintentionally |
| Security review | Checklist in [[Security]] | New unapproved third-party code or secrets appear |

## Local smoke test

```bash
python3 -m http.server 8080
# Open http://localhost:8080/
# In DevTools: Console + Network + Performance quick pass
```

## Asset integrity script

```bash
python3 - <<'CHECK'
from pathlib import Path
import re, sys
failed = False
for html in Path('.').glob('*.html'):
    text = html.read_text(encoding='utf-8', errors='replace')
    refs = sorted(set(re.findall(r"(?:href|src)=[\"']([^\"']+)", text)))
    for ref in refs:
        if ref.startswith(('http://', 'https://', '/', 'data:', 'mailto:', '#')):
            continue
        if not Path(ref).exists():
            print(f'{html}: missing local reference: {ref}')
            failed = True
sys.exit(1 if failed else 0)
CHECK
```

Use this as a warning if deployment supplies assets from another source; use it as a hard gate when the repository is the complete artifact.

## HTML structure checks

Optional with Node.js:

```bash
npx html-validate index.html
```

Optional with Python libraries if installed:

```bash
python3 -m pip install --user html5validator
html5validator --root . --also-check-css
```

Do not allow a formatter to rewrite the whole file unless that is the explicit goal.

## Link checks

For external links changed in a PR:

```bash
python3 - <<'CHECK'
from pathlib import Path
import re
urls = set()
for html in Path('.').glob('*.html'):
    urls.update(re.findall(r"https?://[^\"'<>\\s]+", html.read_text(encoding='utf-8', errors='replace')))
for url in sorted(urls):
    print(url)
CHECK
```

Then manually verify URLs or run an approved link checker. Be cautious with aggressive automated link checking against third-party sites.

## Accessibility checks

The artwork may be deliberately nonstandard, but the site can still improve baseline accessibility:

- Ensure meaningful images have `alt` text.
- Decorative images may use empty `alt=""` if they are truly decorative.
- Avoid adding autoplay audio without controls.
- Validate keyboard navigation for links.
- Confirm extreme animation does not make navigation impossible.

## Performance checks

Use browser DevTools Lighthouse or Performance panel to observe:

- Total transfer size.
- Number of image requests.
- Long main-thread tasks from scripts.
- Layout shifts caused by images without dimensions.
- Cache effectiveness on repeat loads.

## Visual regression option

If the project becomes active, add Playwright screenshots:

```bash
npm init -y
npm install --save-dev @playwright/test
npx playwright install --with-deps chromium
```

Example target:

```ts
import { test, expect } from '@playwright/test';

test('home renders', async ({ page }) => {
  await page.goto('http://localhost:8080/');
  await expect(page).toHaveScreenshot('home.png', { fullPage: true });
});
```

Introduce this only after agreeing on acceptable visual drift thresholds.

---

**Maintainer note:** Keep this page implementation-aware. If repository structure, hosting, routes, or third-party integrations change, update this wiki in the same pull request.
