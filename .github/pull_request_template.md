# Pull Request

## What concept does this preserve / amplify?

<!-- Example: "Preserves float collision emergence while adding reduced-motion toggle for a11y" -->

## Type

- [ ] `feat` - New asset / layer / generative feature
- [ ] `fix` - Asset optimization / bug
- [ ] `docs` - Documentation only
- [ ] `perf` - Performance mitigation (preserving vibe)
- [ ] `a11y` - Accessibility improvement
- [ ] `chore` - DX, tooling, CI

## Visual Evidence

<!-- Include before/after screenshot or screen recording at 1280px + 375px width, if affecting layout -->

## Checklist

- [ ] I read `DESIGN_RATIONALE.md` and this PR does not sterilize chaos
- [ ] I updated relevant `docs/*.md` (at least one)
- [ ] `node scripts/audit-links.mjs` passes (or warnings documented as intentional)
- [ ] No new external hosts without ADR
- [ ] Images <1MB GIF / optimized, or documented as texture exception
- [ ] Adds `rel="noopener noreferrer"` for any `target="_blank"`
- [ ] Tested reduced-motion via DevTools emulation if animations touched
- [ ] Tags labeled appropriately (`aesthetics-risk`, `a11y`, `perf`, etc.)

## ADR needed?

<!-- If this changes build system, float strategy, ad handling, etc., create ADR in ENGINEERING_DECISIONS.md -->

## Notes for reviewer

<!-- Context that helps maintainer understand artistic intent -->

