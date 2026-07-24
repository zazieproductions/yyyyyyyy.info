> **Wiki navigation:** [[Home]] · [[Overview]] · [[System Architecture|System-Architecture]] · [[Setup]] · [[Configuration]] · [[Development Workflow|Development-Workflow]] · [[APIs & Interfaces|APIs-and-Interfaces]] · [[Deployment]] · [[Testing]] · [[Troubleshooting]] · [[Security]] · [[Contribution Guidelines|Contribution-Guidelines]] · [[Architecture Decisions|Architecture-Decisions]]

# Architecture Decisions

This page captures decision rationale so future contributors understand why the repository works the way it does. Add new ADRs when changing deployment model, asset strategy, security posture, or source structure.

## ADR format

```markdown
## ADR-NNN: Title

- Status: Proposed | Accepted | Deprecated | Superseded
- Date: YYYY-MM-DD
- Context:
- Decision:
- Consequences:
- Links:
```

## ADR-001: Treat repository as a static-site artifact

- **Status:** Accepted
- **Date:** 2026-07-24
- **Context:** The repository contains static HTML and JavaScript artifacts without a server runtime or build manifest.
- **Decision:** Document and operate the project as a static site unless future commits introduce a build system.
- **Consequences:** Setup and deployment remain simple. Testing focuses on browser rendering, asset paths, and static-host behavior.

## ADR-002: Preserve Unicode-heavy identity

- **Status:** Accepted
- **Date:** 2026-07-24
- **Context:** The title, visible content, and one HTML filename use symbols and non-ASCII glyphs.
- **Decision:** Treat UTF-8 and Unicode content as intentional project identity.
- **Consequences:** Tooling must be encoding-safe. Contributors must quote shell paths. Automated cleanup must not normalize away glyphs.

## ADR-003: Retain alternate HTML artifact pending ownership decision

- **Status:** Accepted
- **Date:** 2026-07-24
- **Context:** The repository includes `index.html` and a similarly titled alternate HTML file with variant content.
- **Decision:** Keep both files unless a maintainer explicitly declares one obsolete.
- **Consequences:** Validation should scan all HTML files. Deployment should specify which document is canonical.

## ADR-004: Make asset completeness an explicit release gate

- **Status:** Accepted
- **Date:** 2026-07-24
- **Context:** HTML references many assets and local routes, and the checkout may not include all referenced directories.
- **Decision:** Release workflows should enumerate references and verify whether each is present, redirected, externally supplied, or intentionally absent.
- **Consequences:** Fewer silent 404 regressions. Requires maintainers to document asset source of truth.

## ADR-005: Document third-party scripts before changing them

- **Status:** Accepted
- **Date:** 2026-07-24
- **Context:** The site references advertising/telemetry code. Third-party scripts execute in the page context.
- **Decision:** Additions, removals, or updates require purpose/provenance/security review.
- **Consequences:** More deliberate privacy and supply-chain posture. Slightly higher change overhead.

## Open decisions

| Topic | Question | Suggested owner action |
|---|---|---|
| Asset source of truth | Are `images/`, `css/`, `js/`, and `media/` expected in this repository or deployment-only? | Add manifest or commit assets/redirect config |
| `/l/*` route behavior | Should local links resolve, redirect, or remain intentionally broken? | Document route map |
| Ad script path | Should `adsbygoogle.js` live at root or `js/adsbygoogle.js`? | Align HTML and filesystem |
| Hosting platform | Which platform is authoritative? | Add deployment-specific instructions and headers |
| Security headers | What CSP can be enforced without breaking art? | Start report-only policy |

---

**Maintainer note:** Keep this page implementation-aware. If repository structure, hosting, routes, or third-party integrations change, update this wiki in the same pull request.
