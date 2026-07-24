> **Wiki navigation:** [[Home]] · [[Overview]] · [[System Architecture|System-Architecture]] · [[Setup]] · [[Configuration]] · [[Development Workflow|Development-Workflow]] · [[APIs & Interfaces|APIs-and-Interfaces]] · [[Deployment]] · [[Testing]] · [[Troubleshooting]] · [[Security]] · [[Contribution Guidelines|Contribution-Guidelines]] · [[Architecture Decisions|Architecture-Decisions]]

# Setup

## Prerequisites

| Tool | Required | Why |
|---|---:|---|
| Git | Yes | Clone, branch, review diffs |
| Modern browser | Yes | Runtime validation |
| Python 3 or Node.js | Recommended | Run a local static server and simple validation scripts |
| `gh` CLI | Optional | Repository/wiki/PR operations |

No package installation is currently required because the repository does not define an application dependency manifest.

## Clone

```bash
git clone https://github.com/zazieproductions/yyyyyyyy.info.git
cd yyyyyyyy.info
```

## Serve locally

Use a static server instead of opening `index.html` directly. This catches path, MIME type, and route behavior closer to production.

### Python

```bash
python3 -m http.server 8080
# open http://localhost:8080/
```

### Node.js

```bash
npx http-server . -p 8080
# open http://localhost:8080/
```

## Smoke-test checklist

1. `/` returns `index.html`.
2. Browser console has no unexpected syntax errors.
3. Network panel shows expected assets; investigate 404s.
4. Animated title runs without blocking rendering.
5. External links open intentionally and safely.
6. The alternate HTML file can be opened if it is part of the reviewed change.

## UTF-8 and shell safety

The repository contains a filename with spaces, symbols, and Unicode characters. Always quote paths:

```bash
ls -lb
python3 - <<'CHECK'
from pathlib import Path
for html in Path('.').glob('*.html'):
    print(repr(html.name))
CHECK
```

Avoid scripts that assume ASCII-only filenames.

## Current-state validation helper

This quick script lists local references and highlights missing files in the checkout:

```bash
python3 - <<'CHECK'
from pathlib import Path
import re
for html in Path('.').glob('*.html'):
    text = html.read_text(encoding='utf-8', errors='replace')
    refs = re.findall(r"(?:href|src)=[\"']([^\"']+)", text)
    print(f'\n{html}: {len(refs)} references')
    for ref in sorted(set(refs)):
        if ref.startswith(('http://', 'https://', '/', 'data:', 'mailto:')):
            continue
        if not Path(ref).exists():
            print('  missing local ref:', ref)
CHECK
```

Missing local references are not automatically defects; they are prompts to verify the intended deployment artifact.

## Next steps

- Learn the repository shape in [[Overview]].
- Follow edit discipline in [[Development Workflow|Development-Workflow]].
- Run quality gates in [[Testing]].

---

**Maintainer note:** Keep this page implementation-aware. If repository structure, hosting, routes, or third-party integrations change, update this wiki in the same pull request.
