// Looks 65-69. Each comes from an idea in a tutorial or write-up; the note says which.
import { C, a, link, mail, socials, esc, bracket, othello, mines, code, artFor, ball, photo } from './kit.mjs';
const { me, featured: F, projects: P, awards: A, experience: X, education: E, skills: S, writing: W } = C;
const liveCode = (p, sep = ' · ') => [p.live && a(p.live, 'Live'), p.code && a(p.code, 'Code')].filter(Boolean).join(sep);
const cvRows = () => [...A.map((x) => [x.year, `${x.what}, ${x.detail}`]), ...X.map((x) => [x.when, `${x.role}, ${x.org}`]), ...E.map((x) => [x.when, x.what])];
const navL = (sep = '') => C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join(sep);
const ALL = [F, ...P];

export default [
// ───────────────────────────── 65. Skim tiles
{
  slug: 'skim-tiles', title: 'Skim tiles', family: 'Minimal',
  note: 'From Refactoring UI (grays first, one accent, hierarchy from weight and color) and Emilia Psacharopoulos’ notes (“understand the full picture without reading a paragraph”): everything is a tile, and details open on click.',
  fonts: ['atkinson-hyperlegible'],
  htmlClass: 'noj',
  css: `
:root{--bg:#f7f7f8;--tx:#1d1d21;--t2:#55555f;--t3:#8b8b96;--ln:#e6e6ea;--ac:#0d9488}
body{background:var(--bg);color:var(--tx);font:16px/1.55 "Atkinson Hyperlegible",system-ui,sans-serif}
.w{max-width:1080px;margin:0 auto;padding:56px 26px 130px}
.top{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;flex-wrap:wrap;margin-bottom:56px}
.top h1{font-size:30px;margin:0;letter-spacing:-.01em}.top p{margin:4px 0 0;color:var(--t2);max-width:560px}
.top .act{display:flex;gap:10px;align-items:center}.top nav{display:flex;gap:16px;margin-right:8px}.top nav a{color:var(--t2);text-decoration:none;font-weight:700;font-size:14.5px}.top nav a:hover{color:var(--tx)}
.btn{background:var(--ac);color:#fff;text-decoration:none;font-weight:700;padding:10px 16px;border-radius:8px;font-size:14.5px}.btn:hover{background:#0b7a71}
.lbl{display:flex;align-items:baseline;gap:10px;margin:44px 0 14px}.lbl h2{font-size:13px;text-transform:uppercase;letter-spacing:.1em;color:var(--t3);margin:0}.lbl span{font-size:13px;color:var(--t3)}
.tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.tl{box-sizing:border-box;background:#fff;border:1px solid var(--ln);border-radius:12px;padding:18px;cursor:pointer;display:flex;flex-direction:column;gap:4px;transition:border-color .15s,box-shadow .15s,transform .15s;min-height:120px}
.tl:hover{border-color:#c9c9d1;box-shadow:0 6px 18px rgba(0,0,0,.06);transform:translateY(-2px)}.tl:focus-visible{outline:2px solid var(--ac);outline-offset:2px}
.tl .art{height:64px;width:auto;margin-bottom:8px;--art-hi:#0d9488;--art-line:#8b8b96;--art-box:#fff;--art-text:#1d1d21;--art-board:#5a5a64}
.tl b{font-size:16.5px}.tl small{color:var(--t3);font-size:13px}.tl p{margin:0;color:var(--t2);font-size:14.5px}
.tl.big{grid-column:span 2}
.more{display:none}.noj .more{display:block;margin-top:8px;font-size:14.5px;color:var(--t2)}
dialog{border:0;border-radius:16px;padding:0;max-width:560px;width:calc(100% - 32px);box-shadow:0 30px 80px rgba(0,0,0,.25);color:var(--tx)}
dialog::backdrop{background:rgba(29,29,33,.45);backdrop-filter:blur(2px)}
.dg{padding:28px 30px}.dg h3{font-size:24px;margin:0 0 2px;letter-spacing:-.01em}.dg .k{color:var(--t3);font-size:14px;margin:0 0 14px}.dg p,.dg li{color:var(--t2)}.dg .art{max-height:150px;width:auto;margin:4px 0 14px;--art-hi:#0d9488}
.dg a{color:var(--ac);font-weight:700;margin-right:14px}.dg ul{padding-left:20px}
.x{position:absolute;right:14px;top:12px;font:inherit;font-size:22px;border:0;background:none;color:var(--t3);cursor:pointer}
.foot{margin-top:50px;display:flex;gap:18px;flex-wrap:wrap}.foot a{color:var(--t2)}
@media (max-width:900px){.tiles{grid-template-columns:1fr 1fr}}
@media (max-width:520px){.tiles{grid-template-columns:1fr}.tl.big{grid-column:auto}}`,
  body: () => {
    const tile = (cls, head, title, sub, k, more) => `<div class="tl${cls}" role="button" tabindex="0" aria-haspopup="dialog" data-k="${esc(k)}">${head}<b>${title}</b><p>${sub}</p><small>${k}</small><div class="more">${more}</div></div>`;
    const pj = ALL.map((p, i) => tile(i === 0 ? ' big' : '', artFor(p.key), p.name, p.line, `${p.tags.join(' · ')} · ${p.year}`,
      `${p.why ? `<p>${p.why}</p>` : ''}${p.points ? `<ul>${p.points.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}<p>${liveCode(p, ' ')}</p>`));
    const ex = X.map((x) => tile('', '', x.role, x.org, x.when, `<p>${x.line}</p>`));
    const aw = A.map((x) => tile('', '', x.short, x.detail, x.year, `<p>${x.what}: ${x.detail}.</p>`));
    const ed = E.map((x) => tile('', '', x.what, x.where, x.when, ''));
    const wr = W.map((w) => tile('', '', w.title, w.blurb, w.date, `<p>${C.writingNote}</p>`));
    const sec = (id, name, n, tiles) => `<div class="lbl"${id ? ` id="${id}"` : ''}><h2>${name}</h2><span>${n}</span></div><div class="tiles">${tiles.join('')}</div>`;
    return `<div class="w"><div class="top"><div><h1>${me.name}</h1><p>${me.short} ${me.looking}</p></div><div class="act"><nav>${navL()}</nav>${mail('Contact me', 'btn')}</div></div>
${sec('projects', 'Projects', ALL.length, pj)}${sec('cv', 'Experience', X.length, ex)}${sec('', 'Awards', A.length, aw)}${sec('', 'Education', E.length, ed)}${sec('writing', 'Writing', W.length, wr)}
<p class="foot">${socials()}</p></div><dialog><button class="x" aria-label="Close">×</button><div class="dg"></div></dialog>`;
  },
  js: `document.documentElement.classList.remove('noj');var dl=document.querySelector('dialog'),dg=dl.querySelector('.dg');
document.querySelectorAll('.tl').forEach(function(t){t.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();t.click()}});t.addEventListener('click',function(e){if(e.target.closest('a'))return;var art=t.querySelector('.art');
dg.innerHTML=(art?art.outerHTML:'')+'<h3>'+t.querySelector('b').innerHTML+'</h3><p class="k">'+t.querySelector('p').innerHTML+' · '+t.dataset.k+'</p>'+t.querySelector('.more').innerHTML;dl.showModal()})});
dl.querySelector('.x').addEventListener('click',function(){dl.close()});dl.addEventListener('click',function(e){if(e.target===dl)dl.close()});`,
},

// ───────────────────────────── 66. Year wrapped
{
  slug: 'wrapped', title: 'Year wrapped', family: 'Playful',
  note: 'From the “show proof, quickly” advice in the personal-brand guides, told like Spotify Wrapped: tap through bold full-color story cards with your numbers, then the full list below.',
  fonts: ['archivo'],
  css: `
:root{--tx:#0e0e10}
body{background:#0e0e10;color:#fff;font:16px/1.55 Archivo,system-ui,sans-serif}
.top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;max-width:1000px;margin:0 auto;padding:20px 24px;font-weight:700}
.top nav{display:flex;gap:20px}.top a{color:#fff;text-decoration:none}.top a:hover{color:#1ed760}
.stage{display:grid;place-items:center;padding:10px 16px 30px}
.story{position:relative;width:min(420px,100%);aspect-ratio:9/16;max-height:82vh;border-radius:22px;overflow:hidden;user-select:none;-webkit-user-select:none;box-shadow:0 30px 80px rgba(0,0,0,.5)}
.story:focus-visible{outline:3px solid #1ed760;outline-offset:4px}
.bars{position:absolute;z-index:3;left:12px;right:12px;top:12px;display:flex;gap:4px}
.bars i{flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.35);overflow:hidden}.bars i b{display:block;height:100%;width:0;background:#fff}
.bars i.done b{width:100%}.bars i.now b{animation:fill var(--dur,6s) linear forwards}.story.paused .bars i.now b{animation-play-state:paused}
@keyframes fill{to{width:100%}}
.sl{position:absolute;inset:0;padding:56px 28px 28px;display:flex;flex-direction:column;justify-content:center;background:var(--c);color:var(--f,#0e0e10);opacity:0;visibility:hidden;transition:opacity .35s}
.sl.on{opacity:1;visibility:visible}
.sl small{font-weight:800;text-transform:uppercase;letter-spacing:.14em;font-size:13px}
.sl h2{font:900 clamp(34px,8vw,52px)/.95 Archivo,sans-serif;font-stretch:125%;letter-spacing:-.03em;margin:10px 0 14px}
.sl .big{font:900 clamp(90px,24vw,150px)/.85 Archivo,sans-serif;font-stretch:125%;letter-spacing:-.05em;margin:8px 0}
.sl p{font-size:17px;font-weight:600;margin:0 0 8px}.sl ol{padding-left:0;list-style:none;margin:8px 0;font-size:20px;font-weight:800;counter-reset:k}.sl ol li{counter-increment:k;padding:5px 0}.sl ol li::before{content:counter(k);display:inline-block;width:30px;opacity:.5}
.sl .art{max-width:240px;margin:10px 0;--art-line:currentColor;--art-box:transparent;--art-text:currentColor;--art-hi:#0e0e10}
.sl a.btn{align-self:flex-start;margin-top:12px;background:#0e0e10;color:#fff;text-decoration:none;font-weight:800;padding:14px 22px;border-radius:999px}
.shape{position:absolute;border-radius:50%;opacity:.25;background:var(--f,#0e0e10);pointer-events:none}
.tap{position:absolute;inset:0;z-index:2;display:grid;grid-template-columns:1fr 2fr}.tap button{all:unset;cursor:pointer}
.sl a,.sl .btn{position:relative;z-index:4}
.hint{color:#9a9aa3;font-size:13.5px;margin-top:12px;text-align:center}
.w{max-width:1000px;margin:0 auto;padding:30px 24px 120px}
h3{font:900 34px Archivo,sans-serif;font-stretch:125%;letter-spacing:-.02em;margin:60px 0 18px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}.c{background:#1b1b1f;border-radius:16px;padding:18px}
.c .art{height:90px;width:auto;margin-bottom:10px;--art-line:#9a9aa3;--art-box:#1b1b1f;--art-text:#fff;--art-hi:#1ed760}.c p{color:#b9b9c2;margin:4px 0 8px}.c a{color:#1ed760;font-weight:700;margin-right:12px}
.r{display:flex;justify-content:space-between;gap:20px;padding:12px 0;border-bottom:1px solid #26262b}.r span{color:#9a9aa3;white-space:nowrap}
.foot{margin-top:40px;display:flex;gap:18px;flex-wrap:wrap}.foot a{color:#fff}
@media (max-width:640px){.grid{grid-template-columns:1fr}.r{flex-direction:column;gap:0}.story{max-height:none}}`,
  body: () => {
    const sh = (x, y, s) => `<span class="shape" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px"></span>`;
    const slides = [
      ['#1ed760', '', `${sh(60, -8, 220)}<small>${me.name}</small><h2>My story so far, wrapped.</h2><p>Tap to go through it. It takes thirty seconds.</p>`],
      ['#ff6437', '', `${sh(-20, 60, 260)}<small>Top project</small><h2>${F.name}</h2>${bracket()}<p>${F.line}</p><p>A league uses it every week.</p>`],
      ['#f9d342', '', `${sh(55, 55, 240)}<small>Problems solved</small><div class="big">162</div><p>CSES problems, solved and organized in C++, plus past Indian olympiad problems.</p>`],
      ['#a0c3ff', '', `${sh(-10, -10, 200)}<small>Medals and placings</small><ol>${A.map((x) => `<li>${x.short} ${x.year}</li>`).join('')}</ol><p>Top 30 in India at INOI; ICPC regional bronze.</p>`],
      ['#c77dff', '', `${sh(50, 65, 260)}<small>Languages I write</small><ol>${S.slice(0, 4).map((x) => `<li>${x}</li>`).join('')}</ol>`],
      ['#2d46b9', '#fff', `${sh(60, -6, 220)}<small>Places</small><h2>Northfield → Budapest → Northfield</h2><p>Math and physics at Carleton, plus a semester at Budapest Semesters in Mathematics (Highest Honors).</p>`],
      ['#1ed760', '', `${sh(-15, 55, 260)}<small>Coming up in 2027</small><h2>Your internship?</h2><p>${me.looking}</p>${mail('Contact me', 'btn')}`],
    ];
    return `<div class="top"><span>${me.name}</span><nav>${navL()}</nav></div>
<div class="stage"><div class="story" tabindex="0" aria-roledescription="story" aria-label="My story so far, in ${slides.length} cards. Use the arrow keys or tap.">
<div class="bars">${slides.map(() => '<i><b></b></i>').join('')}</div>
${slides.map(([c, f, html], i) => `<div class="sl${i === 0 ? ' on' : ''}"${i === slides.length - 1 ? ' id="contact"' : ''} style="--c:${c}${f ? `;--f:${f}` : ''}" role="group" aria-label="Card ${i + 1} of ${slides.length}">${html}</div>`).join('')}
<div class="tap"><button aria-label="Previous card"></button><button aria-label="Next card"></button></div></div>
<p class="hint">Tap the right side for next, the left for back. Hold to pause.</p></div>
<div class="w"><h3 id="projects">All projects</h3><div class="grid">${ALL.map((p) => `<div class="c">${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p>${liveCode(p, '')}</div>`).join('')}</div>
<h3 id="cv">The full record</h3>${cvRows().map(([y, t]) => `<div class="r"><div>${t}</div><span>${y}</span></div>`).join('')}
<h3 id="writing">Writing</h3>${W.map((w) => `<div class="r"><div>${w.title}</div><span>${w.date}</span></div>`).join('')}
<p class="foot">${socials()}</p></div>`;
  },
  js: `var st=document.querySelector('.story'),sl=st.querySelectorAll('.sl'),bars=st.querySelectorAll('.bars i'),i=0,tm,still=matchMedia('(prefers-reduced-motion: reduce)').matches,D=6000;
function go(n){i=Math.max(0,Math.min(sl.length-1,n));sl.forEach(function(s,k){s.classList.toggle('on',k===i)});bars.forEach(function(b,k){b.className=k<i?'done':k===i?'now':'';});
if(still&&bars[i])bars[i].className='done';clearTimeout(tm);if(!still&&i<sl.length-1){tm=setTimeout(function(){if(!st.classList.contains('paused'))go(i+1);else wait()},D)}}
function wait(){tm=setTimeout(function(){if(st.classList.contains('paused'))wait();else go(i+1)},300)}
var tb=st.querySelectorAll('.tap button');var held=false;tb[0].addEventListener('click',function(){if(held){held=false;return}go(i-1)});tb[1].addEventListener('click',function(){if(held){held=false;return}go(i+1)});
var hold;st.addEventListener('pointerdown',function(){held=false;hold=setTimeout(function(){held=true;st.classList.add('paused')},180)});addEventListener('pointerup',function(){clearTimeout(hold);setTimeout(function(){st.classList.remove('paused')},0)});
addEventListener('keydown',function(e){if(document.activeElement!==st&&!st.contains(document.activeElement))return;var d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();e.stopPropagation();go(i+d)}},true);
function fromHash(){if(location.hash==='#contact')go(sl.length-1)}addEventListener('hashchange',fromHash);go(0);fromHash();`,
},

// ───────────────────────────── 67. Command palette
{
  slug: 'command-palette', title: 'Command palette', family: 'Developer',
  note: 'From Paco Coursey (who made ⌘K, the command-menu library) and the design-engineer sites: an almost empty page with one search box. Press ⌘K or Ctrl+K, or click it, to jump to anything.',
  fonts: ['figtree', 'jetbrains-mono'],
  css: `
:root{--bg:#09090b;--tx:#f4f4f5;--mut:#8f8f99;--ln:#26262b;--card:#131316;--ac:#a78bfa}
body{background:var(--bg) radial-gradient(1000px 500px at 50% -10%,#2a1f4d,transparent 70%) no-repeat;color:var(--tx);font:16px/1.6 Figtree,system-ui,sans-serif}
.w{max-width:760px;margin:0 auto;padding:0 24px 120px}
.hero{min-height:78vh;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}
.hero .photo{width:72px;height:72px;border-radius:50%;background:#1d1d22;color:#3a3a44;margin-bottom:18px;border:1px solid var(--ln)}
.hero h1{font-size:clamp(34px,5vw,52px);letter-spacing:-.03em;line-height:1.05;margin:0 0 10px}.hero p{color:var(--mut);max-width:520px;margin:0 0 30px}
.open{all:unset;box-sizing:border-box;cursor:text;width:min(520px,100%);display:flex;align-items:center;gap:12px;background:var(--card);border:1px solid var(--ln);border-radius:12px;padding:14px 16px;color:var(--mut);box-shadow:0 10px 40px rgba(167,139,250,.12)}
.open:hover{border-color:#3a3a44}.open:focus-visible{outline:2px solid var(--ac)}.open span{flex:1;text-align:left}
kbd{font:12px "JetBrains Mono",monospace;background:#1d1d22;border:1px solid var(--ln);border-bottom-width:2px;border-radius:6px;padding:2px 7px;color:var(--tx)}
.alt{margin-top:18px;font-size:14px;color:var(--mut)}.alt a{color:var(--tx)}
.ov{position:fixed;inset:0;z-index:10;background:rgba(9,9,11,.6);backdrop-filter:blur(4px);display:none;align-items:flex-start;justify-content:center;padding:12vh 16px 16px}
.ov.on{display:flex}
.pal{width:min(620px,100%);background:#141417;border:1px solid #2e2e35;border-radius:14px;box-shadow:0 30px 80px rgba(0,0,0,.6);overflow:hidden;animation:in .15s}
@keyframes in{from{opacity:0;transform:scale(.97)}}
.pal input{width:100%;font:inherit;font-size:17px;background:none;border:0;border-bottom:1px solid #2e2e35;color:var(--tx);padding:18px 20px;outline:none}
.res{max-height:min(420px,60vh);overflow:auto;padding:8px}
.res small{display:block;font-size:12px;color:var(--mut);padding:10px 12px 4px;font-weight:600}
.res a{display:flex;gap:12px;align-items:center;padding:10px 12px;border-radius:9px;color:var(--tx);text-decoration:none}
.res a i{width:26px;height:26px;border-radius:7px;background:#1f1f24;display:grid;place-items:center;font-style:normal;font-size:13px;color:var(--ac);flex:none}
.res a span{flex:1}.res a em{font-style:normal;color:var(--mut);font-size:13px}
.res a.sel{background:#232329}.res .none{padding:20px;text-align:center;color:var(--mut)}
.pf{display:flex;gap:14px;justify-content:flex-end;border-top:1px solid #2e2e35;padding:10px 14px;font-size:12.5px;color:var(--mut)}
h2{font-size:14px;color:var(--mut);font-weight:600;margin:60px 0 14px;text-transform:uppercase;letter-spacing:.1em}
.c{border:1px solid var(--ln);background:var(--card);border-radius:12px;padding:16px 18px;margin-bottom:10px;display:grid;grid-template-columns:90px 1fr;gap:18px;align-items:center}
.c .art{--art-line:#8f8f99;--art-box:#131316;--art-text:#f4f4f5;--art-hi:#a78bfa}.c p{margin:2px 0 6px;color:var(--mut)}.c a{color:var(--ac);margin-right:12px;font-weight:600}
.r{display:flex;justify-content:space-between;gap:20px;padding:11px 0;border-bottom:1px solid var(--ln)}.r span{color:var(--mut);white-space:nowrap;font:13px/1.9 "JetBrains Mono"}
.foot{margin-top:40px;display:flex;gap:18px;flex-wrap:wrap}.foot a{color:var(--tx)}
@media (max-width:560px){.c{grid-template-columns:1fr}.c .art{max-width:120px}.r{flex-direction:column;gap:0}}`,
  body: () => {
    const groups = [
      ['Go to', C.nav.map((n) => ['→', n.label, n.href, 'section'])],
      ['Projects', ALL.map((p) => ['◆', p.name, p.live || p.code, p.live ? 'open live' : 'code'])],
      ['Actions', [['✉', 'Contact me', C.email.href, 'email'], ['↗', 'Résumé highlights', '#cv', 'CV']]],
      ['Elsewhere', ['github', 'linkedin', 'atcoder', 'codeforces'].map((k) => ['↗', C.links[k].label, C.links[k].href, C.links[k].handle])],
      ['Experience', X.map((x) => ['·', x.role, '#cv', x.when])],
    ];
    return `<div class="w"><section class="hero">${photo('', false)}<h1>${me.name}</h1><p>${me.short} ${me.looking}</p>
<button class="open" aria-haspopup="dialog"><span>Search projects, links, CV…</span><kbd class="mod">Ctrl</kbd><kbd>K</kbd></button>
<p class="alt">or just ${mail('email me')}, or scroll down.</p></section>
<h2 id="projects">Projects</h2>${ALL.map((p) => `<div class="c">${artFor(p.key)}<div><b>${p.name}</b><p>${p.line}</p>${liveCode(p, '')}</div></div>`).join('')}
<h2 id="cv">CV</h2>${cvRows().map(([y, t]) => `<div class="r"><div>${t}</div><span>${y}</span></div>`).join('')}
<h2 id="writing">Writing</h2>${W.map((w) => `<div class="r"><div>${w.title}</div><span>${w.date}</span></div>`).join('')}
<p class="foot">${socials()}</p></div>
<div class="ov" role="dialog" aria-modal="true" aria-label="Command menu"><div class="pal"><input placeholder="Type to search…" aria-label="Search" autocomplete="off"><div class="res">
${groups.map(([g, items]) => `<div class="grp"><small>${g}</small>${items.map(([ic, t, href, hint]) => a(href, `<i>${ic}</i><span>${t}</span><em>${hint}</em>`)).join('')}</div>`).join('')}<div class="none" hidden>Nothing found.</div></div>
<div class="pf"><span><kbd>↑</kbd> <kbd>↓</kbd> move</span><span><kbd>↵</kbd> open</span><span><kbd>esc</kbd> close</span></div></div></div>`;
  },
  js: `var ov=document.querySelector('.ov'),inp=ov.querySelector('input'),links=[].slice.call(ov.querySelectorAll('.res a')),none=ov.querySelector('.none'),sel=0;
if(/Mac|iPhone|iPad/.test(navigator.platform))document.querySelector('.mod').textContent='⌘';
function vis(){return links.filter(function(l){return !l.hidden})}
function mark(){var v=vis();links.forEach(function(l){l.classList.remove('sel')});if(v[sel]){v[sel].classList.add('sel');v[sel].scrollIntoView({block:'nearest'})}}
function filt(){var q=inp.value.toLowerCase().trim();links.forEach(function(l){l.hidden=q&&l.textContent.toLowerCase().indexOf(q)<0});
ov.querySelectorAll('.grp').forEach(function(g){g.hidden=!g.querySelector('a:not([hidden])')});none.hidden=vis().length>0;sel=0;mark()}
function open(){ov.classList.add('on');inp.value='';filt();inp.focus()}function close(){ov.classList.remove('on');document.querySelector('.open').focus()}
document.querySelector('.open').addEventListener('click',open);inp.addEventListener('input',filt);
ov.addEventListener('click',function(e){if(e.target===ov)close();if(e.target.closest('.res a')&&!e.target.closest('[data-todo]'))close()});
addEventListener('keydown',function(e){if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();ov.classList.contains('on')?close():open();return}
if(!ov.classList.contains('on'))return;e.stopPropagation();var v=vis();
if(e.key==='Escape'){close()}else if(e.key==='ArrowDown'){e.preventDefault();sel=Math.min(v.length-1,sel+1);mark()}else if(e.key==='ArrowUp'){e.preventDefault();sel=Math.max(0,sel-1);mark()}else if(e.key==='Enter'&&v[sel]){e.preventDefault();v[sel].click()}},true);`,
},

// ───────────────────────────── 68. Infinite canvas
{
  slug: 'infinite-canvas', title: 'Infinite canvas', family: 'Interactive',
  note: 'From the handmade-web and “playground” write-ups (Figma’s blog, Brian Lovin): a big whiteboard you drag around, with sticky notes, cards, scribbled arrows and a minimap. Scrolling works too.',
  fonts: ['caveat', 'dm-sans'],
  css: `
:root{--ink:#1e1e24;--mut:#6c6c78}
html,body{height:100%}body{color:var(--ink);font:15px/1.5 "DM Sans",system-ui,sans-serif;overflow:hidden;background:#f5f5f2}
.vp{position:fixed;inset:0;overflow:auto;cursor:grab;scrollbar-width:none}.vp::-webkit-scrollbar{display:none}.vp.drag{cursor:grabbing;user-select:none;-webkit-user-select:none}
.bd{position:relative;width:2600px;height:1700px;background:#f5f5f2 radial-gradient(#cfcfc8 1.2px,transparent 1.3px) 0 0/26px 26px}
.it{position:absolute;left:var(--x);top:var(--y);width:var(--w,260px)}
.card{background:#fff;border-radius:12px;box-shadow:0 2px 0 rgba(0,0,0,.06),0 10px 30px rgba(0,0,0,.08);padding:16px 18px}
.card .art{height:110px;width:auto;margin-bottom:10px;--art-hi:#ff5a5f}.card b{font-size:17px}.card p{margin:4px 0 8px;color:#45454f}.card a{color:#2f5bea;font-weight:700;margin-right:12px}
.sticky{background:var(--c,#ffe873);padding:16px 18px;box-shadow:0 8px 18px rgba(0,0,0,.12);transform:rotate(var(--r,0deg));font:24px/1.15 Caveat,cursive;min-height:150px}
.sticky small{display:block;font:600 12px "DM Sans";opacity:.6;margin-bottom:4px}
.hand{position:absolute;font:30px/1 Caveat,cursive;color:#ff5a5f;white-space:nowrap}
.big{font:700 26px/1.1 Caveat,cursive}
.me{text-align:left}.me h1{font:700 64px/1 Caveat,cursive;margin:0 0 6px}.me p{margin:0 0 10px;color:#3b3b45;font-size:16px}
.me .photo{width:110px;height:110px;border-radius:50%;background:#ececE6;color:#c9c9c0;float:right;margin:0 0 10px 14px}
.btn{display:inline-block;background:var(--ink);color:#fff;text-decoration:none;font-weight:700;padding:11px 18px;border-radius:10px}.btn:hover{background:#ff5a5f}
.sec{position:absolute;font:700 46px/1 Caveat,cursive;color:var(--ink)}
.arrows{position:absolute;inset:0;pointer-events:none}
.hud{position:fixed;z-index:5;display:flex;gap:6px;align-items:center;background:#fff;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.12);padding:6px}
.hud.t{left:16px;top:16px;font-weight:700}.hud.t span{padding:0 8px}.hud a,.hud button{font:600 14px "DM Sans";color:var(--ink);text-decoration:none;background:none;border:0;padding:7px 10px;border-radius:8px;cursor:pointer}.hud a:hover,.hud button:hover{background:#f0f0ec}
.hud.z{right:16px;top:16px}
.mini{position:fixed;right:16px;bottom:70px;z-index:5;width:180px;height:118px;background:#fff;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.12);overflow:hidden}
.mini i{position:absolute;background:#d9d9d2;border-radius:2px}.mini b{position:absolute;border:2px solid #ff5a5f;border-radius:3px}
.tip{position:fixed;left:50%;bottom:70px;transform:translateX(-50%);z-index:5;background:var(--ink);color:#fff;font-size:13.5px;padding:7px 14px;border-radius:999px;transition:opacity .5s}
@media (max-width:640px){.mini{display:none}.hud.t span{display:none}}`,
  body: () => {
    const it = (x, y, w, inner, cls = 'card', style = '') => `<div class="it ${cls}" style="--x:${x}px;--y:${y}px;--w:${w}px${style ? ';' + style : ''}">${inner}</div>`;
    const sticky = (x, y, c, r, small, text) => it(x, y, 210, `<small>${small}</small>${text}`, 'sticky', `--c:${c};--r:${r}deg`);
    const cv = cvRows();
    const colors = ['#ffe873', '#ffc8dd', '#bde0fe', '#caffbf', '#ffd6a5'];
    return `<div class="vp" tabindex="0" aria-label="A whiteboard. Drag or scroll to move around."><div class="bd">
<svg class="arrows" viewBox="0 0 2600 1700" aria-hidden="true"><g fill="none" stroke="#ff5a5f" stroke-width="3" stroke-linecap="round">
<path d="M1040 760 C 900 700, 820 640, 760 560"/><path d="M760 560 l4 22 M760 560 l20 8"/>
<path d="M1480 780 C 1580 740, 1640 640, 1700 520"/><path d="M1700 520 l-18 12 M1700 520 l2 22"/>
<path d="M1220 980 C 1200 1060, 1120 1120, 1020 1170"/><path d="M1020 1170 l22 -2 M1020 1170 l12 -18"/>
<path d="M1460 960 C 1560 1060, 1700 1120, 1800 1150"/><path d="M1800 1150 l-20 -10 M1800 1150 l-8 20"/></g></svg>
${it(1030, 700, 460, `<div class="me">${photo('', false)}<h1>${me.name}</h1><p>${me.long}</p><p><b>${me.looking}</b></p>${mail('Contact me', 'btn')}</div>`)}
<span class="hand" style="left:830px;top:640px">things I built</span><span class="hand" style="left:1600px;top:660px">where I’ve been</span><span class="hand" style="left:1000px;top:1090px">words</span><span class="hand" style="left:1640px;top:1070px">find me</span>
<div class="sec" id="projects" style="left:140px;top:120px">Projects</div>
${ALL.map((p, i) => it(140 + (i % 2) * 320, 190 + Math.floor(i / 2) * 330, 290, `${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p>${liveCode(p, '')}`)).join('')}
<div class="sec" id="cv" style="left:1700px;top:120px">CV</div>
${cv.map(([y, t], i) => sticky(1700 + (i % 3) * 240, 190 + Math.floor(i / 3) * 210, colors[i % 5], [-2, 1.5, -1, 2, -1.5][i % 5], y, t)).join('')}
<div class="sec" id="writing" style="left:420px;top:1150px">Writing</div>
${W.map((w, i) => sticky(420 + i * 240, 1220, '#fff', [-1.5, 1, -2][i], w.date, w.title)).join('')}
${it(1820, 1150, 300, `<p class="big">Links</p><p>${socials('', '<br>')}</p><p>${mail('Email me')}</p>`)}
</div></div>
<div class="hud t"><span>${me.first}’s board</span>${C.nav.map((n) => `<a href="${n.href}" data-go="${n.href.slice(1)}">${n.label}</a>`).join('')}<a href="#top" data-go="me">Home</a></div>
<div class="hud z"><button data-z="-1" aria-label="Zoom out">−</button><button data-z="0">Fit</button><button data-z="1" aria-label="Zoom in">+</button></div>
<div class="mini" aria-hidden="true"></div><div class="tip">Drag (or scroll) to look around</div><span id="top"></span>`;
  },
  js: `var vp=document.querySelector('.vp'),bd=document.querySelector('.bd'),mini=document.querySelector('.mini'),z=1,BW=2600,BH=1700,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var spots={me:[1260,860],projects:[460,520],cv:[2040,560],writing:[780,1330]};
function look(k,smooth){var p=spots[k];vp.scrollTo({left:p[0]*z-vp.clientWidth/2,top:p[1]*z-vp.clientHeight/2,behavior:smooth&&!still?'smooth':'auto'})}
function zoom(n){var cx=(vp.scrollLeft+vp.clientWidth/2)/z,cy=(vp.scrollTop+vp.clientHeight/2)/z;z=n;bd.style.zoom=z;vp.scrollLeft=cx*z-vp.clientWidth/2;vp.scrollTop=cy*z-vp.clientHeight/2;draw()}
document.querySelectorAll('[data-z]').forEach(function(b){b.addEventListener('click',function(){var d=+b.dataset.z;zoom(d===0?Math.max(.3,Math.min(vp.clientWidth/BW,vp.clientHeight/BH)):Math.max(.3,Math.min(1.6,z*(d>0?1.25:.8))))})});
document.querySelectorAll('[data-go]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();if(z<.6)zoom(1);look(a.dataset.go,true)})});
var down=false,x0,y0,s0,t0;vp.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.target.closest('a,button'))return;down=true;x0=e.clientX;y0=e.clientY;s0=vp.scrollLeft;t0=vp.scrollTop;vp.classList.add('drag')});
addEventListener('pointermove',function(e){if(!down)return;vp.scrollLeft=s0-(e.clientX-x0);vp.scrollTop=t0-(e.clientY-y0)});addEventListener('pointerup',function(){down=false;vp.classList.remove('drag')});
var MW=180,MH=118,k=Math.min(MW/BW,MH/BH),box=document.createElement('b');
document.querySelectorAll('.it').forEach(function(el){var i=document.createElement('i');i.style.cssText='left:'+el.offsetLeft*k+'px;top:'+el.offsetTop*k+'px;width:'+el.offsetWidth*k+'px;height:'+el.offsetHeight*k+'px';mini.appendChild(i)});mini.appendChild(box);
function draw(){box.style.cssText='left:'+vp.scrollLeft/z*k+'px;top:'+vp.scrollTop/z*k+'px;width:'+vp.clientWidth/z*k+'px;height:'+vp.clientHeight/z*k+'px'}
vp.addEventListener('scroll',draw);addEventListener('resize',draw);
var h=location.hash.slice(1);look(spots[h]?h:'me',false);draw();
var tip=document.querySelector('.tip');vp.addEventListener('scroll',function(){tip.style.opacity=0},{once:true});setTimeout(function(){tip.style.opacity=0},5000);`,
},

// ───────────────────────────── 69. Spreadsheet
{
  slug: 'spreadsheet', title: 'Spreadsheet', family: 'Themed',
  note: 'A quant-flavored twist on the “show proof” advice: the site is a spreadsheet. Sheet tabs at the bottom switch sections, and clicking a cell shows its “formula” in the formula bar.',
  fonts: ['ibm-plex-sans', 'ibm-plex-mono'],
  htmlClass: 'noj',
  css: `
:root{--g:#107c41;--ln:#d4d4d4;--hd:#f3f3f3;--tx:#1f1f1f;--mut:#6b6b6b;--sel:#e8f2ec}
body{background:#fff;color:var(--tx);font:14px/1.4 "IBM Plex Sans",system-ui,sans-serif}
.ttl{background:var(--g);color:#fff;display:flex;align-items:center;gap:14px;padding:8px 14px;flex-wrap:wrap}
.ttl b{font-size:15px}.ttl span{opacity:.8;font-size:13px}.ttl nav{margin-left:auto;display:flex;gap:14px}.ttl nav a{color:#fff;font-size:13px}
.ttl .cta{background:#fff;color:var(--g);text-decoration:none;font-weight:600;padding:5px 12px;border-radius:4px}
.tb{display:flex;gap:4px;padding:6px 10px;border-bottom:1px solid var(--ln);background:#fafafa;flex-wrap:wrap}
.tb i{font-style:normal;font-size:12.5px;padding:4px 8px;border-radius:4px;color:var(--mut)}.tb i:first-child{font-weight:700;color:var(--tx)}
.fx{display:flex;border-bottom:1px solid var(--ln);font:13px "IBM Plex Mono",monospace}
.fx .ref{width:80px;padding:7px 10px;border-right:1px solid var(--ln);color:var(--mut);text-align:center}.fx .f{padding:7px 10px;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.fx .f em{color:var(--g);font-style:normal;margin-right:8px}
.sheet{display:none;overflow:auto;padding-bottom:70px}.sheet.on{display:block}
.noj .sheet{display:block;margin-bottom:20px}.noj .tabs{display:none}
table{border-collapse:collapse;min-width:100%}
th{background:var(--hd);color:var(--mut);font-weight:500;font-size:12px;border:1px solid var(--ln);padding:3px 8px;position:sticky;top:0;z-index:1}
th.rn,td.rn{width:42px;text-align:center;background:var(--hd);color:var(--mut);font-size:12px;position:sticky;left:0}
td{border:1px solid #e6e6e6;padding:6px 10px;vertical-align:top;min-width:90px;max-width:440px;cursor:cell}
td.h{font-weight:700;background:#fbfbfb}td.n{text-align:right;font-family:"IBM Plex Mono",monospace}td.big{font-size:26px;font-weight:700;color:var(--g)}
td.sel{outline:2px solid var(--g);outline-offset:-2px;background:var(--sel)}
td a{color:#0b57d0}td .art{width:110px;--art-hi:#107c41}
.chip{display:inline-block;background:#e6f4ea;color:var(--g);border-radius:10px;padding:0 8px;font-size:12px;margin:1px 2px 1px 0}
.bar{display:inline-block;height:12px;background:var(--g);border-radius:2px;vertical-align:middle;margin-right:6px}
.tabs{position:fixed;left:0;right:0;bottom:0;background:#f3f3f3;border-top:1px solid var(--ln);display:flex;gap:2px;padding:0 10px 0 50px;z-index:3;overflow-x:auto}
.tabs a{padding:9px 16px;color:var(--tx);text-decoration:none;font-size:13px;border-bottom:3px solid transparent;white-space:nowrap}.tabs a.on{background:#fff;border-color:var(--g);color:var(--g);font-weight:600}
.sheetname{display:none}.noj .sheetname{display:block;font-weight:700;padding:10px 14px;background:var(--hd)}`,
  body: () => {
    const cols = (n) => `<tr><th class="rn"></th>${'ABCDEF'.slice(0, n).split('').map((c) => `<th>${c}</th>`).join('')}</tr>`;
    const cell = (v, f, cls = '') => `<td${cls ? ` class="${cls}"` : ''}${f ? ` data-f="${esc(f)}"` : ''}>${v}</td>`;
    const tbl = (n, rows) => `<table>${cols(n)}${rows.map((r, i) => `<tr><td class="rn">${i + 1}</td>${r.join('')}${'<td></td>'.repeat(Math.max(0, n - r.length))}</tr>`).join('')}${Array.from({ length: 6 }, (_, k) => `<tr><td class="rn">${rows.length + k + 1}</td>${'<td></td>'.repeat(n)}</tr>`).join('')}</table>`;
    const about = tbl(4, [
      [cell('Name', '', 'h'), cell(me.name, '="Saayan" & " " & "Prasad"'), cell(''), cell('')],
      [cell('School', '', 'h'), cell(`${me.school}, class of 2028`, '=EDUCATION!B1')],
      [cell('About', '', 'h'), cell(me.long, '', '')],
      [cell('Looking for', '', 'h'), cell(me.looking, '=IF(YEAR(TODAY())<2027, "Summer 2027 internship", "Let’s talk")')],
      [cell('Contact', '', 'h'), cell(mail('Contact me'), '=HYPERLINK(email, "Contact me")')],
      [cell('CSES solved', '', 'h'), cell('162', '=COUNTA(CSES!A:A)', 'n big')],
      [cell('Medals', '', 'h'), cell('2', '=COUNTIF(Awards!A:A, "*medal*")', 'n big')],
      [cell('Projects', '', 'h'), cell(String(ALL.length), '=ROWS(Projects!A2:A5)', 'n big')],
      [cell('Links', '', 'h'), cell(socials('', ' · '), '=HYPERLINK(...)')],
    ]);
    const proj = tbl(5, [[cell('Project', '', 'h'), cell('What it is', '', 'h'), cell('Stack', '', 'h'), cell('Year', '', 'h'), cell('Links', '', 'h')],
      ...ALL.map((p) => [cell(`<b>${p.name}</b>${artFor(p.key)}`, `=IMAGE("${p.name}")`), cell(p.line), cell(p.tags.map((t) => `<span class="chip">${t}</span>`).join('')), cell(p.year, '', 'n'), cell(liveCode(p, '<br>'), '=HYPERLINK(live, code)')])]);
    const cv = tbl(4, [[cell('When', '', 'h'), cell('What', '', 'h'), cell('Where', '', 'h'), cell('Notes', '', 'h')],
      ...X.map((x) => [cell(x.when, '', 'n'), cell(x.role), cell(x.org), cell(x.line)]),
      ...A.map((x) => [cell(x.year, '', 'n'), cell(x.what), cell(''), cell(x.detail)]),
      ...E.map((x) => [cell(x.when, '', 'n'), cell(x.what), cell(x.where), cell('')]),
      [cell('Skills', '', 'h'), cell(S.map((s) => `<span class="chip">${s}</span>`).join(''), `=TEXTJOIN(", ", TRUE, Skills!A:A)`)]]);
    const wr = tbl(3, [[cell('Title', '', 'h'), cell('About', '', 'h'), cell('Date', '', 'h')], ...W.map((w) => [cell(w.title), cell(w.blurb), cell(w.date)]), [cell(`<i>${C.writingNote}</i>`)]]);
    const sheets = [['about', 'About', about], ['projects', 'Projects', proj], ['cv', 'CV', cv], ['writing', 'Writing', wr]];
    return `<div class="ttl"><b>saayan_prasad.xlsx</b><span>Saved</span><nav>${C.nav.map((n) => `<a href="${n.href}" data-s="${n.href.slice(1)}">${n.label}</a>`).join('')}</nav>${mail('Contact me', 'cta')}</div>
<div class="tb" aria-hidden="true"><i>Home</i><i>Insert</i><i>Formulas</i><i>Data</i><i>View</i></div>
<div class="fx"><span class="ref">A1</span><span class="f"><em>fx</em><span class="fv">Name</span></span></div>
${sheets.map(([id, name, t], i) => `<section class="sheet${i === 0 ? ' on' : ''}" id="${id}"><div class="sheetname">${name}</div>${t}</section>`).join('')}
<nav class="tabs">${sheets.map(([id, name], i) => `<a href="#${id}" data-s="${id}"${i === 0 ? ' class="on"' : ''}>${name}</a>`).join('')}</nav>`;
  },
  js: `document.documentElement.classList.remove('noj');var ref=document.querySelector('.ref'),fv=document.querySelector('.fv');
function show(id){document.querySelectorAll('.sheet').forEach(function(s){s.classList.toggle('on',s.id===id)});document.querySelectorAll('.tabs a').forEach(function(a){a.classList.toggle('on',a.dataset.s===id)})}
document.querySelectorAll('[data-s]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();show(a.dataset.s);history.replaceState(null,'','#'+a.dataset.s)})});
document.querySelectorAll('td:not(.rn)').forEach(function(td){td.addEventListener('click',function(){document.querySelectorAll('td.sel').forEach(function(x){x.classList.remove('sel')});td.classList.add('sel');
var tr=td.parentNode,c=[].indexOf.call(tr.children,td);ref.textContent='ABCDEF'[c-1]+tr.querySelector('.rn').textContent;fv.textContent=td.dataset.f||td.textContent.trim()})});
var h=location.hash.slice(1);if(document.getElementById(h)&&document.getElementById(h).classList.contains('sheet'))show(h);`,
},
];
