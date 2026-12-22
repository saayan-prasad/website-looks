// Builds every look into looks/NN-slug.html and three galleries, then checks them:
// index.html (for friends: no discarded looks, no tiers), first-tier.html (for friends: the first tier by genre),
// all.html (every look) and tiers.html (every look, sorted).
// Run from the website-looks folder: node src/build.mjs
import { readFileSync, readdirSync, writeFileSync, mkdirSync, rmSync, existsSync, cpSync } from 'node:fs';
import { page, esc, KEYS_CSS, KEYS_HTML, KEYS_JS, RATINGS, rateButtons, ORDER_JS } from './kit.mjs';
import tiers from './tiers.mjs';
import { hiddenTiers, blurbs } from './friends.mjs';
import { me } from './content.mjs';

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

// The looks friends see.
const shown = looks.map((_, i) => i).filter((i) => tierOf[i][0] && !hiddenTiers.includes(tierOf[i][0].id));
const friends = shown.map((i) => [i + 1, file(i)]);
// first-tier.html: the first-tier looks, genre by genre; previous and next in a look opened from it go through all of them.
const genres = tiers.filter((t) => t.first && t.slugs.length);
const firstOrder = genres.flatMap((t) => looks.map((_, i) => i).filter((i) => tierOf[i][0] === t));
const ft = firstOrder.map((i) => [i + 1, file(i), tierOf[i][0].title]);
for (const i of firstOrder) if (!blurbs[looks[i].slug]) problems.push(`${looks[i].slug} has no line in friends.mjs`);
for (const i of shown) if (!blurbs[looks[i].slug]) problems.push(`${looks[i].slug} has no line in friends.mjs`);

