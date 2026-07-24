# ENGINEERING_DECISIONS.md — Architecture Decision Records

Standard template: **Context → Decision → Consequences → Status** — curated for this artifact.

---

## ADR 001 — No Build System / No Framework

- **Date:** 2014-?? (orig artifact) / reaffirmed 2024-11
- **Context:** Modern frontend defaults to Node bundler (Vite/Webpack) + React. Artifact ancestors predate this. Should we modernize?
- **Decision:** Keep primary artifact as raw `index.html` with zero build. Provide optional `package.json` DX wrapper (`vite`) as *secondary* — not required for production.
- **Consequences:**
  - (+) View-source intact, single-file archival stability, no toolchain bitrot, loads without Node.
  - (-) No HMR out of box, no tree-shake, manual dedupe, contributors need discipline.
  - How mitigated: `package.json` scripts wrap dev, but build output still just copies `index.html`.
- **Status:** Accepted — Non-negotiable.

---

## ADR 002 — Floats Over Flex/Grid

- **Date:** Original (circa 2014) / documented 2024
- **Context:** Flex/Grid are predictable, 2D, aligned. Float spec is quirky, historically bug-prone. Why choose floats?
- **Decision:** Use `float:left/right/none` + `clear` as stochastic layout engine. Embrace float collision as emergent composition.
- **Consequences:**
  - (+) Unique layout per viewport width, unrepeatable editions.
  - (+) Browser's float algorithm becomes co-author.
  - (-) Debugging layout is difficult, accessibility of reading order vs visual order mismatch.
  - Mitigation: Document reading order as intentional dissonance, offer sanity mode toggle in future.
- **Status:** Accepted.

---

## ADR 003 — Inline Generative CSS vs External Stylesheet

- **Date:** 2024-11
- **Context:** `index.html` contains ~500 lines of inline `<style>` plus `css/layout.css` external reference (file not in repo). Should generative classes be externalized?
- **Decision:** Keep generative block inline for self-containment; keep `css/layout.css` as optional skeleton (reset/container). Inline critical for single-file portability.
- **Consequences:**
  - (+) Artifact survives if external CSS 404s — more chaos but still legible.
  - (+) No extra request for 200 classes.
  - (-) Cannot cache CSS separately; HTML file grows large.
  - Tradeoff accepted because caching less important than archival single-file.
- **Status:** Accepted.

---

## ADR 004 — 200 Generative Classes, Not Dynamic JS Generation

- **Date:** Original
- **Context:** Could generate classes at runtime via JS (Canvas, or `<style>` injection). Why hard-code 200?
- **Decision:** Pre-generate / hard-code classes. Keep generation recipe in `scripts/generate-classes.mjs` as documentation, not runtime dependency.
- **Consequences:**
  - (+) Deterministic rendering; no flash of unstyled; works with JS disabled (except title anim).
  - (+) Enables view-source study.
  - (-) Larger HTML payload; manual edits tedious.
- **Status:** Accepted, with supplemental generator script for future editions.

---

## ADR 005 — Title Marquee via setTimeout String

- **Date:** Original
- **Context:** `setTimeout('animateTitle()',200)` uses eval-string — anti-pattern today. Should we modernize to `setTimeout(animateTitle,200)`?
- **Decision:** Keep original eval-string in canonical artifact for archival fidelity; provide modernized alternative in docs / sanity toggle.
- **Consequences:**
  - (+) Preserves historical JS authoring voice.
  - (-) CSP `unsafe-eval` blocked if CSP deployed — then title marquee fails.
  - Mitigation: Future CSP will whitelist specifically or rewrite function in modern wrapper.
- **Status:** Accepted — archival exception.

---

## ADR 006 — Heterogeneous Media Formats (GIF/JPEG/PNG/OGG)

- **Date:** Ongoing
- **Context:** Uniform format (e.g., WebP for all) would optimize. Why mix GIF, JPEG, PNG, OGG?
- **Decision:** Retain format heterogeneity as aesthetic statement — each format's compression artifacts are material (GIF dithering, JPEG macroblocks, OGG fragility).
- **Consequences:**
  - (+) Texture diversity.
  - (-) Larger total bytes, some formats lack alpha etc.
  - Mitigation: Provide conversion script to WebM for gifs >500KB, but keep originals as optional.
- **Status:** Accepted.

---

## ADR 007 — Third-Party Scripts: AdSense + Cloudflare Beacon

- **Date:** Audited 2024-11
- **Context:** `adsbygoogle.js` contains closure-compiled adsense plus obfuscated injection tail that injects script based on location.href. Is it safe to keep?
- **Decision:**
  - Keep `adsbygoogle.js` file in repo for forensic/archival integrity but **quarantine**. Document injection in SECURITY.md.
  - For production deploys, recommend clean AdSense loader from `googlesyndication.com` with SRI if needed, or remove ads entirely for portfolio purity.
  - Keep Cloudflare beacon (defer, minimal) — acceptable RUM.
- **Consequences:**
  - (+) Preserves artifact evidence of web's ad-ecology contamination.
  - (-) Security risk if injection active; requires CSP to neutralize.
  - Mitigation: CSP header `script-src 'self' https://pagead2.googlesyndication.com https://static.cloudflareinsights.com; object-src 'none'`
- **Status:** Accepted — quarantine, not purge.

---

## ADR 008 — NFT Primitives as Economic Exit

- **Date:** 2021-era (Foundation.app integration)
- **Context:** Should an anti-commercial net art site link to marketplace?
- **Decision:** Yes — primitives (sphere, cone, torus, pyramid) are pedagogical 3D basics + Bauhaus reference. Linking them to Foundation anchors conceptual commodity of basics. Acts as **palette cleanser** — minimal container vs maximalist rest.
- **Consequences:**
  - (+) Shows ability to bridge experimental web + web3 economy.
  - (+) Minimalist container provides visual rest.
  - (-) Requires ongoing link maintenance; Foundation.app may sunset.
  - Mitigation: Pin metadata IPFS, document fallback.
- **Status:** Accepted.

---

## ADR 009 — Preservation of Mojibake & Typos

- **Date:** Principle established retroactively
- **Context:** Spans contain intentional double-encoding `‚Äö√≤√�` and typos `accmplish`, `disble`. Should we fix?
- **Decision:** Preserve as texture. They evidence encoding migrations and human error — both core to web archaeology.
- **Consequences:**
  - (+) Authenticity.
  - (-) May fail HTML validator, confuse screen readers.
  - Mitigation: Add `aria-hidden` for pure texture nodes, keep legible nodes accessible.
- **Status:** Accepted — preserve.

---

## ADR 010 — Monorepo Single File vs Modularized Components

- **Date:** 2024-11 (future-facing)
- **Context:** Could split layers into HTML partials / Web Components.
- **Decision:** Keep monolithic file, but provide `COMPONENTS.md` taxonomy that conceptually modularizes. If modularizing, use build-time include (Vite) not runtime framework.
- **Consequences:**
  - (+) Edition integrity.
  - (-) Scaling difficulty.
  - Compromise: Provide `archive/` folder with tagged snapshots, keep canonical `index.html` monolithic.
- **Status:** Accepted.

---

## ADR Template for Future

```
## ADR 0xx — Title

- Date:
- Context:
- Decision:
- Consequences:
- Status: Proposed | Accepted | Deprecated | Superseded
```

Add new ADRs at bottom, increment number, do not rewrite old — log is history.

---

*Decisions are not just technical; they are narrative. Each ADR tells future maintainers why chaos was engineered, not accidental.*
