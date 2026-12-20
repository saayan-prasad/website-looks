// Looks 53-58. Each comes from an idea in a tutorial or write-up; the note says which.
import { C, a, link, mail, socials, esc, bracket, othello, mines, code, artFor, ball, photo } from './kit.mjs';
const { me, featured: F, projects: P, awards: A, experience: X, education: E, skills: S, writing: W } = C;
const liveCode = (p, sep = ' · ') => [p.live && a(p.live, 'Live'), p.code && a(p.code, 'Code')].filter(Boolean).join(sep);
const cvRows = () => [...A.map((x) => [x.year, `${x.what}, ${x.detail}`]), ...X.map((x) => [x.when, `${x.role}, ${x.org}`]), ...E.map((x) => [x.when, x.what])];
const navL = (sep = '') => C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join(sep);
const ALL = [F, ...P];
const REVEAL = `document.documentElement.classList.add('js');var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(still||!('IntersectionObserver' in window)){document.querySelectorAll('.rv').forEach(function(x){x.classList.add('on')})}else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.15});document.querySelectorAll('.rv').forEach(function(x){io.observe(x)})}`;

export default [
// ───────────────────────────── 53. Halftone
{
  slug: 'halftone', title: 'Halftone', family: 'Graphic',
  note: 'From Salma Alam-Naylor’s 2026 redesign write-up: warped headline text (an SVG filter), halftone dots over every picture, a paper-grain background, and sections that slide in as you scroll.',
  fonts: ['anton', 'space-mono'],
  css: `
:root{--bg:#efe9dc;--ink:#141414;--pink:#ff3d7f;--mut:#5c574d}
body{background:var(--bg);color:var(--ink);font:16px/1.65 "Space Mono",monospace;position:relative}
body::before{content:"";position:fixed;inset:0;pointer-events:none;opacity:.35;z-index:0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .5 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E")}
.w{position:relative;z-index:1;max-width:1120px;margin:0 auto;padding:22px 26px 120px}
.top{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;font-weight:700;text-transform:uppercase;font-size:13px;letter-spacing:.08em}
.top nav{display:flex;gap:20px}.top a{color:var(--ink);text-decoration:none}.top a:hover{color:var(--pink)}
.hero{display:grid;grid-template-columns:1.5fr 1fr;gap:30px;align-items:end;margin:50px 0 30px}
.hero h1{font:400 clamp(70px,13vw,190px)/.82 Anton,Impact,sans-serif;text-transform:uppercase;margin:0;filter:url(#warp);letter-spacing:-.01em}
.hero h1 span{color:var(--pink)}
.ht{position:relative;aspect-ratio:4/5;background:var(--pink);overflow:hidden;border:3px solid var(--ink)}
.ht .photo{position:absolute;inset:0;color:#141414;background:none}
.ht::after,.dots::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle,var(--ink) 1.3px,transparent 1.6px) 0 0/7px 7px;mix-blend-mode:multiply;opacity:.55}
.lead{font-size:18px;max-width:700px;margin:0 0 10px}
.btn{display:inline-block;margin-top:14px;background:var(--ink);color:var(--bg);text-decoration:none;font-weight:700;text-transform:uppercase;letter-spacing:.08em;padding:14px 22px;border:3px solid var(--ink)}
.btn:hover{background:var(--pink);color:var(--ink)}
h2{font:400 clamp(54px,8vw,110px)/.9 Anton,Impact,sans-serif;text-transform:uppercase;margin:100px 0 26px;filter:url(#warp)}
.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:26px}
.pj{border:3px solid var(--ink);background:#fbf8f1}
.dots{position:relative;padding:22px;background:var(--c);border-bottom:3px solid var(--ink);display:grid;place-items:center;height:210px}
.dots .art{max-height:166px;width:auto;--art-line:#141414;--art-box:#fbf8f1;--art-text:#141414;--art-hi:#141414;--art-board:#141414;--art-grid:#fbf8f1;--art-light:#fbf8f1;--art-dark:#141414}
.pj .t{padding:16px 18px}.pj b{font:400 30px/1 Anton,Impact,sans-serif;text-transform:uppercase}.pj p{margin:6px 0 10px}.pj a{color:var(--ink);font-weight:700;margin-right:14px}
.r{display:grid;grid-template-columns:130px 1fr;gap:20px;padding:14px 0;border-top:3px solid var(--ink);font-size:15px}.r span{font-weight:700;color:var(--pink)}
.foot{margin-top:50px;display:flex;gap:20px;flex-wrap:wrap;text-transform:uppercase;font-weight:700}.foot a{color:var(--ink)}
html.js .rv{opacity:0;transform:translateY(40px) rotate(-1deg);transition:opacity .7s,transform .7s cubic-bezier(.2,.7,.2,1)}html.js .rv.on{opacity:1;transform:none}
@media (max-width:820px){.hero{grid-template-columns:1fr}.ht{max-width:320px}.grid{grid-template-columns:1fr}.r{grid-template-columns:1fr;gap:0}}`,
  body: () => `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="warp"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.04" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="9"/></filter></svg>
<div class="w"><div class="top"><span>${me.name}</span><nav>${navL()}</nav></div>
<section class="hero"><h1>Saayan<br><span>Prasad</span></h1><div class="ht">${photo('', false)}</div></section>
<p class="lead">${me.long}</p><p class="lead"><b>${me.looking}</b></p>${mail('Contact me', 'btn')}
<h2 id="projects">Work</h2><div class="grid">${ALL.map((p, i) => `<div class="pj rv"><div class="dots" style="--c:${['#ff3d7f', '#ffd23d', '#4dd2ff', '#9cf06b'][i]}">${artFor(p.key)}</div><div class="t"><b>${p.name}</b><p>${p.line}</p>${liveCode(p, '')}</div></div>`).join('')}</div>
<h2 id="cv">Record</h2><div class="rv">${cvRows().map(([y, t]) => `<div class="r"><span>${y}</span><div>${t}</div></div>`).join('')}</div>
<h2 id="writing">Words</h2><div class="rv">${W.map((w) => `<div class="r"><span>${w.date}</span><div><b>${w.title}</b><br>${w.blurb}</div></div>`).join('')}</div>
<p class="foot">${socials()}</p></div>`,
  js: REVEAL,
},

// ───────────────────────────── 54. 1999 homepage
{
  slug: 'homepage-1999', title: '1999 homepage', family: 'Playful',
  note: 'From the “bring back your corner of the internet” and handmade-web essays (Didier Lopes, Figma’s blog, the indie web): a loving late-90s homepage with 88×31 buttons, a guestbook and a blinking NEW!',
  fonts: ['pixelify-sans', 'vt323'],
  css: `
:root{--bg:#0b1a4a;--panel:#fffbe8;--ink:#111;--link:#0000ee;--vis:#551a8b}
body{background:#0b1a4a url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='90'%3E%3Cg fill='%23fff'%3E%3Ccircle cx='12' cy='18' r='1'/%3E%3Ccircle cx='60' cy='8' r='1.4'/%3E%3Ccircle cx='75' cy='55' r='.9'/%3E%3Ccircle cx='30' cy='70' r='1.2'/%3E%3Cpath d='M45 38l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z'/%3E%3C/g%3E%3C/svg%3E");color:var(--ink);
 font:17px/1.5 "Times New Roman",Times,serif;cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22'%3E%3Ccircle cx='11' cy='11' r='9' fill='%23f2c12e' stroke='%23000'/%3E%3Ccircle cx='11' cy='11' r='4' fill='%23fff'/%3E%3C/svg%3E") 11 11,auto}
a{color:var(--link)}a:visited{color:var(--vis)}a:hover{background:#ffff00}
.pg{max-width:780px;margin:24px auto 110px;background:var(--panel);border:4px ridge #c0c0c0;padding:18px 26px 30px}
.ttl{text-align:center;font:700 clamp(30px,6vw,50px)/1.1 "Pixelify Sans",sans-serif;margin:6px 0;background:linear-gradient(90deg,#e40303,#ff8c00,#d3b800,#008026,#004dff,#750787);-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{text-align:center;font-style:italic;margin:0}
.mq{overflow:hidden;white-space:nowrap;background:#000;color:#3cff6e;font:22px/1.5 VT323,monospace;border:2px inset #c0c0c0;margin:14px 0}
.mq span{display:inline-block;padding-left:100%;animation:mq 22s linear infinite}@keyframes mq{to{transform:translateX(-100%)}}
hr{border:0;height:6px;background:linear-gradient(90deg,#e40303,#ff8c00,#d3b800,#008026,#004dff,#750787);margin:20px 0}
.toc{text-align:center;font-weight:700}
.me{display:grid;grid-template-columns:150px 1fr;gap:20px;align-items:start;margin:18px 0}
.me .photo{width:150px;height:170px;border:3px outset #c0c0c0;background:#cfe3ff;color:#6b87b8}
h2{font:700 22px "Pixelify Sans",sans-serif;background:#008080;color:#fff;padding:3px 10px;margin:28px 0 10px;border:2px outset #6fc}
.new{color:#e40303;font:700 14px "Pixelify Sans",sans-serif;animation:bl 1s steps(1) infinite}@keyframes bl{50%{visibility:hidden}}
table{width:100%;border-collapse:collapse}td{border:2px inset #c0c0c0;padding:8px;vertical-align:top}td:first-child{width:110px;text-align:center;background:#fff}
td .art{width:90px;margin:0 auto;--art-hi:#e40303}
ul{margin:6px 0}
.gb{display:inline-block;font:700 18px "Pixelify Sans",sans-serif;background:#c0c0c0;color:#000!important;text-decoration:none;padding:6px 16px;border:3px outset #fff}.gb:active{border-style:inset}
.btns{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:20px 0 6px}
.b88{width:88px;height:31px;display:grid;place-items:center;text-align:center;font:11px/1 VT323,monospace;letter-spacing:.02em;border:2px outset #ddd;color:#fff}
.cnt{text-align:center;font:20px VT323,monospace}.cnt b{background:#000;color:#ff0;padding:0 6px;letter-spacing:.15em}
.foot{text-align:center;font-size:14px}
@media (max-width:600px){.pg{margin:0 0 100px;border-width:0 0 4px}.me{grid-template-columns:1fr;justify-items:center;text-align:center}}`,
  body: () => `<div class="pg"><p class="ttl">~*~ Saayan’s Homepage ~*~</p><p class="sub">Welcome to my little corner of the World Wide Web!</p>
<div class="mq" aria-hidden="true"><span>★ ${me.looking} ★ ICPC bronze 2025 ★ INOI silver 2023 ★ My pool league uses software I wrote ★ thanks for stopping by ★</span></div>
<p class="toc">[ ${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join(' | ')} | ${mail('Guestbook')} ]</p><hr>
<div class="me">${photo('', true)}<div><p><b>Hi, I’m ${me.first}!</b> ${me.long}</p><p>${me.looking}</p><p>${mail('✉ Sign my guestbook (email me)', 'gb')}</p></div></div>
<h2 id="projects">★ My Projects ★</h2><table>${ALL.map((p, i) => `<tr><td>${artFor(p.key)}</td><td><b>${p.name}</b>${i === 0 ? ' <span class="new">NEW!</span>' : ''}<br>${p.line}<br>${liveCode(p, ' | ')}</td></tr>`).join('')}</table>
<h2 id="cv">★ About Me (CV) ★</h2><ul>${cvRows().map(([y, t]) => `<li><b>${y}</b>: ${t}</li>`).join('')}</ul>
<h2 id="writing">★ My Writing ★</h2><ul>${W.map((w) => `<li>${w.title} <i>(${w.date})</i></li>`).join('')}</ul>
<h2>★ Links ★</h2><p>${socials('', ' • ')}</p><hr>
<div class="btns" aria-hidden="true"><span class="b88" style="background:#004dff">made with<br>HTML</span><span class="b88" style="background:#008026">NO TRACKING<br>here</span><span class="b88" style="background:#750787">C++<br>POWERED</span><span class="b88" style="background:#e40303">best viewed in<br>ANY BROWSER</span><span class="b88" style="background:#000;color:#3cff6e">AtCoder<br>saayan_007</span></div>
<p class="cnt">Visitors: <b>LOTS</b></p><p class="foot">This page is always being built. Last updated December 2026.</p></div>`,
},

// ───────────────────────────── 55. Garden
{
  slug: 'garden', title: 'Garden', family: 'Editorial',
  note: 'From Maggie Appleton’s digital-garden essays: everything sorted by how grown it is (seedlings, budding, evergreen) in three columns, with topic filters.',
  fonts: ['literata', 'karla'],
  css: `
:root{--bg:#f5f2ea;--ink:#1f2a1f;--mut:#61705f;--g:#3f7d3a;--g2:#e1ecd8;--y:#c99a2e;--card:#fffdf7;--ln:#ddd6c4}
body{background:var(--bg);color:var(--ink);font:16px/1.6 Karla,system-ui,sans-serif}
.w{max-width:1180px;margin:0 auto;padding:24px 26px 120px}
.top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-weight:700}.top nav{display:flex;gap:20px}.top a{color:var(--ink);text-decoration:none}.top a:hover{color:var(--g)}
.hero{display:grid;grid-template-columns:1fr 280px;gap:40px;align-items:end;margin:60px 0 40px}
.hero h1{font:400 clamp(40px,5.4vw,66px)/1.05 Literata,Georgia,serif;letter-spacing:-.02em;margin:0 0 14px}.hero h1 i{color:var(--g)}
.hero p{font-size:18px;color:#3c4a3b;margin:0 0 8px;max-width:640px}
.btn{display:inline-block;margin-top:12px;background:var(--g);color:#fff;text-decoration:none;font-weight:700;padding:12px 20px;border-radius:999px}.btn:hover{background:var(--ink)}
.key{background:var(--card);border:1px solid var(--ln);border-radius:14px;padding:16px 18px;font-size:14.5px}.key div{display:flex;gap:10px;align-items:center;margin:6px 0}.key svg{width:26px;height:26px;flex:none}
.filters{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 20px;align-items:center}.filters span{color:var(--mut);font-size:14px;margin-right:4px}
.filters button{font:600 14px Karla,sans-serif;border:1px solid var(--ln);background:var(--card);color:var(--ink);border-radius:999px;padding:6px 14px;cursor:pointer}.filters button[aria-pressed=true]{background:var(--ink);color:#fff;border-color:var(--ink)}
.cols{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;align-items:start}
.col h2{font:400 24px Literata,Georgia,serif;display:flex;align-items:center;gap:10px;margin:0 0 4px}.col h2 svg{width:30px;height:30px}
.col>p{color:var(--mut);font-size:14px;margin:0 0 14px}
.n{display:block;background:var(--card);border:1px solid var(--ln);border-radius:12px;padding:16px;margin-bottom:14px;transition:transform .15s,box-shadow .15s}
.n:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(31,42,31,.08)}.n[hidden]{display:none}
.n .art{height:80px;width:auto;margin-bottom:8px;--art-line:#61705f;--art-hi:#3f7d3a;--art-box:#fffdf7;--art-text:#1f2a1f}
.n b{font:500 19px/1.25 Literata,Georgia,serif;display:block}.n p{margin:6px 0 8px;font-size:14.5px;color:#3c4a3b}
.n .m{font-size:12.5px;color:var(--mut);display:flex;gap:6px;flex-wrap:wrap}.n .m i{font-style:normal;background:var(--g2);border-radius:999px;padding:1px 8px}
.n a{color:var(--g);font-weight:700;margin-right:10px;font-size:14px}
.soil{margin-top:70px;background:#ebe4d3;border-radius:18px;padding:26px 30px}.soil h2{font:400 30px Literata,Georgia,serif;margin:0 0 4px}.soil>p{color:var(--mut);margin:0 0 14px}
.r{display:grid;grid-template-columns:110px 1fr;gap:16px;padding:9px 0;border-top:1px solid #d8cfb8}.r span{color:var(--mut);font-size:14px;padding-top:2px}
.foot{margin-top:40px;display:flex;gap:18px;flex-wrap:wrap}.foot a{color:var(--ink)}
@media (max-width:900px){.hero{grid-template-columns:1fr}.cols{grid-template-columns:1fr}.r{grid-template-columns:1fr;gap:0}}`,
  body: () => {
    const icon = {
      seed: '<svg viewBox="0 0 30 30" aria-hidden="true"><path d="M15 27V15" stroke="#3f7d3a" stroke-width="2" fill="none"/><path d="M15 16c-6 0-9-4-9-8 5 0 9 3 9 8zM15 14c0-5 3-8 8-8 0 4-3 8-8 8z" fill="#8cc265"/></svg>',
      bud: '<svg viewBox="0 0 30 30" aria-hidden="true"><path d="M15 28V12" stroke="#3f7d3a" stroke-width="2" fill="none"/><path d="M15 20c-5 0-8-3-8-7 5 0 8 3 8 7zM15 18c0-4 3-7 8-7 0 4-3 7-8 7z" fill="#6aa84f"/><ellipse cx="15" cy="8" rx="4" ry="6" fill="#e58fa8"/></svg>',
      ever: '<svg viewBox="0 0 30 30" aria-hidden="true"><path d="M15 3l8 10h-4l6 8h-5l4 5H6l4-5H5l6-8H7z" fill="#3f7d3a"/><rect x="13.5" y="25" width="3" height="4" fill="#7a5a33"/></svg>',
    };
    const notes = [
      ['ever', 'software', F, `${F.why}`],
      ['ever', 'games', P[0]], ['ever', 'games', P[1]],
      ['bud', 'contests', P[2], 'Still growing: new problems get added as I solve them.'],
      ...W.map((w) => ['seed', 'writing', { name: w.title, line: w.blurb }, 'A sample title: the real post is still a seed.']),
    ];
    const card = ([st, topic, p, extra]) => `<div class="n" data-topic="${topic}">${p.key ? artFor(p.key) : ''}<b>${p.name}</b><p>${p.line}${extra ? ' ' + extra : ''}</p>${p.key ? liveCode(p, '') : ''}<div class="m"><i>${topic}</i><i>${st === 'seed' ? 'planted recently' : st === 'bud' ? 'tended often' : 'mostly done'}</i></div></div>`;
    const col = (st, name, sub) => `<div class="col"><h2${st === 'seed' ? ' id="writing"' : ''}>${icon[st]}${name}</h2><p>${sub}</p>${notes.filter((n) => n[0] === st).map(card).join('')}</div>`;
    return `<div class="w"><div class="top"><span>${me.name}’s garden</span><nav>${navL()}</nav></div>
<section class="hero"><div><h1>A small garden of things I’ve <i>made</i> and am <i>making</i>.</h1><p>${me.long}</p><p>${me.looking}</p>${mail('Contact me', 'btn')}</div>
<div class="key"><b>How grown is it?</b><div>${icon.seed}<span><b>Seedling</b>: a rough idea</span></div><div>${icon.bud}<span><b>Budding</b>: growing, and changing</span></div><div>${icon.ever}<span><b>Evergreen</b>: finished and in use</span></div></div></section>
<div class="filters" role="group" aria-label="Filter by topic"><span>Topics:</span>${['all', 'software', 'games', 'contests', 'writing'].map((t, i) => `<button data-f="${t}" aria-pressed="${i === 0}">${t}</button>`).join('')}</div>
<div class="cols" id="projects">${col('seed', 'Seedlings', 'Ideas and drafts.')}${col('bud', 'Budding', 'Growing, still changing.')}${col('ever', 'Evergreen', 'Finished, and used by people.')}</div>
<div class="soil" id="cv"><h2>The soil</h2><p>Where all of it grew from: school, jobs and contests.</p>${cvRows().map(([y, t]) => `<div class="r"><span>${y}</span><div>${t}</div></div>`).join('')}</div>
<p class="foot">${socials()}</p></div>`;
  },
  js: `var bs=document.querySelectorAll('.filters button');bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});var f=b.dataset.f;
document.querySelectorAll('.n').forEach(function(n){n.hidden=f!=='all'&&n.dataset.topic!==f})})});`,
},

// ───────────────────────────── 56. Work first
{
  slug: 'work-first', title: 'Work first', family: 'Modern',
  note: 'From Colorlib’s study of designer portfolios (Mike Kus, Andy Clarke): an availability banner on top, the work as a collage before any introduction, project pages split into “what it does / what I did”, and a copy-email button.',
  fonts: ['bricolage-grotesque', 'ibm-plex-mono'],
  css: `
:root{--ink:#1b1530;--mut:#5d5674;--ac:#6b4cff;--g:#17a34a}
body{background:#fff;color:var(--ink);font:16.5px/1.6 "Bricolage Grotesque",system-ui,sans-serif}
.avail{background:var(--ink);color:#fff;font:500 13.5px/1.4 "IBM Plex Mono",monospace;padding:9px 20px;text-align:center}
.avail i{display:inline-block;width:8px;height:8px;border-radius:50%;background:#4ade80;margin-right:8px;box-shadow:0 0 0 4px rgba(74,222,128,.25);vertical-align:1px}
.avail a{color:#fff}
.top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;max-width:1200px;margin:0 auto;padding:18px 26px;font-weight:700}
.top nav{display:flex;gap:22px}.top a{color:var(--ink);text-decoration:none}.top a:hover{color:var(--ac)}
.col{position:relative;height:560px;margin:0 auto;max-width:1200px;border-radius:28px;overflow:hidden;background:linear-gradient(135deg,#ffd6c2,#e4d4ff 55%,#c9f0ff)}
.win{position:absolute;background:#fff;border-radius:12px;box-shadow:0 24px 50px rgba(27,21,48,.22);overflow:hidden;transition:transform .3s}
.win:hover{transform:translateY(-6px) rotate(0deg)!important}
.win .bar{height:26px;background:#f1eef8;display:flex;align-items:center;gap:6px;padding:0 10px;font:11px "IBM Plex Mono";color:var(--mut)}.win .bar i{width:9px;height:9px;border-radius:50%;background:#d9d3ea}
.win .bar span{margin-left:8px}.win .in{padding:16px;display:grid;place-items:center;height:calc(100% - 26px)}
.win .art{max-height:100%;width:auto;--art-line:#5d5674;--art-hi:#6b4cff;--art-box:#fff;--art-text:#1b1530}
.w1{left:6%;top:12%;width:42%;height:62%;transform:rotate(-3deg)}.w2{left:52%;top:8%;width:28%;height:46%;transform:rotate(4deg)}
.w3{left:46%;top:52%;width:26%;height:40%;transform:rotate(-2deg)}.w4{left:75%;top:48%;width:21%;height:42%;transform:rotate(5deg)}
.cap{position:absolute;left:30px;bottom:24px;font:500 13px "IBM Plex Mono";background:rgba(255,255,255,.75);padding:6px 10px;border-radius:8px}
.w{max-width:1200px;margin:0 auto;padding:0 26px 120px}
.intro{display:grid;grid-template-columns:1.3fr 1fr;gap:50px;padding:60px 0 20px;align-items:start}
.intro h1{font-size:clamp(36px,4.6vw,58px);line-height:1.02;letter-spacing:-.03em;margin:0}
.intro p{margin:0 0 10px;color:#3e3757}
.cta{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
.btn{font:inherit;font-weight:700;text-decoration:none;background:var(--ac);color:#fff;padding:12px 20px;border-radius:12px;border:0;cursor:pointer}.btn.o{background:#f1eef8;color:var(--ink)}.btn:hover{filter:brightness(1.1)}
h2{font-size:34px;letter-spacing:-.02em;margin:80px 0 24px}
.cs{display:grid;grid-template-columns:1fr 1fr 1fr;gap:28px;padding:28px 0;border-top:2px solid var(--ink)}
.cs h3{grid-column:1/-1;margin:0;font-size:28px;display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap}.cs h3 span{font:500 13px "IBM Plex Mono";color:var(--mut);align-self:center}
.cs h4{font:500 12px "IBM Plex Mono";text-transform:uppercase;letter-spacing:.1em;color:var(--ac);margin:0 0 6px}.cs p,.cs ul{margin:0;color:#3e3757}.cs ul{padding-left:18px}.cs a{color:var(--ac);font-weight:700;margin-right:12px}
.r{display:flex;justify-content:space-between;gap:20px;padding:12px 0;border-bottom:1px solid #e6e2f0}.r span{color:var(--mut);font-family:"IBM Plex Mono";font-size:13.5px;white-space:nowrap}
.foot{margin-top:40px;display:flex;gap:18px;flex-wrap:wrap}.foot a{color:var(--ink)}
@media (max-width:860px){.col{height:auto;display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:20px 20px 60px;border-radius:0}.win{position:static;width:auto!important;height:200px!important;transform:none!important}.intro{grid-template-columns:1fr;gap:10px}.cs{grid-template-columns:1fr;gap:14px}.r{flex-direction:column;gap:0}}`,
  body: () => {
    const did = {
      cueball: ['Runs a weekly pool league: brackets, ratings and a big-screen view.', F.points.slice(0, 3)],
      othello: ['Lets two people play Othello on one screen, with real chess clocks.', ['Clocks with increments', 'Undo and sound', 'Tests for the rules']],
      mines: ['Classic Minesweeper that works well on phones.', ['Custom board sizes', 'Chording and a safe first click', 'Touch controls']],
      cp: ['A tidy archive of solutions anyone can learn from.', ['An algorithm library in C++', '162 CSES problems', 'Past Indian olympiad problems']],
    };
    return `<div class="avail"><i></i>${me.looking} ${mail('Get in touch →')}</div>
<div class="top"><span>${me.name}</span><nav>${navL()}</nav></div>
<div class="col" role="img" aria-label="A collage of my projects">${ALL.map((p, i) => `<div class="win w${i + 1}"><div class="bar"><i></i><i></i><i></i><span>${p.name}</span></div><div class="in">${artFor(p.key)}</div></div>`).join('')}<span class="cap">Recent work, 2026</span></div>
<div class="w"><section class="intro"><h1>I’m ${me.first}. I build software people actually use.</h1><div><p>${me.long}</p><div class="cta">${mail('Email me', 'btn')}<button class="btn o" data-todo="1" title="Email address (TODO-FILL)">Copy email</button></div></div></section>
<h2 id="projects">Projects</h2>${ALL.map((p) => `<div class="cs"><h3>${p.name}<span>${p.tags.join(' · ')} · ${p.year}</span></h3><div><h4>What it does</h4><p>${did[p.key][0]}</p></div><div><h4>What I did</h4><ul>${did[p.key][1].map((x) => `<li>${x}</li>`).join('')}</ul></div><div><h4>Project info</h4><p>${p.line}</p><p style="margin-top:8px">${liveCode(p, '')}</p></div></div>`).join('')}
<h2 id="cv">CV</h2>${cvRows().map(([y, t]) => `<div class="r"><div>${t}</div><span>${y}</span></div>`).join('')}
<h2 id="writing">Writing</h2>${W.map((w) => `<div class="r"><div>${w.title}</div><span>${w.date}</span></div>`).join('')}
<p class="foot">${socials()}</p></div>`;
  },
},

// ───────────────────────────── 57. Case study
{
  slug: 'case-study', title: 'Case study', family: 'Editorial',
  note: 'From the case-study advice in the portfolio guides (Colorlib’s Jerry Rodriguez, Webflow, Hostinger): the headline says who you help, then one project told in full as Background, Challenge, Process and Result, with a “skip to the result” link.',
  fonts: ['libre-franklin', 'newsreader'],
  css: `
:root{--ink:#1a1714;--mut:#6a635a;--or:#d9480f;--bg:#fff;--soft:#fbf3ec;--ln:#ece4da}
body{background:var(--bg);color:var(--ink);font:18px/1.7 Newsreader,Georgia,serif}
.top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;max-width:1140px;margin:0 auto;padding:22px 26px;font:600 15px "Libre Franklin",sans-serif}
.top nav{display:flex;gap:22px}.top a{color:var(--ink);text-decoration:none}.top a:hover{color:var(--or)}
.hero{max-width:1140px;margin:0 auto;padding:60px 26px 50px}
.k{font:700 12px "Libre Franklin",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--or)}
.hero h1{font:800 clamp(38px,5.6vw,70px)/1.02 "Libre Franklin",sans-serif;letter-spacing:-.035em;margin:10px 0 18px;max-width:950px}
.hero p{max-width:700px;color:#3d3832;margin:0 0 8px}
.btn{display:inline-block;margin:14px 10px 0 0;font:700 15px "Libre Franklin",sans-serif;background:var(--or);color:#fff;text-decoration:none;padding:13px 20px;border-radius:6px}.btn.o{background:none;color:var(--ink);border:2px solid var(--ink)}.btn:hover{background:var(--ink);color:#fff}
.case{background:var(--soft);padding:60px 0}
.cw{max-width:1140px;margin:0 auto;padding:0 26px;display:grid;grid-template-columns:220px 1fr;gap:50px}
.steps{position:sticky;top:30px;align-self:start;font:600 14px "Libre Franklin",sans-serif}
.steps a{display:flex;gap:10px;align-items:center;color:var(--mut);text-decoration:none;padding:8px 0;border-left:3px solid var(--ln);padding-left:14px}
.steps a.on{color:var(--ink);border-color:var(--or)}.steps a b{font-size:12px;color:var(--or)}
.steps .skip{margin-top:16px;border:0;padding-left:0;color:var(--or)}
.ch{font:800 40px/1.05 "Libre Franklin",sans-serif;letter-spacing:-.03em;margin:0 0 6px}
.chs{color:var(--mut);margin:0 0 40px}
.st{padding:0 0 50px}.st h3{font:800 13px "Libre Franklin",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--or);margin:0 0 8px}
.st h4{font:700 28px/1.2 "Libre Franklin",sans-serif;letter-spacing:-.02em;margin:0 0 12px}.st p{margin:0 0 12px;max-width:680px}
.fig{background:#fff;border-radius:12px;padding:24px;margin:16px 0;border:1px solid var(--ln)}.fig .art{max-height:220px;width:auto;margin:0 auto;--art-hi:#d9480f;--art-line:#6a635a;--art-box:#fff;--art-text:#1a1714}
.fig figcaption{font:13px "Libre Franklin",sans-serif;color:var(--mut);text-align:center;margin-top:10px}
.pts{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:14px 0}.pts div{background:#fff;border:1px solid var(--ln);border-radius:10px;padding:14px 16px;font-size:16.5px}.pts b{display:block;font:700 12px "Libre Franklin";color:var(--or);letter-spacing:.1em}
.res{background:var(--ink);color:#fff;border-radius:14px;padding:26px}.res h4{color:#fff}.res a{color:#ffb38a}
.w{max-width:1140px;margin:0 auto;padding:0 26px 120px}
h2{font:800 32px "Libre Franklin",sans-serif;letter-spacing:-.02em;margin:80px 0 20px}
.oth{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.oth div{border-top:3px solid var(--ink);padding-top:12px}.oth .art{height:80px;width:auto;margin-bottom:8px;--art-hi:#d9480f}
.oth p{margin:4px 0 8px;font-size:16.5px}.oth a,.r a{color:var(--or);font:600 14px "Libre Franklin";margin-right:12px}
.r{display:flex;justify-content:space-between;gap:20px;padding:12px 0;border-bottom:1px solid var(--ln)}.r span{color:var(--mut);white-space:nowrap;font:14px "Libre Franklin"}
.foot{margin-top:40px;display:flex;gap:18px;flex-wrap:wrap;font-family:"Libre Franklin"}.foot a{color:var(--ink)}
@media (max-width:860px){.cw{grid-template-columns:1fr;gap:10px}.steps{position:static;display:flex;flex-wrap:wrap;gap:4px 14px}.steps a{border:0;padding:4px 0}.pts,.oth{grid-template-columns:1fr}.r{flex-direction:column;gap:0}}`,
  body: () => `<div class="top"><span>${me.name}</span><nav>${navL()}</nav></div>
<section class="hero"><span class="k">Software · Math · Physics</span><h1>I build software for people who just want it to work.</h1><p>${me.long}</p><p><b>${me.looking}</b></p>${mail('Contact me', 'btn')}<a class="btn o" href="#result">Skip to the result</a></section>
<section class="case" id="projects"><div class="cw"><nav class="steps" aria-label="Case study steps"><a href="#bg"><b>01</b>Background</a><a href="#challenge"><b>02</b>Challenge</a><a href="#process"><b>03</b>Process</a><a href="#result"><b>04</b>Result</a><a class="skip" href="#result">Skip to the result →</a></nav>
<div><p class="k">Case study · ${F.year}</p><p class="ch">${F.name}: a tracker for a Tuesday pool league</p><p class="chs">${F.tags.join(' · ')}</p>
<div class="st" id="bg"><h3>01 Background</h3><h4>A weekly league, run from a phone.</h4><p>${F.line}</p></div>
<div class="st" id="challenge"><h3>02 Challenge</h3><h4>The existing tools didn’t fit.</h4><p>${F.why}</p><p>The organizer isn’t technical, players come and go during the night, and results get entered by mistake. The tracker had to handle all of that without anyone reading a manual.</p></div>
<div class="st" id="process"><h3>03 Process</h3><h4>Handle the messy cases first.</h4><figure class="fig">${bracket()}<figcaption>Brackets work for any number of players.</figcaption></figure>
<div class="pts">${F.points.map((x, i) => `<div><b>${['FAIR BRACKETS', 'REAL NIGHTS', 'NICE TO USE', 'SAFE'][i]}</b>${x}</div>`).join('')}</div></div>
<div class="st" id="result"><div class="res"><h3>04 Result</h3><h4>A league uses it every week.</h4><p>Every phone in the room updates live when the organizer taps a winner.</p><p>${liveCode(F, ' · ')}</p></div></div></div></div></section>
<div class="w"><h2>Other work</h2><div class="oth">${P.map((p) => `<div>${artFor(p.key)}<b style="font-family:'Libre Franklin'">${p.name}</b><p>${p.line}</p>${liveCode(p, '')}</div>`).join('')}</div>
<h2 id="cv">Background, in brief</h2>${cvRows().map(([y, t]) => `<div class="r"><div>${t}</div><span>${y}</span></div>`).join('')}
<h2 id="writing">Writing</h2>${W.map((w) => `<div class="r"><div>${w.title}</div><span>${w.date}</span></div>`).join('')}
<p class="foot">${socials()}</p></div>`,
  js: `var ls=[].slice.call(document.querySelectorAll('.steps a:not(.skip)'));if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)ls.forEach(function(l){l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-40% 0px -55% 0px'});
['bg','challenge','process','result'].forEach(function(id){io.observe(document.getElementById(id))})}`,
},

// ───────────────────────────── 58. CV page
{
  slug: 'cv-page', title: 'Plain CV page', family: 'Minimal',
  note: 'From read.cv’s profile pages and Emilia Psacharopoulos’ 2026 rebuild notes (“skimmability above everything”, one accent, type doing the work): small type, labels on the left, nothing extra.',
  fonts: ['inter-tight'],
  css: `
:root{--ink:#111;--mut:#7a7a7a;--ln:#ececec;--ac:#e5484d}
body{background:#fff;color:var(--ink);font:14.5px/1.6 "Inter Tight",system-ui,sans-serif}
.w{max-width:640px;margin:0 auto;padding:72px 24px 130px}
.hd{display:flex;gap:18px;align-items:center;margin-bottom:34px}
.hd .photo{width:84px;height:84px;border-radius:50%;background:#f1f1f1;color:#cfcfcf;flex:none}
.hd h1{font-size:19px;font-weight:600;margin:0}.hd p{margin:0;color:var(--mut)}
nav.j{display:flex;gap:16px;margin:0 0 40px;font-size:13.5px}nav.j a{color:var(--mut);text-decoration:none}nav.j a:hover{color:var(--ink)}
section{margin-bottom:44px}
h2{font-size:14.5px;font-weight:600;margin:0 0 16px}
.it{display:grid;grid-template-columns:120px 1fr;gap:16px;margin-bottom:20px}
.it>span{color:var(--mut)}
.it b{font-weight:500}.it p{margin:2px 0 0;color:#555}
.it a{color:var(--ink);text-decoration:underline;text-decoration-color:#ccc;text-underline-offset:3px}.it a:hover{text-decoration-color:var(--ink)}
.it .lk{display:flex;gap:12px;margin-top:4px;font-size:13.5px}
.btn{display:inline-block;background:var(--ink);color:#fff;text-decoration:none;font-weight:500;padding:8px 14px;border-radius:8px;font-size:13.5px}.btn:hover{background:var(--ac)}
.dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--ac);margin-right:7px;vertical-align:1px}
@media (max-width:520px){.it{grid-template-columns:1fr;gap:0}}`,
  body: () => `<div class="w"><div class="hd">${photo('', false)}<div><h1>${me.name}</h1><p>Math and physics student, builder of things</p><p>${me.place}</p></div></div>
<nav class="j">${navL()}</nav>
<section><h2>About</h2><div class="it"><span></span><div><p style="color:var(--ink)">${me.long}</p><p style="margin-top:10px"><span class="dot"></span>${me.looking}</p><p style="margin-top:12px">${mail('Contact me', 'btn')}</p></div></div></section>
<section id="projects"><h2>Projects</h2>${ALL.map((p) => `<div class="it"><span>${p.year}</span><div><b>${p.name}</b><p>${p.line}</p><div class="lk">${liveCode(p, '')}</div></div></div>`).join('')}</section>
<section id="cv"><h2>Work Experience</h2>${X.map((x) => `<div class="it"><span>${x.when}</span><div><b>${x.role}</b> at ${x.org}<p>${x.line}</p></div></div>`).join('')}
<h2 style="margin-top:44px">Education</h2>${E.map((x) => `<div class="it"><span>${x.when}</span><div><b>${x.what}</b><p>${x.where}</p></div></div>`).join('')}
<h2 style="margin-top:44px">Awards</h2>${A.map((x) => `<div class="it"><span>${x.year}</span><div><b>${x.what}</b><p>${x.detail}</p></div></div>`).join('')}
<h2 style="margin-top:44px">Skills</h2><div class="it"><span></span><div>${S.join(', ')}</div></div></section>
<section id="writing"><h2>Writing</h2>${W.map((w) => `<div class="it"><span>${w.date}</span><div><b>${w.title}</b><p>${w.blurb}</p></div></div>`).join('')}</section>
<section><h2>Contact</h2>${['github', 'linkedin', 'atcoder', 'codeforces'].map((k) => `<div class="it"><span>${C.links[k].label}</span><div>${link(k, C.links[k].handle)}</div></div>`).join('')}<div class="it"><span>Email</span><div>${mail(C.email.shown)}</div></div></section></div>`,
},
];
