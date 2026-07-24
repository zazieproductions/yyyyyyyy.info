# Contributing to yyyyyyyy.info

Thank you for treating a chaotic net-art site with serious engineering care. This project welcomes contributions that **heighten the concept while improving maintainability**.

> Philosophy: entropy is intentional. Randomness must be curated.

## Ground Rules

1.  **No framework creep** — Do not add React/Vue/etc without an ADR. Vanilla is the medium.
2.  **Preserve the vibe** — A11y/perf fixes should be additive (e.g., `prefers-reduced-motion` toggle) not reductive (don't “clean up” the floats into grid).
3.  **One concept per PR** — Either docs, or asset optimization, or generative tooling.
4.  **Document your chaos** — If you add a new `img-s*` treatment, document its param rationale in `docs/COMPONENTS.md`.

## Quick Start for Contributors

```bash
git clone https://github.com/zazieproductions/yyyyyyyy.info.git
cd yyyyyyyy.info
npm install        # optional DX
npm run dev        # launches Vite at :5173 mirroring index.html
```

Before submitting:
```bash
npm run format
npm run lint
npm run audit:links
```

## Contribution Types

### 1. Documentation
- Easiest win. Fix typos, expand ADRs, improve mermaid diagrams.
- Keep tone: rigorous, senior, but poetic. No hype.

### 2. Performance / Asset
- Lazy-loading for `images/*`
- `loading="lazy"` + `decoding="async"`
- Converting GIFs > 500KB to MP4/WebM loop
- Adding `content-visibility: auto` to offscreen layers

### 3. Accessibility
- Add alt text that is descriptive *and* poetic (e.g., `alt="glitched candy collage with scanlines"`)
- Respect `prefers-reduced-motion`:
```css
@media (prefers-reduced-motion: reduce) {
  body { animation: none !important; }
  .layer * { animation: none !important; }
}
```
- Keyboard focus visible for `#primitives` links

### 4. Generative Tooling (Advanced)
Located in `/scripts`. Contributions welcome:
- `scripts/generate-classes.mjs` — procedural class generator with seeded entropy
- `scripts/audit-links.mjs` — crawls `index.html` for dead Foundation.app links
- `scripts/capture.mjs` — Puppeteer screenshot for visual regression

### Branch & PR flow

1. Fork → create feature branch `feat/your-feature` or `docs/your-doc`
2. Write commit messages conventionally: `feat: add reduced-motion shim`, `docs: expand ARCHITECTURE flow`
3. Push → Open PR to `main` with:
   - What concept does this preserve/amplify?
   - Screenshot / Lighthouse delta / before-after for visual changes
   - Links to related ADRs
4. Maintainer review — may take time; this is an art practice as well as code.

### Code Style

- Prettier default (printWidth 100, singleQuote)
- CSS: keep generative classes alphanumeric sorted; keep filter stack ordering: `blur → drop-shadow → hue-rotate → saturate → invert → opacity`
- JS: vanilla ES5-compatible for `animateTitle` to stay archival; modern JS only in `/scripts`

### Security

- Never commit secrets. The `adsbygoogle.js` injection snippet at EOF is documented in `docs/SECURITY.md` — do not reintroduce if removed.
- Report vulnerabilities via GitHub Security Advisories, not public issue.

### Conduct

Be brutalist with code, kind with people. See `CODE_OF_CONDUCT.md`.

### Recognition

Contributors who amplify the artifact without defanging it will be listed in `CHANGELOG.md` and on-site credits (if appropriate).

Thank you for treating the early web as a medium worth preserving and perverting thoughtfully.
