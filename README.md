# `yyyyyyyy.info` — Technical Architecture Handbook

**A static, browser-rendered net-art artifact.**  
Preserving visual chaos, intentional glyph identity, and legacy-web motifs through disciplined engineering.

---

## Executive Summary

`yyyyyyyy.info` is a **client-side static artifact** served from a Git repository and deployed to a static hosting layer. It has no build pipeline, no application server, no database, and no framework runtime. The browser is the sole execution environment. The system's value is experiential: layered images, animated backgrounds, glitch text, Unicode-heavy titles, external art links, and browser-executed presentation logic.

This handbook is written for two audiences:
- **New contributors** who need a fast mental model, local setup path, and safe edit workflow.
- **Experienced engineers** who need precise contracts, deployment assumptions, testing gates, and operational troubleshooting guidance.

> **Stewardship principle:** The site is intentionally expressive and unconventional. Engineering controls should **preserve the artwork, not normalize it away**. Prefer guardrails that detect breakage while allowing visual experimentation.

---

## System Overview

| Attribute | Value |
|---|---|
| **Application type** | Static HTML document(s) with visual layers, inline style rules, referenced media, and small title-animation script |
| **Primary entry point** | `index.html` (served as `/`) |
| **Alternate artifact** | `▅▄▃▂▁▂▃ \`^^^^^~ ░ ui▀┳╲ ☺ .info ▓.html` — variant/export; retained pending ownership decision |
| **Third-party code** | `adsbygoogle.js` vendored at repo root; HTML also references `js/adsbygoogle.js` and Cloudflare beacon |
| **Referenced assets** | `images/*`, `css/layout.css`, `media/*`, and `/l/*` paths |
| **Runtime** | Browser only (no server-side execution) |
| **Package manager** | None — no `package.json`, lockfile, or bundler configuration |
| **Encoding** | UTF-8 mandatory (Unicode-rich identity) |

---

## Architecture

### Architectural Style

The system is a **static-site, client-rendered artifact**. There is no application server, database, build pipeline, or API backend in the current repository. The browser is the runtime platform.

### C4-Style Context Diagram

```mermaid
flowchart TB
  user[Visitor / collector / contributor]
  subgraph internet[Internet]
    host[Static web host]
    gh[GitHub repository]
    ext[External art and telemetry endpoints]
  end
  user -->|HTTPS GET| host
  host -->|serves| page[index.html]
  page -->|loads optional resources| ext
  contributor[Contributor] -->|pull request| gh
  gh -->|deploy source or artifact| host
```

### Container View

```mermaid
flowchart LR
  subgraph static_site[Static site]
    html[HTML documents]
    style[Inline CSS + css/layout.css]
    media[images/* and media/*]
    script[Title animation + third-party scripts]
  end
  browser[Browser rendering engine] --> html
  html --> style
  html --> media
  html --> script
  script --> title[Animated document.title]
  script --> thirdParty[Ad/analytics network requests]
```

### Component Responsibilities

| Component | Responsibility | Failure Mode | Mitigation |
|---|---|---|---|
| Document `<head>` | Charset, viewport, title, stylesheet/script references | Incorrect encoding, broken CSS/script paths | Keep UTF-8; validate all references |
| Inline `<style>` block | Visual rules for body, layers, image/text classes | CSS syntax break, unreadable diffs | Append-only class changes; extracted stylesheet for refactors |
| Body layers | Main artwork composition (5+ layered `<div>` elements) | DOM corruption, missing close tags, layout shifts | Validate HTML; browser smoke test |
| Asset references | Images, media, background textures | 404s, mixed content, large downloads | Asset inventory; deploy all referenced files |
| Local links `/l/*` | Internal navigation/redirect surface | 404 on static host | Provide files, redirects, or document intentional dead ends |
| Third-party scripts | Advertising/telemetry behavior | Privacy/security/performance issues | Document provenance; limit scope; add headers where possible |
| Title animator | Browser UI effect (`document.title` mutation) | JS error, accessibility annoyance | Keep small, isolated, and non-blocking |

### Request Flow

```mermaid
sequenceDiagram
  participant B as Browser
  participant H as Static Host
  participant T as Third Party

  B->>H: GET /
  H-->>B: index.html (text/html; charset=utf-8)

  B->>H: GET css/layout.css
  B->>H: GET images/*
  B->>H: GET media/*
  B->>H: GET local JS

  H-->>B: Static assets or 404s

  B->>T: Optional external script/link requests
  Note over B,T: Ad scripts, Cloudflare beacon,<br>external art links

  T-->>B: Third-party responses

  B->>B: Render layered composition<br>and animate title
```

