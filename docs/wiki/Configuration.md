> **Wiki navigation:** [[Home]] · [[Overview]] · [[System Architecture|System-Architecture]] · [[Setup]] · [[Configuration]] · [[Development Workflow|Development-Workflow]] · [[APIs & Interfaces|APIs-and-Interfaces]] · [[Deployment]] · [[Testing]] · [[Troubleshooting]] · [[Security]] · [[Contribution Guidelines|Contribution-Guidelines]] · [[Architecture Decisions|Architecture-Decisions]]

# Configuration

## Configuration model

The project has no runtime configuration service or environment variables. Configuration is encoded in static files and host behavior.

| Configuration surface | Location | Examples | Change discipline |
|---|---|---|---|
| Document metadata | `<head>` of HTML files | `charset`, `viewport`, `title` | Review in browser and with HTML validator |
| Visual styling | Inline `<style>` and `css/layout.css` reference | Body background, `.img-sNN`, `.txt-sNN` | Preserve generated class semantics unless refactoring intentionally |
| Script behavior | Inline script and script tags | Title animation, ad/analytics scripts | Keep minimal; document third-party provenance |
| Asset paths | `src`/`href` attributes | `images/*`, `media/*`, `/l/*` | Validate deployed artifact contains or redirects paths |
| Host config | GitHub Pages, CDN, web server | Root document, cache headers, redirects, security headers | Keep separate deployment notes in [[Deployment]] |

## HTML head contract

The canonical page SHOULD include:

```html
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link href="css/layout.css" rel="stylesheet" type="text/css">
```

Rationale:

- `utf-8` is mandatory for glyph-heavy content.
- Responsive viewport prevents forced desktop scaling on mobile.
- A separate stylesheet path allows gradual extraction from inline styles.

## Static asset path contract

Relative paths are resolved against the current document URL. For root-served `index.html`, this means:

| Reference | Expected deployed location |
|---|---|
| `css/layout.css` | `/css/layout.css` |
| `images/name.gif` | `/images/name.gif` |
| `media/name.ext` | `/media/name.ext` |
| `js/adsbygoogle.js` | `/js/adsbygoogle.js` if script tag is kept |

If a file is intentionally served from a CDN or generated elsewhere, document that exception in [[Deployment]].

## Local route contract

HTML references local absolute paths such as `/l/data`, `/l/gv`, `/l/iii`, `/l/link`, `/l/p`, `/l/teapot`, and `/l/x`.

Choose one strategy:

1. **Static files:** create matching files/directories under `l/`.
2. **Host redirects:** configure the static host/CDN to redirect these paths.
3. **Intentional dead links:** document them as part of the artwork and accept 404s.

Do not leave the strategy implicit.

## Third-party integration settings

| Integration | Where observed | Configuration concern |
|---|---|---|
| Google advertising script | `adsbygoogle.js` and HTML script reference | Confirm path, license/provenance, account identifiers, and whether ads are intended |
| Cloudflare Insights beacon | External script URL in HTML | Confirm analytics ownership and privacy disclosure requirements |
| Foundation links | Anchor URLs | Confirm links are current and should be first-party endorsed |

## Recommended host headers

See [[Security]] for the full policy. A conservative starting point:

```text
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

Content Security Policy requires testing because inline styles/scripts and third-party scripts are currently used.

## Change examples

### Add a new image safely

1. Place the asset in `images/`.
2. Reference it with a relative path: `images/example.gif`.
3. Add meaningful `alt` text when the image is semantic.
4. Run link/asset checks in [[Testing]].
5. Validate visual layout in at least one Chromium-based browser and Firefox.

### Change the title animation

1. Keep the script isolated at the end of the document.
2. Use UTF-8-safe string literals.
3. Avoid intervals faster than necessary.
4. Test that page rendering does not depend on title animation execution.

---

**Maintainer note:** Keep this page implementation-aware. If repository structure, hosting, routes, or third-party integrations change, update this wiki in the same pull request.
