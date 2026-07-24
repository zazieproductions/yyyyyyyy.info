# FAQ.md — Frequently Asked Questions

## General

**Q: Is this site intentionally broken?**
A: No — it's intentionally accumulated. Broken image icons are texture when `images/` missing, but in production those assets exist. Floated chaos is engineered, not accidental. See DESIGN_RATIONALE.md.

**Q: Why `index.html` is 90KB with inline CSS?**
A: Self-containment for archival resilience. One file backup survives external CSS 404. See ADR 003.

**Q: What is `▅▄▃...html` second file?**
A: Isotopic snapshot / edition journal. Contains extended philosophical prose that later edition added directly into HTML as content, not separate blog. Keep as archive.

**Q: Why adsbygoogle.js?**
A: Historical ad attempt + forensic artifact. Contains injection tail documented in SECURITY.md. For portfolio purity we recommend removing / replacing with CSP.

**Q: How to run locally?**
A: Zero deps: `python3 -m http.server 8000` then open localhost:8000. Optional Vite wrapper: `npm install && npm run dev`.

**Q: Can I contribute a new image?**
A: Yes — append `<img src="images/your.gif" class="img-s{n}" width height>` to layer-2..5 and document in COMPONENTS.md. Avoid >1MB GIFs without WebM conversion.

**Q: Does title really animate?**
A: Yes — 12 frames of block elements ▁▂▃▄▅▆▇ shifting at 200ms via `animateTitle()`. Tab title alive.

**Q: How is this recruiter-ready if Lighthouse fails?**
A: Because you can articulate *why* it fails and what you'd do for client site. This README + docs demonstrate senior ability to measure, mitigate, and hold aesthetic intent vs business metrics. That's tech wizardry.

**Q: License?**
A: MIT for scaffolding / generative logic (see LICENSE). Third-party adsbygoogle.js is Google's. Images mixed fair-use collage.

**Q: Where are `/l/*` links?**
A: Short-link labyrinth. Their mystery is intentional. Some may redirect to hidden pages on production origin. Documented as internal API in API.md.

**Q: NFT primitives?**
A: Sphere, cone, torus, pyramid — first exercises in 3D — minted on Foundation.app as conceptual commodity of basics. Palette cleanser amid chaos.

**Q: Can I get clean version?**
A: Future v1.3 will add reduced-motion / sanity toggle that strips filters. Current workaround: inject `sanity.css` via devtools:
```css
[class^="img-s"],[class^="txt-s"]{filter:none!important;transform:none!important;float:none!important;}
```

**Q: Is this accessible?**
A: Partially — improvements ongoing. See ACCESSIBILITY.md for reduced-motion shim and toggle proposal. Chaos should not gatekeep.

**Q: How to deploy?**
A: Static copy + Cloudflare purge. See DEPLOYMENT.md for Cloudflare Pages / IPFS / VPS options.

**Q: Why floats not flex?**
A: Float collision produces emergent unrepeatable layout per viewport — co-authorship with browser. See ADR 002.