---

## Design Principles

1. **Preserve intentional visual language.** Unicode glyphs, glitch aesthetics, and chaotic layouts are features, not bugs.
2. **UTF-8 is non-negotiable.** The project identity depends on multibyte glyphs in filenames, titles, and content.
3. **Asset completeness is a release gate.** A missing image degrades the artwork. Deployments must verify all referenced local assets exist or are intentionally absent.
4. **Third-party scripts require provenance.** No unvetted JavaScript enters the page context without documented purpose, source, and security review.
5. **Small, reversible changes.** Avoid whole-file formatting churns. Separate content changes from mechanical refactors.
6. **Browser as runtime, not just viewer.** Core visual rendering should work without JavaScript where practical; title animation is enhancement, not dependency.

---

## Infrastructure Topology

```mermaid
flowchart LR
  subgraph repo[Git Repository]
    src[HTML + CSS + JS + assets]
    wiki[docs/wiki/*]
  end

  subgraph ci[Validation]
    html_check[HTML structure check]
    asset_check[Asset reference check]
    link_check[Link checker]
    visual_check[Visual smoke test]
  end

  repo --> ci

  ci -->|pass| artifact[Static artifact]
  ci -->|fail| block[Block deployment]

  artifact --> deploy[Deployment target]
  deploy -->|GitHub Pages| ghpages[github.io]
  deploy -->|Cloudflare Pages| cfpages[Cloudflare]
  deploy -->|S3 + CloudFront| aws[AWS]
  deploy -->|Nginx/Apache| selfhost[Self-hosted]

  deploy --> cdn[CDN / Cache layer]
  cdn --> browser[Visitor browser]
```

### Candidate Hosting Strategies

| Strategy | Fit | Notes |
|---|---|---|
| **GitHub Pages** | Strong | Minimal operations; good for root `index.html`; limited custom headers/redirects |
| **Cloudflare Pages** | Strong | Static deploys plus redirects/headers; aligns with Cloudflare telemetry if retained |
| **Netlify / Vercel (static)** | Strong | Easy redirects and headers; avoid framework assumptions |
| **S3 + CloudFront** | Strong for controlled production | More setup but explicit caching/security control |
| **Traditional Nginx/Apache** | Fine | Ensure UTF-8 filenames and MIME types are handled correctly |

---

## Service Boundaries

The project has **no microservices**. Its "services" are static-hosted resources and browser-executed logic:

| Boundary | Contract | Consumer |
|---|---|---|
| `GET /` | Returns canonical HTML document | Browsers, crawlers |
| `GET /css/layout.css` | Returns stylesheet | Browsers |
| `GET /images/*` | Returns image assets | Browsers |
| `GET /media/*` | Returns media assets (`.ogg`, etc.) | Browsers |
| `GET /l/*` | Returns local content, redirect, or intentional 404 | Browsers |
| Third-party script endpoints | Execute in page context | Browsers (optional) |

---

## Data Flows

The site has **no structured persistent data model**. Its "data" is embedded in static artifacts:

- Text nodes and glyph sequences inside HTML
- CSS class definitions (`.img-sNN`, `.txt-sNN`) encoding presentation variants
- Media filenames and local route paths
- External URLs in anchors and scripts

All state is **client-side and ephemeral** (DOM, title animation, in-memory media playback).

---

## Security Model

### Threat Model

```mermaid
flowchart LR
  attacker[Attacker] --> pr[Malicious PR]
  attacker --> third[Compromised third-party script]
  attacker --> host[Host/CDN misconfig]
  pr --> visitor[Visitor browser]
  third --> visitor
  host --> visitor
  repo[Repository] --> visitor
```

### Risk Register

| Risk | Impact | Control |
|---|---|---|
| Unreviewed third-party JavaScript | Arbitrary code in visitor browser | Provenance review, minimal scripts, CSP planning |
| Vendored minified script drift | Unknown code changes hidden in large diffs | Avoid casual edits; compare upstream hash/version |
| Missing security headers | Increased browser attack surface | Configure host/CDN headers where possible |
| Inline script/style CSP complexity | Harder strict CSP adoption | Gradually isolate first-party scripts/styles |
| External links to hostile pages | Visitor phishing/malware risk | Manual link review; HTTPS only |
| Secrets committed accidentally | Credential compromise | Secret scanning; never store tokens in repo |
| Unicode/path tooling mistakes | Accidental destructive changes | Quote paths; review `git diff` |

