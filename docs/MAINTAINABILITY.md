# MAINTAINABILITY.md — Guardrails for a Chaotic Codebase

> How to keep entropy **intentional**, not accidental. How to onboard a new maintainer into a project that looks unmaintainable at first glance.

---

## 1. Maintainability Paradox

The site appears unmaintainable: 200 generative classes, mojibake, inline styles, float hell.

But it is maintainable **if** you treat it as:

- **Edition, not codebase** — each major version is an edition, like printmaking. You don't refactor an etching plate infinitely; you produce new edition.
- **Accumulation, not refactoring** — old layers stay; new layers overlay. You rarely delete.
- **Vocabulary constrained** — only `img-s*`, `txt-s*`, `layer-*`, `primitives` are allowed constructs. This constraint makes growth manageable.

---

## 2. Architecture Fitness Functions (Automated Guardrails)

Add to CI these checks that fail only on real degradation, not aesthetic entropy:

| Guardrail | Tool | Threshold | Rationale |
|-----------|------|-----------|-----------|
| File count in `images/` vs missing `src` | `audit-links.mjs` | Missing <50% of declared src | Too many 404s → sloppy, not artistic |
| `index.html` size | `wc -c` | <300KB | Prevent bloat |
| `adsbygoogle.js` size | `wc -c` | Not increased >10% without ADR | Prevent ad injection growth |
| Generative class count | `grep -c` | `img-s*` ≥90, `txt-s*` ≥90 | Ensure generator not truncated |
| No new external hosts | `grep src` + allowlist | Only `self`, `foundation.app`, `static.cloudflareinsights.com`, `googlesyndication` | Prevent tracking creep |
| Docs exist | `ls docs/*.md` | ≥12 docs | Docs are load-bearing |

Implement as simple bash in CI.

---

## 3. Onboarding Guide for New Maintainer (30 min)

**Minute 0-5:** Read `README.md` overview + `DESIGN_RATIONALE.md`. Understand thesis: maximalist archival net art.

**Minute 5-10:** Open `index.html` in browser, resize viewport repeatedly. Watch float reflow as performance.

**Minute 10-15:** Read `ARCHITECTURE.md` C4 diagram. Understand 5 layers + primitives.

**Minute 15-20:** Inspect `<style>` block — notice float/filter/matrix pattern. Open `COMPONENTS.md` to map classes.

**Minute 20-25:** Read `ENGINEERING_DECISIONS.md` ADRs — why no build, why floats, why ads quarantined.

**Minute 25-30:** Pick first issue labeled `docs` or `a11y` — add reduced-motion toggle or fix alt text. Submit PR.

---

## 4. Code Organization — What Goes Where

- `index.html` → Canonical artifact. Edit only for aesthetic editions.
- `docs/` → All prose. Any concept must have doc counterpart.
- `scripts/` → Automation that *describes* `index.html` but doesn't generate at runtime.
- `archive/` → Dated snapshots. Create on each edition.
- `images/` / `media/` → Assets. If folder missing locally, document as external dep.
- `css/layout.css` → Legacy stub. If file missing, note as optional. Do not create new external critical CSS unless edition change intentional.

**Do NOT:** Create `src/` folder with React components converting artifact — breaks thesis unless explicitly new edition ADR.

---

## 5. Change Taxonomy — How to Classify Changes

| Type | Example | Process |
|------|---------|---------|
| **Accumulative** | Add new `<img class="img-s101" ...>` to `layer-2` | Append, commit `feat(asset): add ...`, docs optional |
| **Curative** | Replace broken `images/network.gif` with optimized webp + fallback | Commit `fix(asset): ...`, add ADR if format changes |
| **Mitigative** | Add `loading=lazy` or `content-visibility` | Commit `perf: ...`, update PERFORMANCE.md |
| **Accessilizing** | Add reduced-motion toggle | Commit `a11y: ...`, update ACCESSIBILITY.md |
| **Generative** | Add new generative class formula | Commit `feat(gen): ...`, update COMPONENTS.md + TECHNICAL.md |
| **Editorial** | Modify philosophical prose in layer-4 | Commit `content: ...`, treat as editorial, preserve history in archive/ |

---

## 6. Avoiding "Refactor to Clean" Anti-Pattern

Temptation: "Replace float hell with grid, replace 200 classes with Tailwind, clean mojibake."

This would **destroy artifact value**. Maintain discipline:

- If you feel urge to clean, first write ADR proposal explaining why cleaning enhances thesis.
- Prefer additive toggle (sanity mode) over destructive cleanup.
- Ask: does cleanup make site more legible to recruiter while preserving view-source chaos? If yes, propose as optional mode, not replacement.

---

## 7. Documentation as Maintainability Multiplier

For every code change, update relevant doc:

- Add `img-s*`? Update `COMPONENTS.md`.
- Add performance tweak? Update `PERFORMANCE.md` budget table.
- Change deploy target? Update `DEPLOYMENT.md`.
- Encounter confusion? Add to `TECHNICAL.md` FAQ.

Docs are not secondary — they are primary maintainability.

**Doc freshness check:**

```bash
git log --oneline docs/ | head
# If docs not updated in last 10 commits that touched index.html, flag in review
```

---

## 8. Technical Debt Register

| Debt | Severity | Plan |
|------|----------|------|
| `images/` not in repo, missing assets | High | Inventory + decide: vendor critical primitives + degrade rest to texture intentionally |
| `css/layout.css` missing in repo | Medium | Check prod origin if file exists; if not, document as dead link aesthetic & remove reference in future edition, or recreate minimal stub |
| `adsbygoogle.js` injection tail | High | Quarantine, CSP header, eventually replace with clean ad loader or remove |
| MIME mismatch for ballbounce.ogg type=video/mp4 | Low | Fix type to video/ogg or rename file to .mp4 |
| `setTimeout` eval string | Low | Keep archival but provide modern fallback wrapper |
| No `.prettierignore` for generative CSS | Low | Add after approval |

---

## 9. Dependency Hygiene

- `package.json` only has `vite` + `prettier` for DX — keep lean.
- No runtime dependencies — maintain that.
- If adding `seedrandom` for generator script, add as devDependency only.
- Lockfile (`package-lock.json`) should be committed for reproducible dev.

---

## 10. Longevity — How This Stays Alive in 10 Years

- **Single-file resilience:** Even if npm, vite, foundation.app disappear, `index.html` alone plus offline images still renders meaningfully.
- **Archive redundancy:** Push each edition to IPFS, keep copy on GitHub, keep snapshot HTML variant.
- **View-source pedagogy:** Site teaches how it works by being readable. No minification for critical inline CSS.

**Storage checklist per edition:**

- [ ] `index.html` self-contained (works file://)
- [ ] Screenshot PNG at 1280px full-page in `archive/`
- [ ] CID on IPFS if possible
- [ ] Tag version in git

---

*Maintainability for experimental work is not about making it easy. It's about making its difficulty legible, documented, and traversable.*
