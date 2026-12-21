// Looks 59-64. Each comes from an idea in a tutorial or write-up; the note says which.
import { C, a, link, mail, socials, esc, bracket, othello, mines, code, artFor, ball, photo } from './kit.mjs';
const { me, featured: F, projects: P, awards: A, experience: X, education: E, skills: S, writing: W } = C;
const liveCode = (p, sep = ' · ') => [p.live && a(p.live, 'Live'), p.code && a(p.code, 'Code')].filter(Boolean).join(sep);
const cvRows = () => [...A.map((x) => [x.year, `${x.what}, ${x.detail}`]), ...X.map((x) => [x.when, `${x.role}, ${x.org}`]), ...E.map((x) => [x.when, x.what])];
const navL = (sep = '') => C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join(sep);
const ALL = [F, ...P];

// ---------- Isometric drawing helpers for the room (look 60) ----------
const iso = (x, y, z) => [((x - y) * 0.866).toFixed(1), ((x + y) * 0.5 - z).toFixed(1)].join(',');
const quad = (pts, fill, extra = '') => `<polygon points="${pts.map((p) => iso(...p)).join(' ')}" fill="${fill}"${extra}/>`;
function box(x, y, z, w, d, h, [top, right, front]) {
  return quad([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], top) +
    quad([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], right) +
    quad([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], front);
}
const pt = (x, y, z) => iso(x, y, z).split(',');

function room() {
  const wood = ['#d9a066', '#b97f48', '#c88e55'], white = ['#ffffff', '#e4e0f0', '#efebf7'];
  let s = '';
  // floor and walls
  s += quad([[0, 0, 0], [300, 0, 0], [300, 300, 0], [0, 300, 0]], '#f3e6d8');
  s += quad([[0, 0, 0], [300, 0, 0], [300, 0, 220], [0, 0, 220]], '#ffe9dc');
  s += quad([[0, 0, 0], [0, 300, 0], [0, 300, 220], [0, 0, 220]], '#f9d9c8');
  // window on the left wall
  s += quad([[0, 190, 110], [0, 270, 110], [0, 270, 190], [0, 190, 190]], '#bfe3ff');
  s += quad([[0, 229, 110], [0, 231, 110], [0, 231, 190], [0, 229, 190]], '#fff') + quad([[0, 190, 149], [0, 270, 149], [0, 270, 151], [0, 190, 151]], '#fff');
  // rug
  s += quad([[110, 150, 0.2], [280, 150, 0.2], [280, 285, 0.2], [110, 285, 0.2]], '#e7c6ef');
  // poster on the back wall: the bracket (Cue Ball)
  let poster = quad([[170, 1, 118], [280, 1, 118], [280, 1, 200], [170, 1, 200]], '#2b2140');
  [[182, 186], [182, 160], [182, 145], [182, 135]].forEach(([x, z], i) => { poster += quad([[x, 1, z], [x + 28, 1, z], [x + 28, 1, z + 7], [x, 1, z + 7]], i === 0 ? '#f2c12e' : '#8f7bd6'); });
  poster += quad([[222, 1, 160], [252, 1, 160], [252, 1, 167], [222, 1, 167]], '#f2c12e') + quad([[256, 1, 150], [272, 1, 150], [272, 1, 157], [256, 1, 157]], '#e4572e');
  s += a('#cueball', `<g class="hot"><title>Cue Ball poster</title>${poster}</g>`);
  // trophy shelf on the back wall
  let tro = box(20, 2, 150, 110, 24, 5, wood);
  [['#cd7f32', 32], ['#c0c0c0', 66], ['#5aa9e6', 100]].forEach(([c, x]) => {
    tro += box(x, 8, 155, 16, 14, 5, ['#6b5a4a', '#584a3c', '#62513f']) + box(x + 3, 11, 160, 10, 8, 16, [c, c, c]);
    tro += quad([[x + 1, 19, 176], [x + 15, 19, 176], [x + 15, 19, 179], [x + 1, 19, 179]], c);
  });
  s += a('#cv', `<g class="hot o-cv"><title>Trophies: awards and CV</title>${tro}</g>`);
  // bookshelf on the left wall: writing
  let bk = box(2, 60, 95, 34, 110, 5, wood);
  ['#e4572e', '#3a86ff', '#2a9d8f', '#f2c12e', '#8f7bd6', '#ef476f', '#264653'].forEach((c, i) => { bk += box(5, 64 + i * 15, 100, 26, 12, 26 + (i % 3) * 5, [c, c, c]); });
  s += a('#writing', `<g class="hot o-wr"><title>Books: writing</title>${bk}</g>`);
  // desk with legs
  s += box(150, 12, 0, 8, 56, 62, wood) + box(262, 12, 0, 8, 56, 62, wood);
  s += box(140, 8, 62, 132, 66, 8, wood);
  // laptop: projects
  let lap = box(176, 22, 70, 56, 36, 3, ['#cfcbe0', '#a9a4c2', '#bcb7d4']);
  lap += quad([[176, 23, 73], [232, 23, 73], [232, 15, 112], [176, 15, 112]], '#3d3360');
  lap += quad([[181, 22, 77], [227, 22, 77], [227, 15.6, 108], [181, 15.6, 108]], '#7ee0c3');
  [[186, 100], [186, 94], [192, 88], [186, 82]].forEach(([x, z], i) => { lap += quad([[x, 19, z], [x + 20 + i * 6, 19, z], [x + 20 + i * 6, 19, z + 2.5], [x, 19, z + 2.5]], '#2b2140'); });
  s += a('#projects', `<g class="hot o-pr"><title>Laptop: projects</title>${lap}</g>`);
  // mug
  s += box(244, 50, 70, 13, 13, 15, ['#7a2a1c', '#d33b2c', '#e04a3a']);
  // envelope: contact
  let env = box(148, 44, 70, 30, 20, 2, white) + `<polyline points="${[[148, 44, 72], [163, 54, 72], [178, 44, 72]].map((p) => iso(...p)).join(' ')}" fill="none" stroke="#8f7bd6" stroke-width="1.5"/>`;
  s += mail(`<g class="hot o-me"><title>Envelope: contact me</title>${env}</g>`);
  // small pool table on the rug
  let pool = box(140, 175, 0, 8, 8, 30, ['#5b3a1e', '#4a2f18', '#56371c']) + box(242, 175, 0, 8, 8, 30, ['#5b3a1e', '#4a2f18', '#56371c']) +
    box(140, 245, 0, 8, 8, 30, ['#5b3a1e', '#4a2f18', '#56371c']) + box(242, 245, 0, 8, 8, 30, ['#5b3a1e', '#4a2f18', '#56371c']);
  pool += box(132, 168, 30, 126, 92, 9, ['#6b4423', '#5b3a1e', '#62401f']);
  pool += quad([[140, 176, 39.2], [250, 176, 39.2], [250, 252, 39.2], [140, 252, 39.2]], '#1d7a46');
  [[170, 200, '#f2c12e'], [200, 215, '#d33b2c'], [215, 196, '#1f4fb4'], [225, 230, '#151515'], [160, 235, '#fff']].forEach(([x, y, c]) => { const [sx, sy] = pt(x, y, 42); pool += `<circle cx="${sx}" cy="${sy}" r="4.5" fill="${c}" stroke="rgba(0,0,0,.35)" stroke-width=".6"/>`; });
  s += a('#cueball', `<g class="hot o-cb"><title>Pool table: Cue Ball, the tournament tracker</title>${pool}</g>`);
  // Signs: drawn last so nothing covers them. Always visible, each pointing at its object.
  const sign = (key, href, t, x, y, tx, ty) => { const w = t.length * 8.8 + 26; return a(href, `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}"/><circle class="ping" cx="${tx}" cy="${ty}" r="5"/><circle cx="${tx}" cy="${ty}" r="4.5"/><rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="30" rx="15"/><text x="${x}" y="${y + 5.5}" text-anchor="middle">${t}</text>`, `sign s-${key}`, 'tabindex="-1" aria-hidden="true"'); };
  s += sign('cv', '#cv', 'Awards + CV', 75, -184, 58, -142) + sign('wr', '#writing', 'Writing', -118, -126, -100, -84) + sign('pr', '#projects', 'Projects', 230, 30, 172, 20)
    + sign('me', C.email.href, 'Contact me', 8, 6, 88, 36) + sign('cb', '#cueball', 'Cue Ball', -122, 116, -45, 160);
  return `<svg class="room" viewBox="-270 -240 540 560" role="img" aria-label="A drawing of my room. It is a menu: click a sign or an object to jump to that part of the page.">${s}</svg>`;
}