### Recommended Baseline Headers

```
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
X-Frame-Options: SAMEORIGIN
```

### Content Security Policy (Staged Approach)

A strict CSP requires refactoring (inline style/script + third-party resources). Recommended sequence:

1. Inventory all scripts, styles, images, media, and frames
2. Move first-party inline JS to a local file if maintainable
3. Move stable CSS to `css/layout.css` where safe
4. Add a **report-only** CSP
5. Review reports and tighten
6. Enforce CSP

Illustrative report-only header (test before enforcing):

```
Content-Security-Policy-Report-Only:
  default-src 'self';
  img-src 'self' data: https:;
  style-src 'self' 'unsafe-inline';
  script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com;
  connect-src 'self' https:;
  object-src 'none';
  base-uri 'self';
  report-uri /csp-report
```

---

## Deployment Strategy

### Required Artifact Contents

A production artifact **SHOULD** include:

```
index.html
css/layout.css              # if referenced
js/adsbygoogle.js           # if script tag remains and local script is intended
images/*                    # all required images
media/*                     # all required media
l/* or redirect config      # if /l routes are intended to resolve
```

### Release Checklist

- [ ] Production artifact includes all required local assets
- [ ] `/` serves `index.html` with `text/html; charset=utf-8`
- [ ] CSS and JS return correct MIME types
- [ ] All intended `/l/*` routes resolve or redirect
- [ ] HTTPS is enabled
- [ ] Third-party scripts are approved
- [ ] Smoke tests pass in at least two browsers
- [ ] Rollback plan is known

### Rollback Procedure

For static hosting, rollback is artifact-based:

1. Identify last known good commit or deployment artifact
2. Redeploy it
3. Purge CDN cache if necessary
4. Verify `/`, assets, and key routes
5. Document root cause in an issue or postmortem note

### Cache Strategy

| File Type | Suggested Cache | Rationale |
|---|---|---|
| HTML | Short cache, revalidate | Allows quick content updates |
| Images/media | Long cache (immutable names preferred) | Reduces repeat load cost |
| CSS/JS | Medium to long cache if versioned | Avoid stale style/script issues |

---

## Observability

The site has **no application-level telemetry**. Observability is achieved through:

| Signal | Tooling | Action |
|---|---|---|
| Page load errors | Browser DevTools (Console) | Fix JS errors; review third-party script failures |
| Asset 404s | Browser DevTools (Network) | Add missing assets or update references |
| Performance regressions | Lighthouse / Performance panel | Optimize asset sizes; lazy-load where safe |
| Deployment drift | Asset reference check script | Run before each release |
| CSP violations | CSP report endpoint | Tighten policy incrementally |
| External link rot | Periodic link check | Update or remove dead links |

### Asset Integrity Check (pre-deploy gate)

```bash
python3 - <<'CHECK'
from pathlib import Path
import re, sys

failed = False
for html in Path('.').glob('*.html'):
    text = html.read_text(encoding='utf-8', errors='replace')
    refs = sorted(set(re.findall(r'(?:href|src)=["\']([^"\']+)', text)))
    for ref in refs:
        if ref.startswith(('http://', 'https://', '/', 'data:', 'mailto:', '#')):
            continue
        if not Path(ref).exists():
            print(f'{html}: missing local reference: {ref}')
            failed = True

sys.exit(1 if failed else 0)
CHECK
```

---

## Scalability

As a **static site**, scalability is a function of the hosting/CDN layer:

- **GitHub Pages:** Rate-limited but sufficient for moderate traffic; no configuration overhead.
- **Cloudflare Pages / Netlify / Vercel:** Globally distributed edge; automatic scaling.
- **S3 + CloudFront:** Explicit cache control; scales to arbitrary traffic with proper configuration.
- **Self-hosted:** Scale via load balancer + multiple origin servers + CDN.

The site itself introduces no server-side bottlenecks. Browser rendering performance is the only client-side constraint — monitor long tasks, layout thrashing, and large image decode times via DevTools.

---

## Disaster Recovery

