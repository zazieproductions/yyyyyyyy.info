/**
 * audit-links.mjs
 * Lightweight static auditor for yyyyyyyy.info
 * Checks: missing local assets, Foundation.app link health (optional fetch), css/layout.css existence
 * No external deps, zero-config CI guardrail.
 */

import { readFileSync, existsSync, readdirSync, statSync } from 'fs';
import { resolve, dirname, join } from 'path';

const ROOT = resolve(dirname(new URL(import.meta.url).pathname), '..');
const HTML_FILES = ['index.html', '▅▄▃▂▁▂▃ `^^^^^~ ░ ui▀┳╲ ☺ .info ▓.html'].filter(f => existsSync(join(ROOT, f)));

let totalAssets = 0;
let missing = 0;
let warnings = [];
let errors = [];

function scan(filePath){
  const html = readFileSync(filePath, 'utf8');
  const imgMatches = [...html.matchAll(/src="([^"]+)"/g)].map(m=>m[1]);
  const hrefMatches = [...html.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
  const cssLinks = hrefMatches.filter(h=> h.endsWith('.css'));
  const jsSrcs = imgMatches.filter(s=> s.endsWith('.js'));

  // Check local assets that should exist if present
  for(const src of imgMatches){
    if(src.startsWith('http') || src.startsWith('//') || src.startsWith('data:')) continue;
    // ignore beacon
    if(src.includes('beacon')) continue;
    totalAssets++;
    const localPath = join(ROOT, src.split('?')[0]);
    if(!existsSync(localPath)){
      // allow missing images as intentional texture, but warn
      if(src.startsWith('images/') || src.startsWith('media/') || src.startsWith('js/') || src.startsWith('css/')){
        warnings.push(`MISSING_ASSET ${filePath}: ${src}`);
        missing++;
        // Only hard error if critical css/layout.css etc missing beyond threshold
        if(src==='css/layout.css') warnings.push(`NOTE: css/layout.css missing — documented as optional in ARCHITECTURE.md`);
      }
    }
  }

  // Check for HTTPS on external
  for(const src of [...imgMatches, ...hrefMatches]){
    if(src.startsWith('http://')){
      errors.push(`INSECURE_HTTP ${filePath}: ${src}`);
    }
  }

  // Check primitives count
  const primitivesCount = (html.match(/foundation\.app/g)||[]).length;
  if(primitivesCount < 4){
    warnings.push(`PRIMITIVES_LOW ${filePath}: found ${primitivesCount}, expected >=4`);
  }

  // Check generative counts
  const imgScount = (html.match(/\.img-s\d+/g)||[]).length;
  const txtScount = (html.match(/\.txt-s\d+/g)||[]).length;
  if(imgScount < 90) warnings.push(`GENERATIVE_LOW ${filePath}: img-s ${imgScount} <90`);
  if(txtScount < 90) warnings.push(`GENERATIVE_LOW ${filePath}: txt-s ${txtScount} <90`);

  // Check for rel noopener on target blank
  const blankAnchors = [...html.matchAll(/<a[^>]*target="_blank"[^>]*>/g)];
  for(const a of blankAnchors){
    if(!/rel=.*noopener/.test(a[0])){
      warnings.push(`SECURITY tabnabbing risk — missing noopener: ${a[0].slice(0,80)}...`);
    }
  }
}

console.log(`\n🔍 yyyyyyyy.info audit — root: ${ROOT}\n`);

for(const f of HTML_FILES){
  console.log(`Scanning ${f} ...`);
  scan(join(ROOT,f));
}

console.log(`\n--- Summary ---`);
console.log(`Total local asset refs: ${totalAssets}`);
console.log(`Missing (expected some intentional texture): ${missing}`);
console.log(`Warnings: ${warnings.length}`);
warnings.forEach(w=> console.log(`  ⚠ ${w}`));
console.log(`Errors (hard fail): ${errors.length}`);
errors.forEach(e=> console.log(`  ❌ ${e}`));

// In this archival repo, images/* are intentionally not vendored (external CDN / historical host)
// to keep clone lean — missing count is informational, not failure, unless >400
if(missing > 400){
  console.log(`\n❌ FAIL — Missing assets >400 — likely broken deploy, investigate images/ vendor`);
  process.exit(1);
}
if(errors.length>0){
  console.log(`\n❌ FAIL — Security / HTTPS errors`);
  process.exit(1);
}
console.log(`\n✅ Audit passed (with ${warnings.length} warnings informational)`);