looks.forEach((L, i) => {
  const html = page({ n: i + 1, slug: L.slug, title: L.title, fonts: L.fonts, css: L.css, body: L.body(), js: L.js,
    prev: file((i - 1 + total) % total), next: file((i + 1) % total), total, htmlClass: L.htmlClass, tier: tierInfo(i), friends, ft });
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
const card = (i, q = '', plain = false) => { const L = looks[i]; return `<article class="card" id="look-${i + 1}" data-n="${i + 1}">
<div class="shot"><iframe src="looks/${file(i)}" loading="lazy" tabindex="-1" title="${esc(L.title)}"></iframe><a class="cover" href="looks/${file(i)}${q}" aria-label="Open ${esc(L.title)}"></a></div>
<div class="meta"><div class="ttl"><span class="num">${String(i + 1).padStart(2, '0')}</span><a href="looks/${file(i)}${q}">${esc(L.title)}</a>${plain ? '' : `<span class="fam">${esc(L.family)}</span>`}</div><p>${esc(plain ? blurbs[L.slug] : L.note)}</p><div class="rate" role="group" aria-label="Rate ${esc(L.title)} from 1 to 5"><span>Rate</span>${rateButtons()}</div><textarea placeholder="Notes: what you like or don’t…" rows="2"></textarea></div></article>`; };

// tabs is only for tiers.html: extra CSS, tab buttons, the grouped galleries and the script that switches them.
const gallery = ({ title, heading, help = '', main, css = '', tabs = '', js = '', send = 'My ratings as text' }) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f3f3f1;color:#1b1b1a;font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
header{position:sticky;top:0;z-index:5;background:rgba(243,243,241,.92);backdrop-filter:blur(8px);border-bottom:1px solid #dcdcd8;padding:14px 22px;display:flex;gap:14px;align-items:center;flex-wrap:wrap}
h1{font-size:18px;margin:0 auto 0 0}h1 small{font-weight:400;color:#777}
button{font:inherit;border:1px solid #c9c9c4;background:#fff;border-radius:8px;padding:7px 12px;cursor:pointer}
button[aria-pressed=true],button[aria-selected=true]{background:#1b1b1a;color:#fff;border-color:#1b1b1a}
.help p{margin:0 0 8px}.help ul{margin:0 0 8px;padding:0;list-style:none}.help li b{display:inline-block;width:1.2em;color:#1b1b1a}.help{max-width:1500px;margin:16px auto 0;padding:0 22px;color:#555}
main{max-width:1500px;margin:0 auto;padding:18px 22px 60px;display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:22px}
.card{background:#fff;border:1px solid #dcdcd8;border-radius:12px;overflow:hidden;display:flex;flex-direction:column}
.shot{position:relative;aspect-ratio:16/10;overflow:hidden;background:#e9e9e6;border-bottom:1px solid #e3e3df}
.shot iframe{position:absolute;left:0;top:0;width:1280px;height:800px;border:0;transform-origin:0 0;pointer-events:none}
.cover{position:absolute;inset:0}
.meta{padding:12px 14px 14px}.ttl{display:flex;align-items:center;gap:8px}.ttl a{font-weight:650;color:inherit;text-decoration:none;font-size:16px}.ttl a:hover{text-decoration:underline}
.num{font:600 12px/1 ui-monospace,monospace;color:#888}.fam{font-size:12px;color:#777;background:#f0f0ed;border-radius:99px;padding:2px 8px}
.rate{display:flex;align-items:center;gap:5px;margin:0 0 10px;font-size:13px;color:#555}.rate span{margin-right:3px}.rate button{width:34px;height:32px;padding:0;font-weight:600}.rate button[aria-pressed=true]{background:#e8a317;border-color:#e8a317;color:#1b1b1a}
.meta p{margin:6px 0 8px;color:#555;font-size:14px}
textarea{width:100%;font:inherit;font-size:13px;border:1px solid #dcdcd8;border-radius:6px;padding:6px 8px;resize:vertical}
#out{position:fixed;inset:auto 20px 20px auto;max-width:520px;width:calc(100% - 40px);background:#fff;border:1px solid #c9c9c4;border-radius:10px;padding:12px;box-shadow:0 8px 30px rgba(0,0,0,.18);display:none;z-index:9}
${KEYS_CSS}
.ky-p{top:70px}.ky-o.ky-on{border-color:#1d7a46;color:#1d7a46}@media (hover:none){.ky-o{display:none}}.card{scroll-margin-top:90px}
#out.on{display:block}#out textarea{height:200px;margin:8px 0}#out label{display:block;font-weight:600}#out input{width:100%;font:inherit;font-size:16px;border:1px solid #c9c9c4;border-radius:6px;padding:7px 9px;margin-top:4px}#out p{margin:6px 0 0;color:#555;font-size:13.5px}
${css}</style></head><body>
<header><h1>${heading}</h1>
${tabs}<button id="copy">${send}</button><button class="ky-o" type="button" aria-expanded="false" aria-controls="ky-p">⌨ vim bindings</button></header>${KEYS_HTML}
<div class="help">${help}</div>
${main}
<div id="out" role="dialog" aria-label="Your ratings"><label>Your name<input id="who" autocomplete="given-name"></label><textarea readonly aria-label="Your ratings as text"></textarea><button id="shr" hidden>Share…</button> <button id="cpy">Copy</button> <button id="shut">Close</button><p>Copy this and send it to ${esc(me.first)}. Nothing is sent by itself.</p></div>
<script>
var K='saayan-looks-v1',st={},shows=[];function load(){try{st=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){st={}}}function put(n,f){load();var o=st[n]||{};f(o);st[n]=o;try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}}
function refresh(){load();shows.forEach(function(f){f()})}addEventListener('storage',refresh);addEventListener('pageshow',refresh);load();
function fit(){document.querySelectorAll('.shot').forEach(function(s){s.querySelector('iframe').style.transform='scale('+s.clientWidth/1280+')'})}
addEventListener('resize',fit);fit();
document.querySelectorAll('.card').forEach(function(c){var n=c.dataset.n,bs=c.querySelectorAll('.rate button'),t=c.querySelector('textarea');
 function show(){var o=st[n]||{};if(document.activeElement!==t)t.value=o.note||'';bs.forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.r===o.rate)});count()}
 shows.push(show);show();bs.forEach(function(b){b.onclick=function(){put(n,function(o){if(o.rate===+b.dataset.r)delete o.rate;else o.rate=+b.dataset.r});show()}});t.oninput=function(){put(n,function(o){o.note=t.value})}});
function count(){var p=document.getElementById('prog');if(!p)return;var c=document.querySelectorAll('.card'),k=0;c.forEach(function(x){if((st[x.dataset.n]||{}).rate)k++});p.textContent=k+' of '+c.length+' rated'}
document.getElementById('cpy').onclick=function(){var b=this,x=area;
 function done(ok){b.textContent=ok?'Copied ✓':'Press Ctrl+C or ⌘C';setTimeout(function(){b.textContent='Copy'},1800)}
 function old(){x.focus();x.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}done(ok)}
 if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(x.value).then(function(){done(true)},old);else old()};
${KEYS_JS}
addEventListener('keydown',function(e){if(e.key==='Escape'){kopen(false);out.classList.remove('on');return}if(!kon||e.target.closest('input,textarea')||e.altKey||e.metaKey||e.ctrlKey||(e.key!=='j'&&e.key!=='k'))return;e.preventDefault();scrollBy({top:(e.key==='j'?1:-1)*(e.repeat?60:140),behavior:e.repeat?'instant':'smooth'})});
// The ratings as text, in look-number order whatever order the cards are in.
var out=document.getElementById('out'),area=out.querySelector('textarea'),who=document.getElementById('who'),shr=document.getElementById('shr');
function text(){load();var l=[],k=0;[].slice.call(document.querySelectorAll('.card')).sort(function(x,y){return x.dataset.n-y.dataset.n}).forEach(function(c){var o=st[c.dataset.n]||{},m=(o.note||'').trim();if(!o.rate&&!m)return;if(o.rate)k++;
 l.push(c.dataset.n+' '+c.querySelector('.ttl a').textContent+': '+(o.rate||'not rated')+(m?', '+m.replace(/\\s*\\n\\s*/g,' / '):''))});
 area.value=l.length?'Ratings from '+(who.value.trim()||'(no name)')+', '+k+' rated\\n'+l.join('\\n'):'Nothing rated or noted yet.'}
try{who.value=localStorage.getItem('saayan-looks-name')||''}catch(e){}
who.oninput=function(){try{localStorage.setItem('saayan-looks-name',who.value)}catch(e){}text()};
document.getElementById('shut').onclick=function(){out.classList.remove('on')};
if(navigator.share){shr.hidden=false;shr.onclick=function(){navigator.share({text:area.value}).catch(function(){})}}
document.getElementById('copy').onclick=function(){text();out.classList.add('on');who.focus()};
${js}</script></body></html>
`;
const howTo = `Rate each look from 1 to 5: <b>1</b> remove, <b>3</b> doesn’t float my boat but fine, <b>5</b> this could be your website for recruiters. Click a number again to clear it.`;
const fine = 'Everything stays in this browser until you send it. Links to the photo, email, LinkedIn and Codeforces are placeholders for now.';

// ───── For friends: the first and second tiers together, in a different order for each person
writeFileSync(root + 'index.html', gallery({
  title: `Help ${me.first} pick a website`, heading: `Help me pick my website <small id="prog"></small>`, send: 'Send my ratings',
  help: `<p><b>These are ${shown.length} designs for the same site, and I’d like your honest opinion.</b> Click a preview to open it, look around, then rate it in the top left corner. The arrows at the bottom go to the next one. You can also rate them here.</p>
<ul>${RATINGS.map((t, k) => [k, t]).filter(([k]) => k % 2 === 0).map(([k, t]) => `<li><b>${k + 1}</b> ${t}</li>`).join('')}</ul>
<p>Judge the design, not the words: the text is the same everywhere. If something bugs you or you love a detail, add a note. When you’re done, press <b>Send my ratings</b>. You don’t have to do them all at once. ${fine}</p>`,
  main: `<main id="list">${shown.map((i) => card(i, '?f', true)).join('\n')}</main>`,
  js: `${ORDER_JS}
(function(){var s=seed(),m=document.getElementById('list');[].slice.call(m.children).sort(function(x,y){return place(s,x.dataset.n)-place(s,y.dataset.n)||x.dataset.n-y.dataset.n}).forEach(function(c){m.appendChild(c)});
var c=location.hash&&document.getElementById(location.hash.slice(1));if(c)c.scrollIntoView()})();
`,
}));

// ───── For friends: the first tier only, in sections by genre
writeFileSync(root + 'first-tier.html', gallery({
  title: `Help ${me.first} pick a website`, heading: `First tier <small id="prog"></small>`, send: 'Send my ratings',
  help: `<p><b>These are ${firstOrder.length} designs for the same site, in ${genres.length} groups, and I’d like your honest opinion.</b> Click a preview to open it, look around, then rate it in the top left corner. The arrows at the bottom go through all of them, group by group. You can also rate them here.</p>
<ul>${RATINGS.map((t, k) => [k, t]).filter(([k]) => k % 2 === 0).map(([k, t]) => `<li><b>${k + 1}</b> ${t}</li>`).join('')}</ul>
<p>Judge the design, not the words: the text is the same everywhere. If something bugs you or you love a detail, add a note. When you’re done, press <b>Send my ratings</b>. You don’t have to do them all at once. ${fine}</p>`,
  css: `h2.gh{max-width:1500px;margin:26px auto 0;padding:0 22px;font-size:20px}h2.gh small{font-weight:400;color:#777;font-size:14px}main.g{padding-top:12px;padding-bottom:10px}\n`,
  main: genres.map((t) => `<h2 class="gh" id="${t.id}">${esc(t.title)} <small>${t.slugs.length}</small></h2>\n<main class="g">${firstOrder.filter((i) => tierOf[i][0] === t).map((i) => card(i, '?ft', true)).join('\n')}</main>`).join('\n'),
  js: `var c=location.hash&&document.getElementById(location.hash.slice(1));if(c)c.scrollIntoView();\n`,
}));

// ───── Every look, in number order
writeFileSync(root + 'all.html', gallery({
  title: `${total} looks for Saayan’s site`, heading: `${total} looks <small>· same content, different design</small>`,
  help: `<p>${howTo} ${fine}</p>`,
  main: `<main>${looks.map((_, i) => card(i)).join('\n')}</main>`,
}));

// ───── The same looks sorted into tiers: one gallery per tier, one shown at a time
writeFileSync(root + 'tiers.html', gallery({
  title: 'Looks by tier', heading: 'Looks by tier',
  help: `<p>Each tab is a separate gallery: the first tier is split into genres. In a look opened from here, the previous and next keys stay in its tab. <a href="all.html">All ${total} looks</a> are on one page. ${howTo}</p>`,
  css: `.tier[hidden]{display:none}.tabs{display:flex;gap:6px;flex-wrap:wrap}.tabs button small{opacity:.7}.tabs{align-items:center}.tabs .tl{font-weight:650;margin-right:2px}.tabs .sep{width:1px;height:24px;background:#c9c9c4;margin:0 6px}.card{scroll-margin-top:120px}\n`,
  tabs: `<div class="tabs" role="tablist" aria-label="Tiers"><span class="tl" role="presentation">First tier</span>${tiers.map((t, k) => `${k && !t.first && tiers[k - 1].first ? '<span class="sep" role="presentation"></span>' : ''}<button role="tab" id="tab-${t.id}" data-t="${t.id}" aria-controls="${t.id}" aria-selected="${!k}">${t.title} <small>${t.slugs.length}</small></button>`).join('')}</div>\n`,
  main: tiers.map((t, k) => `<main class="tier" id="${t.id}" role="tabpanel" aria-labelledby="tab-${t.id}"${k ? ' hidden' : ''}>${looks.map((_, i) => i).filter((i) => tierOf[i][0] === t).map((i) => card(i, '?tier')).join('\n')}</main>`).join('\n'),
  js: `var TB=[].slice.call(document.querySelectorAll('.tabs button'));
function tier(id){TB.forEach(function(b){var on=b.dataset.t===id;b.setAttribute('aria-selected',on);document.getElementById(b.dataset.t).hidden=!on});fit()}
function fromHash(){var id=location.hash.slice(1),x=id&&document.getElementById(id),m=x&&x.closest('.tier');if(!m)return;tier(m.id);if(x===m)scrollTo(0,0);else x.scrollIntoView()}
TB.forEach(function(b){b.onclick=function(){tier(b.dataset.t);history.replaceState(null,'','#'+b.dataset.t);scrollTo(0,0)}});addEventListener('hashchange',fromHash);fromHash();
`,
}));

// The friends' page must not give away the sorting.
{ const f = readFileSync(root + 'index.html', 'utf8');
  for (const re of [/\btier/i, /discard/i, /genre/i, /tiers\.html/, /[^\w-]all\.html/, /\bdad\b/i]) if (re.test(f)) problems.push(`index.html mentions ${re}`);
  looks.forEach((_, i) => { if (f.includes(file(i)) !== shown.includes(i)) problems.push(`index.html: wrong about ${file(i)}`); });
  const g1 = readFileSync(root + 'first-tier.html', 'utf8');
  for (const re of [/discard/i, /second tier/i, /tiers\.html/, /[^\w-]all\.html/, /\bdad\b/i]) if (re.test(g1)) problems.push(`first-tier.html mentions ${re}`);
  looks.forEach((_, i) => { if (g1.includes(file(i)) !== firstOrder.includes(i)) problems.push(`first-tier.html: wrong about ${file(i)}`); });
  for (const g of ['index.html', 'all.html', 'tiers.html', 'first-tier.html']) for (const re of FORBIDDEN) { const m = readFileSync(root + g, 'utf8').match(re); if (m) problems.push(`${g}: forbidden "${m[0]}"`); } }

console.log(`${total} looks built.`);
if (problems.length) { console.log('PROBLEMS:\n' + problems.join('\n')); process.exitCode = 1; } else console.log('All checks passed.');
