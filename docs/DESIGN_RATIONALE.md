# DESIGN_RATIONALE.md — Why Maximalist Brutalism is Intentional

> **Thesis:** The sanitized, component-library web has eliminated productive friction. `yyyyyyyy.info` reintroduces friction as a creative material — a deliberate counter-practice to design system monoculture.

---

## 1. Historical Lineage

| Era | Influence | Manifestation in artifact |
|-----|-----------|---------------------------|
| **1996 Geocities / Angelfire** | Tiled backgrounds, `<blink>`, `<marquee>`, guestbooks | `backgroundScroll`, `text-decoration:blink`, `welcome.gif` |
| **Early 4chan / 2ch / YTMND** | ASCII art, greentext, copypasta, shock collage, ephemeral assets | `／:::::─三三─＼`, `funnygirl123`, `/l/*` labyrinth |
| **Vaporwave / Seapunk 2012** | Roman busts as primitives, pastel glitch, hieroglyphs | `images/sphere.png` etc, `𓂀𓆃☥`, `Japanese Candy Box Collage` |
| **Brutalist Web** | Raw HTML, system fonts, float layouts, exposed structure | `index.html` single-file, no bundler, `float` hell |
| **Net Art (JODI, Olia Lialina)** | Browser as material, source as performance | View-source aesthetic, `matrix()` disassembly |
| **Post-Web / New Aesthetic** | Glitch as artifact, mojibake, encoding error as beauty | `‚Äö√≤√�` double-encoded strings, Zalgo |

**Claim:** This is not nostalgia; it's archaeology. Each layer excavates a stratum of web history and compresses them into concurrent visibility.

---

## 2. Core Design Principles

### 2.1 Accumulation Over Composition

Traditional design composes: hierarchy, grid, whitespace.

This accumulates: place element, place next, let float algorithm negotiate collisions. Composition is emergent, not authored.

**Why:** Mimics how browser history, tabs, caches accumulate beyond designer control. The designer sets initial conditions, browser + viewport + user produce final arrangement. Each visitor's width = unique edition.

### 2.2 Text as Texture, Not Content

Legibility is spectrum:

- Some `txt-s*` `font-size:6px`, `opacity:0.1`, `text-decoration:line-through` → function as visual noise, almost concrete poetry.
- Some `font-size:32px`, high contrast → narrative anchor.

Thus user experiences reading as **scavenging**, not consuming — scrolling to find shards of meaning amid debris, like archaeology.

> Quote embedded: *"Please take a calm walk and remember the people here are real"* — is both poem and instruction for navigating site.

### 2.3 Filter as Material Degradation

Filters `blur()`, `hue-rotate()`, `saturate()`, `invert()` analogize:

- Photocopier generations
- VHS dub decay
- Screen capture recompression
- Memory loss

Each copy of web loses fidelity; here loss made visible as style.

### 2.4 Matrix Transform as Anti-UI

`transform:matrix(3.7,3.6,1.6,2.1,1.8,3.9)` is **not** useful UI transformation. It pushes elements off-grid, tears rectangular layout, forces horizontal scroll seeds.

Why extreme values? To reveal that `transform` is not just for nice hover effects — it's an affine weapon. When abused, it reveals GPU compositing seams, rasterization limits.

This is tech wizardry: knowing browser can be pushed this far and still repaint courageously.

### 2.5 Title as LED, Not Label

Modern titles: `My Site — Home`. Static, SEO-optimized.

Here: `▁▂▃▄▅▆▇ ^^^^^~ ...` animated 5fps. It's a **low-resolution display** living in tab bar — kinetic type predating canvas. Smiley alternates `☺/☻` — facial expression change in 2 frames.

It's identity system without logo, without favicon — pure unicode.

### 2.6 Border as Relic

`border: 20px ridge rgba()`, `18px double`, `dotted` etc reference Netscape border styles that modern design systems abandoned. They are tacky, skeuomorphic, 3D — exactly why they belong.

