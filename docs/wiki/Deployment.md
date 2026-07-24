> **Wiki navigation:** [[Home]] · [[Overview]] · [[System Architecture|System-Architecture]] · [[Setup]] · [[Configuration]] · [[Development Workflow|Development-Workflow]] · [[APIs & Interfaces|APIs-and-Interfaces]] · [[Deployment]] · [[Testing]] · [[Troubleshooting]] · [[Security]] · [[Contribution Guidelines|Contribution-Guidelines]] · [[Architecture Decisions|Architecture-Decisions]]

# Deployment

## Deployment model

The natural deployment model is static hosting: serve repository files or a curated static artifact over HTTPS. No server process is required by the current code.

```mermaid
flowchart LR
  repo[Git repository] --> checks[Validation checks]
  checks --> artifact[Static artifact]
  artifact --> host[GitHub Pages / CDN / web server]
  host --> browser[Visitor browser]
```

## Candidate hosting strategies

| Strategy | Fit | Notes |
|---|---|---|
| GitHub Pages | Strong | Minimal operations; good for root `index.html`; limited custom headers/redirects |
| Cloudflare Pages | Strong | Static deploys plus redirects/headers; aligns with Cloudflare telemetry if retained |
| Netlify/Vercel static | Strong | Easy redirects and headers; avoid framework assumptions |
| S3 + CloudFront | Strong for controlled production | More setup but explicit caching/security control |
| Traditional Nginx/Apache | Fine | Ensure UTF-8 filenames and MIME types are handled correctly |

## Required artifact contents

A production artifact SHOULD include:

```text
index.html
css/layout.css              # if referenced
js/adsbygoogle.js           # if script tag remains and local script is intended
images/*                    # all required images
media/*                     # all required media
l/* or redirect config      # if /l routes are intended to resolve
```

If the repository intentionally stores only a subset of the artifact, document the missing-source-of-truth here.

## GitHub Pages example

1. Ensure `index.html` is at repository root.
2. In repository settings, enable Pages from the desired branch/root.
3. Confirm the site URL serves `/` and `/index.html`.
4. Manually check asset paths in DevTools.

Limitations:

- Custom security headers are not configurable directly through GitHub Pages.
- Redirect behavior for `/l/*` requires static files or an external layer.

## Cloudflare Pages example

Recommended files if adopting Cloudflare Pages:

```text
_headers
_redirects
```

Example `_headers` starting point:

```text
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
```

Example `_redirects` if local routes map elsewhere:

```text
/l/data   /data.html   302
/l/teapot /teapot.html 302
```

Only add redirects that reflect actual product intent.

## Cache strategy

| File type | Suggested cache | Rationale |
|---|---|---|
| HTML | short cache, revalidate | Allows quick content updates |
| Images/media | long cache with immutable names | Reduces repeat load cost |
| CSS/JS | medium to long cache if versioned | Avoid stale style/script issues |

If filenames are not content-hashed, use conservative cache durations.

## Release checklist

- [ ] Production artifact includes all required local assets.
- [ ] `/` serves `index.html` with `text/html; charset=utf-8`.
- [ ] CSS and JS return correct MIME types.
- [ ] All intended `/l/*` routes resolve or redirect.
- [ ] HTTPS is enabled.
- [ ] Third-party scripts are approved.
- [ ] Smoke tests pass in at least two browsers.
- [ ] Rollback plan is known.

## Rollback

For static hosting, rollback should be artifact-based:

1. Identify last known good commit or deployment artifact.
2. Redeploy it.
3. Purge CDN cache if necessary.
4. Verify `/`, assets, and key routes.
5. Document root cause in an issue or postmortem note.

---

**Maintainer note:** Keep this page implementation-aware. If repository structure, hosting, routes, or third-party integrations change, update this wiki in the same pull request.
