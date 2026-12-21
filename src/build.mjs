// Builds every look into looks/NN-slug.html and the gallery into index.html, then checks them.
// Run from the website-looks folder: node src/build.mjs
import { readdirSync, writeFileSync, mkdirSync, rmSync, existsSync, cpSync } from 'node:fs';
import { page, esc, KEYS_CSS, KEYS_HTML, KEYS_JS } from './kit.mjs';
import tiers from './tiers.mjs';

const here = new URL('.', import.meta.url).pathname;
const root = new URL('..', import.meta.url).pathname;
const files = readdirSync(here).filter((f) => /^looks\d+\.mjs$/.test(f)).sort((x, y) => parseInt(x.slice(5)) - parseInt(y.slice(5)));
const looks = [];
for (const f of files) looks.push(...(await import('./' + f)).default);

const out = root + 'looks/';
if (existsSync(out)) rmSync(out, { recursive: true });
mkdirSync(out);
cpSync(root + 'fonts', out + 'fonts', { recursive: true }); // beside the pages, so opening a file directly still loads fonts in Firefox
const total = looks.length;
const file = (i) => `${String(i + 1).padStart(2, '0')}-${looks[i].slug}.html`;
const problems = [];

// Words that must never appear: research, the phone number, and the ML projects (not public yet).
const privateList = here + 'private-words.mjs'; // git-ignored, so the list itself is never published
const FORBIDDEN = existsSync(privateList) ? (await import(privateList)).default : [];
if (!FORBIDDEN.length) console.warn('WARNING: src/private-words.mjs is missing, so private words were NOT checked.');

// Every look must be in exactly one tier. Inside a look opened from tiers.html (?tier), h and l stay within its tier.
const tierOf = looks.map((L) => tiers.filter((t) => t.slugs.includes(L.slug)));
tierOf.forEach((t, i) => { if (t.length !== 1) problems.push(`${looks[i].slug} is in ${t.length} tiers`); });
for (const t of tiers) for (const s of t.slugs) if (!looks.some((L) => L.slug === s)) problems.push(`tier ${t.id}: no look called ${s}`);
const tierInfo = (i) => {
  const t = tierOf[i][0]; if (!t) return null;
  const all = looks.map((_, j) => j).filter((j) => tierOf[j][0] === t), k = all.indexOf(i);
  return { title: t.title, prev: file(all[(k - 1 + all.length) % all.length]), next: file(all[(k + 1) % all.length]) };
};

looks.forEach((L, i) => {
  const html = page({ n: i + 1, slug: L.slug, title: L.title, fonts: L.fonts, css: L.css, body: L.body(), js: L.js,
    prev: file((i - 1 + total) % total), next: file((i + 1) % total), total, htmlClass: L.htmlClass, tier: tierInfo(i) });
  writeFileSync(out + file(i), html);
  const tag = `${file(i)}:`;
  for (const re of FORBIDDEN) { const m = html.match(re); if (m) problems.push(`${tag} forbidden "${m[0]}"`); }
  for (const id of ['projects', 'writing', 'cv']) if (!new RegExp(`id="${id}"`).test(html)) problems.push(`${tag} no #${id}`);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]).filter((id) => !/^b[cs]\d+$/.test(id));
  const dup = ids.filter((x, j) => ids.indexOf(x) !== j); if (dup.length) problems.push(`${tag} duplicate ids ${[...new Set(dup)]}`);
  for (const m of html.matchAll(/href="#([^"]*)"/g)) if (m[1] && !m[1].startsWith('TODO-FILL') && !ids.includes(m[1]) && !m[1].startsWith('look-')) problems.push(`${tag} link to missing #${m[1]}`);
  if (!/TODO-FILL-email/.test(html)) problems.push(`${tag} no contact button`);
  const stray = html.replace(/TODO-FILL-(email|linkedin|codeforces)|\(TODO-FILL\)|@TODO-FILL|'#TODO-FILL-'|TODO-FILL\)/g, '').match(/.{0,30}TODO-FILL.{0,30}/);
  if (stray) problems.push(`${tag} unexpected placeholder: ${stray[0]}`);
  for (const f of L.fonts || []) if (!existsSync(root + 'fonts/' + f + '.css')) problems.push(`${tag} missing font ${f}`);
  for (const [o, c] of [['<div', '</div>'], ['<section', '</section>'], ['<a ', '</a>'], ['<svg', '</svg>']]) {
    const n1 = html.split(o).length - 1, n2 = html.split(c).length - 1; if (n1 !== n2) problems.push(`${tag} ${o}> opened ${n1}, closed ${n2}`);
  }
});

