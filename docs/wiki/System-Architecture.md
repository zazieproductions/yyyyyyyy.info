> **Wiki navigation:** [[Home]] · [[Overview]] · [[System Architecture|System-Architecture]] · [[Setup]] · [[Configuration]] · [[Development Workflow|Development-Workflow]] · [[APIs & Interfaces|APIs-and-Interfaces]] · [[Deployment]] · [[Testing]] · [[Troubleshooting]] · [[Security]] · [[Contribution Guidelines|Contribution-Guidelines]] · [[Architecture Decisions|Architecture-Decisions]]

# System Architecture

## Architectural style

The system is a **static-site, client-rendered artifact**. There is no application server, database, build pipeline, or API backend in the current repository. The browser is the runtime platform.

## C4-style context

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

## Container view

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

## Component view

| Component | Responsibility | Failure mode | Owner action |
|---|---|---|---|
| Document head | Charset, viewport, title, stylesheet/script references | Incorrect encoding, broken CSS/script paths | Keep UTF-8, validate references |
| Inline style block | Visual rules for body, layers, image/text classes | CSS syntax break, unreadable diffs | Prefer append-only class changes or extracted stylesheet when refactoring |
| Body layers | Main artwork composition | DOM corruption, missing close tags, layout shifts | Validate HTML and perform browser smoke test |
| Asset references | Images/media used by artwork | 404s, mixed content, large downloads | Maintain asset inventory and deploy all referenced files |
| Local links `/l/*` | Internal navigation/redirect surface | 404 on static host | Provide files, redirects, or documented intentional dead ends |
| Third-party scripts | Advertising/telemetry behavior | Privacy/security/performance issues | Document provenance, limit scope, add headers where possible |
| Title animator | Browser UI effect | JS error, accessibility annoyance | Keep small and isolated |

## Request flow

```mermaid
sequenceDiagram
  participant B as Browser
  participant H as Static Host
  participant T as Third Party
  B->>H: GET /
  H-->>B: index.html
  B->>H: GET css/layout.css, images/*, media/*, local JS
  H-->>B: Static assets or 404s
  B->>T: Optional external script/link requests
  T-->>B: Third-party responses
  B->>B: Render layered composition and animate title
```

## Data model

There is no structured persistent data model. The site's "data" is embedded in static artifacts:

- Text nodes and glyph sequences inside HTML.
- CSS class definitions such as `.img-sNN` and `.txt-sNN`.
- Media filenames and local route paths.
- External URLs in anchors/scripts.

## Decision rationale

| Decision | Rationale | Trade-off |
|---|---|---|
| Static hosting | Lowest operational complexity; matches artifact nature | Requires discipline around asset completeness and cache invalidation |
| Inline CSS retained | Preserves exported artifact fidelity | Harder to diff and lint than modular CSS |
| Unicode-rich identity retained | Part of project identity and visual language | Requires UTF-8-safe tools and careful shell quoting |
| Third-party scripts documented rather than silently removed | Avoids changing production behavior without owner intent | Requires explicit security review |

## Architecture constraints

- The canonical document MUST remain valid UTF-8.
- Static hosts MUST serve `index.html` for `/`.
- Any required asset path referenced by HTML MUST exist in the deployed artifact or be intentionally redirected.
- Browser JavaScript MUST be optional for core visual rendering wherever practical.
- Security hardening MUST not break deliberate visual behavior without a documented decision.

## Evolution path

If the project grows, prefer this sequence:

1. Add an asset manifest and validation script.
2. Move repeated style into `css/layout.css` while preserving generated class behavior.
3. Add automated HTML/link/a11y checks.
4. Add a documented deployment workflow.
5. Only then consider a static-site generator if editing raw HTML becomes the bottleneck.

---

**Maintainer note:** Keep this page implementation-aware. If repository structure, hosting, routes, or third-party integrations change, update this wiki in the same pull request.