export default [
// ───────────────────────────── 59. Big type
{
  slug: 'big-type', title: 'Big type', family: 'Bold',
  note: 'From the Awwwards portfolio winners (big type, motion, hover reveals): a giant scrolling name, a cursor that grows over links, and a project list where each picture follows your mouse.',
  fonts: ['schibsted-grotesk', 'space-mono'],
  css: `
:root{--bg:#0b0b0b;--tx:#f0ede6;--mut:#8d8a83;--ac:#c6ff3d}
body{background:var(--bg);color:var(--tx);font:16px/1.6 "Schibsted Grotesk",system-ui,sans-serif;overflow-x:hidden}
a{color:var(--tx)}
.top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:22px 30px;font:13px "Space Mono",monospace;text-transform:uppercase;letter-spacing:.06em}
.top nav{display:flex;gap:22px}.top a{text-decoration:none}.top a:hover{color:var(--ac)}
.mq{overflow:hidden;white-space:nowrap;margin:8vh 0 4vh;border-top:1px solid #2a2a2a;border-bottom:1px solid #2a2a2a;padding:2vh 0}
.mq div{display:inline-block;animation:mq 26s linear infinite;font:800 clamp(80px,17vw,250px)/1 "Schibsted Grotesk",sans-serif;letter-spacing:-.05em;text-transform:uppercase}
.mq div span{padding-right:.35em}.mq div span:nth-child(even){color:transparent;-webkit-text-stroke:2px var(--tx)}
@keyframes mq{to{transform:translateX(-50%)}}
.intro{display:grid;grid-template-columns:1fr 1fr;gap:40px;padding:0 30px;max-width:1400px;margin:0 auto}
.intro p{font-size:clamp(20px,2.2vw,28px);line-height:1.3;margin:0;letter-spacing:-.01em}.intro .s{font-size:16px;color:var(--mut);line-height:1.6}
.btn{display:inline-flex;align-items:center;gap:10px;margin-top:18px;background:var(--ac);color:#0b0b0b;text-decoration:none;font-weight:800;padding:16px 26px;border-radius:999px;font-size:17px}.btn:hover{background:var(--tx)}
.w{max-width:1400px;margin:0 auto;padding:0 30px 130px}
h2{font:13px "Space Mono",monospace;text-transform:uppercase;letter-spacing:.12em;color:var(--mut);margin:110px 0 10px;display:flex;justify-content:space-between}
.row{display:grid;grid-template-columns:70px 1fr auto;gap:20px;align-items:baseline;padding:26px 0;border-top:1px solid #2a2a2a;text-decoration:none;position:relative}
.row:last-child{border-bottom:1px solid #2a2a2a}
.row .n{font:13px "Space Mono";color:var(--mut)}.row b{font-size:clamp(34px,5.4vw,80px);line-height:1;letter-spacing:-.04em;font-weight:800;transition:transform .35s,color .35s}
.row:hover b{transform:translateX(16px);color:var(--ac)}.row .tg{font:13px "Space Mono";color:var(--mut);text-align:right}
.row .d{grid-column:2/-1;color:var(--mut);max-width:640px;margin:0}.row .d a{color:var(--tx);margin-right:14px;font-weight:700}
.row .inl{display:none}
.float{position:fixed;left:0;top:0;width:300px;height:220px;pointer-events:none;z-index:5;background:#f0ede6;border-radius:14px;padding:18px;display:grid;place-items:center;opacity:0;transform:translate(-50%,-50%) scale(.8);transition:opacity .25s,transform .25s}
.float.on{opacity:1;transform:translate(-50%,-50%) scale(1)}.float .art{max-height:180px;width:auto;display:none;--art-line:#333;--art-hi:#6c8f00;--art-box:#f0ede6;--art-text:#111}.float .art.on{display:block}
.r{display:grid;grid-template-columns:150px 1fr;gap:20px;padding:16px 0;border-top:1px solid #2a2a2a;font-size:18px}.r span{font:13px/1.9 "Space Mono";color:var(--mut)}
.foot{margin-top:80px;font:800 clamp(40px,7vw,100px)/1 "Schibsted Grotesk";letter-spacing:-.04em}.foot a{text-decoration:none}.foot a:hover{color:var(--ac)}
.soc{display:flex;gap:22px;flex-wrap:wrap;margin-top:24px;font:13px "Space Mono";text-transform:uppercase}
.cur{position:fixed;left:0;top:0;width:14px;height:14px;border-radius:50%;background:#fff;mix-blend-mode:difference;pointer-events:none;z-index:6;transform:translate(-50%,-50%);transition:width .2s,height .2s;display:none}
.cur.big{width:60px;height:60px}
@media (hover:hover) and (pointer:fine){.cur{display:block}}
@media (hover:none),(max-width:760px){.row .inl{display:block;grid-column:2/-1;max-width:220px;--art-line:#aaa;--art-hi:#c6ff3d;--art-box:#0b0b0b;--art-text:#f0ede6}.float,.cur{display:none!important}}
@media (max-width:760px){.intro{grid-template-columns:1fr}.row{grid-template-columns:40px 1fr}.row .tg{grid-column:2;text-align:left}.r{grid-template-columns:1fr;gap:0}}`,
  body: () => {
    const run = `<span>Saayan Prasad</span><span>Builds things</span><span>Solves problems</span><span>Saayan Prasad</span><span>Builds things</span><span>Solves problems</span>`;
    return `<div class="top"><span>${me.name} — ${me.school}</span><nav>${navL()}</nav></div>
<div class="mq" aria-hidden="true"><div>${run}</div></div><h1 style="position:absolute;left:-9999px">${me.name}</h1>
<section class="intro"><p>${me.short}</p><div><p class="s">${me.long}</p><p class="s" style="color:var(--tx)">${me.looking}</p>${mail('Contact me ↗', 'btn')}</div></section>
<div class="w"><h2 id="projects"><span>Selected work</span><span>(${ALL.length})</span></h2>
<div class="list">${ALL.map((p, i) => `<div class="row" data-i="${i}"><span class="n">0${i + 1}</span><b>${p.name}</b><span class="tg">${p.tags.join(' / ')}</span><p class="d">${p.line} ${liveCode(p, ' ')}</p><div class="inl">${artFor(p.key)}</div></div>`).join('')}</div>
<h2 id="cv"><span>Experience & awards</span><span>(${cvRows().length})</span></h2>${cvRows().map(([y, t]) => `<div class="r"><span>${y}</span><div>${t}</div></div>`).join('')}
<h2 id="writing"><span>Writing</span><span>(${W.length})</span></h2>${W.map((w) => `<div class="r"><span>${w.date}</span><div>${w.title}</div></div>`).join('')}
<p class="foot">${mail('Let’s talk →')}</p><p class="soc">${socials()}</p></div>
<div class="float" aria-hidden="true">${ALL.map((p) => artFor(p.key)).join('')}</div><div class="cur" aria-hidden="true"></div>`;
  },
  js: `var fl=document.querySelector('.float'),arts=fl.querySelectorAll('.art'),cur=document.querySelector('.cur');
document.querySelectorAll('.row').forEach(function(r){r.addEventListener('mouseenter',function(){arts.forEach(function(x,i){x.classList.toggle('on',i==r.dataset.i)});fl.classList.add('on')});r.addEventListener('mouseleave',function(){fl.classList.remove('on')})});
addEventListener('mousemove',function(e){fl.style.left=e.clientX+'px';fl.style.top=e.clientY+'px';cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px';cur.classList.toggle('big',!!e.target.closest('a,button'))});`,
},

// ───────────────────────────── 60. Isometric room
{
  slug: 'isometric-room', title: 'Isometric room', family: 'Themed',
  note: 'From Bruno Simon’s explorable portfolio (an Awwwards site of the month), done flat instead of 3D: a drawing of a room that is the menu. Every object has a sign saying where it leads, and a line above the room says to click.',
  fonts: ['nunito'],
  css: `
:root{--bg:#fff4ec;--ink:#2b2140;--mut:#6f6584;--ac:#8f5bd6}
body{background:var(--bg);color:var(--ink);font:16.5px/1.6 Nunito,system-ui,sans-serif}
.top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;max-width:1200px;margin:0 auto;padding:22px 26px;font-weight:800}
.top nav{display:flex;gap:22px}.top a{color:var(--ink);text-decoration:none}.top a:hover{color:var(--ac)}
.hero{max-width:1200px;margin:0 auto;padding:10px 26px 30px;display:grid;grid-template-columns:.8fr 1.2fr;gap:30px;align-items:center}
.hero h1{font-size:clamp(40px,5vw,62px);line-height:1.02;font-weight:900;letter-spacing:-.02em;margin:0 0 14px}.hero h1 span{color:var(--ac)}
.hero p{color:#4b4163;margin:0 0 10px}
.btn{display:inline-block;margin-top:10px;background:var(--ink);color:#fff;text-decoration:none;font-weight:800;padding:12px 20px;border-radius:14px}.btn:hover{background:var(--ac)}
.room{width:100%;height:auto;font-family:Nunito,sans-serif;overflow:visible}
.room .hot{cursor:pointer;transition:transform .2s}.room a:hover .hot,.room a:focus .hot{transform:translateY(-6px)}
.sign{cursor:pointer}.sign rect{fill:#2b2140;transition:fill .2s}.sign text{fill:#fff;font-size:16px;font-weight:800}.sign line{stroke:#2b2140;stroke-width:2}.sign circle{fill:#fff;stroke:#2b2140;stroke-width:2}.sign .ping{fill:none;stroke:var(--ac);transform-box:fill-box;transform-origin:center;animation:ping 2s ease-out infinite}@keyframes ping{to{transform:scale(3.4);opacity:0}}
.sign:hover rect{fill:var(--ac)}${['cv', 'wr', 'pr', 'me', 'cb'].map((k) => `.room:has(.s-${k}:hover) .o-${k}{transform:translateY(-6px)}.room:has(.o-${k}:hover) .s-${k} rect,.room:has(a:focus-visible .o-${k}) .s-${k} rect{fill:var(--ac)}`).join('')}
.how{text-align:center;margin:0 0 4px!important;font-weight:800;font-size:18px;color:var(--ink)!important}
.room a:focus{outline:none}.room a:focus-visible polygon{stroke:#2b2140;stroke-width:.8}
.w{max-width:1100px;margin:0 auto;padding:0 26px 120px}
h2{font-size:32px;font-weight:900;margin:70px 0 20px;display:flex;align-items:center;gap:12px}h2 i{font-style:normal;font-size:14px;font-weight:800;color:var(--ac);background:#fff;border-radius:999px;padding:3px 12px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.c{background:#fff;border-radius:20px;padding:20px;box-shadow:0 4px 0 #f0dccf}
.c .art{height:100px;width:auto;margin-bottom:10px;--art-hi:#8f5bd6}.c b{font-size:19px}.c p{margin:4px 0 8px;color:#4b4163}.c a{color:var(--ac);font-weight:800;margin-right:12px}
.r{display:flex;justify-content:space-between;gap:20px;padding:13px 18px;background:#fff;border-radius:14px;margin-bottom:8px}.r span{color:var(--mut);white-space:nowrap;font-weight:700}
.foot{margin-top:40px;display:flex;gap:18px;flex-wrap:wrap;font-weight:700}.foot a{color:var(--ink)}
@media (max-width:860px){.hero{grid-template-columns:1fr}.grid{grid-template-columns:1fr}.r{flex-direction:column;gap:0}}`,
  body: () => `<div class="top"><span>${me.name}</span><nav>${navL()}</nav></div>
<section class="hero"><div><h1>Come in, <span>look around</span>.</h1><p>${me.long}</p><p>${me.looking}</p>${mail('Contact me', 'btn')}</div><div><p class="how">This room is the menu. Click anything with a sign.</p>${room()}</div></section>
<div class="w"><h2 id="projects">Projects <i>the laptop and pool table</i></h2><div class="grid">${ALL.map((p, i) => `<div class="c"${i ? '' : ' id="cueball"'}>${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p>${liveCode(p, '')}</div>`).join('')}</div>
<h2 id="cv">Awards and experience <i>the trophy shelf</i></h2>${cvRows().map(([y, t]) => `<div class="r"><div>${t}</div><span>${y}</span></div>`).join('')}
<h2 id="writing">Writing <i>the bookshelf</i></h2>${W.map((w) => `<div class="r"><div>${w.title}</div><span>${w.date}</span></div>`).join('')}
<p class="foot">${socials()}</p></div>`,
},

// ───────────────────────────── 61. Three panes
{
  slug: 'three-panes', title: 'Three panes', family: 'Interactive',
  note: 'From Brian Lovin’s “How my website works” (a personal site built like an app): a sidebar, a list and a reading pane, like a mail app. On a phone it becomes one pane at a time.',
  fonts: ['manrope'],
  css: `
:root{--bg:#fff;--side:#f6f6f7;--ln:#e8e8ea;--tx:#17171a;--mut:#73737d;--ac:#2b6ef2;--sel:#eaf1ff}
body{background:var(--bg);color:var(--tx);font:15px/1.55 Manrope,system-ui,sans-serif}
.app{display:grid;grid-template-columns:230px 330px 1fr;height:100vh}
.side{background:var(--side);border-right:1px solid var(--ln);padding:18px 12px;display:flex;flex-direction:column;gap:2px;overflow:auto}
.me{display:flex;gap:10px;align-items:center;padding:6px 8px 18px}.me .photo{width:36px;height:36px;border-radius:50%;background:#e2e2e6;color:#b8b8c2;flex:none}.me b{display:block;font-size:14.5px}.me small{color:var(--mut)}
.side small.h{font-size:11.5px;font-weight:700;color:var(--mut);text-transform:uppercase;letter-spacing:.06em;padding:14px 10px 4px}
.side a{display:flex;justify-content:space-between;color:var(--tx);text-decoration:none;padding:7px 10px;border-radius:8px;font-weight:600}.side a span{color:var(--mut);font-weight:500;font-size:13px}
.side a:hover{background:#ececee}.side a.on{background:var(--tx);color:#fff}.side a.on span{color:#bbb}
.side .cta{margin-top:auto;background:var(--ac);color:#fff;justify-content:center}.side .cta:hover{background:#1f57c7}
.list{border-right:1px solid var(--ln);overflow:auto}
.sec{display:none}.sec.on{display:block}
.sec h2{position:sticky;top:0;background:rgba(255,255,255,.92);backdrop-filter:blur(6px);margin:0;padding:16px 18px;font-size:15px;border-bottom:1px solid var(--ln)}
.it{display:block;padding:14px 18px;border-bottom:1px solid var(--ln);color:var(--tx);text-decoration:none}
.it:hover{background:#fafafa}.it.on{background:var(--sel)}
.it b{display:block;font-size:14.5px}.it p{margin:2px 0 0;color:var(--mut);font-size:13.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.it small{color:var(--mut);font-size:12px}
.read{overflow:auto}
.doc{display:none;max-width:680px;margin:0 auto;padding:46px 40px 120px}.doc.on{display:block}
.doc .k{font-size:12.5px;color:var(--mut);font-weight:700;text-transform:uppercase;letter-spacing:.06em}
.doc h1{font-size:34px;letter-spacing:-.02em;line-height:1.1;margin:8px 0 14px}.doc p{font-size:16.5px;line-height:1.7;color:#33333a}
.doc .art{max-width:360px;margin:20px 0;--art-hi:#2b6ef2}
.doc ul{padding-left:20px;font-size:16px;line-height:1.7}.doc .btns{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
.doc .btns a{text-decoration:none;font-weight:700;padding:9px 16px;border-radius:9px;background:var(--side);color:var(--tx);border:1px solid var(--ln)}.doc .btns a.p{background:var(--ac);color:#fff;border-color:var(--ac)}
.back{display:none}
.noj .app{display:block;height:auto}.noj .sec,.noj .doc{display:block}
@media (max-width:900px){.app{grid-template-columns:200px 1fr}.read{grid-column:1/-1;border-top:1px solid var(--ln)}.app{height:auto}.list{max-height:none}}
@media (max-width:640px){.app{display:block}.side{flex-direction:row;flex-wrap:wrap;gap:4px;padding:12px;border:0;border-bottom:1px solid var(--ln)}.me,.side small.h{display:none}.side .cta{margin:0}
 .app.reading .list{display:none}.app:not(.reading) .read{display:none}.back{display:inline-block;margin:14px 18px 0;font-weight:700;color:var(--ac);background:none;border:0;font:inherit;font-weight:700;cursor:pointer;padding:0}.doc{padding:20px 18px 100px}}`,
  body: () => {
    const items = {
      projects: { name: 'Projects', list: ALL.map((p) => ({ id: p.key, t: p.name, s: p.line, k: p.year,
        doc: `${artFor(p.key)}<p>${p.line}</p>${p.why ? `<p>${p.why}</p>` : ''}${p.points ? `<ul>${p.points.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}<p><small>${p.tags.join(' · ')}</small></p><div class="btns">${p.live ? a(p.live, 'Open it', 'p') : ''}${p.code ? a(p.code, 'Code') : ''}</div>` })) },
      cv: { name: 'Experience', list: [...X.map((x, i) => ({ id: 'x' + i, t: x.role, s: x.org, k: x.when, doc: `<p><b>${x.org}</b>, ${x.when}</p><p>${x.line}</p>` })),
        ...E.map((x, i) => ({ id: 'e' + i, t: x.what, s: x.where, k: x.when, doc: `<p><b>${x.where}</b>, ${x.when}</p>` })),
        ...A.map((x, i) => ({ id: 'a' + i, t: x.what, s: x.detail, k: x.year, doc: `<p>${x.what}: ${x.detail}, ${x.year}.</p>` }))] },
      writing: { name: 'Writing', list: W.map((w, i) => ({ id: 'w' + i, t: w.title, s: w.blurb, k: w.date, doc: `<p>${w.blurb}</p><p><i>${C.writingNote}</i></p>` })) },
    };
    const about = `<p>${me.long}</p><p>${me.looking}</p><p>Skills: ${S.join(', ')}.</p><div class="btns">${mail('Contact me', 'p')}${link('github')}${link('linkedin')}</div>`;
    return `<div class="app"><nav class="side"><div class="me">${photo('', false)}<div><b>${me.name}</b><small>${me.school}</small></div></div>
<a href="#home" data-sec="home" class="on">Home</a><small class="h">Sections</small>${Object.entries(items).map(([k, v]) => `<a href="#${k}" data-sec="${k}">${v.name}<span>${v.list.length}</span></a>`).join('')}
<small class="h">Elsewhere</small>${socials()}${mail('Contact me', 'cta')}</nav>
<div class="list"><div class="sec on" id="home"><h2>Home</h2><a class="it on" href="#d-about" data-doc="d-about"><b>About me</b><p>${me.short}</p></a>${ALL.map((p) => `<a class="it" href="#d-${p.id || p.key}" data-doc="d-${p.key}"><b>${p.name}</b><p>${p.line}</p></a>`).join('')}</div>
${Object.entries(items).map(([k, v]) => `<div class="sec" id="${k}"><h2>${v.name}</h2>${v.list.map((x) => `<a class="it" href="#d-${x.id}" data-doc="d-${x.id}"><small>${x.k}</small><b>${x.t}</b><p>${x.s}</p></a>`).join('')}</div>`).join('')}</div>
<div class="read"><button class="back">← Back</button><article class="doc on" id="d-about"><span class="k">About</span><h1>Hi, I’m ${me.first}.</h1>${about}</article>
${Object.values(items).flatMap((v) => v.list.map((x) => `<article class="doc" id="d-${x.id}"><span class="k">${v.name} · ${x.k}</span><h1>${x.t}</h1>${x.doc}</article>`)).join('')}</div></div>`;
  },
  htmlClass: 'noj',
  js: `var d=document.documentElement;d.classList.remove('noj');var app=document.querySelector('.app');
function sec(k){document.querySelectorAll('.sec').forEach(function(s){s.classList.toggle('on',s.id===k)});document.querySelectorAll('.side a[data-sec]').forEach(function(a){a.classList.toggle('on',a.dataset.sec===k)});
var first=document.querySelector('#'+k+' .it');if(first&&innerWidth>640)doc(first.dataset.doc);app.classList.remove('reading')}
function doc(id){document.querySelectorAll('.doc').forEach(function(x){x.classList.toggle('on',x.id===id)});document.querySelectorAll('.it').forEach(function(x){x.classList.toggle('on',x.dataset.doc===id)});document.querySelector('.read').scrollTop=0}
document.querySelectorAll('.side a[data-sec]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();sec(a.dataset.sec)})});
document.querySelectorAll('.it').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();doc(a.dataset.doc);app.classList.add('reading');if(innerWidth<=640)scrollTo(0,0)})});
document.querySelector('.back').addEventListener('click',function(){app.classList.remove('reading')});
var h=location.hash.slice(1);if(['projects','cv','writing'].indexOf(h)>=0)sec(h);`,
},

// ───────────────────────────── 62. Sidenotes
{
  slug: 'sidenotes', title: 'Sidenotes', family: 'Editorial',
  note: 'From Gwern’s “website luxury” essay and Tufte-style design: an about-me written as a short essay, with notes in the margin, small capitals, and previews that pop up when you hover a project link.',
  fonts: ['eb-garamond'],
  css: `
:root{--bg:#fffff8;--ink:#111;--mut:#6b6b60;--ac:#8a1c1c}
body{background:var(--bg);color:var(--ink);font:20px/1.6 "EB Garamond",Garamond,Georgia,serif;counter-reset:sn}
.w{max-width:1150px;margin:0 auto;padding:60px 4% 130px}
.main{width:60%}
header nav{font-variant:small-caps;letter-spacing:.06em;font-size:18px;display:flex;gap:22px;margin-bottom:50px}header nav a{color:var(--ink);text-decoration:none}header nav a:hover{color:var(--ac)}
h1{font-weight:400;font-size:52px;line-height:1.1;margin:0 0 4px}.sub{font-style:italic;color:var(--mut);font-size:24px;margin:0 0 36px}
h2{font-weight:400;font-style:italic;font-size:30px;margin:56px 0 12px}
p{margin:0 0 18px}
.sc{font-variant:small-caps;letter-spacing:.04em}
.drop::first-letter{float:left;font-size:4.2em;line-height:.85;padding:6px 8px 0 0;color:var(--ac)}
a{color:inherit;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;text-decoration-color:#b5b5a8}a:hover{text-decoration-color:var(--ac);color:var(--ac)}
.snr{counter-increment:sn}.snr::after{content:counter(sn);font-size:.62em;vertical-align:super;line-height:0;color:var(--ac);font-family:"EB Garamond";cursor:pointer}
.sn{float:right;clear:right;margin-right:-62%;width:50%;margin-top:4px;font-size:15.5px;line-height:1.45;color:#3a3a33;position:relative}
.sn::before{content:counter(sn) " ";color:var(--ac)}
.tog{display:none}
.btn{display:inline-block;font-variant:small-caps;letter-spacing:.08em;font-size:19px;border:1px solid var(--ink);padding:6px 16px;text-decoration:none;margin-top:4px}.btn:hover{background:var(--ink);color:var(--bg)}
.fig{margin:22px 0;width:70%}.fig .art{--art-hi:#8a1c1c;--art-line:#444;--art-box:#fffff8;--art-text:#111}.fig figcaption{font-size:15.5px;font-style:italic;color:var(--mut);margin-top:6px}
table{border-collapse:collapse;width:100%;font-size:18px}td{padding:7px 0;border-top:1px solid #e2e2d6;vertical-align:top}td:first-child{width:120px;color:var(--mut);font-variant:small-caps;letter-spacing:.04em}
.pop{position:absolute;z-index:5;width:320px;background:#fff;border:1px solid #d8d8cc;box-shadow:0 10px 30px rgba(0,0,0,.12);padding:14px 16px;font-size:16px;line-height:1.45;display:none}
.pop.on{display:block}.pop b{display:block;font-size:19px}.pop .art{max-height:110px;width:auto;margin:8px 0;--art-hi:#8a1c1c}
@media (max-width:860px){.main{width:100%}.sn{display:none;float:none;margin:10px 0;width:100%;padding:10px 14px;background:#f4f2e6}.tog:checked+.sn{display:block}.fig{width:100%}h1{font-size:40px}}`,
  body: () => {
    let n = 0;
    const sn = (t) => { n++; return `<label for="sn${n}" class="snr"></label><input type="checkbox" id="sn${n}" class="tog"><span class="sn">${t}</span>`; };
    const pl = (p, text) => a(p.live || p.code, text, '', `data-pop="${p.key}"`);
    return `<div class="w"><div class="main"><header><nav>${navL()}${mail('Contact')}</nav></header>
<h1>${me.name}</h1><p class="sub">Math, physics, and software that people actually use</p>
<p class="drop"><span class="sc">I study mathematics and physics</span> at Carleton College, class of 2028.${sn('Plus one semester abroad: Budapest Semesters in Mathematics, Fall 2026, with Highest Honors.')} Most of what I do outside class is one of three things: competing in programming contests, helping other people get better at them, and building software for real people.</p>
<p>The contests came first. In school I took part in the Indian olympiad in informatics and won a silver medal${sn('Top 30 in India, which came with a place at the national training camp, in 2023.')} and later, at Carleton, a bronze medal at the ICPC regional.${sn('Plus an honorable mention at the national level, 2025. I also helped organize the team: meetings, weekly practice contests and problem sets.')}</p>
<p id="projects">The software came from a pool league. The tools we used to run the weekly tournament were either insecure or too fiddly for an organizer who isn’t technical, so I wrote ${pl(F, F.name)}: the organizer taps the winner and every phone in the room updates.${sn('Double elimination for any number of players, late arrivals, undo, ratings, a big-screen view and 11 color themes. The server’s rules decide who can change what.')} It runs every week. Smaller things followed: ${pl(P[0], 'Othello')} with real chess clocks, ${pl(P[1], 'Minesweeper')} that works on a phone, and an organized ${pl(P[2], 'archive of contest solutions')}.${sn('162 CSES problems and past Indian olympiad problems, in C++.')}</p>
<figure class="fig">${bracket()}<figcaption>Figure 1. A small bracket, the kind Cue Ball draws.</figcaption></figure>
<p>I also teach: I tutor introductory math and physics at Carleton,${sn('Since September 2025, as a tutor and a physics problem-solving facilitator.')} and before college I helped prepare weekly Codeforces contests at the Chennai Mathematical Institute.</p>
<p><b>${me.looking}</b> If that sounds useful, I’d like to hear from you.</p><p>${mail('Write to me', 'btn')}</p>
<h2 id="cv">Record</h2><table>${cvRows().map(([y, t]) => `<tr><td>${y}</td><td>${t}</td></tr>`).join('')}</table>
<h2 id="writing">Essays</h2><table>${W.map((w) => `<tr><td>${w.date}</td><td>${w.title}. <i>${w.blurb}</i></td></tr>`).join('')}</table>
<p style="margin-top:40px">${socials('', ' · ')}</p></div></div>
<div class="pop" aria-hidden="true">${ALL.map((p) => `<div data-k="${p.key}" hidden><b>${p.name}</b>${artFor(p.key)}<div>${p.line}</div></div>`).join('')}</div>`;
  },
  js: `var pop=document.querySelector('.pop'),t;function show(el){var k=el.dataset.pop;pop.querySelectorAll('[data-k]').forEach(function(x){x.hidden=x.dataset.k!==k});var r=el.getBoundingClientRect();
pop.style.left=Math.max(8,Math.min(r.left+scrollX,scrollX+innerWidth-340))+'px';pop.style.top=(r.bottom+scrollY+8)+'px';pop.classList.add('on')}
document.querySelectorAll('[data-pop]').forEach(function(el){el.addEventListener('mouseenter',function(){clearTimeout(t);t=setTimeout(function(){show(el)},250)});el.addEventListener('focus',function(){show(el)});
['mouseleave','blur'].forEach(function(ev){el.addEventListener(ev,function(){clearTimeout(t);pop.classList.remove('on')})})});`,
},

// ───────────────────────────── 63. Link in bio
{
  slug: 'link-in-bio', title: 'Link in bio', family: 'Modern',
  note: 'From the Linktree and Bento.me guides: one narrow, phone-shaped column of big buttons on a soft moving gradient, then compact cards. It looks the same on a laptop as on a phone.',
  fonts: ['outfit'],
  css: `
:root{--tx:#1c1433;--mut:#5f5675}
body{color:var(--tx);font:16px/1.55 Outfit,system-ui,sans-serif;min-height:100vh;background:#f6e8ff}
body::before{content:"";position:fixed;inset:-20%;z-index:-1;background:radial-gradient(40% 40% at 20% 20%,#ffc6e0,transparent 70%),radial-gradient(40% 40% at 80% 30%,#bfe0ff,transparent 70%),radial-gradient(45% 45% at 50% 85%,#d6ffcf,transparent 70%),#f6e8ff;animation:drift 18s ease-in-out infinite alternate}
@keyframes drift{to{transform:translate(4%,-3%) rotate(6deg)}}
.col{max-width:460px;margin:0 auto;padding:46px 18px 120px;text-align:center}
.col .photo{width:104px;height:104px;border-radius:50%;margin:0 auto 14px;background:#fff;color:#d8c6ef;border:4px solid #fff;box-shadow:0 8px 24px rgba(28,20,51,.12)}
h1{font-size:26px;margin:0}.bio{color:var(--mut);margin:6px 0 4px}.loc{font-size:13.5px;color:var(--mut)}
.chips{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:14px 0 22px}.chips span{font-size:12.5px;font-weight:600;background:rgba(255,255,255,.7);border-radius:999px;padding:4px 10px}
.lk{display:flex;align-items:center;justify-content:center;position:relative;background:#fff;color:var(--tx);text-decoration:none;font-weight:600;padding:16px 50px;border-radius:16px;margin-bottom:12px;box-shadow:0 4px 14px rgba(28,20,51,.08);transition:transform .15s,box-shadow .15s}
.lk:hover{transform:scale(1.02);box-shadow:0 8px 22px rgba(28,20,51,.14)}
.lk.main{background:var(--tx);color:#fff}
.lk i{position:absolute;left:16px;width:26px;height:26px;border-radius:8px;display:grid;place-items:center;font-style:normal;font-size:13px;font-weight:800;color:#fff}
.lk small{position:absolute;right:16px;color:var(--mut);font-weight:500}.lk.main small{color:#c9bfe0}
.share{font:inherit;font-size:13px;font-weight:600;border:0;background:rgba(255,255,255,.7);border-radius:999px;padding:6px 12px;cursor:pointer;margin-bottom:28px}
h2{font-size:13px;text-transform:uppercase;letter-spacing:.12em;color:var(--mut);margin:34px 0 12px}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:10px;text-align:left}
.cd{background:rgba(255,255,255,.85);border-radius:16px;padding:14px;display:flex;flex-direction:column}
.cd .art{height:70px;width:auto;margin-bottom:8px;--art-hi:#c43dff}.cd b{font-size:15px}.cd p{margin:2px 0 8px;font-size:13px;color:var(--mut);flex:1}.cd a{font-size:13px;font-weight:700;color:var(--tx);margin-right:10px}
.r{display:flex;justify-content:space-between;gap:12px;text-align:left;background:rgba(255,255,255,.7);border-radius:12px;padding:10px 14px;margin-bottom:6px;font-size:14.5px}.r span{color:var(--mut);white-space:nowrap;font-size:13px}`,
  body: () => {
    const ic = { github: ['#24292f', 'GH'], linkedin: ['#0a66c2', 'in'], atcoder: ['#222', 'AC'], codeforces: ['#1f8acb', 'CF'] };
    return `<div class="col">${photo('', false)}<h1>${me.name}</h1><p class="bio">${me.short}</p><p class="loc">${me.place}</p>
<div class="chips"><span>ICPC bronze</span><span>INOI silver</span><span>Math + Physics ’28</span></div>
${mail('Contact me<small>✉</small>', 'lk main')}${a(F.live, `<i style="background:#1d7a46">CB</i>${F.name}: live tracker<small>↗</small>`, 'lk')}
${['github', 'linkedin', 'atcoder', 'codeforces'].map((k) => link(k, `<i style="background:${ic[k][0]}">${ic[k][1]}</i>${C.links[k].label}<small>↗</small>`, 'lk')).join('')}
<button class="share">Share this page</button>
<p style="color:var(--mut);font-size:14px;margin:0">${me.looking}</p>
<h2 id="projects">Projects</h2><div class="cards">${ALL.map((p) => `<div class="cd">${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p><div>${liveCode(p, '')}</div></div>`).join('')}</div>
<h2 id="cv">CV</h2>${cvRows().map(([y, t]) => `<div class="r"><div>${t}</div><span>${y}</span></div>`).join('')}
<h2 id="writing">Writing</h2>${W.map((w) => `<div class="r"><div>${w.title}</div><span>${w.date}</span></div>`).join('')}</div>`;
  },
  js: `document.querySelector('.share').addEventListener('click',function(e){var b=e.currentTarget;if(navigator.share){navigator.share({title:document.title,url:location.href}).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(location.href).then(function(){b.textContent='Link copied'})}});`,
},

// ───────────────────────────── 64. Classic landing page
{
  slug: 'classic-landing', title: 'Classic landing page', family: 'Modern',
  note: 'From Kevin Powell’s “Build and deploy your portfolio” course and the freeCodeCamp tutorials: the classic structure (intro with photo, a portfolio grid, a contact band), with “One person, six hats” in place of the usual list of services.',
  fonts: ['young-serif', 'public-sans'],
  css: `
:root{--dk:#1f2233;--ac:#ff8c42;--lt:#f5f4f0;--mut:#6b6e80}
body{background:#fff;color:var(--dk);font:16.5px/1.6 "Public Sans",system-ui,sans-serif}
header{background:var(--dk);color:#fff;position:sticky;top:0;z-index:4}
.hd{max-width:1140px;margin:0 auto;padding:16px 24px;display:flex;justify-content:space-between;align-items:center}
.logo{font:400 22px "Young Serif",serif;color:#fff;text-decoration:none}.logo span{color:var(--ac)}
.menu{display:flex;gap:26px}.menu a{color:#fff;text-decoration:none;font-weight:600;text-transform:uppercase;font-size:13.5px;letter-spacing:.08em}.menu a:hover{color:var(--ac)}
.burger{display:none;background:none;border:0;cursor:pointer;padding:8px}.burger span{display:block;width:26px;height:3px;background:#fff;margin:5px 0;border-radius:2px;transition:transform .25s,opacity .25s}
.intro{background:var(--dk);color:#fff}
.in{max-width:1140px;margin:0 auto;padding:70px 24px 0;display:grid;grid-template-columns:1fr 360px;gap:40px;align-items:end}
.in h1{font:400 clamp(40px,5vw,64px)/1.05 "Young Serif",serif;margin:0 0 10px}.in h1 strong{color:var(--ac);font-weight:400}
.in .sub{display:inline-block;background:var(--ac);color:var(--dk);font-weight:700;padding:4px 12px;margin-bottom:18px}
.in p{color:#cfd1dd;max-width:560px;margin:0 0 70px}
.in .photo{aspect-ratio:4/5;background:#30344d;color:#4d5272;box-shadow:12px -12px 0 var(--ac)}
.svc{background:var(--lt);padding:80px 24px}
.sw{max-width:1140px;margin:0 auto}
h2{font:400 38px "Young Serif",serif;text-align:center;margin:0 0 6px}h2::after{content:"";display:block;width:60px;height:4px;background:var(--ac);margin:14px auto 0}
.lede{text-align:center;color:var(--mut);margin:0 0 40px}
.three{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.three div{background:#fff;padding:26px 24px;border-bottom:4px solid var(--ac)}.three h3{font:400 22px "Young Serif",serif;margin:12px 0 8px}.three p{margin:0;color:var(--mut)}
.three svg{width:44px;height:44px}
.btn{display:inline-block;background:var(--ac);color:var(--dk);text-decoration:none;font-weight:800;text-transform:uppercase;letter-spacing:.06em;padding:14px 26px;font-size:14px}.btn:hover{background:#fff}
.port{padding:80px 24px}
.pg{display:grid;grid-template-columns:1fr 1fr;gap:0;max-width:1140px;margin:0 auto}
.pi{position:relative;aspect-ratio:16/10;background:var(--c);display:grid;place-items:center;overflow:hidden}
.pi .art{max-height:70%;width:auto;--art-hi:#ff8c42}
.pi .ov{position:absolute;inset:0;background:rgba(31,34,51,.92);color:#fff;padding:30px;display:flex;flex-direction:column;justify-content:center;opacity:0;transition:opacity .3s}
.pi:hover .ov,.pi:focus-within .ov{opacity:1}.ov b{font:400 26px "Young Serif",serif}.ov p{color:#cfd1dd;margin:6px 0 12px}.ov a{color:var(--ac);font-weight:700;margin-right:14px}
.cv{background:var(--lt);padding:80px 24px}.cv .sw{max-width:820px}
.r{display:flex;justify-content:space-between;gap:20px;padding:14px 0;border-bottom:1px solid #dddbd3}.r span{color:var(--mut);white-space:nowrap}
.wr{padding:80px 24px}.wr .sw{max-width:820px}
.band{background:var(--ac);text-align:center;padding:60px 24px}.band h2{color:var(--dk)}.band h2::after{background:var(--dk)}.band p{margin:0 0 24px;font-size:18px}.band .btn{background:var(--dk);color:#fff}.band .btn:hover{background:#fff;color:var(--dk)}
footer{background:var(--dk);color:#fff;text-align:center;padding:30px 24px 90px}footer a{color:#fff;margin:0 10px}
@media (max-width:800px){.burger{display:block}.menu{position:fixed;inset:64px 0 auto 0;background:var(--dk);flex-direction:column;align-items:center;padding:20px 0 30px;gap:20px;transform:translateY(-130%);transition:transform .3s}
 .open .menu{transform:none}.open .burger span:nth-child(1){transform:translateY(8px) rotate(45deg)}.open .burger span:nth-child(2){opacity:0}.open .burger span:nth-child(3){transform:translateY(-8px) rotate(-45deg)}
 .in{grid-template-columns:1fr;padding-top:40px}.in p{margin-bottom:30px}.in .photo{max-width:280px}.three,.pg{grid-template-columns:1fr}.pi .ov{position:static;opacity:1;background:var(--dk)}.pi{aspect-ratio:auto;padding-top:24px}.pi .art{max-height:140px;margin-bottom:20px}.r{flex-direction:column;gap:0}}`,
  body: () => {
    const ic = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="#ff8c42" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    return `<header><div class="hd"><a class="logo" href="#top">saayan<span>.</span></a><button class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
<nav class="menu">${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}${mail('Contact')}</nav></div></header>
<section class="intro" id="top"><div class="in"><div><h1>Hi, I am <strong>${me.name}</strong></h1><span class="sub">Math, physics and software</span><p>${me.long}</p></div>${photo('', true)}</div></section>
<section class="svc"><div class="sw"><h2>One person, six hats</h2><p class="lede">${me.looking}</p><div class="three">
${[['<path d="M14 7l3-3 3 3-3 3M4 20l9-9M13 7l4 4"/>', 'Builder', 'Cue Ball, a tournament tracker a pool league uses every week, plus browser games.'],
  ['<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/>', 'Competitor', 'ICPC regional bronze, INOI silver and 5th place at MetaCTF.'],
  ['<path d="M3 8l9-4 9 4-9 4zM7 10v5c3 2 7 2 10 0v-5"/>', 'Teacher', 'Math tutoring and physics problem solving at Carleton.'],
  ['<path d="M4 5h16v14H4zM4 9h16M9 13h6"/>', 'Organizer', 'Team meetings, weekly practice contests and problem sets for ICPC.'],
  ['<path d="M5 4h10a4 4 0 0 1 4 4v12H9a4 4 0 0 1-4-4z"/>', 'Student', 'Math and physics, with Highest Honors for a semester in Budapest.'],
  ['<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 6l-2 12"/>', 'Developer', 'Web apps for the college’s psychology experiments.']].map(([d, t, x]) => `<div>${ic(d)}<h3>${t}</h3><p>${x}</p></div>`).join('')}</div>
<p style="text-align:center;margin-top:40px">${a('#projects', 'My work', 'btn')}</p></div></section>
<section class="port" id="projects"><h2>My work</h2><p class="lede">Hover a project for details</p><div class="pg">${ALL.map((p, i) => `<div class="pi" style="--c:${['#e9e6ff', '#ffe7d6', '#dff3ea', '#e4eefb'][i]}">${artFor(p.key)}<div class="ov"><b>${p.name}</b><p>${p.line}</p><div>${liveCode(p, '')}</div></div></div>`).join('')}</div></section>
<section class="cv" id="cv"><div class="sw"><h2>Experience</h2><p class="lede">Awards, jobs and school</p>${cvRows().map(([y, t]) => `<div class="r"><div>${t}</div><span>${y}</span></div>`).join('')}</div></section>
<section class="wr" id="writing"><div class="sw"><h2>Writing</h2><p class="lede">${C.writingNote}</p>${W.map((w) => `<div class="r"><div>${w.title}</div><span>${w.date}</span></div>`).join('')}</div></section>
<section class="band"><h2>Let’s work together</h2><p>Have an internship in mind? I’d love to hear about it.</p>${mail('Contact me', 'btn')}</section>
<footer>${socials()}</footer>`;
  },
  js: `var h=document.querySelector('header'),b=document.querySelector('.burger');b.addEventListener('click',function(){var o=h.classList.toggle('open');b.setAttribute('aria-expanded',o)});
document.querySelectorAll('.menu a').forEach(function(x){x.addEventListener('click',function(){h.classList.remove('open');b.setAttribute('aria-expanded','false')})});`,
},
];
