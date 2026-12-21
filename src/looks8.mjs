import { C, a, link, mail, socials, esc, bracket, othello, mines, code, artFor, ball, photo } from './kit.mjs';
const { me, featured: F, projects: P, awards: A, experience: X, education: E, skills: S, writing: W } = C;
const liveCode = (p, sep = ' · ') => [p.live && a(p.live, 'Live'), p.code && a(p.code, 'Code')].filter(Boolean).join(sep);
const cvRows = () => [...A.map((x) => [x.year, `${x.what}, ${x.detail}`]), ...X.map((x) => [x.when, `${x.role}, ${x.org}`]), ...E.map((x) => [x.when, x.what])];

export default [
// ───────────────────────────── 43. Trading card
{
  slug: 'trading-card', title: 'Trading card', family: 'Themed',
  note: 'You as a collectible card with a shiny surface that tilts toward the mouse. It lifts, spins and lands on its back when the page opens, then turns over again; click it (or the button) to flip it yourself.',
  fonts: ['gabarito', 'ibm-plex-mono'],
  css: `
:root{--bg:#14121f;--tx:#f1eefc;--mut:#a59fc4}
body{background:radial-gradient(900px 600px at 50% 10%,#2b2547,#14121f);color:var(--tx);font:16.5px/1.6 Gabarito,system-ui,sans-serif;min-height:100vh}
.top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:22px 30px;font-weight:600}.top nav{display:flex;gap:20px}.top a{color:var(--tx);text-decoration:none}.top a:hover{color:#ffd76a}
.stage{display:grid;grid-template-columns:auto 1fr;gap:60px;align-items:center;max-width:1100px;margin:30px auto 0;padding:0 26px}
.card3d{width:340px;aspect-ratio:63/88;perspective:1200px;cursor:pointer}
.tilt{width:100%;height:100%;transform-style:preserve-3d;transition:transform .25s ease-out}
.inner{position:relative;width:100%;height:100%;transform-style:preserve-3d}.card3d .photo{cursor:pointer}
.turning .face::before{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.55) 50%,transparent 65%);animation:shine .95s ease-in-out both}@keyframes shine{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
.face{position:absolute;inset:0;border-radius:18px;-webkit-backface-visibility:hidden;backface-visibility:hidden;overflow:hidden;padding:14px;background:linear-gradient(145deg,#ffd76a,#f2a541 40%,#e46b9a);box-shadow:0 30px 60px rgba(0,0,0,.5)}
.face .in{height:100%;border-radius:10px;background:#1d1a30;display:flex;flex-direction:column;padding:14px;position:relative}
.face::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.35) calc(var(--gx,50%)),transparent 70%);mix-blend-mode:overlay}
.nm{display:flex;justify-content:space-between;align-items:baseline;font-weight:800;font-size:22px}.nm span{font:500 12px/1 "IBM Plex Mono";color:#ffd76a}
.pic{margin:10px 0;border-radius:8px;overflow:hidden;background:linear-gradient(160deg,#4b4380,#2a2550);flex:1;display:grid}.pic .photo{color:#7a70b8}
.ty{font:500 11px/1 "IBM Plex Mono";letter-spacing:.1em;text-transform:uppercase;color:var(--mut);margin-bottom:8px}
.stat{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center}.stat div{background:#2a2648;border-radius:8px;padding:8px 4px}.stat b{display:block;font-size:22px;line-height:1;color:#ffd76a}.stat small{font:500 10px/1 "IBM Plex Mono";text-transform:uppercase;letter-spacing:.06em;color:var(--mut)}
.fl{font:500 10.5px/1.4 "IBM Plex Mono";color:var(--mut);margin-top:10px;display:flex;justify-content:space-between}
.back{transform:rotateY(180deg)}.back .in{font-size:13.5px;gap:6px;overflow:auto}.back h3{margin:0 0 2px;font-size:16px;color:#ffd76a}.back p{margin:0}.back a{color:#ffd76a}
.side h1{font-size:clamp(44px,6vw,80px);line-height:.98;letter-spacing:-.03em;margin:0 0 18px}.side h1 span{background:linear-gradient(90deg,#ffd76a,#e46b9a);-webkit-background-clip:text;background-clip:text;color:transparent}
.side p{color:#cfc9ea;max-width:520px;margin:0 0 10px}
.btn{display:inline-block;margin-top:12px;background:#ffd76a;color:#1d1a30;text-decoration:none;font-weight:800;padding:13px 22px;border-radius:12px}.btn:hover{background:#fff}
.flipb{font:700 16px/1 Gabarito,sans-serif;color:var(--tx);background:none;border:1.5px solid #5a5288;border-radius:12px;padding:12px 20px;margin-left:10px;cursor:pointer}.flipb:hover{border-color:#ffd76a;color:#ffd76a}
.w{max-width:1100px;margin:0 auto;padding:0 26px 110px}
h2{font-size:34px;letter-spacing:-.02em;margin:90px 0 22px}
.deck{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.mc{border-radius:14px;padding:8px;background:linear-gradient(145deg,var(--a),var(--b))}.mc .in{background:#1d1a30;border-radius:9px;padding:14px;height:100%}
.mc .art{width:100%;max-height:110px;margin-bottom:10px;--art-line:#7a70b8;--art-box:#1d1a30;--art-text:#f1eefc;--art-hi:#e46b9a}
.mc b{display:block;font-size:18px}.mc p{margin:4px 0 8px;color:var(--mut);font-size:14.5px}.mc a{color:#ffd76a;margin-right:10px;font-weight:600}
.r{display:flex;justify-content:space-between;gap:20px;padding:12px 0;border-bottom:1px solid #2f2a50}.r span{color:var(--mut);white-space:nowrap}
@media (max-width:860px){.stage{grid-template-columns:1fr;gap:30px;justify-items:center;text-align:center}.side p{margin-left:auto;margin-right:auto}.card3d{width:min(320px,86vw)}.deck{grid-template-columns:1fr 1fr}.r{flex-direction:column;gap:0}}
@media (max-width:520px){.deck{grid-template-columns:1fr}}`,
  body: () => `<div class="top"><span>${me.name}</span><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}</nav></div>
<section class="stage"><div class="card3d" role="button" tabindex="0" aria-label="Flip the card"><div class="tilt"><div class="inner">
<div class="face front"><div class="in"><div class="nm">${me.name}<span>★ 2028</span></div><div class="pic">${photo().replace(' data-todo="1"', '')}</div><div class="ty">Math · Physics · Software</div>
<div class="stat"><div><b>4</b><small>Projects</small></div><div><b>2</b><small>Medals</small></div><div><b>4</b><small>Languages</small></div></div><div class="fl"><span>Carleton College</span><span>#001</span></div></div></div>
<div class="face back"><div class="in"><h3>Abilities</h3><p>Builds software people use. Solves contest problems fast. Explains math to others.</p><h3>Best move</h3><p>${F.name}: ${F.line}</p><h3>Trophies</h3><p>${A.map((x) => `${x.short} ${x.year}`).join(' · ')}</p><h3>Plays for</h3><p>${me.looking}</p></div></div></div></div></div>
<div class="side"><h1>Hi, I’m <span>${me.first}</span>.</h1><p>${me.long}</p>${mail('Contact me', 'btn')}<button class="flipb" type="button">↻ Flip the card</button></div></section>
<div class="w"><h2 id="projects">The deck</h2><div class="deck">${[F, ...P].map((p, i) => `<div class="mc" style="--a:${['#ffd76a', '#7ee0c3', '#8fb0ff', '#e46b9a'][i]};--b:${['#e46b9a', '#4f9fd6', '#b78cff', '#f2a541'][i]}"><div class="in">${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p>${liveCode(p, '')}</div></div>`).join('')}</div>
<h2 id="cv">Stats</h2>${cvRows().map(([y, t]) => `<div class="r"><b style="font-weight:500">${t}</b><span>${y}</span></div>`).join('')}
<h2 id="writing">Card text</h2>${W.map((w) => `<div class="r"><b style="font-weight:500">${w.title}</b><span>${w.date}</span></div>`).join('')}
<p style="margin-top:40px;display:flex;gap:20px;flex-wrap:wrap">${socials()}</p></div>`,
  js: `var c=document.querySelector('.card3d'),tl=c.querySelector('.tilt'),inn=c.querySelector('.inner'),still=matchMedia('(prefers-reduced-motion: reduce)').matches,turn=0,run=null,demo=[];
// Tilt (follows the mouse) and flip (always turns the same way) are on separate layers, so they never fight.
function flip(){var a=turn*180,b=++turn*180;c.classList.toggle('flip',turn%2===1);inn.style.transform='rotateY('+b+'deg)';if(still||!inn.animate)return;if(run)run.cancel();
c.classList.remove('turning');void c.offsetWidth;c.classList.add('turning');
var m=run=inn.animate([{transform:'translateZ(0px) rotateY('+a+'deg)'},{transform:'translateZ(150px) rotateY('+(a+90)+'deg)',offset:.45},{transform:'translateZ(30px) rotateY('+(b+10)+'deg)',offset:.82},{transform:'translateZ(0px) rotateY('+b+'deg)'}],{duration:950,easing:'ease-in-out'});
m.onfinish=function(){c.classList.remove('turning')}}
function mine(){demo.forEach(clearTimeout);demo=[];flip()}
c.addEventListener('click',mine);document.querySelector('.flipb').addEventListener('click',mine);
c.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();mine()}});
if(!still){c.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
tl.style.transform='rotateX('+(-y*14)+'deg) rotateY('+(x*18)+'deg)';c.querySelectorAll('.face').forEach(function(f){f.style.setProperty('--gx',(x+.5)*100+'%')})});
c.addEventListener('pointerleave',function(){tl.style.transform=''});
// Once, when the page opens: show the back, then return to the front. Any click or key flip takes over.
if(window.self===window.top)demo=[setTimeout(flip,900),setTimeout(flip,4300)]}`,
},

// ───────────────────────────── 44. Periodic table
{
  slug: 'periodic-table', title: 'Periodic table', family: 'Themed',
  note: 'Everything laid out as a periodic table of elements, colored by group. Click an element to read about it.',
  fonts: ['space-grotesk', 'ibm-plex-mono'],
  css: `
:root{--bg:#f4f4f0;--ink:#15171a;--mut:#666b73;--p:#ffb86b;--a:#8fd3ff;--w:#b7e4a8;--s:#d8b9ff;--k:#ffd6e0;--x:#e9e9e4}
body{background:var(--bg);color:var(--ink);font:16px/1.55 "Space Grotesk",system-ui,sans-serif}
.w{max-width:1200px;margin:0 auto;padding:30px 24px 110px}
.top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-weight:600}.top nav{display:flex;gap:20px}.top a{color:var(--ink);text-decoration:none}
.hero{display:grid;grid-template-columns:auto 1fr;gap:34px;align-items:center;margin:46px 0 34px}
.el{width:168px;aspect-ratio:1;border:3px solid var(--ink);background:#fff;padding:12px;display:flex;flex-direction:column;position:relative}
.el .z{font:600 15px/1 "IBM Plex Mono"}.el .m .photo{width:38px;height:38px;border-radius:50%;background:#ececE6;color:#bbb}.el .sy{font-size:68px;font-weight:700;line-height:1;margin:auto 0 4px;letter-spacing:-.03em}.el .nm{font-size:13px}.el .m{position:absolute;right:12px;top:12px;font:12px/1 "IBM Plex Mono";color:var(--mut)}
.hero h1{font-size:clamp(36px,5vw,58px);letter-spacing:-.03em;line-height:1.02;margin:0 0 12px}.hero p{margin:0 0 8px;color:#3a3e45;max-width:640px}
.btn{display:inline-block;margin-top:8px;background:var(--ink);color:#fff;text-decoration:none;font-weight:600;padding:11px 18px}.btn:hover{background:#3a5bd9}
.tbl{display:grid;grid-template-columns:repeat(9,1fr);gap:6px;margin-top:10px}
.t{aspect-ratio:1;border:1.5px solid rgba(0,0,0,.18);padding:6px 7px;display:flex;flex-direction:column;cursor:pointer;background:var(--c);transition:transform .15s,box-shadow .15s;text-align:left;font:inherit;color:inherit}
.t:hover,.t.on{transform:translateY(-3px);box-shadow:0 6px 0 var(--ink);border-color:var(--ink)}
.t i{font:11px/1 "IBM Plex Mono";font-style:normal;color:rgba(0,0,0,.6)}.t b{font-size:clamp(18px,2.6vw,32px);line-height:1;margin:auto 0 3px;letter-spacing:-.02em}.t span{font-size:clamp(9px,.95vw,12px);line-height:1.15}
.t.gap{visibility:hidden}
.legend{display:flex;gap:16px;flex-wrap:wrap;margin:16px 0;font:13px/1 "IBM Plex Mono"}.legend span::before{content:"";display:inline-block;width:14px;height:14px;background:var(--c);border:1px solid rgba(0,0,0,.3);margin-right:6px;vertical-align:-2px}
.info{display:grid;grid-template-columns:120px 1fr;gap:22px;border:3px solid var(--ink);background:#fff;padding:20px;min-height:150px;align-items:start}
.info .el2{border:2px solid var(--ink);aspect-ratio:1;display:grid;place-items:center;font-size:48px;font-weight:700;background:var(--c,#fff)}
.info h3{margin:0 0 6px;font-size:24px}.info p{margin:0 0 8px}.info a{color:#3a5bd9;font-weight:600;margin-right:12px}.info .art{max-width:320px;margin:6px 0;--art-line:#15171a;--art-box:#fff;--art-text:#15171a;--art-hi:#3a5bd9}
.anch{display:block;height:0}
.soc{display:flex;gap:20px;flex-wrap:wrap;margin-top:40px}.soc a{color:var(--ink)}
@media (max-width:760px){.hero,.info{grid-template-columns:1fr}.tbl{grid-template-columns:repeat(4,1fr)}.t.gap{display:none}.el{width:140px}}`,
  body: () => {
    const g = { p: ['Projects', 'var(--p)'], a: ['Awards', 'var(--a)'], w: ['Work & teaching', 'var(--w)'], s: ['Study', 'var(--s)'], k: ['Writing', 'var(--k)'], x: ['Skills', 'var(--x)'] };
    const items = [
      ['Cb', F.name, 'p', `${F.line} ${F.why}`, liveCode(F, ''), 'cueball'], ['Ot', 'Othello', 'p', P[0].line, liveCode(P[0], ''), 'othello'], ['Ms', 'Minesweeper', 'p', P[1].line, liveCode(P[1], ''), 'mines'], ['Cp', 'Contest library', 'p', P[2].line, liveCode(P[2], ''), 'cp'],
      ['Ic', 'ICPC bronze', 'a', `${A[0].what}, ${A[0].detail}, ${A[0].year}.`], ['In', 'INOI silver', 'a', `${A[1].what}: ${A[1].detail}, ${A[1].year}.`], ['Mc', 'MetaCTF 5th', 'a', `${A[2].what}. ${A[2].detail}, ${A[2].year}.`],
      ['Sd', 'Software dev', 'w', `${X[0].role}, ${X[0].org} (${X[0].when}). ${X[0].line}`], ['Tu', 'Tutor', 'w', `${X[1].role}, ${X[1].org} (${X[1].when}). ${X[1].line}`], ['Or', 'ICPC organizer', 'w', `${X[2].role} (${X[2].when}). ${X[2].line}`], ['Me', 'Mentor', 'w', `${X[3].role}, ${X[3].org} (${X[3].when}). ${X[3].line}`],
      ['Ca', 'Carleton', 's', `${E[0].what}, ${E[0].where}, ${E[0].when}.`], ['Bu', 'Budapest', 's', `${E[1].what}, ${E[1].when}.`],
      ...W.map((w, i) => [['Pl', 'Un', 'Gp'][i], w.title.split(' ').slice(0, 3).join(' ') + '…', 'k', `${w.title}. ${w.blurb} (Sample title.)`]),
      ['Py', 'Python', 'x', 'Python, with NumPy and SciPy.'], ['C+', 'C++', 'x', 'C++ for contests.'], ['Ts', 'TypeScript', 'x', 'TypeScript, used for Cue Ball.'], ['Jv', 'Java', 'x', 'Java.'], ['Gt', 'Git + CI', 'x', 'Git, and tests that run on every push.'],
    ];
    const tiles = items.map(([sy, nm, k], i) => `<button class="t" data-i="${i}" style="--c:${g[k][1]}" aria-label="${esc(nm)}"><i>${i + 1}</i><b>${sy}</b><span>${nm}</span></button>`);
    const data = items.map(([sy, nm, k, d, l, art]) => ({ sy, nm, d, l: l || '', c: g[k][1], art: art ? (art === 'cueball' ? bracket() : '') : '' }));
    return `<div class="w"><div class="top"><span>${me.name}</span><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}</nav></div>
<section class="hero"><div class="el"><span class="z">2028</span><span class="m">${photo('', false)}</span><span class="sy">Sp</span><span class="nm">${me.name}</span></div>
<div><h1>A periodic table of me.</h1><p>${me.short}</p><p>${me.looking}</p>${mail('Contact me', 'btn')}</div></section>
<span class="anch" id="projects"></span><span class="anch" id="cv"></span><span class="anch" id="writing"></span>
<div class="legend">${Object.values(g).map(([n, c]) => `<span style="--c:${c}">${n}</span>`).join('')}</div>
<div class="tbl">${tiles.slice(0, 4).join('')}<span class="t gap"></span><span class="t gap"></span>${tiles.slice(4, 7).join('')}${tiles.slice(7, 16).join('')}${tiles.slice(16).join('')}</div>
<div class="info" aria-live="polite" style="margin-top:20px"><div class="el2">Sp</div><div><h3>Click an element</h3><p>Orange are projects, blue are awards, green is work and teaching, purple is study, pink is writing.</p></div></div>
<div class="soc">${socials()}</div></div><script type="application/json" id="els">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
  },
  js: `var D=JSON.parse(document.getElementById('els').textContent),T=[...document.querySelectorAll('.t[data-i]')],info=document.querySelector('.info');
function show(i){var x=D[i];T.forEach(function(t){t.classList.toggle('on',+t.dataset.i===i)});info.innerHTML='<div class="el2" style="--c:'+x.c+'">'+x.sy+'</div><div><h3>'+x.nm.replace(/…$/,'')+'</h3>'+x.art+'<p>'+x.d+'</p><p>'+x.l+'</p></div>'}
T.forEach(function(t){t.onclick=function(){show(+t.dataset.i)}});
function fromHash(){var m={'#projects':0,'#cv':4,'#writing':13}[location.hash];if(m!==undefined)show(m)}addEventListener('hashchange',fromHash);fromHash();`,
},

// ───────────────────────────── 45. Book
{
  slug: 'book', title: 'Book', family: 'Editorial',
  note: 'A flipbook: click the cover to open it, then click a page (or the arrows) to turn it. The type sizes itself so no page needs scrolling. The menu flips straight to a chapter. On a phone, the pages are stacked to scroll.',
  fonts: ['young-serif', 'literata'],
  css: `
body{background:#5b4636;background-image:radial-gradient(circle at 50% 0,#7a5f49,#4a382b);color:#2a241d;font:17px/1.6 Literata,Georgia,serif;padding:56px 16px 120px;overflow-x:hidden}
.nav{display:flex;justify-content:center;gap:24px;flex-wrap:wrap;margin:0 0 26px}.nav a{color:#f3e8d3;text-underline-offset:4px}
.book{max-width:560px;margin:0 auto}
.pg{--u:calc(var(--f,1)*1px);font-size:calc(17*var(--u));background:#fbf6ea;padding:calc(44*var(--u)) calc(46*var(--u)) calc(54*var(--u));margin-bottom:calc(22*var(--u));box-shadow:0 14px 30px rgba(0,0,0,.35);border-radius:4px;position:relative}
.pg.cov{background:#7c2f1b linear-gradient(100deg,rgba(0,0,0,.28),transparent 9%);color:#f6e6c8;text-align:center;display:flex;flex-direction:column;justify-content:center;align-items:center;min-height:460px}
.cov h1{font:400 clamp(42px,5vw,60px)/1.05 "Young Serif",serif;margin:14px 0}.cov .fr{border:2px solid #d9b36c;border-radius:4px;padding:48px 30px;width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center}.cov .op{margin-top:34px;font-style:italic}
.mid{text-align:center}.pg .photo{width:calc(130*var(--u));height:calc(160*var(--u));background:#efe7d4;color:#cdbf9f;border:1px solid #d8ccb0;margin:0 auto calc(22*var(--u))}
.k{display:block;text-align:center;font-variant:small-caps;letter-spacing:.16em;color:#7d6e55}.pg h2{font:400 calc(31*var(--u))/1.15 "Young Serif",serif;text-align:center;margin:calc(4*var(--u)) 0 calc(20*var(--u))}.pg h3{font:400 calc(20*var(--u))/1.2 "Young Serif",serif;margin:0 0 calc(2*var(--u))}
.pg p{margin:0 0 calc(12*var(--u))}.pg:not(.cov) a{color:#8c3b1e}
.toc a{display:flex;align-items:baseline;gap:calc(8*var(--u));color:#2a241d!important;text-decoration:none;padding:calc(10*var(--u)) 0;font-size:calc(18*var(--u))}.toc a:hover{color:#8c3b1e!important}.toc i{flex:1;border-bottom:2px dotted #c7b99c;transform:translateY(-5px)}
.pg .art{max-width:calc(330*var(--u));margin:calc(14*var(--u)) auto;--art-line:#7a6a50;--art-box:#fbf6ea;--art-text:#2a241d;--art-hi:#8c3b1e}
.r{display:flex;justify-content:space-between;gap:calc(16*var(--u));padding:calc(9*var(--u)) 0;border-bottom:1px solid #e6dcc6;line-height:1.4}.r span{color:#7d6e55;white-space:nowrap;font-size:calc(15.5*var(--u))}.r small{display:block;color:#7d6e55;font-size:calc(14.5*var(--u))}
.pn{position:absolute;bottom:calc(18*var(--u));left:0;right:0;text-align:center;font-size:calc(14*var(--u));color:#7d6e55}
.btn{display:inline-block;margin-top:calc(10*var(--u));background:#2a241d;color:#fbf6ea!important;text-decoration:none;padding:calc(11*var(--u)) calc(20*var(--u))}.btn:hover{background:#8c3b1e}
.turn{display:none}
.flip body{padding:36px 16px 56px}.flip .nav{margin-bottom:24px}
.flip .book{position:relative;width:min(1100px,calc(100vw - 130px));height:clamp(380px,calc(100vh - 215px),720px);max-width:none;transition:transform .8s;outline-offset:14px}.flip .book:focus-visible{outline:2px solid #f3e8d3}
.flip .leaf{position:absolute;left:50%;top:0;width:50%;height:100%;transform-style:preserve-3d;transform-origin:left center;transform:perspective(2400px) rotateY(0deg);z-index:var(--z);transition:transform .85s cubic-bezier(.4,.1,.3,1) var(--d,0s),z-index 0s linear calc(.4s + var(--d,0s))}
.flip .leaf.t{transform:perspective(2400px) rotateY(-180deg)}
.flip .pg{position:absolute;inset:0;margin:0;overflow:hidden;-webkit-backface-visibility:hidden;backface-visibility:hidden;cursor:pointer;box-shadow:0 18px 40px rgba(0,0,0,.35);scrollbar-width:thin}
.flip .pg:not(.cov){display:flex;flex-direction:column}.flip .pg>*{flex-shrink:0}.flip .pg>.btn{align-self:center}.flip .pg .art{width:100%}.flip .pn{position:static;margin-top:auto;padding-top:calc(12*var(--u))}.flip .pg:not(.cov){padding:calc(34*var(--u)) calc(44*var(--u)) calc(16*var(--u))}
.flip .pg.cov{min-height:0}
.flip .pg:nth-child(1){border-radius:2px 8px 8px 2px}.flip .pg:nth-child(1):not(.cov){background:linear-gradient(90deg,#e6dcc6,#fbf6ea 9%)}
.flip .pg:nth-child(2){transform:rotateY(180deg);border-radius:8px 2px 2px 8px}.flip .pg:nth-child(2):not(.cov){background:linear-gradient(270deg,#e6dcc6,#fbf6ea 9%)}
.flip .book.shut{transform:translateX(-25%)}.flip .book.end{transform:translateX(25%)}
.flip .turn{display:flex;justify-content:center;align-items:center;gap:18px;margin-top:22px;color:#f3e8d3}.turn button{font:inherit;color:#f3e8d3;background:rgba(0,0,0,.22);border:1px solid rgba(243,232,211,.5);border-radius:99px;padding:8px 18px;cursor:pointer}.turn button:hover{background:rgba(0,0,0,.4)}.turn button:disabled{opacity:.35;cursor:default}.turn span{min-width:130px;text-align:center}
@media (max-width:600px){.pg{padding:32px 24px 50px}}`,
  body: () => {
    const row = (y, t, d) => `<div class="r"><div>${t}${d ? `<small>${d}</small>` : ''}</div><span>${y}</span></div>`;
    const ch = (k, t) => `<span class="k">${k}</span><h2>${t}</h2>`;
    const pages = [
      ['', 'cov', `<div class="fr"><span class="k" style="color:#e8cf9d">The collected works of</span><h1>${me.name}</h1><div>Math · Physics · Software</div><div class="op">Open the book →</div></div>`],
      ['about', 'mid', `${photo()}<h2>Hi, I’m ${me.first}.</h2><p>${me.long}</p><p>${me.looking}</p>${mail('Contact me', 'btn')}`],
      ['', '', `${ch('', 'Contents')}<nav class="toc"><a href="#projects">Things I built<i></i>3</a><a href="#cv">Contests, study and work<i></i>5</a><a href="#writing">Writing<i></i>7</a><a href="#contact">Contact<i></i>8</a></nav>`],
      ['projects', '', `${ch('Chapter I', F.name)}<p>${F.line}</p>${bracket()}<p>${F.why}</p><p>${liveCode(F)}</p>`],
      ['', '', `${ch('Chapter I, continued', 'Also by the author')}${P.map((p) => `<h3>${p.name}</h3><p>${p.line} ${liveCode(p)}</p>`).join('')}`],
      ['cv', '', `${ch('Chapter II', 'Contests and study')}${A.map((x) => row(x.year, x.what, x.detail)).join('')}${E.map((x) => row(x.when, x.what)).join('')}`],
      ['', '', `${ch('Chapter II, continued', 'Work and teaching')}${X.map((x) => row(x.when, x.role, x.org)).join('')}`],
      ['writing', '', `${ch('Chapter III', 'Writing')}<p style="text-align:center"><i>${C.writingNote}</i></p>${W.map((w) => `<h3>${w.title}</h3><p>${w.blurb}</p>`).join('')}`],
      ['contact', 'mid', `${ch('Afterword', 'Let’s talk')}<p>${me.looking}</p><p>${mail('Email me', 'btn')}</p><p>${socials('', ' · ')}</p>`],
      ['', 'cov', `<div class="fr"><div style="font-size:26px">The end, for now.</div><div class="op">Thanks for reading.</div></div>`],
    ];
    const pg = ([id, cls, html], i) => `<section class="pg${cls ? ' ' + cls : ''}"${id ? ` id="${id}"` : ''} data-p="${i}">${html}${cls === 'cov' ? '' : `<span class="pn">${i}</span>`}</section>`;
    let leaves = ''; for (let i = 0; i < pages.length; i += 2) leaves += `<div class="leaf">${pg(pages[i], i)}${pg(pages[i + 1], i + 1)}</div>`;
    return `<nav class="nav"><a href="#about">About</a>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}<a href="#contact">Contact</a></nav>
<div class="book shut" tabindex="0" aria-label="A book. Click a page to turn it.">${leaves}</div>
<div class="turn"><button class="pv">← Back</button><span role="status"></span><button class="nx">Next →</button></div>`;
  },
  js: `var H=document.documentElement,bk=document.querySelector('.book'),V=[].slice.call(bk.querySelectorAll('.leaf')),G=[].slice.call(bk.querySelectorAll('.pg')),pv=document.querySelector('.pv'),nx=document.querySelector('.nx'),lab=document.querySelector('.turn span'),k=0,wide=matchMedia('(min-width:900px) and (min-height:600px)');
function draw(was){var flip=H.classList.contains('flip'),n=0;V.forEach(function(v,i){v.classList.toggle('t',i<k);v.style.setProperty('--z',i<k?i+1:V.length-i);var moved=was!==undefined&&(i<k)!==(i<was);v.style.setProperty('--d',moved?(k>was?i-was:was-1-i)*.09+'s':'0s')});
G.forEach(function(g,p){g.inert=flip&&p!==2*k-1&&p!==2*k});bk.classList.toggle('shut',k===0);bk.classList.toggle('end',k===V.length);pv.disabled=k===0;nx.disabled=k===V.length;lab.textContent=k===0?'Cover':k===V.length?'Back cover':'Pages '+(2*k-1)+'–'+2*k}
function go(n){var was=k;k=Math.max(0,Math.min(V.length,n));draw(was)}
function to(id){var g=document.getElementById(id);if(g&&g.dataset.p)go(Math.ceil(+g.dataset.p/2))}
// Pages never scroll: if any page is too full for this window, every page gets the same slightly smaller type.
function fit(){var P=G.filter(function(g){return !g.classList.contains('cov')}),f=1;function set(){P.forEach(function(g){g.style.setProperty('--f',f.toFixed(2))})}set();if(!H.classList.contains('flip'))return;
while(f>.6&&P.some(function(g){return g.scrollHeight>g.clientHeight+1})){f-=.02;set()}}
function mode(){H.classList.toggle('flip',wide.matches);draw();fit()}mode();addEventListener('resize',fit);addEventListener('load',fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);if(wide.addEventListener)wide.addEventListener('change',mode);
pv.onclick=function(){go(k-1)};nx.onclick=function(){go(k+1)};
bk.addEventListener('click',function(e){if(!H.classList.contains('flip')||e.target.closest('a,[data-todo]')||String(getSelection()))return;var g=e.target.closest('.pg');if(g)go(+g.dataset.p%2?k-1:k+1)});
document.addEventListener('click',function(e){var l=e.target.closest('a[href^="#"]');if(!l||!H.classList.contains('flip')||l.hasAttribute('data-todo')||l.closest('.rv-bar'))return;var id=l.getAttribute('href').slice(1);if(!document.getElementById(id))return;e.preventDefault();history.replaceState(null,'','#'+id);to(id)});
addEventListener('hashchange',function(){to(location.hash.slice(1))});if(location.hash)to(location.hash.slice(1));
addEventListener('keydown',function(e){if(document.activeElement!==bk||!H.classList.contains('flip')||e.altKey||e.metaKey||e.ctrlKey)return;var d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();e.stopPropagation();go(k+d)}},true);`,
},

// ───────────────────────────── 46. Departures board
{
  slug: 'departures', title: 'Departures board', family: 'Themed',
  note: 'An airport split-flap board. Letters flip into place, and each departure goes to a section. Boarding: Summer 2027.',
  fonts: ['jetbrains-mono', 'public-sans'],
  css: `
:root{--bd:#111214;--fl:#1d1f23;--y:#ffd23f;--tx:#f2f2f2;--mut:#8b8f97}
body{background:#26282c;color:var(--tx);font:16.5px/1.6 "Public Sans",system-ui,sans-serif}
.w{max-width:1120px;margin:0 auto;padding:34px 22px 110px}
.board{background:var(--bd);border-radius:14px;padding:22px 24px 26px;box-shadow:0 26px 60px rgba(0,0,0,.5),inset 0 1px 0 #333}
.bh{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;color:var(--y);font:700 14px/1 "Public Sans";letter-spacing:.2em;text-transform:uppercase;margin-bottom:18px}
.bh .clk{font:700 20px/1 "JetBrains Mono";letter-spacing:.06em}
.flaps{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:18px}.flaps .word{display:flex;gap:4px}
.f{width:clamp(26px,4.4vw,52px);height:clamp(38px,6.2vw,74px);background:var(--fl);border-radius:5px;display:grid;place-items:center;font:700 clamp(20px,3.6vw,44px)/1 "JetBrains Mono";color:#fff;position:relative;box-shadow:inset 0 -2px 0 rgba(0,0,0,.6)}
.f::after{content:"";position:absolute;left:0;right:0;top:50%;height:1.5px;background:#000}
.f.sp{background:none;box-shadow:none}.f.sp::after{display:none}
.intro{display:grid;grid-template-columns:92px 1fr auto;gap:20px;align-items:center;color:#cfd2d8;border-top:1px solid #2a2c31;padding-top:16px}
.intro .photo{width:92px;height:92px;border-radius:8px;background:#1d1f23;color:#3f434b}.intro .photo span{display:none}
.btn{background:var(--y);color:#111;text-decoration:none;font-weight:800;padding:12px 18px;border-radius:6px;white-space:nowrap}.btn:hover{background:#fff}
table{width:100%;border-collapse:separate;border-spacing:0 4px;margin-top:18px;font:600 clamp(13px,1.6vw,17px)/1 "JetBrains Mono",monospace;text-transform:uppercase}
th{color:var(--mut);font-size:12px;text-align:left;padding:4px 10px;letter-spacing:.12em;font-weight:500}
td{background:var(--fl);padding:12px 10px;color:#fff}td:first-child{border-radius:5px 0 0 5px}td:last-child{border-radius:0 5px 5px 0}
tr.go{cursor:pointer}tr.go:hover td{background:#2a2d33}td.st{color:var(--y)}td.st.b{color:#62e48b}
td a{color:#fff;text-decoration:none}
h2{font:800 14px/1 "Public Sans";letter-spacing:.2em;text-transform:uppercase;color:var(--y);margin:70px 0 18px;display:flex;align-items:center;gap:12px}
h2 b{background:var(--y);color:#111;padding:6px 10px;border-radius:4px;font-size:16px;letter-spacing:.04em}
.gate{display:grid;grid-template-columns:1fr 1fr;gap:26px;align-items:center;background:#1a1c20;border-radius:12px;padding:26px}
.gate h3{font-size:30px;margin:0 0 8px}.gate p{margin:0 0 10px;color:#cfd2d8}.gate .art{--art-line:#4a4e57;--art-box:#111214;--art-text:#f2f2f2;--art-hi:#ffd23f}
a{color:var(--y)}
.gr{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:16px}.gr div{background:#1a1c20;border-radius:12px;padding:20px}.gr .art{width:54px;margin-bottom:10px}.gr b{font-size:18px}.gr p{color:#cfd2d8;margin:4px 0 8px;font-size:15px}
.r{display:flex;justify-content:space-between;gap:20px;padding:12px 0;border-bottom:1px solid #34373d}.r span{color:var(--mut);font:14px/1.6 "JetBrains Mono";white-space:nowrap}
@media (max-width:760px){.intro{grid-template-columns:1fr}.gate,.gr{grid-template-columns:1fr}th:nth-child(1),td:nth-child(1){display:none}.r{flex-direction:column;gap:0}}`,
  body: () => {
    const flaps = (t) => t.split(' ').map((w) => `<span class="word">${[...w].map((ch) => `<span class="f" data-c="${ch}">${ch}</span>`).join('')}</span>`).join('<span class="f sp"></span>');
    const dep = [['09:00', 'Projects', '#projects', 'Gate A1', 'On time'], ['10:30', 'Contests + work', '#cv', 'Gate B2', 'On time'], ['13:15', 'Writing', '#writing', 'Gate C3', 'Delayed'], ['2027', 'Internship', C.email.href, 'Gate SP', 'Boarding']];
    return `<div class="w"><div class="board"><div class="bh"><span>Departures · Northfield MN</span><span class="clk">--:--</span></div>
<div class="flaps" aria-label="${me.name}">${flaps('SAAYAN PRASAD')}</div>
<div class="intro">${photo()}<div>${me.long}</div>${mail('Contact me', 'btn')}</div>
<table><thead><tr><th>Time</th><th>Destination</th><th>Gate</th><th>Status</th></tr></thead><tbody>
${dep.map(([t, d, h, g, s]) => `<tr class="go" data-h="${h}"><td>${t}</td><td>${a(h, d)}</td><td>${g}</td><td class="st${s === 'Boarding' ? ' b' : ''}">${s}</td></tr>`).join('')}</tbody></table></div>
<h2 id="projects"><b>A1</b>Projects</h2><div class="gate"><div><h3>${F.name}</h3><p>${F.line}</p><p>${F.why}</p><p>${liveCode(F)}</p></div>${bracket()}</div>
<div class="gr">${P.map((p) => `<div>${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p>${liveCode(p)}</div>`).join('')}</div>
<h2 id="cv"><b>B2</b>Contests and work</h2>${cvRows().map(([y, t]) => `<div class="r"><b style="font-weight:500">${t}</b><span>${y}</span></div>`).join('')}
<h2 id="writing"><b>C3</b>Writing · delayed</h2>${W.map((w) => `<div class="r"><b style="font-weight:500">${w.title}</b><span>${w.date}</span></div>`).join('')}
<p style="margin-top:40px;display:flex;gap:20px;flex-wrap:wrap">${socials()}</p></div>`;
  },
  js: `var still=matchMedia('(prefers-reduced-motion: reduce)').matches,AB='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
document.querySelectorAll('.f[data-c]').forEach(function(f,i){var c=f.dataset.c;if(c===' '||still)return;var n=0,max=6+i*2;
var t=setInterval(function(){n++;if(n>=max){f.textContent=c;clearInterval(t)}else f.textContent=AB[(AB.indexOf(c)+n*7)%26]},55)});
var clk=document.querySelector('.clk');function tick(){var d=new Date();clk.textContent=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)}tick();setInterval(tick,10000);
document.querySelectorAll('tr.go').forEach(function(r){r.onclick=function(e){if(e.target.closest('a'))return;r.querySelector('a').click()}});`,
},
];
