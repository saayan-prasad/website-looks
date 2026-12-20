// Rough check: body text color against body background, for every look.
import { readdirSync, readFileSync } from 'node:fs';
const hex = (h) => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); };
const lum = (c) => { const [r, g, b] = hex(c).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
for (const f of readdirSync('looks').filter((x) => x.endsWith('.html'))) {
  const css = readFileSync('looks/' + f, 'utf8');
  const vars = Object.fromEntries([...css.matchAll(/--([\w-]+):(#[0-9a-fA-F]{3,6})\b/g)].map((m) => [m[1], m[2]]));
  const body = [...css.matchAll(/\nbody\{([^}]*)\}/g)].filter((m) => /(^|;)color:/.test(m[1])).pop(); if (!body) { console.log(f, 'no body rule'); continue; }
  const pick = (prop) => { const m = body[1].match(new RegExp('(?:^|;)' + prop + ':([^;]+)')); if (!m) return null; const v = m[1].trim(); const h = v.match(/#[0-9a-fA-F]{3,6}\b/); if (h && !/gradient/.test(v.split('#')[0])) return h[0]; const vr = v.match(/var\(--([\w-]+)/); return vr ? vars[vr[1]] : (h ? h[0] : null); };
  const bg = pick('background') || pick('background-color'), fg = pick('color');
  if (!bg || !fg) { console.log(f.padEnd(28), 'could not read', bg, fg); continue; }
  const r = ratio(bg, fg); console.log(f.padEnd(28), fg, 'on', bg, r.toFixed(1), r < 7 ? (r < 4.5 ? '  << LOW' : '  (ok, under 7)') : '');
}
