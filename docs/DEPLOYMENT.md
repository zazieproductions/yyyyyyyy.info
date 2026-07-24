# DEPLOYMENT.md — Static Hosting & Distribution

> **Principle:** Deploy is `cp index.html to origin + purge CDN`. No build required, but we harden delivery with headers, cache, and rollback.

---

## 1. Supported Targets

| Target | Suitability | Cost | Notes |
|--------|-------------|------|-------|
| **Cloudflare Pages** | Excellent — Recommended | Free | Git-connected, cache, header config via `_headers` |
| **Vercel / Netlify Static** | Excellent | Free tier | Drop-in, preview deploys |
| **IPFS** | Artistic — Permanent | Pin cost | CID-addressed, true archival |
| **GitHub Pages** | Good | Free | Via `gh-pages` branch |
| **Traditional VPS (nginx)** | Good — current likely | $ | Manual rsync |
| **S3 + CloudFront** | Overkill | $ | Enterprise |

Primary live appears to be Cloudflare proxied traditional host (based on beacon ray id). We document Cloudflare Pages as modern path.

---

## 2. Pre-Deploy Checklist

```bash
npm run lint
node scripts/audit-links.mjs
npx playwright test tests/smoke.spec.js
# Manual: open index.html at 320px, 768px, 1280px
# Check video autoplays, title animates, primitives links valid
```

- Ensure `images/` availability or intentional missing texture documented.
- If removing `adsbygoogle.js`, ensure no `<script src="js/absbygoogle.js">` 404.
- Tag release: `git tag v1.x.x`

---

## 3. Cloudflare Pages Deployment (Recommended)

### Setup

1. Connect GitHub repo `zazieproductions/yyyyyyyy.info` to Cloudflare Pages.
2. Build settings:
   - Framework preset: None (static)
   - Build command: `npm run build` (or empty if pure static)
   - Output directory: `dist` or `.` (root)
   - Node: 18

### Headers

Create `dist/_headers` or `_headers` at root:

```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Content-Security-Policy: default-src 'self'; script-src 'self' https://static.cloudflareinsights.com https://pagead2.googlesyndication.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; media-src 'self'; connect-src 'self' https://cloudflareinsights.com; frame-ancestors 'none'
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Cross-Origin-Opener-Policy: same-origin

/index.html
  Cache-Control: public, max-age=300, s-maxage=60, stale-while-revalidate=86400

/images/*
  Cache-Control: public, max-age=31536000, immutable

/*.js
  Cache-Control: public, max-age=3600
```

**Why CSP includes `unsafe-inline` for style:** generative CSS is inline; to avoid CSP violations, allow inline styles but restrict scripts.

Alternative stricter: hash inline style and whitelist, but art may add new inline styles; tradeoff.

### Redirects for `/l/*`

If `/l/*` short-links were historically served via server rewrite, add `_redirects`:

```
/l/* /l/:splat 200
/l/data /data.html 302
/l/link /links.html 302
```

Or implement as Cloudflare Worker.

---

## 4. Vercel / Netlify

- Drag `index.html` + `adsbygoogle.js` to Vercel static deploy literally works.
- For Netlify, `netlify.toml`:

```toml
[build]
  publish = "."
  command = "echo no build"

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Content-Security-Policy = "default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src *; media-src *"
```

---

## 5. IPFS Archival (For permanence portfolio proof)

```bash
# Install IPFS
npm i -g ipfs-car

# Pin
ipfs-car pack . --output yyyyyyyy.car
# Upload to web3.storage, Pinata, or https://nft.storage

# Resulting CID can be accessed via https://w3s.link/ipfs/<CID>
```

Include CID in README after pinning.

---

## 6. Traditional VPS (nginx example)

```nginx
server {
  listen 80;
  server_name yyyyyyyy.info www.yyyyyyyy.info;
  root /var/www/yyyyyyyy.info;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
    add_header Cache-Control "public, max-age=300";
  }

  location /images/ {
    expires 1y;
    add_header Cache-Control "public, immutable";
  }

  location ~* \.(js)$ {
    expires 1h;
  }
}
```

Deploy:

```bash
rsync -avz --delete --exclude .git --exclude node_modules ./ user@server:/var/www/yyyyyyyy.info/
ssh user@server "sudo systemctl reload nginx"
```

Cloudflare purge (if proxied):

```bash
curl -X POST "https://api.cloudflare.com/client/v4/zones/$ZONEID/purge_cache" \
  -H "Authorization: Bearer $CF_TOKEN" \
  -d '{"purge_everything": true}'
```

---

## 7. GitHub Pages

- Create branch `gh-pages` with `index.html` root.
- Enable Pages in repo settings → source `gh-pages`.
- Works instantly.

---

## 8. Rollback Strategy

Because site single-file, rollback simple:

```bash
# Find prior good commit
git log --oneline --follow index.html

# Checkout that file version
git show <commit>:index.html > index.html

# Or revert whole commit
git revert <bad-commit>
git push origin main # triggers deploy if CI
```

Tag rollbacks: `v1.2.1-rollback`.

---

## 9. Secrets & Env

No secrets required for static. For Cloudflare deploy:

- `CF_ZONEID`
- `CF_TOKEN`

Store in provider secret store, not repo.

---

## 10. DNS & Domain

`yyyyyyyy.info` likely on Cloudflare DNS. Ensure:

- A/AAAA or CNAME to pages/host
- HTTPS enforced
- HSTS enabled: `Strict-Transport-Security: max-age=31536000`

---

## 11. Post-Deploy Verification

After deploy, run:

```bash
curl -I https://yyyyyyyy.info
# Check 200, cache headers, CSP

curl -s https://yyyyyyyy.info | grep -c "img-s"
# Should be ~100

# Check title anim via headless
node -e "
import('playwright').then(async ({chromium})=>{
  const b=await chromium.launch();
  const p=await b.newPage();
  await p.goto('https://yyyyyyyy.info');
  await p.waitForTimeout(1000);
  console.log(await p.title());
  await b.close();
})
"
```

Visual check: open in private window.

---

*Deployment for art is not just uptime. It's ensuring that the artifact remains addressable, link-stable, and archivally redundant for years beyond hype cycles.*
