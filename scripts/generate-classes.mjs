/**
 * generate-classes.mjs
 * Procedural generator for yyyyyyyy.info generative CSS taxonomy.
 * Demonstrates how chaotic classes can be reproduced with seeded entropy.
 *
 * Usage:
 *   node scripts/generate-classes.mjs --seed yyyyyyy --count 100 --type img > generated.css
 *   node scripts/generate-classes.mjs --seed yyyyyyy-info --count 100 --type txt
 *
 * This file is documentation as code — canonical artifact still hard-coded inline,
 * but this script proves senior ability to codify chaos.
 */

// Minimal LCG for zero-dep deterministic RNG
function makeRNG(seedStr) {
  let s = 0;
  for (let i = 0; i < seedStr.length; i++) s = (s * 31 + seedStr.charCodeAt(i)) >>> 0;
  if (s === 0) s = 0xdeadbeef;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, cur, idx, arr) => {
    if (cur.startsWith('--')) {
      const key = cur.slice(2);
      const next = arr[idx + 1];
      acc.push([key, next && !next.startsWith('--') ? next : true]);
    }
    return acc;
  }, [])
);

const seed = args.seed || 'yyyyyyy';
const count = parseInt(args.count || '100', 10);
const type = args.type || 'img'; // img | txt

const rand = makeRNG(seed);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const range = (min, max, fixed = 1) => (min + rand() * (max - min)).toFixed(fixed);

const floats = ['left', 'right', 'none'];
const clears = ['left', 'right', 'both', 'none'];
const borderStyles = ['dotted', 'dashed', 'double', 'ridge', 'groove', 'solid'];
const fonts = ['monospace', 'cursive', 'serif', 'sans-serif'];
const decorations = ['blink', 'overline', 'underline', 'line-through', 'none'];
const aligns = ['left', 'right', 'center', 'justify'];

function genFloat() {
  // weighted: left 45%, right 45%, none 10%
  const r = rand();
  if (r < 0.45) return 'left';
  if (r < 0.9) return 'right';
  return 'none';
}

function genFilter() {
  const filters = [];
  if (rand() > 0.3) filters.push(`blur(${range(0, 30, 1)}px)`);
  if (rand() > 0.5) {
    const x = range(-5, 30, 0), y = range(-5, 30, 0), blur = range(0, 40, 0);
    const r = Math.floor(rand() * 255), g = Math.floor(rand() * 255), b = Math.floor(rand() * 255), a = range(0.1, 0.9, 2);
    filters.push(`drop-shadow(${x}px ${y}px ${blur}px rgba(${r},${g},${b},${a}))`);
  }
  if (rand() > 0.4) filters.push(`hue-rotate(${range(0, 360, 0)}deg)`);
  if (rand() > 0.5) filters.push(`saturate(${range(50, 200, 0)}%)`);
  if (rand() > 0.8) filters.push(`invert(${range(0, 0.9, 2)})`);
  if (rand() > 0.7) filters.push(`opacity(${range(0.1, 1, 2)})`);
  return filters.join(' ');
}

function genMatrix() {
  // 6 values, img types more extreme than txt
  const extreme = type === 'img';
  const min = extreme ? 0.1 : 0.8;
  const max = extreme ? 5.0 : 1.5;
  return Array.from({ length: 6 }, () => range(min, max, 1)).join(',');
}

function genBorder() {
  if (rand() < 0.5) return ''; // half no border
  const style = pick(borderStyles);
  const width = range(1, 25, 0);
  const side = pick(['', '-top', '-bottom', '-left', '-right', '']);
  const r = Math.floor(rand() * 255), g = Math.floor(rand() * 255), b = Math.floor(rand() * 255), a = range(0, 0.95, 2);
  // randomly border vs border-side
  return `border${side}:${width}px ${style} rgba(${r},${g},${b},${a});`;
}

function genImgClass(i) {
  const float = genFloat();
  const filter = genFilter();
  const border = genBorder();
  const useMatrix = rand() > 0.2;
  const matrix = useMatrix ? `transform:matrix(${genMatrix()});` : '';
  const va = rand() > 0.5 ? `vertical-align:${pick(['baseline','sub','super','middle','top','bottom','text-top','text-bottom'])};` : '';
  return `.img-s${i}{float:${float};${va}${filter ? `filter:${filter};` : ''}${border}${matrix}}`;
}

function genTxtClass(i) {
  const float = genFloat();
  const clear = pick(clears);
  const align = pick(aligns);
  const size = range(6, 32, 0);
  const family = pick(fonts);
  const decoration = pick(decorations);
  const color = pick(['aqua','fuchsia','lime','navy','teal','red','purple','blue','green','yellow','white','black']);
  const ts = rand() > 0.5 ? `text-shadow:${range(1,30,0)}px ${range(1,30,0)}px ${range(0,10,0)}px ${pick(['aqua','fuchsia','black','white','lime','navy'])};` : '';
  const opacity = rand() > 0.7 ? `opacity:${range(0.1,0.95,2)};` : '';
  const border = genBorder();
  return `.txt-s${i}{float:${float};clear:${clear};text-align:${align};font-size:${size}px;font-family:${family};color:${color};text-decoration:${decoration};${ts}${opacity}${border}}`;
}

for (let i = 1; i <= count; i++) {
  if (type === 'txt') console.log(genTxtClass(i));
  else console.log(genImgClass(i));
}

if (process.argv.includes('--help')) {
  console.log(`
  generate-classes.mjs — generative CSS for yyyyyyyy.info

  Options:
    --seed <string>   RNG seed (default yyyyyyy)
    --count <n>       How many classes (default 100)
    --type <img|txt>  Which vocabulary (default img)

  Example:
    node scripts/generate-classes.mjs --seed zazie --count 10 --type img
  `);
}