| Scenario | Recovery Step |
|---|---|
| Accidental deletion of `index.html` | Restore from Git history: `git checkout HEAD -- index.html` |
| Broken deployment (bad HTML) | Redeploy previous known-good artifact; purge CDN cache |
| Lost assets (images/media) | Restore from Git LFS or backup; re-upload to hosting layer |
| Third-party script compromise | Remove or replace script; deploy updated HTML; clear CDN cache |
| DNS/host outage | Failover to secondary host if configured; update DNS TTLs proactively |
| Unicode filename corruption | Restore from Git; ensure all tooling is UTF-8-safe |

**Backup strategy:** The Git repository is the canonical source of truth. For assets not stored in Git, maintain a separate off-site backup and document its location.

---

## Contribution Workflow

### Standard Change Flow

```mermaid
flowchart LR
  issue[Issue or task] --> branch[Create working branch]
  branch --> edit[Edit HTML/CSS/assets]
  edit --> local[Run local static server]
  local --> validate[Run tests/checks]
  validate --> review[Open PR with screenshots]
  review --> deploy[Merge/deploy]
```

### Local Development

```bash
# Serve locally
python3 -m http.server 8080
# Open http://localhost:8080/ in browser

# Enumerate all referenced paths (diagnostic)
python3 - <<'CHECK'
from pathlib import Path
import re
for html in Path('.').glob('*.html'):
    print('\n' + str(html))
    for ref in sorted(set(re.findall(r'(?:href|src)=["\']([^"\']+)', html.read_text(encoding='utf-8', errors='replace')))):
        print(' ', ref)
CHECK
```

### Diff Hygiene

Large static HTML files produce noisy diffs. To keep reviews effective:

- Prefer targeted replacements over formatter-wide rewrites
- Do not auto-format entire generated HTML unless the PR is explicitly a formatting migration
- Separate content changes from mechanical refactors
- Include **before/after screenshots** for visual changes
- Note any intentional new 404s, third-party requests, or route changes

### Commit and PR Checklist

- [ ] `index.html` loads locally through a static server
- [ ] Browser console is checked for errors
- [ ] Network panel is checked for unexpected 404s
- [ ] External links changed in the PR are manually verified
- [ ] Visual screenshots are attached for layout/art changes
- [ ] Security-sensitive changes are reviewed against the threat model
- [ ] Wiki/docs are updated if architecture or process changed

### PR Template

```markdown
## Summary

## Visual impact
- [ ] No visual change
- [ ] Visual change; screenshots attached

## Testing
- [ ] Served locally with a static server
- [ ] Checked browser console
- [ ] Checked network requests / 404s
- [ ] Verified changed links

## Security/privacy
- [ ] No new third-party domains
- [ ] New third-party domains documented
- [ ] No secrets committed

## Documentation
- [ ] Wiki/docs updated if architecture/process changed
```

---

## Operational Runbooks

### Runbook: Page loads but looks broken

**Symptoms:** Page renders incorrectly, layers missing, images broken.

**Triage:**
1. Open DevTools → Network tab → filter by `404`
2. Confirm all referenced paths exist in the deployed artifact
3. Compare local static server behavior with production
4. Check for CSS syntax errors in inline `<style>` block
5. Verify relative paths resolve correctly (no subdirectory hosting mismatch)

### Runbook: Local script 404 for `js/adsbygoogle.js`

**Context:** Repository contains `adsbygoogle.js` at root, but HTML references `js/adsbygoogle.js`.

**Resolution options:**
- Move/copy the file to `js/adsbygoogle.js` if local vendoring is intended
- Update the HTML reference if root path is intentional
- Remove the local script tag if third-party loading is not intended

Any choice requires review against the security model.

### Runbook: `/l/*` links return 404

**Decision required:** Choose one strategy per route:
1. **Static files:** Create matching files/directories under `l/`
2. **Host redirects:** Configure the static host/CDN to redirect these paths
3. **Intentional dead links:** Document them as part of the artwork and accept 404s

### Runbook: Unicode filename causes command failures

```bash
# Use Python to safely enumerate files
python3 - <<'CHECK'
from pathlib import Path
for p in Path('.').glob('*.html'):
    print(p)
CHECK
```

Avoid shell globs in destructive commands until you have printed what they match.

### Runbook: Blank page

**Checklist:**
1. Confirm `index.html` is served (not a directory listing or host error page)
2. Check response MIME type: should be `text/html; charset=utf-8`
3. Inspect first console error in DevTools
4. Temporarily disable third-party scripts using DevTools request blocking
5. Validate HTML around recent edits

---

## Architecture Decisions (ADRs)

