> **Wiki navigation:** [[Home]] · [[Overview]] · [[System Architecture|System-Architecture]] · [[Setup]] · [[Configuration]] · [[Development Workflow|Development-Workflow]] · [[APIs & Interfaces|APIs-and-Interfaces]] · [[Deployment]] · [[Testing]] · [[Troubleshooting]] · [[Security]] · [[Contribution Guidelines|Contribution-Guidelines]] · [[Architecture Decisions|Architecture-Decisions]]

# APIs and Interfaces

The repository does not expose a programmatic backend API. Its interfaces are static-web contracts consumed by browsers, hosts, crawlers, and contributors.

## Public web interface

| Interface | Contract | Notes |
|---|---|---|
| `GET /` | Returns the canonical HTML document | Normally `index.html` |
| `GET /index.html` | Returns same canonical document | Useful for direct testing |
| `GET /css/layout.css` | Returns stylesheet if present/deployed | Referenced by HTML |
| `GET /images/*` | Returns image assets | High-volume visual dependency surface |
| `GET /media/*` | Returns media assets | Verify MIME types |
| `GET /l/*` | Returns local content or redirect, or documented intentional 404 | Requires explicit deployment strategy |

## Browser platform interfaces

The page relies on standard browser capabilities:

- HTML parsing and DOM construction.
- CSS animations, transforms, filters, backgrounds, borders, and floats.
- Image and media resource loading.
- JavaScript timers and `document.title` mutation.
- External navigation via anchors.

## DOM conventions

Observed structural conventions:

```html
<body>
  <div class="container">
    <div id="layer-1" class="welcome layer">...</div>
    <div id="layer-2" class="layer">...</div>
    <div id="layer-3" class="layer">...</div>
    <div id="layer-4" class="layer">...</div>
    <div id="layer-5" class="layer">...</div>
  </div>
</body>
```

Layer IDs are part of the layout contract. If renamed, verify CSS and links do not depend on the old IDs.

## CSS class interface

Generated classes such as `.img-s75` and `.txt-s98` encode presentation variants. Treat them as an internal styling API:

- Do not reuse a class for a semantically unrelated style without review.
- Do not delete a class unless no element references it in any HTML variant.
- Prefer creating a new class over mutating a heavily reused class when the change is localized.

## External link interface

External anchors currently include Foundation URLs. Link maintenance expectations:

- Keep HTTPS links.
- Use `rel="noopener noreferrer"` when adding `target="_blank"`.
- Validate that links still resolve before release.
- Avoid adding tracking query parameters unless they are required and documented.

## Third-party script interface

```mermaid
sequenceDiagram
  participant Page
  participant Browser
  participant ThirdParty
  Page->>Browser: script tag or inline script
  Browser->>ThirdParty: fetch external script when configured
  ThirdParty-->>Browser: JavaScript payload
  Browser->>Browser: execute in page origin context
```

Because third-party scripts execute with high privilege in the page context, additions or updates require [[Security]] review.

## Example: enumerate interface surface

```bash
python3 - <<'CHECK'
from pathlib import Path
import re
for html in Path('.').glob('*.html'):
    text = html.read_text(encoding='utf-8', errors='replace')
    print('\n', html)
    print('images:', len(re.findall(r'<img\b', text)))
    print('anchors:', len(re.findall(r'<a\b', text)))
    print('scripts:', len(re.findall(r'<script\b', text)))
    print('local /l routes:', sorted(set(re.findall(r"href=[\"'](/l/[^\"']+)", text))))
CHECK
```

## Compatibility contract

The site SHOULD be tested in:

- Current Chrome/Chromium.
- Current Firefox.
- Current Safari when available.
- A mobile viewport.

The artwork may be intentionally chaotic, but catastrophic failures such as blank pages, script errors, or missing primary assets should block release.

---

**Maintainer note:** Keep this page implementation-aware. If repository structure, hosting, routes, or third-party integrations change, update this wiki in the same pull request.
