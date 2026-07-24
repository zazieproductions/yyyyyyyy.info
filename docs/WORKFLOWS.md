# WORKFLOWS.md — Creator, Developer, and Publisher Flows

Documents how this artifact moves from idea → asset → code → deployment.

---

## 1. Conceptual Workflow — Artist's Mental Pipeline

```mermaid
flowchart LR
    A[Collect - screenshots, gifs, 4chan dumps, academic PDFs] 
    --> B[Curate - fragment, strip context]
    --> C[Generative Treatment - assign random img-s/txt-s class]
    --> D[Compose - drop into layer-2..5 float context]
    --> E[Mutate - resize viewport, find emergent juxtapositions]
    --> F[Anchor - add short-links / NFT primitives]
    --> G[Deploy - static push + Cloudflare cache]
    --> H[Archive - snapshot file variant as journal]
```

**Key insight:** Workflow is **accumulative, not iterative**. Old content never deleted, only overlaid. Site is palimpsest.

---

## 2. Asset Ingestion Workflow

1. **Gather:** Drag image into `images/` or remote URL (e.g., tumblr gif)
2. **Hash & Size Check:**
   ```bash
   ls -lh images/ | awk '{print $5, $9}'
   # Flag >1MB gifs for conversion to mp4/webm loop
   ```
3. **Assign Class:** Pick unused or deliberately re-use `img-s*` to create visual echo.
   ```html
   <img src="images/new_artifact.gif" class="img-s47" width="320" height="320">
   ```
4. **Describe (optional alt):** keep alt poetic but honest.
5. **Commit:** Message `feat(asset): add drunken_spider loop to layer-3 vortex narrative`

**Rule:** No asset should have inline style directly; always via generative class to keep vocabulary constrained.

---

## 3. Text Content Workflow

1. **Source:** Copy-pasta from old chats (`funnygirl123 pls`), technical errors ("limited or no connectivity"), philosophical prose ("NEVER GIVE OUT YOUR PERSONAL INFORMATION...").
2. **Texture Treatment:** Wrap in `<span class="txt-sXX">`, choose legibility level (see COMPONENTS.md legibility spectrum).
3. **Encoding Play:** Optionally run through mojibake double-encode to generate `‚Äö√≤√�` texture. Tool:
   ```js
   function mojibake(s){ return Buffer.from(s).toString('binary') } // naive example
   ```
4. **Place:** Append to end of current layer — floated layout will auto-emplace.
5. **No Typos Fix:** Typos like `accmplish`, `disble` are preserved as artifact.

---

## 4. Generative Class Authoring Workflow

### Manual (Current)

Edit `<style>` block directly, duplicate prior class, tweak numbers slightly.

### Proposed Automated (Future)

```bash
npm run gen:classes
# generates dist/generated.css from seed
```

Implementation sketch in `scripts/generate-classes.mjs`:

```mermaid
flowchart TD
    Seed[Seed string 'yyyyyyy'] --> RNG[seedrandom]
    RNG --> FloatChoice[float left/right/none]
    RNG --> Filter[filter chain 1-3 filters]
    RNG --> Matrix[matrix 6 vals]
    RNG --> Border[border style width color]
    Filter & Matrix & FloatChoice & Border --> Emit[emit .img-sX{...}]
```

Then diff with existing to avoid collisions.

---

## 5. Development Workflow — Local Preview

### Zero-Dependency Flow (Purist)

```bash
git clone ...
cd yyyyyyyy.info
python3 -m http.server 8000
# open http://localhost:8000
# Edit index.html live, Cmd+R
```

### Modern DX Flow (Contributor-Friendly)

```bash
npm install
npm run dev # Vite serves index.html at :5173 with HMR
# Edit file → instant update
npm run preview # production-like preview
npm run lint -- --fix # prettier
```

**HMR Limitation:** Since layout depends on float reflow, HMR may not capture complexity; full reload recommended after generative CSS changes.

---

## 6. QA & Review Workflow

Before PR merge:

1. **Link Audit:**
   ```bash
   npm run audit:links
   # checks /l/* reachable, Foundation.app not 404, images/ exists
   ```
2. **Visual Diff:**
   - Screenshot prior version: `npx playwright screenshot http://localhost:8000 before.png --full-page`
   - Screenshot current → compare.
   - Note: 100% pixel diff expected due to randomness; reviewer ensures no *blank* catastrophic failure (e.g., all layers hidden).
3. **Motion Audit:** Toggle `prefers-reduced-motion` emulation in DevTools, ensure no seizure loop >3 flashes/sec.
4. **Performance Smoke:** Lighthouse CLI (informational, not gating):
   ```bash
   npx lighthouse http://localhost:8000 --only-categories=performance --view
   ```
   Expect low score; note delta, ensure not dropping >20 points vs baseline.

---

## 7. Deployment Workflow

### Manual (Current Likely)

```bash
# 1. rsync or ftp to static host
rsync -avz --exclude node_modules --exclude .git ./ user@host:/var/www/yyyyyyyy.info/

# 2. Purge Cloudflare cache
curl -X POST "https://api.cloudflare.com/client/v4/zones/$ZONEID/purge_cache" \
  -H "Authorization: Bearer $CF_TOKEN" \
  -d '{"purge_everything":true}'
```

### CI Proposal (GitHub Actions)

```yaml
name: deploy
on: push: branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci && npm run build
      - run: npx wrangler pages deploy dist --project-name=yyyyyyy
```

See `DEPLOYMENT.md` for full Cloudflare Pages mapping.

### Rollback

Because single file, rollback = git revert + re-deploy.

```bash
git revert HEAD
git push origin main # triggers auto-deploy if CI configured
```

---

## 8. Archival Workflow

Every major aesthetic shift, contributor should copy `index.html` to dated variant:

```bash
cp index.html "archive/2024-11-14-`date -u +%FT%T`.html"
# or keep second snapshot file pattern
```

Second file in repo `▅▄▃▂▁▂▃ ... .html` is example archival edition — retains earlier journal. Keep pattern.

Future idea: IPFS pin every deploy CID + manifest.

---

## 9. NFT Bridge Workflow

1. Render primitive PNG (sphere etc) from Blender / Three.js
2. Upload to IPFS
3. Mint on Foundation.app via contract (manually or via foundation SDK)
4. Update `#primitives` anchor href in `index.html`
5. Deploy

No automation needed — ceremonial.

---

## 10. Issue → PR Lifecycle

```mermaid
flowchart LR
    Issue[Issue labeled type: asset / a11y / perf / docs]
    --> Draft[Draft PR with screenshot]
    --> Review[Reviewer checks preserves vibe]
    --> CI[CI: lint + link audit]
    --> Merge[Merge to main → auto deploy?]
    --> Archive[Archive deploy CID]
```

**Labels:**

- `aesthetics-risk` — changes that might sterilize chaos
- `a11y` — accessibility improvements
- `perf` — performance under maximalism
- `generative` — affects generative class engine
- `docs` — doc only

---

*Workflow for chaotic art must be ritualistic enough to be repeatable, loose enough to preserve accident.*
