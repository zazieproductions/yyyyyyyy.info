> **Wiki navigation:** [[Home]] · [[Overview]] · [[System Architecture|System-Architecture]] · [[Setup]] · [[Configuration]] · [[Development Workflow|Development-Workflow]] · [[APIs & Interfaces|APIs-and-Interfaces]] · [[Deployment]] · [[Testing]] · [[Troubleshooting]] · [[Security]] · [[Contribution Guidelines|Contribution-Guidelines]] · [[Architecture Decisions|Architecture-Decisions]]

# yyyyyyyy.info Technical Architecture Handbook

This wiki is the operating manual for `zazieproductions/yyyyyyyy.info`: a static, browser-rendered net-art site built from HTML, inline CSS, media references, and a small amount of client-side JavaScript. It is written for two audiences:

- **New contributors** who need a fast mental model, local setup path, and safe edit workflow.
- **Experienced engineers** who need precise contracts, deployment assumptions, testing gates, and operational troubleshooting guidance.

## Executive summary

| Area | Current repository reality | Engineering implication |
|---|---|---|
| Application type | Static HTML document(s) with visual layers, inline style rules, referenced media, and small title-animation script | No build step is required to render the committed page, but asset hygiene matters more than framework conventions |
| Primary entry point | `index.html` | Static hosts should serve this as the root document |
| Alternate artifact | ``▅▄▃▂▁▂▃ `^^^^^~ ░ ui▀┳╲ ☺ .info ▓.html`` | Treat as a variant/export artifact; avoid accidental deletion until ownership is confirmed |
| Third-party code | `adsbygoogle.js` in repo; HTML also references `js/adsbygoogle.js` and Cloudflare beacon | Verify script path and third-party intent before production release |
| Referenced assets | `images/*`, `css/layout.css`, `media/*`, and `/l/*` paths are referenced by HTML | Static-host completeness checks are mandatory because missing files produce degraded artwork |
| Runtime | Browser only | Compatibility, performance, accessibility, and security headers are the key runtime controls |

## Architecture at a glance

```mermaid
flowchart LR
  visitor[Visitor browser] --> host[Static hosting layer]
  host --> html[index.html]
  html --> css[css/layout.css + inline styles]
  html --> images[images/* visual assets]
  html --> media[media/* audio/video asset]
  html --> localRoutes[/l/* local links]
  html --> ads[Ad script]
  html --> cf[Cloudflare beacon]
  html --> foundation[Foundation external links]
```

## High-value starting points

1. **Understand the system:** [[Overview]] and [[System Architecture|System-Architecture]].
2. **Run it locally:** [[Setup]].
3. **Make a safe change:** [[Development Workflow|Development-Workflow]].
4. **Validate before shipping:** [[Testing]].
5. **Deploy with confidence:** [[Deployment]].
6. **Diagnose issues:** [[Troubleshooting]].
7. **Review risk:** [[Security]].

## Handbook conventions

- **MUST** means a repository invariant or release gate.
- **SHOULD** means a recommended practice that prevents regressions.
- **MAY** means an optional enhancement.
- File paths are shown relative to the repository root.
- Wiki links use GitHub Wiki page names, for example [[Testing]].
- Mermaid diagrams are intentionally concise so they remain maintainable.

## Stewardship principle

The site is intentionally expressive and unconventional. Engineering controls should preserve the artwork, not normalize it away. Prefer guardrails that detect breakage while allowing visual experimentation.

---

**Maintainer note:** Keep this page implementation-aware. If repository structure, hosting, routes, or third-party integrations change, update this wiki in the same pull request.