| ADR | Title | Status | Date |
|---|---|---|---|
| [ADR-001](#) | Treat repository as a static-site artifact | Accepted | 2026-07-24 |
| [ADR-002](#) | Preserve Unicode-heavy identity | Accepted | 2026-07-24 |
| [ADR-003](#) | Retain alternate HTML artifact pending ownership decision | Accepted | 2026-07-24 |
| [ADR-004](#) | Make asset completeness an explicit release gate | Accepted | 2026-07-24 |
| [ADR-005](#) | Document third-party scripts before changing them | Accepted | 2026-07-24 |

See [`docs/wiki/Architecture-Decisions.md`](docs/wiki/Architecture-Decisions.md) for full ADR details and open decisions.

---

## Testing Strategy

### Test Pyramid

```mermaid
flowchart TD
  manual[Manual visual review] --> browser[Browser smoke tests]
  browser --> link[Link and asset integrity]
  link --> syntax[HTML/CSS/JS syntax checks]
  syntax --> git[Git diff hygiene]
```

### Minimum Release Gates

| Gate | Tooling | Blocks Release When |
|---|---|---|
| HTML parses | Browser, `html-validate`, `html5validator` | Page is blank, malformed critical DOM, broken script syntax |
| Asset references | Custom Python script | Required local assets 404 unexpectedly |
| External links | Manual or link checker | Updated links are dead or unsafe |
| Console health | Browser DevTools | New uncaught exceptions appear |
| Visual smoke | Screenshots (Playwright optional) | Core composition regresses unintentionally |
| Security review | Checklist | New unapproved third-party code or secrets appear |

### Automated Checks (Optional but Recommended)

```bash
# HTML validation (Node.js)
npx html-validate index.html

# HTML5 validation (Python)
html5validator --root . --also-check-css

# Visual regression (Playwright)
npm install --save-dev @playwright/test
npx playwright install --with-deps chromium
```

---

## Repository Structure

```
yyyyyyyy.info/
├── index.html                          # Canonical root document
├── ▅▄▃▂▁▂▃ `^^^^^~ ░ ui▀┳╲ ☺ .info ▓.html  # Alternate/variant HTML
├── adsbygoogle.js                     # Vendored third-party script
├── css/
│   └── layout.css                     # Extracted stylesheet (referenced by HTML)
├── images/                            # Visual assets (referenced by HTML)
├── media/                             # Audio/video assets (referenced by HTML)
├── l/                                 # Local route targets (optional; see ADR-004)
├── docs/
│   └── wiki/                          # GitHub Wiki source mirror
│       ├── Home.md
│       ├── Overview.md
│       ├── System-Architecture.md
│       ├── Setup.md
│       ├── Configuration.md
│       ├── Development-Workflow.md
│       ├── APIs-and-Interfaces.md
│       ├── Deployment.md
│       ├── Testing.md
│       ├── Troubleshooting.md
│       ├── Security.md
│       ├── Contribution-Guidelines.md
│       └── Architecture-Decisions.md
└── README.md                          # This file
```

---

## Quick Reference

| Need | See |
|---|---|
| Understand the system | [Overview](docs/wiki/Overview.md) · [System Architecture](docs/wiki/System-Architecture.md) |
| Run it locally | [Setup](docs/wiki/Setup.md) |
| Make a safe change | [Development Workflow](docs/wiki/Development-Workflow.md) |
| Validate before shipping | [Testing](docs/wiki/Testing.md) |
| Deploy with confidence | [Deployment](docs/wiki/Deployment.md) |
| Diagnose issues | [Troubleshooting](docs/wiki/Troubleshooting.md) |
| Review risk | [Security](docs/wiki/Security.md) |
| Learn contribution standards | [Contribution Guidelines](docs/wiki/Contribution-Guidelines.md) |
| Understand past decisions | [Architecture Decisions](docs/wiki/Architecture-Decisions.md) |

---

## Handbook Conventions

- **MUST** means a repository invariant or release gate.
- **SHOULD** means a recommended practice that prevents regressions.
- **MAY** means an optional enhancement.
- File paths are shown relative to the repository root.
- Mermaid diagrams are intentionally concise so they remain maintainable.

---

## Maintainers

Repository maintainers are final approvers for artistic direction. Security-sensitive changes require explicit maintainer approval. Large rewrites should start with an issue or architecture decision record.

---

## License

*(To be determined by repository maintainers. Update this section when a license is selected.)*

---

> **Maintainer note:** This README is the front-door to the project. When repository structure, hosting, routes, or third-party integrations change, update this file in the same pull request that changes the implementation.