---

## 3. Visual System Deconstruction

### Palette

- Web-safe names: `aqua`, `fuchsia`, `lime`, `teal`, `navy`, `red`, `purple`, `blue`, `green` — 216 color cube. No hex unless `rgba` for transparency.
- Juxtaposition: complementary clashes (lime on teal) produce vibration, afterimage persistence — referencing psychedelic poster.

### Typography

- 4 system families only: `monospace` = code / terminal, `serif` = academic, `sans-serif` = corporate, `cursive` = human / handwritten. No webfonts to keep page single-file and to let OS render idiosyncratically — font as fingerprint.

### Motion

- **Slow:** `backgroundScroll` 900s — geological time, almost still, but alive.
- **Medium:** `anim-*` 2-5s — restless, ambient.
- **Fast:** Title 200ms — nervous flicker.

Three timescales layered → polyrhythm like Brian Eno's *Music for Airports* but visual.

### Space

- No grid. `float` collision produces **contingent space** — gaps, overlaps, orphan columns.
- `clear:both` occasional forced newline like manual typewriter carriage return.

---

## 4. Interaction Design (Almost Anti-Interaction)

- No hover states intentionally — leaves interaction to browser default (underline) — not overriding.
- Links `/l/*` mysterious — user doesn't know where they go. This restores **early web hypertext anxiety / delight** before UX pattern standardization destroyed surprise.
- `#primitives` → Foundation.app is only obvious CTA — economic exit from chaos to marketplace.

**Philosophy:** Interaction is not to be funnelled. It's to be wandered.

---

## 5. Information Architecture as Hoarding

IA diagram would normally be tree. Here IA is **heap**:

```
Layer 1 — Identity
Layer 2 — Core midden (largest heap)
Layer 3 — Secondary heap
Layer 4 — Street narrative heap
Layer 5 — Code/archival heap
Primitives — Shrine (order amid heap)
```

Heap is legitimate architecture in game design (Resident Evil item box), archive theory (Derrida's archive fever), and permacomputing.

---

## 6. What This Is Not (Anti-Moodboard)

- **Not Minimalist:** Minimalism is luxury branding for tech.
- **Not User-Centered:** It's user-*peripheral* — user orbits artifact.
- **Not A11y Hostile By Intent:** A11y failures are acknowledged and mitigated optionally, not celebrated as exclusion. Chaos must not equal gatekeeping.
- **Not Nostalgia Bait:** Not recreation of 90s; it's *continuation* of trajectory that was interrupted by Web 2.0 consolidation. What if Geocities never died but mutated?

---

## 7. Why This Portfolio Elevates

For a creative technologist, this site demonstrates:

- Deep understanding of browser rendering primitives (can explain float spec, stacking contexts, composite layers)
- Comfort with entropy as design tool (can articulate stochastic processes, generative design)
- Cultural literacy across net epochs (can reference JODI, Lialina, Vaporwave, Geocities thoughtfully)
- Ability to hold contradictory ideas: archival + experimental, chaotic + engineered, artistic + performant.

It is **subtly tech wizard** because it requires wizardry to keep such chaos performant and not crash tab — it fails Lighthouse yet still loads <2s on 3G due to zero JS framework.

---

## 8. Future Design Trajectories (without sterilizing)

- **Sanity Toggle:** Add `<button id="sanity">` that reapplies minimal stylesheet — shows ability to build dual-mode experience.
- **Seeded Generativity:** Expose `?seed=` to regenerate classes — viewer becomes co-author.
- **Colorway Export:** Generate palette JSON from used `rgba` values → export as swatch file.
- **Print Stylesheet:** `@media print` that flattens floats to linear essay — surprise print artifact.

Each extension adds rigor without removing chaos.

---

*Good design answers questions. Great design preserves questions worth staying uncomfortable about.*
