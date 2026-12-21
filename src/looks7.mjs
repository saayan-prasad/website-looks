import { C, a, link, mail, socials, esc, bracket, othello, mines, code, artFor, ball, photo } from './kit.mjs';
const { me, featured: F, projects: P, awards: A, experience: X, education: E, skills: S, writing: W } = C;
const liveCode = (p, sep = ' · ') => [p.live && a(p.live, 'Live'), p.code && a(p.code, 'Code')].filter(Boolean).join(sep);
const cvRows = () => [...A.map((x) => [x.year, `${x.what}, ${x.detail}`]), ...X.map((x) => [x.when, `${x.role}, ${x.org}`]), ...E.map((x) => [x.when, x.what])];

export default [
// ───────────────────────────── 37. Desktop
{
  slug: 'desktop', title: 'Desktop', family: 'Interactive',
  note: 'A friendly computer desktop: icons open windows you can drag around and close. On a phone the windows simply stack.',
  fonts: ['red-hat-display'],
  css: `
:root{--desk:#c9d8e4;--win:#fff;--ink:#1d2430;--mut:#667085;--acc:#3b6fd8}
html,body{height:100%}
body{background:linear-gradient(160deg,#dbe7f0,#c4d3e3 50%,#d9d0e6);color:var(--ink);font:16px/1.55 "Red Hat Display",system-ui,sans-serif;overflow:hidden}
.bar{position:fixed;top:0;left:0;right:0;height:34px;display:flex;align-items:center;gap:20px;padding:0 16px;background:rgba(255,255,255,.6);backdrop-filter:blur(10px);font-weight:600;font-size:14px;z-index:900}
.bar span:last-child{margin-left:auto;font-weight:500;color:var(--mut)}
.icons{position:fixed;top:56px;left:18px;display:grid;gap:12px;z-index:1}
.ic{width:92px;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;font-size:13px;font-weight:600;color:var(--ink);text-decoration:none;padding:8px 4px;border-radius:10px;cursor:pointer;background:none;border:0;font-family:inherit}
.ic:hover,.ic:focus-visible{background:rgba(255,255,255,.5)}
.ic i{width:52px;height:44px;border-radius:10px;display:grid;place-items:center;font-style:normal;font-size:22px;box-shadow:0 3px 8px rgba(0,0,0,.12)}
.win{position:absolute;width:min(560px,calc(100vw - 150px));background:var(--win);border-radius:14px;box-shadow:0 1px 0 rgba(255,255,255,.8) inset,0 20px 50px rgba(30,40,70,.25);display:none;flex-direction:column;max-height:calc(100vh - 110px);z-index:10}
.win.open{display:flex}
.tb{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid #edf0f4;cursor:grab;user-select:none;touch-action:none}.tb:active{cursor:grabbing}
.tb button{width:13px;height:13px;border-radius:50%;border:0;padding:0;cursor:pointer;background:#f26a5d}.tb button+i{width:13px;height:13px;border-radius:50%;background:#f5c04f}.tb i+i{background:#5ec66a}
.tb b{margin:0 auto;font-size:13px;color:var(--mut);font-weight:600;padding-right:40px}
.wb{padding:20px 22px;overflow:auto}
.wb h1{font-size:30px;margin:0 0 6px;letter-spacing:-.02em}.wb h2{font-size:22px;margin:0 0 6px}
.ab{display:grid;grid-template-columns:96px 1fr;gap:18px;align-items:center;margin-bottom:12px}.ab .photo{width:96px;height:96px;border-radius:22px;background:#e8eef6;color:#b8c5d8}.ab .photo span{display:none}
.wb p{margin:0 0 10px}.wb a{color:var(--acc);font-weight:600}
.btn{display:inline-block;background:var(--acc);color:#fff!important;text-decoration:none;padding:9px 16px;border-radius:9px}
.wb .art{margin:8px 0 12px;--art-line:#9db3dc;--art-box:#fff;--art-text:#1d2430;--art-hi:#3b6fd8}
.fl{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:10px}.fl div{background:#f6f8fb;border-radius:10px;padding:12px}.fl .art{width:40px;margin:0 0 6px}.fl b{display:block;font-size:14.5px}.fl p{font-size:13.5px;margin:2px 0 6px;color:var(--mut)}
.r{display:flex;justify-content:space-between;gap:14px;padding:8px 0;border-bottom:1px solid #edf0f4;font-size:15px}.r span{color:var(--mut);white-space:nowrap}
@media (max-width:760px){html,body{height:auto}body{overflow:auto}.icons{position:static;display:flex;flex-wrap:wrap;padding:50px 10px 0}.win{position:static!important;display:flex;width:auto;margin:14px;max-height:none}.tb{cursor:default}.fl{grid-template-columns:1fr}}`,
  body: () => {
    const icon = (id, emoji, bg, label) => `<button class="ic" data-w="${id}"><i style="background:${bg}">${emoji}</i>${label}</button>`;
    const win = (id, title, x, y, body) => `<section class="win" id="${id}" style="left:${x}px;top:${y}px"><div class="tb"><button aria-label="Close ${title}"></button><i></i><i></i><b>${title}</b></div><div class="wb">${body}</div></section>`;
    return `<div class="bar"><span>${me.name}</span><span>${C.nav.map((n) => `<a href="${n.href}" style="color:inherit;text-decoration:none;margin-right:16px">${n.label}</a>`).join('')}</span><span>Northfield, MN</span></div>
<nav class="icons" aria-label="Open a window">${icon('about', '👋', '#ffe7a8', 'About me')}${icon('projects', '📁', '#a9c8ff', 'Projects')}${icon('cv', '📄', '#fff', 'CV')}${icon('writing', '✏️', '#ffd0dd', 'Writing')}${a(C.email.href, '<i style="background:#bfeccc">✉️</i>Contact', 'ic')}</nav>
${win('about', 'About me', 170, 70, `<div class="ab">${photo()}<div><h1>${me.name}</h1><p style="color:var(--mut);margin:0">${me.school} · class of 2028</p></div></div><p>${me.long}</p><p>${me.looking}</p>${mail('Contact me', 'btn')} <span style="margin-left:10px">${socials('', ' · ')}</span>`)}
${win('projects', 'Projects', 420, 130, `<h2>${F.name}</h2><p>${F.line}</p>${bracket()}<p>${F.why}</p><p>${liveCode(F)}</p><div class="fl">${P.map((p) => `<div>${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p>${liveCode(p)}</div>`).join('')}</div>`)}
${win('cv', 'CV.txt', 260, 210, cvRows().map(([y, t]) => `<div class="r"><b style="font-weight:500">${t}</b><span>${y}</span></div>`).join(''))}
${win('writing', 'Writing', 520, 260, W.map((w) => `<div class="r"><b style="font-weight:500">${w.title}</b><span>${w.date}</span></div>`).join(''))}`;
  },
  js: `var z=20,W=[...document.querySelectorAll('.win')];function front(w){w.style.zIndex=++z}
function open(id){var w=document.getElementById(id);if(!w||!w.classList.contains('win'))return;w.classList.add('open');front(w)}
document.querySelectorAll('.ic[data-w]').forEach(function(b){b.onclick=function(){open(b.dataset.w)}});
W.forEach(function(w){w.addEventListener('pointerdown',function(){front(w)});w.querySelector('.tb button').onclick=function(e){e.stopPropagation();w.classList.remove('open')};
var tb=w.querySelector('.tb'),sx,sy,ox,oy,drag=false;tb.addEventListener('pointerdown',function(e){if(innerWidth<=760||e.target.tagName==='BUTTON')return;drag=true;sx=e.clientX;sy=e.clientY;ox=w.offsetLeft;oy=w.offsetTop;tb.setPointerCapture(e.pointerId)});
tb.addEventListener('pointermove',function(e){if(!drag)return;w.style.left=Math.max(-200,Math.min(innerWidth-120,ox+e.clientX-sx))+'px';w.style.top=Math.max(34,Math.min(innerHeight-60,oy+e.clientY-sy))+'px'});
tb.addEventListener('pointerup',function(){drag=false})});
open('about');function fromHash(){if(location.hash)open(location.hash.slice(1))}addEventListener('hashchange',fromHash);fromHash();
document.querySelectorAll('a[href^="#"]').forEach(function(l){l.addEventListener('click',function(e){var id=l.getAttribute('href').slice(1),w=document.getElementById(id);if(w&&w.classList.contains('win')&&innerWidth>760){e.preventDefault();open(id)}})});`,
},

// ───────────────────────────── 38. Code editor
{
  slug: 'code-editor', title: 'Code editor', family: 'Technical',
  note: 'A light code editor: a file tree on the left, tabs, line numbers and syntax colors. Each file is one section.',
  fonts: ['jetbrains-mono', 'ibm-plex-sans'],
  css: `
:root{--bg:#fafafa;--side:#f0f0f1;--ln:#e1e1e4;--tx:#383a42;--mut:#a0a1a7;--kw:#a626a4;--str:#50a14f;--fn:#4078f2;--num:#986801;--com:#a0a1a7;--prop:#e45649}
body{background:#d7dbe2;color:var(--tx);font:14.5px/1.7 "JetBrains Mono",ui-monospace,monospace;padding:28px 18px 100px}
.ed{max-width:1180px;margin:0 auto;background:var(--bg);border-radius:12px;overflow:hidden;box-shadow:0 30px 70px rgba(30,40,60,.25);display:grid;grid-template-columns:240px 1fr;grid-template-rows:38px 1fr 26px;min-height:640px}
.tt{grid-column:1/3;display:flex;align-items:center;gap:8px;padding:0 14px;background:#e9e9eb;border-bottom:1px solid var(--ln);font:500 13px/1 "IBM Plex Sans",sans-serif;color:#666}
.tt i{width:12px;height:12px;border-radius:50%;display:block}.tt span{margin:0 auto}
.side{background:var(--side);border-right:1px solid var(--ln);padding:10px 0;font-size:13.5px}
.side .h{font:600 11px/1 "IBM Plex Sans";letter-spacing:.1em;text-transform:uppercase;color:#888;padding:8px 16px}
.side a{display:block;color:var(--tx);text-decoration:none;padding:4px 16px 4px calc(16px + var(--d,0) * 14px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.side a:hover{background:#e4e4e7}.side a.on{background:#dcE4f8;color:#1e3a8a}
.side .dir{color:#666;padding:4px 16px}
.side .me{display:flex;gap:10px;align-items:center;padding:14px 16px;border-top:1px solid var(--ln);margin-top:14px}.side .photo{width:44px;height:44px;border-radius:8px;background:#e1e3e8;color:#b6bcc8}.side .photo span{display:none}
.main{display:flex;flex-direction:column;min-width:0}
.tabs{display:flex;background:#f0f0f1;border-bottom:1px solid var(--ln);overflow-x:auto}.tabs a{padding:9px 16px;color:#777;text-decoration:none;border-right:1px solid var(--ln);font-size:13px;white-space:nowrap}.tabs a.on{background:var(--bg);color:var(--tx);box-shadow:inset 0 2px 0 var(--fn)}
.file{display:none;padding:16px 0 30px}.file.on{display:block}html.nojs .file{display:block}
.ln{display:grid;grid-template-columns:52px 1fr;min-height:1.7em}.ln::before{content:attr(data-n);text-align:right;padding-right:18px;color:#c2c3c8;user-select:none}
.ln span.c{white-space:pre-wrap;word-break:break-word}
.k{color:var(--kw)}.s{color:var(--str)}.f{color:var(--fn)}.n{color:var(--num)}.m{color:var(--com);font-style:italic}.p{color:var(--prop)}
.c a{color:var(--str);text-decoration:underline;text-decoration-color:rgba(80,161,79,.4)}
.h1{color:var(--fn);font-weight:700}
.prev{margin:6px 0 6px 52px;max-width:360px;border:1px solid var(--ln);border-radius:8px;padding:12px;background:#fff;--art-line:#9aa5bd;--art-box:#fff;--art-text:#383a42;--art-hi:#4078f2}
.btn{display:inline-block;background:var(--fn);color:#fff!important;text-decoration:none!important;padding:2px 10px;border-radius:4px}
.st{grid-column:1/3;background:var(--fn);color:#fff;display:flex;gap:18px;align-items:center;padding:0 12px;font-size:12px}.st span:last-child{margin-left:auto}
@media (max-width:820px){body{padding:0}.ed{grid-template-columns:1fr;border-radius:0}.side{display:none}.tt,.st{grid-column:1}}`,
  htmlClass: 'nojs',
  body: () => {
    const lines = (arr) => arr.map((l, i) => l === '§art' ? `<div class="prev">${bracket()}</div>` : `<div class="ln" data-n="${i + 1}"><span class="c">${l}</span></div>`).join('');
    const str = (s) => `<span class="s">"${s}"</span>`;
    const files = [
      ['readme', 'README.md', 0, [`<span class="h1"># ${me.name}</span>`, '', me.short, '', `<span class="m">&gt; ${me.looking}</span>`, '', `- ${me.school}, class of 2028`, `- ${E[1].what}`, '', `<span class="h1">## Contact</span>`, '', `${mail('Contact me', 'btn')}  ${socials('', ' · ')}`]],
      ['projects', 'projects.ts', 0, [`<span class="k">export const</span> <span class="f">projects</span> = [`, `  {`, `    <span class="p">name</span>: ${str(F.name)},`, `    <span class="p">what</span>: ${str(F.line)},`, `    <span class="p">why</span>: ${str(F.why)},`, `    <span class="p">stack</span>: [${F.tags.map(str).join(', ')}],`, `    <span class="p">links</span>: [${liveCode(F, ', ')}],`, '§art', `  },`, ...P.flatMap((p) => [`  { <span class="p">name</span>: ${str(p.name)}, <span class="p">what</span>: ${str(p.line)},`, `    <span class="p">links</span>: [${liveCode(p, ', ')}] },`]), `];`]],
      ['cv', 'cv.json', 0, ['{', `  <span class="p">"education"</span>: [`, ...E.map((x, i) => `    { <span class="p">"what"</span>: ${str(x.what)}, <span class="p">"when"</span>: ${str(x.when)} }${i < E.length - 1 ? ',' : ''}`), '  ],', `  <span class="p">"awards"</span>: [`, ...A.map((x, i) => `    { <span class="p">"what"</span>: ${str(x.what)}, <span class="p">"year"</span>: <span class="n">${x.year}</span> }${i < A.length - 1 ? ',' : ''}`), '  ],', `  <span class="p">"experience"</span>: [`, ...X.map((x, i) => `    { <span class="p">"role"</span>: ${str(x.role)}, <span class="p">"at"</span>: ${str(x.org)}, <span class="p">"when"</span>: ${str(x.when)} }${i < X.length - 1 ? ',' : ''}`), '  ]', '}']],
      ['writing', 'writing.md', 0, [`<span class="h1"># Writing</span>`, '', `<span class="m">&lt;!-- ${C.writingNote} --&gt;</span>`, '', ...W.map((w) => `- ${w.title}  <span class="m">(${w.date})</span>`)]],
    ];
    return `<div class="ed"><div class="tt"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span>saayan-prasad — README.md</span></div>
<aside class="side"><div class="h">Explorer</div><div class="dir">▾ saayan-prasad</div>${files.map(([id, name, d]) => `<a href="#${id}" style="--d:${1 + d}">${name.split('/').pop()}</a>`).join('')}
<div class="me">${photo()}<div style="font:12.5px/1.4 'IBM Plex Sans'">${me.name}<br><span style="color:#888">${C.links.github.handle}</span></div></div></aside>
<div class="main"><nav class="tabs">${files.map(([id, name]) => `<a href="#${id}">${name.split('/').pop()}</a>`).join('')}</nav>
${files.map(([id, , , l]) => `<section class="file" id="${id}">${lines(l)}</section>`).join('')}</div>
<div class="st"><span>⎇ main</span><span>✓ 0 problems</span><span>UTF-8 · Spaces: 2</span></div></div>`;
  },
  js: `document.documentElement.classList.remove('nojs');var F=[...document.querySelectorAll('.file')],L=[...document.querySelectorAll('.side a,.tabs a')],tt=document.querySelector('.tt span');
function show(){var id=location.hash.slice(1);if(!F.some(function(f){return f.id===id}))id='readme';F.forEach(function(f){f.classList.toggle('on',f.id===id)});
L.forEach(function(l){l.classList.toggle('on',l.getAttribute('href')==='#'+id)});var on=document.querySelector('.tabs a.on');tt.textContent='saayan-prasad — '+(on?on.textContent:'')}
addEventListener('hashchange',function(){show();scrollTo(0,0)});show();`,
},

// ───────────────────────────── 39. Receipt
{
  slug: 'receipt', title: 'Receipt', family: 'Themed',
  note: 'A shop receipt itemizing projects, awards and experience, with a barcode at the bottom. One long receipt on a phone, two side by side on a computer. Short, funny, memorable.',
  fonts: ['courier-prime'],
  css: `
body{background:#3a3f45;color:#222;font:16px/1.45 "Courier Prime",monospace;padding:40px 14px 120px}
.rc{max-width:440px;margin:0 auto;background:#fbfaf6;padding:34px 30px 40px;position:relative;box-shadow:0 18px 40px rgba(0,0,0,.4);
 -webkit-mask:linear-gradient(#000,#000) top/100% calc(100% - 12px) no-repeat,conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) bottom/16px 12px repeat-x;
 mask:linear-gradient(#000,#000) top/100% calc(100% - 12px) no-repeat,conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) bottom/16px 12px repeat-x}
.cont{display:none}
@media (min-width:980px){body{padding-top:30px}.desk{display:flex;justify-content:center;align-items:flex-start;gap:34px}.desk .rc{flex:0 0 460px;max-width:none;margin:0}.rc.b{transform:translateY(26px)}.cont{display:block}}
@media (max-width:979px){.rc.a{padding-bottom:0;box-shadow:none;-webkit-mask:none;mask:none}.rc.b{padding-top:0}}
.c{text-align:center}.big{font-size:26px;font-weight:700;letter-spacing:.06em}
hr{border:0;border-top:2px dashed #999;margin:16px 0}
.r{display:flex;gap:8px}.r .d{flex:1;overflow:hidden;white-space:nowrap}.r .d::after{content:" ................................................................................"}.r .v{white-space:nowrap}
.sm{font-size:13.5px;color:#555;margin:0 0 10px 18px}
.h{font-weight:700;letter-spacing:.12em;margin:18px 0 6px}
a{color:#222}
.photo{width:110px;height:110px;margin:12px auto;border-radius:50%;background:#eceae2;color:#bdb9ad;filter:grayscale(1)}.photo span{display:none}
.tot{font-size:20px;font-weight:700}
.bc{display:flex;justify-content:center;gap:2px;height:56px;margin:18px 0 6px}.bc i{display:block;background:#222}
.btn{display:block;text-align:center;margin:18px 0 4px;background:#222;color:#fbfaf6;text-decoration:none;font-weight:700;padding:12px;letter-spacing:.08em}.btn:hover{background:#7a1f1f}
.nav{max-width:440px;margin:0 auto 16px;display:flex;justify-content:center;gap:20px}.nav a{color:#d9dbde}
.art{width:180px;margin:6px auto;filter:grayscale(1) contrast(1.2);--art-line:#222;--art-box:#fbfaf6;--art-text:#222;--art-hi:#222}`,
  body: () => {
    const bars = [...'3112213113212111321122131123'].map((w, i) => `<i style="width:${w}px;${i % 2 ? 'background:none' : ''}"></i>`).join('');
    const row = (d, v) => `<div class="r"><span class="d">${d}</span><span class="v">${v}</span></div>`;
    return `<nav class="nav">${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}${mail('Contact')}</nav><div class="desk"><div class="rc a">
<div class="c big">SAAYAN PRASAD</div><div class="c">MATH + PHYSICS · CARLETON COLLEGE<br>NORTHFIELD, MN · CLASS OF 2028</div>${photo()}
<div class="c">${me.short.toUpperCase()}</div><hr>
<div class="h" id="projects">PROJECTS</div>${row('1 x CUE BALL', 'LIVE')}<div class="sm">${F.line} ${liveCode(F)}</div>${bracket()}
${P.map((p) => `${row('1 x ' + p.name.toUpperCase(), p.year === 'ongoing' ? 'ONGOING' : p.year)}<div class="sm">${p.line} ${liveCode(p)}</div>`).join('')}</div><div class="rc b"><div class="cont c"><b>SAAYAN PRASAD</b><br>RECEIPT 2 OF 2<hr></div>
<div class="h" id="cv">AWARDS</div>${A.map((x) => row(x.short.toUpperCase(), x.year)).join('')}
<div class="h">EXPERIENCE</div>${X.map((x) => row(x.role.toUpperCase(), x.when)).join('')}
<div class="h">EDUCATION</div>${row('CARLETON COLLEGE B.A.', '2028')}${row('BUDAPEST SEMESTERS, HONORS', '2026')}
<div class="h" id="writing">WRITING (COMING SOON)</div>${W.map((w) => `<div class="sm" style="margin-left:0">- ${w.title}</div>`).join('')}<hr>
${row('SUBTOTAL', '4 PROJECTS')}${row('MEDALS', '2')}<div class="r tot"><span class="d">TOTAL</span><span class="v">1 INTERN</span></div><hr>
<div class="c">STATUS: AVAILABLE SUMMER 2027</div>${mail('CONTACT ME', 'btn')}<div class="c" style="font-size:14px">${socials('', ' · ')}</div>
<div class="bc">${bars}</div><div class="c" style="font-size:13px">THANK YOU FOR VISITING<br>PLEASE COME AGAIN</div></div></div>`;
  },
},

// ───────────────────────────── 40. Scroll story
{
  slug: 'scroll-story', title: 'Scroll story', family: 'Story',
  note: 'Tells the Cue Ball story as you scroll: the bracket stays put and changes step by step. Then the rest, kept short.',
  fonts: ['literata', 'dm-sans'],
  css: `
:root{--ink:#1a1d24;--mut:#626a78;--acc:#d9480f;--bg:#fffdf9}
body{background:var(--bg);color:var(--ink);font:18px/1.7 Literata,Georgia,serif}
.top{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:22px 30px;font:600 15px/1 "DM Sans",sans-serif}.top nav{display:flex;gap:20px}.top a{color:var(--ink);text-decoration:none}
.open{max-width:820px;margin:12vh auto 10vh;padding:0 24px;text-align:center}
.open .photo{width:96px;height:96px;border-radius:50%;margin:0 auto 22px;background:#f1ebe2;color:#cdbfae}.open .photo span{display:none}
.open h1{font:400 clamp(40px,5.6vw,66px)/1.08 Literata,serif;letter-spacing:-.02em;margin:0 0 18px}.open p{color:var(--mut);margin:0 auto 10px;max-width:600px}
.btn{display:inline-block;margin-top:14px;background:var(--ink);color:#fff;text-decoration:none;font:600 15px/1 "DM Sans";padding:13px 22px;border-radius:99px}.btn:hover{background:var(--acc)}
.down{display:block;margin-top:40px;font:600 13px/1 "DM Sans";letter-spacing:.14em;text-transform:uppercase;color:var(--mut)}
.story{display:grid;grid-template-columns:1fr 1fr;gap:6vw;max-width:1180px;margin:0 auto;padding:0 30px}
.stage{position:sticky;top:12vh;height:76vh;display:grid;place-items:center}
.fig{width:100%;max-width:520px;position:relative}.fig svg{width:100%;height:auto;display:block}
.fig .st{position:absolute;inset:0;opacity:0;transition:opacity .5s}.fig .st.on{opacity:1}.fig .base{position:relative}
.fig figcaption{font:600 13px/1.4 "DM Sans";color:var(--mut);text-align:center;margin-top:12px;letter-spacing:.04em}
.steps{padding:16vh 0 30vh}.step{min-height:70vh;display:flex;flex-direction:column;justify-content:center;opacity:.3;transition:opacity .4s}.step.on{opacity:1}
.step small{font:700 12px/1 "DM Sans";letter-spacing:.16em;text-transform:uppercase;color:var(--acc)}.step h2{font:400 34px/1.15 Literata;margin:8px 0 12px}.step p{margin:0 0 10px;color:#3c414c}
.step a{color:var(--acc)}
.rest{max-width:900px;margin:0 auto;padding:0 24px 120px}
.rest h2{font:400 34px/1.1 Literata;margin:80px 0 18px}
.gr{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.gr .art{width:54px;margin-bottom:10px}.gr b{font:600 18px/1.2 "DM Sans"}.gr p{margin:4px 0 8px;font-size:16px;color:var(--mut)}.gr a,.rest a{color:var(--acc)}
.r{display:flex;justify-content:space-between;gap:20px;padding:12px 0;border-bottom:1px solid #ece6dc;font-size:17px}.r span{color:var(--mut);white-space:nowrap;font:14px/1.7 "DM Sans"}
@media (max-width:860px){.story{grid-template-columns:1fr}.stage{top:0;height:auto;padding:16px 0;background:var(--bg);z-index:2}.fig{max-width:360px}.steps{padding:4vh 0 10vh}.step{min-height:56vh}.gr{grid-template-columns:1fr}.r{flex-direction:column;gap:0}}`,
  body: () => {
    // One bracket drawn four times with different highlights: each step fades to the next.
    const box = (x, y, t, o = {}) => `<rect x="${x}" y="${y}" width="96" height="28" rx="6" fill="${o.fill || '#fff'}" stroke="${o.stroke || '#c9c2b6'}" stroke-width="${o.sw || 1.5}" ${o.dash ? 'stroke-dasharray="4 3"' : ''}/><text x="${x + 12}" y="${y + 19}" font-size="13" font-family="DM Sans,sans-serif" fill="${o.tc || '#1a1d24'}" font-weight="${o.b ? 700 : 400}">${t}</text>`;
    const lines = '<g fill="none" stroke="#c9c2b6" stroke-width="1.5"><path d="M108 34H130V62H150M108 90H130V62"/><path d="M108 146H130V174H150M108 202H130V174"/><path d="M246 62H268V118H290M246 174H268V118"/></g>';
    const hi = { fill: '#d9480f', stroke: '#d9480f', tc: '#fff', b: 1 };
    const s1 = `${lines}${box(12, 20, 'Ann', hi)}${box(12, 76, 'Bob')}${box(12, 132, 'Cat')}${box(12, 188, 'Dan')}${box(150, 48, 'Ann', { stroke: '#d9480f', sw: 2.5 })}${box(150, 160, '')}${box(290, 104, '')}`;
    const s2 = `${lines}${box(12, 20, 'Ann')}${box(12, 76, 'Bob')}${box(12, 132, 'Cat')}${box(12, 188, 'Dan')}${box(150, 48, 'Ann')}${box(150, 160, '')}${box(290, 104, '')}${box(12, 236, 'Eve waits', { stroke: '#d9480f', dash: 1, sw: 2 })}`;
    const s3 = `${lines}${box(12, 20, 'Ann')}${box(12, 76, 'Bob')}${box(12, 132, 'Cat')}${box(12, 188, 'Fay (late)', { stroke: '#d9480f', sw: 2.5, b: 1 })}${box(150, 48, 'Ann', { fill: '#f3efe8' })}${box(150, 160, '')}${box(290, 104, '')}`;
    const s4 = `${lines}${box(12, 20, 'Ann')}${box(12, 76, 'Bob')}${box(12, 132, 'Cat')}${box(12, 188, 'Dan')}${box(150, 48, 'Ann')}${box(150, 160, 'Dan', { stroke: '#d9480f', dash: 1, sw: 2 })}${box(290, 104, '')}<text x="252" y="196" font-size="13" font-family="DM Sans" fill="#d9480f" font-weight="700">↶ undo</text>`;
    const svg = (inner, cls) => `<svg class="${cls}" viewBox="0 0 400 280" aria-hidden="true">${inner}</svg>`;
    const steps = [
      ['The problem', 'My pool league needed a better tracker', `${F.why}`],
      ['Step 1', 'Tap the winner, every phone updates', 'The organizer taps a name and confirms. The result moves through the bracket, and everyone watching on their phone sees it live.'],
      ['Step 2', 'Odd numbers, no byes', 'Each round pairs as many players as it can. With an odd number, one player waits and plays first next round, so nobody waits twice in a row.'],
      ['Step 3', 'Late arrivals', 'Someone turns up after the start? They join the unplayed part of the bracket. Games already played never change.'],
      ['Step 4', 'Undo, safely', `Any result can be undone, as long as no later result depends on it. ${liveCode(F)}`],
    ];
    return `<div class="top"><span>${me.name}</span><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}${mail('Contact')}</nav></div>
<section class="open">${photo()}<h1>I build software people actually use. Here’s one story.</h1><p>${me.short}</p><p>${me.looking}</p>${mail('Contact me', 'btn')}<a class="down" href="#projects">Scroll for the story ↓</a></section>
<section class="story" id="projects"><div class="stage"><figure class="fig">${svg(s1, 'base st on')}${svg(s2, 'st')}${svg(s3, 'st')}${svg(s4, 'st')}<figcaption>${F.name} · a bracket with made-up names</figcaption></figure></div>
<div class="steps">${steps.map(([k, h, p], i) => `<div class="step" data-s="${Math.max(0, i - 1)}"><small>${k}</small><h2>${h}</h2><p>${p}</p></div>`).join('')}</div></section>
<section class="rest"><h2>Other things I made</h2><div class="gr">${P.map((p) => `<div>${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p>${liveCode(p)}</div>`).join('')}</div>
<h2 id="cv">The rest of the story</h2>${cvRows().map(([y, t]) => `<div class="r"><span style="font:inherit;color:inherit;white-space:normal">${t}</span><span>${y}</span></div>`).join('')}
<h2 id="writing">Writing</h2>${W.map((w) => `<div class="r"><span style="font:inherit;color:inherit;white-space:normal">${w.title}</span><span>${w.date}</span></div>`).join('')}
<p style="margin-top:40px;display:flex;gap:20px;flex-wrap:wrap;font-family:'DM Sans'">${socials()}</p></section>`;
  },
  js: `var S=[...document.querySelectorAll('.step')],G=[...document.querySelectorAll('.fig svg')];
var o=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;S.forEach(function(s){s.classList.toggle('on',s===e.target)});var k=+e.target.dataset.s;G.forEach(function(g,i){g.classList.toggle('on',i===k)})})},{rootMargin:'-45% 0px -45% 0px'});
S.forEach(function(s){o.observe(s)});`,
},

// ───────────────────────────── 41. Quiet Japanese
{
  slug: 'quiet-japanese', title: 'Quiet (Japanese style)', family: 'Minimal',
  note: 'Japanese editorial minimalism: generous space, hairlines, vertical section labels and a small red seal.',
  fonts: ['shippori-mincho', 'zen-kaku-gothic-new'],
  css: `
:root{--paper:#f7f4ee;--ink:#1f1d1a;--mut:#8a857c;--red:#c23a2b}
body{background:var(--paper);color:var(--ink);font:16px/2 "Zen Kaku Gothic New",sans-serif}
.w{max-width:1040px;margin:0 auto;padding:40px 30px 120px}
.top{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;font-size:13px;letter-spacing:.18em}.top nav{display:flex;gap:28px}.top a{color:var(--ink);text-decoration:none}.top a:hover{color:var(--red)}
.hero{display:grid;grid-template-columns:1fr 240px;gap:70px;align-items:end;margin:22vh 0 18vh}
.hero h1{font:400 clamp(40px,5.6vw,68px)/1.25 "Shippori Mincho",serif;letter-spacing:.06em;margin:0 0 26px}
.hero p{margin:0 0 6px;color:#4d4a44;max-width:520px}
.seal{display:inline-grid;place-items:center;width:52px;height:52px;border:2px solid var(--red);color:var(--red);font:600 18px/1 "Shippori Mincho";border-radius:6px;transform:rotate(-4deg);margin-top:26px}
.hero .photo{aspect-ratio:3/4;background:#ece7dd;color:#cbc4b5}
.ct{display:inline-block;margin-top:26px;margin-left:18px;color:var(--ink);text-decoration:none;border-bottom:1px solid var(--ink);letter-spacing:.14em;font-size:14px;vertical-align:bottom}.ct:hover{color:var(--red);border-color:var(--red)}
.sec{display:grid;grid-template-columns:60px 1fr;gap:50px;border-top:1px solid #d6d0c4;padding:50px 0 70px}
.vl{writing-mode:vertical-rl;font:600 15px/1 "Shippori Mincho",serif;letter-spacing:.4em;color:var(--mut)}
.feat{display:grid;grid-template-columns:1fr 1fr;gap:50px;align-items:center}.feat h2{font:400 32px/1.3 "Shippori Mincho";margin:0 0 10px;letter-spacing:.04em}
.feat .art{--art-line:#1f1d1a;--art-box:#f7f4ee;--art-text:#1f1d1a;--art-hi:#c23a2b}.feat p{margin:0 0 10px}
a{color:var(--red)}
.gr{display:grid;grid-template-columns:repeat(3,1fr);gap:40px;margin-top:56px}.gr .art{width:48px;margin-bottom:14px}.gr b{font:400 21px/1.4 "Shippori Mincho"}.gr p{margin:6px 0 8px;font-size:14.5px;line-height:1.9;color:#4d4a44}
.r{display:grid;grid-template-columns:140px 1fr;gap:20px;padding:12px 0;border-bottom:1px solid #e6e0d4}.r span{color:var(--mut);font-size:14px;letter-spacing:.06em}
.soc{display:flex;gap:28px;flex-wrap:wrap;font-size:14px;letter-spacing:.1em}.soc a{color:var(--ink)}
@media (max-width:820px){.hero{grid-template-columns:1fr;gap:40px;margin:12vh 0}.hero .photo{max-width:200px}.sec{grid-template-columns:1fr;gap:20px}.vl{writing-mode:horizontal-tb;letter-spacing:.3em}.feat,.gr{grid-template-columns:1fr}.r{grid-template-columns:1fr;gap:0}}`,
  body: () => `<div class="w"><div class="top"><span>${me.name.toUpperCase()}</span><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label.toUpperCase()}</a>`).join('')}</nav></div>
<section class="hero"><div><h1>Math, physics,<br>and careful software.</h1><p>${me.long}</p><p>${me.looking}</p><span class="seal">SP</span>${mail('CONTACT ME', 'ct')}</div>${photo()}</section>
<section class="sec" id="projects"><div class="vl">PROJECTS</div><div><div class="feat"><div><h2>${F.name}</h2><p>${F.line}</p><p>${F.why}</p><p>${liveCode(F)}</p></div>${bracket()}</div>
<div class="gr">${P.map((p) => `<div>${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p>${liveCode(p)}</div>`).join('')}</div></div></section>
<section class="sec" id="cv"><div class="vl">RECORD</div><div>${cvRows().map(([y, t]) => `<div class="r"><span>${y}</span><div>${t}</div></div>`).join('')}</div></section>
<section class="sec" id="writing"><div class="vl">WRITING</div><div>${W.map((w) => `<div class="r"><span>${w.date}</span><div>${w.title}</div></div>`).join('')}</div></section>
<section class="sec"><div class="vl">ELSEWHERE</div><div class="soc">${socials()}${mail('Email')}</div></section></div>`,
},

// ───────────────────────────── 42. Docs site
{
  slug: 'docs', title: 'Documentation', family: 'Technical',
  note: 'Written like software documentation, with you as the library: a sidebar, “Getting started”, notes and a search box.',
  fonts: ['red-hat-display', 'jetbrains-mono'],
  css: `
:root{--ink:#16181d;--mut:#5f6673;--acc:#0e7c66;--line:#e7e9ee;--soft:#f5f7f9}
body{background:#fff;color:var(--ink);font:16.5px/1.7 "Red Hat Display",system-ui,sans-serif}
.hd{position:sticky;top:0;z-index:4;display:flex;align-items:center;gap:20px;padding:12px 24px;border-bottom:1px solid var(--line);background:rgba(255,255,255,.92);backdrop-filter:blur(8px)}
.hd b{font-weight:800}.hd .v{font:12px/1 "JetBrains Mono",monospace;background:var(--soft);border:1px solid var(--line);border-radius:99px;padding:4px 8px;color:var(--mut)}
.hd input{margin-left:auto;font:inherit;font-size:14px;border:1px solid var(--line);border-radius:8px;padding:7px 12px;width:240px;background:var(--soft)}
.hd .gh{color:var(--ink);font-weight:600;font-size:14px}
.lay{display:grid;grid-template-columns:250px 1fr 200px;max-width:1300px;margin:0 auto}
.side{position:sticky;top:56px;align-self:start;height:calc(100vh - 56px);overflow:auto;padding:26px 20px;border-right:1px solid var(--line);font-size:15px}
.side h4{font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--mut);margin:18px 0 6px}.side a{display:block;color:var(--ink);text-decoration:none;padding:4px 10px;border-radius:6px}.side a:hover{background:var(--soft)}.side a.on{background:#e3f3ef;color:var(--acc);font-weight:700}
.doc{padding:40px 54px 120px;min-width:0;max-width:820px}
.crumb{font-size:14px;color:var(--mut)}.doc h1{font-size:44px;letter-spacing:-.03em;line-height:1.1;margin:8px 0 14px}.doc .lead{font-size:20px;color:var(--mut);margin:0 0 26px}
.doc h2{font-size:28px;letter-spacing:-.02em;margin:56px 0 12px;padding-top:10px;border-top:1px solid var(--line)}.doc h3{font-size:19px;margin:28px 0 6px}
.doc h2 a.anchor{color:var(--line);text-decoration:none;margin-left:8px}.doc h2:hover a.anchor{color:var(--mut)}
.doc a{color:var(--acc);font-weight:600}
.callout{border:1px solid #bfe3d9;background:#effaf6;border-radius:10px;padding:12px 16px;margin:18px 0;display:flex;gap:12px}.callout b{color:var(--acc)}
.callout.w{border-color:#f0d9a7;background:#fff9eb}.callout.w b{color:#a26a00}
pre{background:#0f1720;color:#e6edf3;font:13.5px/1.7 "JetBrains Mono",monospace;padding:16px 18px;border-radius:10px;overflow:auto}pre .c{color:#7d8b99}pre .s{color:#9ee6a0}pre .k{color:#ff9e7a}
code{font:13.5px "JetBrains Mono",monospace;background:var(--soft);border:1px solid var(--line);border-radius:5px;padding:1px 5px}
.me{display:flex;gap:16px;align-items:center;margin:0 0 20px}.me .photo{width:64px;height:64px;border-radius:12px;background:var(--soft);color:#c2c8d0}.me .photo span{display:none}
.btn{display:inline-block;background:var(--acc);color:#fff!important;text-decoration:none;padding:10px 18px;border-radius:8px}
.doc .art{max-width:440px;margin:16px 0;border:1px solid var(--line);border-radius:10px;padding:14px;--art-line:#9bb8b0;--art-box:#fff;--art-text:#16181d;--art-hi:#0e7c66}
table{border-collapse:collapse;width:100%;font-size:15px}th,td{text-align:left;padding:9px 10px;border-bottom:1px solid var(--line);vertical-align:top}th{font-size:13px;color:var(--mut);font-weight:700;text-transform:uppercase;letter-spacing:.06em}
.toc{position:sticky;top:56px;align-self:start;padding:40px 16px;font-size:13.5px}.toc b{font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--mut)}.toc a{display:block;color:var(--mut);text-decoration:none;padding:3px 0}.toc a:hover{color:var(--ink)}
.hide{display:none}
@media (max-width:1060px){.lay{grid-template-columns:220px 1fr}.toc{display:none}}@media (max-width:760px){.lay{grid-template-columns:1fr}.side{display:none}.doc{padding:28px 20px 110px}.hd input{width:140px}}`,
  body: () => `<header class="hd"><b>saayan</b><span class="v">v2028.0</span><input type="search" placeholder="Search the docs…" aria-label="Search"><a class="gh" href="${C.links.github.href}" target="_blank" rel="noopener">GitHub ↗</a></header>
<div class="lay"><aside class="side"><h4>Introduction</h4><a href="#start">Getting started</a><h4>Reference</h4><a href="#projects">Projects</a><a href="#cv">CV</a><a href="#writing">Writing</a><h4>Help</h4><a href="#contact">Contact</a></aside>
<main class="doc"><div class="crumb">Docs / Introduction</div><h1 id="start">Getting started</h1>
<div class="me">${photo()}<p class="lead" style="margin:0">${me.short}</p></div>
<p>${me.name} is a math and physics major at ${me.school} (class of 2028). Use for: software, contests, careful problem solving.</p>
<div class="callout"><b>Note</b><span>${me.looking}</span></div>
<pre><span class="c"># the quickest way to get started</span>
<span class="k">$</span> contact saayan --subject <span class="s">"Summer 2027"</span></pre>
${mail('Contact me', 'btn')}
<h2 id="projects">Projects<a class="anchor" href="#projects">#</a></h2><h3>${F.name}</h3><p>${F.line}</p>${bracket()}<p>${F.why}</p><ul>${F.points.map((x) => `<li>${x}</li>`).join('')}</ul><p>${liveCode(F)}</p>
<table><tr><th>Project</th><th>What it does</th><th>Links</th></tr>${P.map((p) => `<tr><td><code>${p.key === 'cp' ? 'cp-library' : p.name.toLowerCase()}</code></td><td>${p.line}</td><td>${liveCode(p)}</td></tr>`).join('')}</table>
<h2 id="cv">CV<a class="anchor" href="#cv">#</a></h2><table><tr><th>When</th><th>What</th></tr>${cvRows().map(([y, t]) => `<tr><td style="white-space:nowrap">${y}</td><td>${t}</td></tr>`).join('')}</table>
<h2 id="writing">Writing<a class="anchor" href="#writing">#</a></h2><div class="callout w"><b>Coming soon</b><span>${C.writingNote}</span></div><ul>${W.map((w) => `<li>${w.title}</li>`).join('')}</ul>
<h2 id="contact">Contact<a class="anchor" href="#contact">#</a></h2><p>${mail('Email')} is best. Also: ${socials('', ', ')}.</p></main>
<nav class="toc"><b>On this page</b><a href="#start">Getting started</a><a href="#projects">Projects</a><a href="#cv">CV</a><a href="#writing">Writing</a><a href="#contact">Contact</a></nav></div>`,
  js: `var L=[...document.querySelectorAll('.side a')],H=L.map(function(l){return document.querySelector(l.getAttribute('href'))});
addEventListener('scroll',function(){var y=scrollY+120,on=0;H.forEach(function(h,i){if(h&&h.getBoundingClientRect().top+scrollY<=y)on=i});L.forEach(function(l,i){l.classList.toggle('on',i===on)})},{passive:true});dispatchEvent(new Event('scroll'));
var q=document.querySelector('.hd input'),B=[...document.querySelectorAll('.doc p,.doc li,.doc tr,.doc h3,.doc .art,.doc pre,.doc .callout')];
q.oninput=function(){var s=q.value.trim().toLowerCase();B.forEach(function(b){b.classList.toggle('hide',!!s&&b.textContent.toLowerCase().indexOf(s)<0&&!b.querySelector('th'))})};`,
},
];