// ───── Gallery
const card = (i, q = '') => { const L = looks[i]; return `<article class="card" id="look-${i + 1}" data-n="${i + 1}" data-family="${esc(L.family)}">
<div class="shot"><iframe src="looks/${file(i)}" loading="lazy" tabindex="-1" title="${esc(L.title)}"></iframe><a class="cover" href="looks/${file(i)}${q}" aria-label="Open ${esc(L.title)}"></a></div>
<div class="meta"><div class="ttl"><span class="num">${String(i + 1).padStart(2, '0')}</span><a href="looks/${file(i)}${q}">${esc(L.title)}</a><span class="fam">${esc(L.family)}</span>
<button class="star" aria-pressed="false" title="Star this look">☆</button></div><p>${esc(L.note)}</p><textarea placeholder="Notes: what you like or don’t…" rows="2"></textarea></div></article>`; };

// tabs is only for tiers.html: extra CSS, tab buttons, the grouped galleries and the script that switches them.
const gallery = ({ title, heading, help = '', main, css = '', tabs = '', js = '', only = true, keys = 'Keys' }) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f3f3f1;color:#1b1b1a;font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
header{position:sticky;top:0;z-index:5;background:rgba(243,243,241,.92);backdrop-filter:blur(8px);border-bottom:1px solid #dcdcd8;padding:14px 22px;display:flex;gap:14px;align-items:center;flex-wrap:wrap}
h1{font-size:18px;margin:0 auto 0 0}h1 small{font-weight:400;color:#777}
button,.tg{font:inherit;border:1px solid #c9c9c4;background:#fff;border-radius:8px;padding:7px 12px;cursor:pointer}
button[aria-pressed=true]{background:#1b1b1a;color:#fff;border-color:#1b1b1a}
.help{max-width:1500px;margin:16px auto 0;padding:0 22px;color:#555}
main{max-width:1500px;margin:0 auto;padding:18px 22px 60px;display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:22px}
.card{background:#fff;border:1px solid #dcdcd8;border-radius:12px;overflow:hidden;display:flex;flex-direction:column}
.card.starred{outline:3px solid #e8a317}
.shot{position:relative;aspect-ratio:16/10;overflow:hidden;background:#e9e9e6;border-bottom:1px solid #e3e3df}
.shot iframe{position:absolute;left:0;top:0;width:1280px;height:800px;border:0;transform-origin:0 0;pointer-events:none}
body.phone .shot{aspect-ratio:auto;height:420px;display:flex;justify-content:center}
body.phone .shot iframe{width:390px;height:844px;left:50%;margin-left:calc(-390px * var(--s) / 2)}
.cover{position:absolute;inset:0}
.meta{padding:12px 14px 14px}.ttl{display:flex;align-items:center;gap:8px}.ttl a{font-weight:650;color:inherit;text-decoration:none;font-size:16px}.ttl a:hover{text-decoration:underline}
.num{font:600 12px/1 ui-monospace,monospace;color:#888}.fam{font-size:12px;color:#777;background:#f0f0ed;border-radius:99px;padding:2px 8px}
.star{margin-left:auto;font-size:18px;line-height:1;padding:4px 9px}.star[aria-pressed=true]{background:#e8a317;border-color:#e8a317}
.meta p{margin:6px 0 8px;color:#555;font-size:14px}
textarea{width:100%;font:inherit;font-size:13px;border:1px solid #dcdcd8;border-radius:6px;padding:6px 8px;resize:vertical}
body.only .card:not(.starred){display:none}
#out{position:fixed;inset:auto 20px 20px auto;max-width:520px;width:calc(100% - 40px);background:#fff;border:1px solid #c9c9c4;border-radius:10px;padding:12px;box-shadow:0 8px 30px rgba(0,0,0,.18);display:none;z-index:9}
${KEYS_CSS}
.ky-p{top:70px}.ky-o.ky-off{text-decoration:line-through;opacity:.65}.card{scroll-margin-top:90px}
#out.on{display:block}#out textarea{height:200px}
${css}</style></head><body>
<header><h1>${heading}</h1>
${tabs}<button id="phone" aria-pressed="false">Phone size</button>${only ? '<button id="only" aria-pressed="false">Starred only</button>' : ''}<button id="copy">My picks as text</button><button class="ky-o" type="button" aria-expanded="false" aria-controls="ky-p">⌨ ${keys}</button></header>${KEYS_HTML}
<p class="help">${help}Click a preview to open it. Inside a look, <b>h</b> and <b>l</b> (or <b>←</b> and <b>→</b>) go to the previous and next look, <b>j</b> and <b>k</b> scroll, the number keys jump to a section, <b>s</b> stars it, <b>n</b> opens a note, <b>b</b> hides or shows the review bar for every look, and <b>Esc</b> comes back here. The <b>⌨ ${keys}</b> button lists these and can turn them off.
Star favorites and write notes here or inside a look: they stay in this browser, so use My picks as text to share them. Previews are scaled down, so open a look to judge its text.
Placeholders (photo, email, LinkedIn, Codeforces) just say so when clicked.</p>
${main}
<div id="out"><textarea readonly aria-label="My picks as text"></textarea><button id="cpy">Copy</button> <button onclick="this.parentNode.classList.remove('on')">Close</button></div>
<script>
var K='saayan-looks-v1',st={},shows=[];function load(){try{st=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){st={}}}function put(n,f){load();var o=st[n]||{};f(o);st[n]=o;try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}}
function refresh(){load();shows.forEach(function(f){f()})}addEventListener('storage',refresh);addEventListener('pageshow',refresh);load();
function fit(){document.querySelectorAll('.shot').forEach(function(s){var f=s.querySelector('iframe'),ph=document.body.classList.contains('phone');
 var sc=ph?420/844:s.clientWidth/1280;f.style.transform='scale('+sc+')';s.style.setProperty('--s',sc)})}
addEventListener('resize',fit);fit();
document.querySelectorAll('.card').forEach(function(c){var n=c.dataset.n,b=c.querySelector('.star'),t=c.querySelector('textarea');
 function show(){var o=st[n]||{};if(document.activeElement!==t)t.value=o.note||'';b.setAttribute('aria-pressed',!!o.star);b.textContent=o.star?'★':'☆';c.classList.toggle('starred',!!o.star)}
 shows.push(show);show();b.onclick=function(){put(n,function(o){o.star=!o.star});show()};t.oninput=function(){put(n,function(o){o.note=t.value})}});
function tog(id,cls,after){var b=document.getElementById(id);b.onclick=function(){var on=document.body.classList.toggle(cls);b.setAttribute('aria-pressed',on);if(after)after()}}
document.getElementById('cpy').onclick=function(){var b=this,x=document.querySelector('#out textarea');
 function done(ok){b.textContent=ok?'Copied ✓':'Press Ctrl+C or ⌘C';setTimeout(function(){b.textContent='Copy'},1800)}
 function old(){x.focus();x.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}done(ok)}
 if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(x.value).then(function(){done(true)},old);else old()};
${KEYS_JS}
addEventListener('keydown',function(e){if(e.key==='Escape'){kopen(false);document.getElementById('out').classList.remove('on');return}if(!kon||e.target.closest('input,textarea')||e.altKey||e.metaKey||e.ctrlKey||(e.key!=='j'&&e.key!=='k'))return;e.preventDefault();scrollBy({top:(e.key==='j'?1:-1)*(e.repeat?60:140),behavior:e.repeat?'instant':'smooth'})});
tog('phone','phone',fit);${only ? "tog('only','only');" : ''}
document.getElementById('copy').onclick=function(){load();var lines=[];document.querySelectorAll('.card').forEach(function(c){var o=st[c.dataset.n]||{};
 if(o.star||o.note)lines.push((o.star?'★ ':'  ')+c.dataset.n+' '+c.querySelector('.ttl a').textContent+(o.note?' — '+o.note:''))});
 var w=document.getElementById('out');w.querySelector('textarea').value=lines.join('\\n')||'Nothing starred or noted yet.';w.classList.add('on');w.querySelector('textarea').select()};
${js}</script></body></html>
`;
writeFileSync(root + 'index.html', gallery({
  title: `${total} looks for Saayan’s site`, heading: `${total} looks <small>· same content, different design</small>`,
  main: `<main>${looks.map((_, i) => card(i)).join('\n')}</main>`,
}));

// ───── The same looks sorted into tiers: one gallery per tier, one shown at a time
writeFileSync(root + 'tiers.html', gallery({
  title: 'Looks by tier', heading: 'Looks by tier', only: false, keys: 'nvim bindings',
  help: `Each tab is a separate gallery: the first tier is split into genres. In a look opened from here, the previous and next keys stay in its tab. <a href="index.html">All ${total} looks</a> are still on one page. `,
  css: `.tier[hidden]{display:none}.tabs{display:flex;gap:6px;flex-wrap:wrap}.tabs button small{opacity:.7}.tabs{align-items:center}.tabs .tl{font-weight:650;margin-right:2px}.tabs .sep{width:1px;height:24px;background:#c9c9c4;margin:0 6px}.card{scroll-margin-top:120px}\n`,
  tabs: `<div class="tabs" role="tablist" aria-label="Tiers"><span class="tl" role="presentation">First tier</span>${tiers.map((t, k) => `${k && !t.first && tiers[k - 1].first ? '<span class="sep" role="presentation"></span>' : ''}<button role="tab" id="tab-${t.id}" data-t="${t.id}" aria-controls="${t.id}" aria-selected="${!k}" aria-pressed="${!k}">${t.title} <small>${t.slugs.length}</small></button>`).join('')}</div>\n`,
  main: tiers.map((t, k) => `<main class="tier" id="${t.id}" role="tabpanel" aria-labelledby="tab-${t.id}"${k ? ' hidden' : ''}>${looks.map((_, i) => i).filter((i) => tierOf[i][0] === t).map((i) => card(i, '?tier')).join('\n')}</main>`).join('\n'),
  js: `var TB=[].slice.call(document.querySelectorAll('.tabs button'));
function tier(id){TB.forEach(function(b){var on=b.dataset.t===id;b.setAttribute('aria-selected',on);b.setAttribute('aria-pressed',on);document.getElementById(b.dataset.t).hidden=!on});fit()}
function fromHash(){var id=location.hash.slice(1),x=id&&document.getElementById(id),m=x&&x.closest('.tier');if(!m)return;tier(m.id);if(x===m)scrollTo(0,0);else x.scrollIntoView()}
TB.forEach(function(b){b.onclick=function(){tier(b.dataset.t);history.replaceState(null,'','#'+b.dataset.t);scrollTo(0,0)}});addEventListener('hashchange',fromHash);fromHash();
`,
}));

console.log(`${total} looks built.`);
if (problems.length) { console.log('PROBLEMS:\n' + problems.join('\n')); process.exitCode = 1; } else console.log('All checks passed.');
