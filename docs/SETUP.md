# SETUP.md — Local Development Setup

## Prerequisites

| Tool | Version | Required? | Purpose |
|------|---------|-----------|---------|
| Modern Browser | Chrome 110+, Firefox 115+, Safari 17+ | Yes | Render float chaos + filters |
| Python 3 or Node 18+ | Any recent | Optional | Local static server |
| Git | 2.30+ | Yes | Clone |
| Node 18+ & npm | 9+ | Optional | Vite dev wrapper, linting |

No database. No env keys. Zero-config.

---

## 1. Zero-Dependency Quick Start (30 seconds)

```bash
git clone https://github.com/zazieproductions/yyyyyyyy.info.git
cd yyyyyyyy.info

# Option A — Python (works everywhere)
python3 -m http.server 8000
# → http://localhost:8000

# Option B — Open file directly (may block video autoplay due to file:// CORS)
open index.html # macOS
xdg-open index.html # Linux
start index.html # Windows
```

**What you'll see:** Some images broken (if `images/` not vendored locally, external host not in this clone). This is okay — broken image icons are texture. To see full asset set, see Asset note below.

---

## 2. Optional DX Wrapper with Vite (Recommended for Contributors)

Vite provides HMR, preview, and static build without altering canonical `index.html`.

```bash
npm install
npm run dev     # → http://localhost:5173 with HMR
npm run preview # → http://localhost:4173 prod-like
```

### What Vite does

- Serves `index.html` as is
- Injects HMR runtime only in dev
- `npm run build` → `dist/` containing `index.html` + `adsbygoogle.js` + docs. No bundling of inline styles (preserved).

**Config:** If you need custom config, create `vite.config.js`:

```js
export default {
  server: { port: 5173 },
  build: { outDir: 'dist' },
  esbuild: { minify: false } // preserve readability
}
```
(Not committed intentionally to keep root clean; add local if you want.)

---

## 3. Asset Recovery — images/* & media/*

Repository checkout in this task only includes HTML stubs; `images/` folder is not committed (likely large, or hosted separately on `yyyyyyyy.info` origin). Options:

1. **Scrape from live (requires permission / respect robots.txt):**
   ```bash
   mkdir -p images media
   # Manual inspect Network tab at https://yyyyyyyy.info → save as needed
   ```

2. **Vendor placeholders:** Create 1x1 transparent PNGs to silence 404s:
   ```bash
   node -e "require('fs').writeFileSync('images/placeholder.png', Buffer.from('...'))"
   ```

3. **IPFS / CDN remap (future):** Update `src` to CID gateway.

For development, missing images do not block rendering — they accelerate visual regression testing for broken-image texture as first-class.

---

## 4. Linter / Formatter

Prettier included for docs & JS consistency (does NOT format `index.html` inline CSS to preserve archival entropy).

```bash
npm run lint        # checks
npm run format      # writes
```

**Formatting rules:** Don't format `index.html` generative block with aggressive tooling (will sort / collapse). We prettier-ignore that file:

Create `.prettierignore`:

```
index.html
▅▄▃▂▁▂▃ `^^^^^~ ░ ui▀┳╲ ☺ .info ▓.html
adsbygoogle.js
images/
media/
```

---

## 5. Environment Variables

None required.

If you add Cloudflare purge token for `npm run deploy`:

```bash
export CF_ZONEID=...
export CF_TOKEN=...
```

Consider `.env.local` (gitignored).

---

## 6. Troubleshooting

| Symptom | Cause | Fix |
|---------|-------|-----|
| Video doesn't autoplay | Browser file:// policy | Serve via http server, not file:// |
| `adsbygoogle.js` 140KB parse slow | Closure compiled, heavy | Defer or remove for dev — comment `<script async src>` line |
| Fonts look different mac vs Windows | System font stack | Expected; document as feature |
| Title marquee stops | CSP blocking eval string | Check console for CSP error, switch to `setTimeout(animateTitle,200)` |
| Background not scrolling | Missing `Japanese Candy Box Collage` image | Check `images/` path; ensure `background-image` reachable; if not, replace with solid color locally |

---

## 7. Editor Recommendations

- **VSCode:** Install Prettier extension, set format on save for docs only. Disable HTML formatter for `index.html`.
- **Inspect Float Chaos:** Chrome DevTools → Elements → highlight `.layer` → see float map.
- **Perf:** DevTools → Rendering → Layer borders → see composite layer bloat from filters.

---

## 8. One-Line Sanity Check

After setup, run:

```bash
python3 -m http.server 8000 & sleep 1 && curl -s http://localhost:8000/ | grep -c "img-s" && echo "Generative classes present"
# should output ~100+
```

If >0, setup succeeded.

---

*Setup should be boring so that art can be chaotic. Keep the friction low where it doesn't matter, high where it does.*
