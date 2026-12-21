import { C, a, link, mail, socials, esc, bracket, othello, mines, code, artFor, ball, photo } from './kit.mjs';
const { me, featured: F, projects: P, awards: A, experience: X, education: E, skills: S, writing: W } = C;
const allProjects = [F, ...P];
const liveCode = (p, sep = ' · ') => [p.live && a(p.live, 'Live'), p.code && a(p.code, 'Code')].filter(Boolean).join(sep);

export default [
// ───────────────────────────── 7. Graph-paper notebook
{
  slug: 'notebook', title: 'Notebook', family: 'Handmade',
  note: 'A page from a graph-paper notebook: a taped-in photo, highlighter and a ticked list.',
  fonts: ['patrick-hand', 'caveat'],
  css: `
:root{--ink:#1f2a44;--hl:#fff27a;--red:#d8574a;--blue:#3460a8}
body{background:#d9d4c7;color:var(--ink);font:21px/1.55 "Patrick Hand",cursive}
.pg{position:relative;max-width:900px;margin:28px auto 100px;background-color:#fdfdf8;
 background-image:linear-gradient(#dfe8f3 1px,transparent 1px),linear-gradient(90deg,#dfe8f3 1px,transparent 1px);background-size:26px 26px;
 box-shadow:0 2px 0 #c9c3b4,0 14px 40px rgba(0,0,0,.18);padding:56px 56px 60px 108px;border-radius:3px}
.pg::before{content:"";position:absolute;left:76px;top:0;bottom:0;width:2px;background:#f0a8a1}
.holes{position:absolute;left:22px;top:40px;bottom:40px;display:flex;flex-direction:column;justify-content:space-around}.holes i{width:22px;height:22px;border-radius:50%;background:#d9d4c7;box-shadow:inset 0 2px 3px rgba(0,0,0,.25)}
.date{position:absolute;right:56px;top:22px;color:#8b8f9c;font-size:18px}
h1{font:700 64px/1 Caveat,cursive;margin:0 0 8px;color:var(--blue)}
.mk{background:linear-gradient(transparent 55%,var(--hl) 55% 92%,transparent 92%);padding:0 3px}
.intro{display:grid;grid-template-columns:1fr 220px;gap:36px;align-items:start}
.pol{background:#fff;padding:12px 12px 40px;box-shadow:0 6px 14px rgba(0,0,0,.18);transform:rotate(3deg);position:relative}
.pol .photo{aspect-ratio:1;background:#e7eaef;color:#a9b2c2}.pol .photo span{display:none}
.pol b{position:absolute;bottom:8px;left:0;right:0;text-align:center;font:700 22px/1 Caveat,cursive;font-weight:400}
.tape{position:absolute;width:90px;height:26px;background:rgba(255,236,170,.7);top:-12px;left:calc(50% - 45px);transform:rotate(-4deg)}
nav{display:flex;gap:22px;flex-wrap:wrap;margin:18px 0 0}nav a{color:var(--blue)}
.btn{display:inline-block;margin-top:16px;color:var(--red);font:700 30px/1 Caveat,cursive;text-decoration:none;border:2.5px solid var(--red);border-radius:56% 44% 50% 50%/60% 50% 50% 40%;padding:8px 22px;transform:rotate(-2deg)}
.btn:hover{background:#fdeceb}
h2{font:700 44px/1 Caveat,cursive;color:var(--red);margin:58px 0 14px;display:inline-block;border-bottom:3px solid var(--red);border-radius:0 0 40% 10%/0 0 12px 4px}
a{color:var(--blue)}
.p{display:grid;grid-template-columns:120px 1fr;gap:22px;align-items:start;margin:18px 0 26px}
.p .art{transform:rotate(-2deg);--art-line:#1f2a44;--art-box:#fff;--art-text:#1f2a44;--art-hi:#d8574a}
.p.big{grid-template-columns:1fr 300px}.p.big .art{transform:rotate(1.5deg)}
.p h3{margin:0;font:700 34px/1 Caveat,cursive}.p p{margin:4px 0}
.arrow{font:700 24px/1 Caveat,cursive;color:var(--red)}
ul.ck{list-style:none;padding:0;margin:0}ul.ck li{padding-left:36px;position:relative;margin:6px 0}
ul.ck li::before{content:"";position:absolute;left:2px;top:7px;width:18px;height:18px;border:2px solid var(--ink);border-radius:3px}
ul.ck.todo li::after{content:none}
ul.ck li::after{content:"✓";position:absolute;left:4px;top:-6px;font-size:28px;color:var(--red)}
.small{color:#6b7286;font-size:18px}
.circ{border:2px solid var(--red);border-radius:50%;padding:0 8px}
.foot{margin-top:56px;display:flex;gap:22px;flex-wrap:wrap}
@media (max-width:760px){.pg{padding:40px 22px 40px 60px;margin:0}.pg::before{left:44px}.holes{left:10px}.holes i{width:16px;height:16px}.intro,.p,.p.big{grid-template-columns:1fr}.pol{max-width:220px}}`,
  body: () => `<div class="pg"><div class="holes">${'<i></i>'.repeat(7)}</div><div class="date">p. 1</div>
<div class="intro"><div><h1>${me.name}</h1><p>Hi! I study <span class="mk">math and physics</span> at ${me.school}, and I like <span class="mk">building things people actually use</span>.</p>
<p>${me.looking}</p><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}</nav>${mail('Contact me!', 'btn')}</div>
<div class="pol"><i class="tape"></i>${photo()}<b>me</b></div></div>
<h2 id="projects">Things I built</h2>
<div class="p big"><div><h3>${F.name}</h3><p>${F.line}</p><p class="small">${F.why}</p><p>${liveCode(F, ' · ')}</p></div><div>${bracket()}<span class="arrow">↑ the bracket logic was the fun part</span></div></div>
${P.map((p) => `<div class="p">${artFor(p.key)}<div><h3>${p.name}</h3><p>${p.line}</p><p>${liveCode(p)}</p></div></div>`).join('')}
<h2 id="writing">To write about</h2>
<ul class="ck todo">${W.map((w) => `<li>${w.title} <span class="small">(${w.date})</span></li>`).join('')}</ul>
<h2 id="cv">Done so far</h2>
<ul class="ck">${A.map((x) => `<li>${x.what} <span class="small">${x.detail}, <span class="circ">${x.year}</span></span></li>`).join('')}
${X.map((x) => `<li>${x.role}, ${x.org} <span class="small">${x.when}</span></li>`).join('')}
${E.map((x) => `<li>${x.what} <span class="small">${x.when}</span></li>`).join('')}</ul>
<div class="foot">${socials()}</div></div>`,
},

// ───────────────────────────── 8. Swiss grid
{
  slug: 'swiss', title: 'Swiss grid', family: 'Graphic',
  note: 'International Typographic Style: a strict grid, huge type, black, white and one red.',
  fonts: ['archivo'],
  css: `
:root{--red:#e3170a}
body{background:#fff;color:#000;font:17px/1.45 Archivo,Helvetica,Arial,sans-serif}
.w{max-width:1280px;margin:0 auto;padding:28px 32px 110px}
.g{display:grid;grid-template-columns:repeat(12,1fr);column-gap:20px}
.top{border-bottom:3px solid #000;padding-bottom:14px;align-items:end}
.top .a{grid-column:1/5;font-weight:700}.top nav{grid-column:5/13;display:flex;gap:28px;justify-content:flex-end;flex-wrap:wrap}
.top nav a{color:#000;text-decoration:none;font-weight:600}.top nav a:hover{color:var(--red)}
h1{grid-column:1/13;font-size:clamp(64px,12.5vw,176px);line-height:.86;font-weight:900;font-stretch:112%;letter-spacing:-.045em;margin:56px 0 40px}
h1 span{color:var(--red)}
.ab{grid-column:1/7;font-size:clamp(22px,2.3vw,30px);line-height:1.2;font-weight:500;letter-spacing:-.01em;margin:0}
.ph{grid-column:9/13}.ph .photo{aspect-ratio:4/5;background:#ededed;color:#bdbdbd}
.ct{grid-column:7/9;align-self:end}
.btn{display:block;background:var(--red);color:#fff;text-decoration:none;font-weight:700;padding:16px 14px;text-align:left}.btn:hover{background:#000}
.lk{display:flex;flex-direction:column;margin-top:14px}.lk a{color:#000;font-weight:600;padding:5px 0;border-bottom:1px solid #000;text-decoration:none}.lk a:hover{color:var(--red)}
.sec{margin-top:110px;border-top:3px solid #000;padding-top:16px}
.sec .n{grid-column:1/2;font-size:15px;font-weight:700}.sec h2{grid-column:2/5;margin:0;font-size:15px;font-weight:700;text-transform:uppercase;letter-spacing:.04em}
.sec .body{grid-column:5/13}
.feat{display:grid;grid-template-columns:repeat(8,1fr);column-gap:20px;padding-bottom:30px;border-bottom:1px solid #000}
.feat h3{grid-column:1/9;font-size:clamp(44px,6vw,86px);line-height:.9;font-weight:900;font-stretch:112%;letter-spacing:-.04em;margin:0 0 20px}
.feat .t{grid-column:1/5}.feat .t p{margin:0 0 14px}.feat .art{grid-column:5/9;--art-line:#000;--art-box:#fff;--art-text:#000;--art-hi:#e3170a}
.row{display:grid;grid-template-columns:repeat(8,1fr);column-gap:20px;padding:16px 0;border-bottom:1px solid #000;align-items:baseline}
.row b{grid-column:1/4;font-size:22px;font-weight:800;letter-spacing:-.01em}.row p{grid-column:4/8;margin:0}.row span{grid-column:8/9;text-align:right;font-weight:600}
.row a{color:#000;font-weight:700}.row a:hover{color:var(--red)}
.mt{display:flex;gap:18px;font-weight:700}.mt a{color:var(--red)}
@media (max-width:860px){.g{display:block}.ph{max-width:280px;margin:30px 0}.ct{margin-top:24px;max-width:280px}.sec .n,.sec h2{display:inline-block;margin-right:12px}.sec .body{margin-top:18px}
.feat,.row{display:block}.row span{display:block;text-align:left;color:#555}.feat .art{margin-top:18px}}`,
  body: () => `<div class="w"><div class="g top"><div class="a">${me.name}</div><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}</nav></div>
<div class="g"><h1>Saayan<br>Prasad<span>.</span></h1>
<p class="ab">Math and physics, ${me.school}, class of 2028. I write software that people use and compete in programming contests.</p>
<div class="ct">${mail('Contact me →', 'btn')}<div class="lk">${socials()}</div></div><div class="ph">${photo()}</div></div>
<div class="g sec" id="projects"><div class="n">01</div><h2>Projects</h2><div class="body">
<div class="feat"><h3>${F.name}</h3><div class="t"><p>${F.line}</p><p>${F.why}</p><div class="mt">${liveCode(F, '')}</div></div>${bracket()}</div>
${P.map((p) => `<div class="row"><b>${p.name}</b><p>${p.line} ${liveCode(p)}</p><span>${p.year}</span></div>`).join('')}</div></div>
<div class="g sec" id="writing"><div class="n">02</div><h2>Writing</h2><div class="body">${W.map((w) => `<div class="row"><b>${w.title}</b><p>${w.blurb}</p><span>${w.date}</span></div>`).join('')}</div></div>
<div class="g sec" id="cv"><div class="n">03</div><h2>CV</h2><div class="body">
${X.map((x) => `<div class="row"><b>${x.role}</b><p>${x.org}</p><span>${x.when}</span></div>`).join('')}
${A.map((x) => `<div class="row"><b>${x.short}</b><p>${x.what}, ${x.detail}</p><span>${x.year}</span></div>`).join('')}
${E.map((x) => `<div class="row"><b>${x.where}</b><p>${x.what}</p><span>${x.when}</span></div>`).join('')}</div></div></div>`,
},

// ───────────────────────────── 9. Front page
{
  slug: 'front-page', title: 'Front page', family: 'Editorial',
  note: 'A newspaper front page: masthead, a lead story about Cue Ball, columns and a classified ad.',
  fonts: ['playfair-display', 'eb-garamond', 'libre-franklin'],
  css: `
body{background:#f4f0e6;color:#1a1814;font:18px/1.5 "EB Garamond",Georgia,serif}
.w{max-width:1180px;margin:0 auto;padding:24px 28px 110px}
.ear{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font:600 11px/1 "Libre Franklin",sans-serif;letter-spacing:.12em;text-transform:uppercase;border-bottom:1px solid #1a1814;padding-bottom:10px}
.mast{text-align:center;font:900 clamp(46px,9vw,118px)/1 "Playfair Display",serif;letter-spacing:-.01em;margin:16px 0 6px}
.dl{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;border-top:3px double #1a1814;border-bottom:3px double #1a1814;padding:8px 0;font:600 12px/1.4 "Libre Franklin",sans-serif;letter-spacing:.08em;text-transform:uppercase}
.dl nav{display:flex;gap:18px}.dl a{color:#1a1814;text-decoration:none}.dl a:hover{text-decoration:underline}
.cols{display:grid;grid-template-columns:2.1fr 1fr;gap:0;margin-top:22px}
.lead{padding-right:28px;border-right:1px solid #1a1814}.side{padding-left:28px}
.kick{font:700 12px/1 "Libre Franklin",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#a32020;margin:0 0 10px}
.hl{font:800 clamp(34px,4.4vw,56px)/1.04 "Playfair Display",serif;margin:0 0 14px;letter-spacing:-.01em}
.dek{font:italic 400 22px/1.35 "EB Garamond",serif;color:#3d3a33;margin:0 0 16px}
.by{font:600 12px/1 "Libre Franklin",sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#555;border-top:1px solid #bbb2a0;border-bottom:1px solid #bbb2a0;padding:8px 0;margin-bottom:16px}
.fig{margin:0 0 18px}.fig .art{background:#fffdf7;border:1px solid #cfc6b2;padding:16px;--art-line:#1a1814;--art-box:#fffdf7;--art-text:#1a1814;--art-hi:#a32020}
.fig figcaption{font:13px/1.4 "Libre Franklin",sans-serif;color:#555;margin-top:6px}
.txt{columns:2;column-gap:26px;column-rule:1px solid #d8cfbc;text-align:justify;hyphens:auto}
.txt p{margin:0 0 12px}.txt p:first-child::first-letter{float:left;font:900 64px/.8 "Playfair Display",serif;padding:6px 8px 0 0}
.txt a{color:#a32020}
.ph .photo{aspect-ratio:4/5;background:#e2dccd;color:#b3aa95;filter:grayscale(1)}
.ph figcaption{font:13px/1.4 "Libre Franklin",sans-serif;color:#555;margin:6px 0 18px}
h2{font:800 24px/1.1 "Playfair Display",serif;margin:0 0 10px;padding-top:12px;border-top:3px solid #1a1814}
.brief{padding:10px 0;border-bottom:1px solid #d8cfbc}.brief b{font:700 17px/1.3 "Playfair Display",serif;display:block}.brief span{font-size:16px;color:#3d3a33}
.ad{margin-top:22px;border:2px solid #1a1814;padding:14px 16px;text-align:center}
.ad .k2{font:800 13px/1 "Libre Franklin",sans-serif;letter-spacing:.2em}.ad p{margin:8px 0;font-size:19px}
.ad a{display:inline-block;background:#1a1814;color:#f4f0e6;text-decoration:none;font:700 13px/1 "Libre Franklin",sans-serif;letter-spacing:.08em;text-transform:uppercase;padding:10px 16px}
.below{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-top:30px;border-top:3px double #1a1814;padding-top:6px}
.below .art{max-width:110px;margin:6px 0 10px;--art-line:#1a1814;--art-hi:#a32020}
.below h3{font:800 24px/1.1 "Playfair Display",serif;margin:8px 0 6px}.below p{margin:0 0 8px}.below a{color:#a32020}
.wr{margin-top:30px;border-top:3px double #1a1814;padding-top:6px;display:grid;grid-template-columns:repeat(3,1fr);gap:28px}
.wr div b{font:italic 700 21px/1.2 "Playfair Display",serif;display:block;margin:6px 0}
.soc{display:flex;gap:18px;flex-wrap:wrap;margin-top:34px;padding-top:10px;border-top:1px solid #1a1814;font:600 13px/1 "Libre Franklin",sans-serif;letter-spacing:.06em;text-transform:uppercase}.soc a{color:#1a1814}
@media (max-width:860px){.cols,.below,.wr{grid-template-columns:1fr}.lead{padding:0;border:0}.side{padding:20px 0 0}.txt{columns:1}}`,
  body: () => `<div class="w"><div class="ear"><span>Vol. I · No. 1</span><span>${me.place}</span><span>Class of 2028 edition</span></div>
<div class="mast">The Saayan Prasad</div>
<div class="dl"><span>Math · Physics · Software · Contests</span><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}${mail('Contact')}</nav></div>
<div class="cols"><article class="lead" id="projects"><p class="kick">Lead story · ${F.kicker}</p>
<h1 class="hl">Pool league swaps clunky trackers for one built by a student player</h1>
<p class="dek">${F.line}</p><div class="by">By ${me.name} · TypeScript and Firebase · ${liveCode(F)}</div>
<figure class="fig">${bracket()}<figcaption>A double-elimination bracket, as Cue Ball draws it. Names are made up.</figcaption></figure>
<div class="txt"><p>${F.why}</p>${F.points.map((p) => `<p>${p}.</p>`).join('')}<p>The code is public: ${a(F.code, 'read it on GitHub')}, or ${a(F.live, 'try the example league')}.</p></div></article>
<aside class="side"><figure class="ph">${photo()}<figcaption>${me.name}, pictured. (Photo to come.)</figcaption></figure>
<h2 id="cv">In brief</h2>${A.map((x) => `<div class="brief"><b>${x.what}</b><span>${x.detail}, ${x.year}.</span></div>`).join('')}
${X.slice(0, 3).map((x) => `<div class="brief"><b>${x.role}</b><span>${x.org}, ${x.when}.</span></div>`).join('')}
${E.map((x) => `<div class="brief"><b>${x.what}</b><span>${x.where}, ${x.when}.</span></div>`).join('')}
<div class="ad"><div class="k2">WANTED</div><p>${me.looking}</p>${mail('Contact me')}</div></aside></div>
<div class="below">${P.map((p) => `<div>${artFor(p.key)}<h3>${p.name}</h3><p>${p.line}</p><p>${liveCode(p)}</p></div>`).join('')}</div>
<div class="wr" id="writing">${W.map((w) => `<div><span class="kick">Opinion · ${w.date}</span><b>${w.title}</b><span>${w.blurb}</span></div>`).join('')}</div>
<div class="soc">${socials()}</div></div>`,
},

// ───────────────────────────── 10. Terminal
{
  slug: 'terminal', title: 'Terminal', family: 'Technical',
  note: 'A calm terminal window for people who never use one: plain tabs, one section at a time, and readable cards. Typing commands is an optional extra.',
  fonts: ['jetbrains-mono', 'ibm-plex-sans'],
  htmlClass: 'nojs',
  css: `
:root{--bg:#16161e;--win:#1a1b26;--bar:#24283b;--tx:#d5dcfa;--mut:#949cc4;--g:#9ece6a;--b:#8fb2ff;--y:#e0af68;--p:#c3a6ff;--ln:#2f3349;--card:#20222f}
body{background:var(--bg);color:var(--tx);font:17px/1.65 "IBM Plex Sans",system-ui,sans-serif;padding:34px 18px 110px}
.win{max-width:980px;margin:0 auto;background:var(--win);border:1px solid var(--ln);border-radius:14px;box-shadow:0 30px 80px rgba(0,0,0,.5);overflow:hidden}
.bar{display:flex;align-items:center;gap:8px;background:var(--bar);padding:11px 16px}.bar i{width:12px;height:12px;border-radius:50%;display:block}.bar .t{margin:0 auto;color:var(--mut);font:13px "JetBrains Mono",monospace}
.tabs{display:flex;gap:4px;background:var(--bar);padding:0 12px;overflow-x:auto}.tabs a{color:var(--mut);text-decoration:none;font-weight:600;padding:11px 18px;border-radius:10px 10px 0 0;white-space:nowrap}.tabs a:hover{color:var(--tx)}.tabs a.on{background:var(--win);color:var(--tx);box-shadow:inset 0 3px 0 var(--g)}
.pn{display:none;padding:28px 32px 34px;min-height:430px}.pn.on,.nojs .pn{display:block}
.pr{font:15px/1.5 "JetBrains Mono",monospace;margin:0 0 4px}.pr b{color:var(--g);font-weight:600}
.say{color:var(--mut);margin:0 0 22px;font-size:15.5px}
h1{font-size:clamp(32px,5vw,46px);line-height:1.1;margin:0 0 10px;letter-spacing:-.02em}
.me{display:grid;grid-template-columns:130px 1fr;gap:28px;align-items:start}.me .photo{width:130px;height:130px;border:1px dashed #4a5280;color:#4a5280;border-radius:12px}
.me p{margin:0 0 12px}
a{color:var(--b);text-underline-offset:3px}a:hover{color:var(--y)}
.btns{display:flex;gap:12px;flex-wrap:wrap;margin-top:18px}.btn{display:inline-block;background:var(--g);color:#16161e;text-decoration:none;font-weight:700;padding:11px 20px;border-radius:8px}.btn:hover{background:var(--y);color:#16161e}.btn.o{background:none;color:var(--tx);box-shadow:inset 0 0 0 1px #4a5280}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.c{background:var(--card);border:1px solid var(--ln);border-radius:12px;padding:20px}.c h3{margin:0 0 6px;font-size:19px;color:var(--p)}.c p{margin:0 0 10px}
.c.f{grid-column:1/-1;display:grid;grid-template-columns:1.1fr .9fr;gap:26px;align-items:center}.c.f h3{font-size:25px}
.c .art{--art-line:#5a639a;--art-box:#1a1b26;--art-text:#d5dcfa;--art-hi:#c98a35}
h2{font-size:17px;color:var(--y);margin:26px 0 6px}.r{display:grid;grid-template-columns:120px 1fr;gap:18px;padding:11px 0;border-top:1px solid var(--ln)}.r span{color:var(--mut)}.r small{display:block;color:var(--mut);font-size:15px}
.cmd{border-top:1px solid var(--ln);background:#171822;padding:14px 32px 16px;font:14px/1.6 "JetBrains Mono",monospace}.cmd label{display:flex;gap:10px;align-items:center}.cmd label b{color:var(--g)}
.cmd input{flex:1;min-width:0;background:transparent;border:0;outline:0;color:var(--tx);font:inherit;caret-color:var(--g)}.cmd input::placeholder{color:#7f87b0}#log{color:var(--y);min-height:1.6em}.nojs .cmd{display:none}
@media (max-width:720px){body{padding:0 0 80px}.win{border-radius:0;border:0}.pn{padding:22px 18px 28px}.cards,.c.f,.me{grid-template-columns:1fr}.r{grid-template-columns:1fr;gap:0}.tabs a{padding:11px 12px}.cmd{padding:12px 18px}}`,
  body: () => {
    const tabs = [['about', 'About me'], ...C.nav.map((n) => [n.href.slice(1), n.label]), ['contact', 'Contact']];
    const row = (y, t, d) => `<div class="r"><span>${y}</span><div>${t}${d ? `<small>${d}</small>` : ''}</div></div>`;
    const head = (cmd, say) => `<p class="pr"><b>$</b> ${cmd}</p><p class="say">${say}</p>`;
    return `<div class="win"><div class="bar"><i style="background:#f7768e"></i><i style="background:#e0af68"></i><i style="background:#9ece6a"></i><span class="t">${me.name}</span></div>
<nav class="tabs" aria-label="Sections">${tabs.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}</nav>
<section class="pn on" id="about">${head('whoami', 'Who I am')}<div class="me">${photo()}<div><h1>Hi, I’m ${me.first}.</h1><p>${me.long}</p><p>${me.looking}</p><div class="btns"><a class="btn" href="#projects">See my projects</a><a class="btn o" href="#contact">Contact me</a></div></div></div></section>
<section class="pn" id="projects">${head('ls projects', 'Things I’ve built')}<div class="cards"><div class="c f"><div><h3>${F.name}</h3><p>${F.line}</p><p>${F.why}</p>${liveCode(F)}</div>${bracket()}</div>${P.map((p) => `<div class="c"><h3>${p.name}</h3><p>${p.line}</p>${liveCode(p)}</div>`).join('')}</div></section>
<section class="pn" id="cv">${head('cat cv.txt', 'Awards, work and study')}<h2 style="margin-top:0">Awards</h2>${A.map((x) => row(x.year, x.what, x.detail)).join('')}<h2>Work and teaching</h2>${X.map((x) => row(x.when, x.role, x.org)).join('')}<h2>Study</h2>${E.map((x) => row(x.when, x.what, x.where)).join('')}</section>
<section class="pn" id="writing">${head('ls writing', C.writingNote)}<div class="cards">${W.map((w) => `<div class="c"><h3>${w.title}</h3><p style="margin:0">${w.blurb}</p></div>`).join('')}</div></section>
<section class="pn" id="contact">${head('contact saayan', 'The easiest way to reach me')}<h1>Let’s talk.</h1><p>${me.looking}</p><div class="btns">${mail('Email me', 'btn')}</div><p style="margin-top:24px">${socials('', ' · ')}</p></section>
<div class="cmd"><div id="log" role="status"></div><label><b>$</b><input id="cmd" autocomplete="off" spellcheck="false" aria-label="Type a command (optional)" placeholder="Optional: type projects, cv, writing or contact, then Enter"></label></div></div>`;
  },
  js: `document.documentElement.classList.remove('nojs');var P=[].slice.call(document.querySelectorAll('.pn')),T=document.querySelectorAll('.tabs a'),i=document.getElementById('cmd'),log=document.getElementById('log');
function show(id){if(!P.some(function(p){return p.id===id}))id='about';P.forEach(function(p){p.classList.toggle('on',p.id===id)});T.forEach(function(t){var on=t.getAttribute('href')==='#'+id;t.classList.toggle('on',on);if(on)t.setAttribute('aria-current','true');else t.removeAttribute('aria-current')})}
function fromHash(){show(location.hash.slice(1));scrollTo(0,0)}addEventListener('hashchange',fromHash);fromHash();
i.addEventListener('keydown',function(e){if(e.key!=='Enter')return;var c=i.value.trim().toLowerCase().replace(/^(cd|ls|cat|open) +/,'').replace(/[/]$|[.]txt$/,'');i.value='';if(!c)return;
if(c==='whoami')c='about';if(P.some(function(p){return p.id===c})){log.textContent='';if(location.hash==='#'+c)show(c);else location.hash=c}else log.textContent=c==='help'||c==='ls'?'Try: about, projects, writing, cv, contact':c==='sudo'?'nice try.':'I don’t know that one. Try: projects, cv, writing, contact'});`,
},

// ───────────────────────────── 11. Letter
{
  slug: 'letter', title: 'Letter', family: 'Editorial',
  note: 'The whole page is a short, signed letter to whoever is reading, with the details as enclosures.',
  fonts: ['instrument-serif', 'newsreader', 'caveat'],
  css: `
body{background:#e9e4da;color:#24211c;font:19px/1.7 Newsreader,Georgia,serif;padding:54px 18px 120px}
.sheet{max-width:720px;margin:0 auto;background:#fffdf8;padding:70px 76px 64px;box-shadow:0 1px 2px rgba(0,0,0,.08),0 20px 50px rgba(60,45,20,.12);position:relative}
.sheet::before{content:"";position:absolute;inset:12px;border:1px solid #efe8da;pointer-events:none}
.head{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;margin-bottom:40px}
.head h1{font:400 44px/1 "Instrument Serif",serif;margin:0}.head .addr{text-align:right;font-size:14px;line-height:1.5;color:#7a7266}
.head .addr a{color:#7a7266}
.ph{float:right;width:130px;margin:6px 0 16px 28px}.ph .photo{aspect-ratio:3/4;background:#eee7da;color:#c9bfae}
p{margin:0 0 18px}a{color:#8a3b12;text-decoration-thickness:1px;text-underline-offset:3px}
.sig{font:600 44px/1 Caveat,cursive;color:#2e4a7d;margin:6px 0 2px}
.ps{font-style:italic;color:#5a5348}
.enc{margin-top:46px;border-top:1px solid #e3dccd;padding-top:22px;clear:both}
.enc h2{font:400 26px/1 "Instrument Serif",serif;margin:30px 0 12px}.enc h2:first-child{margin-top:0}
.enc .r{display:grid;grid-template-columns:1fr auto;gap:2px 20px;padding:10px 0;border-bottom:1px dotted #d8cfbd;font-size:17px}
.enc .r span{color:#7a7266;font-size:15px}.enc .r p{grid-column:1/3;margin:0;color:#5a5348;font-size:16px}
.stamp{position:absolute;right:34px;top:-26px;width:74px;height:86px;background:#c8553d;color:#fff3e6;display:grid;place-items:center;text-align:center;font:400 13px/1.2 "Instrument Serif",serif;transform:rotate(6deg);
 -webkit-mask:radial-gradient(circle 4px at 4px 4px,transparent 98%,#000) -4px -4px/8px 8px;mask:radial-gradient(circle 4px at 4px 4px,transparent 98%,#000) -4px -4px/8px 8px}
.stamp b{font-size:26px;display:block}
nav{display:flex;justify-content:center;gap:24px;margin:0 auto 22px;font-size:15px}nav a{color:#5a5348}
@media (max-width:640px){.sheet{padding:44px 26px}.head{flex-direction:column}.head .addr{text-align:left}.ph{width:100px}.stamp{display:none}}`,
  body: () => `<nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}${mail('Contact')}</nav>
<div class="sheet"><div class="stamp"><div><b>28</b>class of</div></div>
<div class="head"><h1>${me.name}</h1><div class="addr">${me.school}<br>${me.place}<br>${mail(C.email.shown)}</div></div>
<div class="ph">${photo()}</div>
<p>Dear reader,</p>
<p>Thanks for stopping by. I’m a math and physics major at ${me.school}, and I spend a lot of my time building software and solving contest problems.</p>
<p id="projects">The thing I’m proudest of is ${a(F.live, F.name)}. My pool league needed a tournament tracker that was secure but simple enough for an organizer who isn’t technical, so I built one: the organizer taps the winner and every phone updates live. It handles odd numbers of players, late arrivals and undone results, and it’s ${a(F.code, 'open source')}.</p>
<p>I’ve also written ${a(P[0].live, 'Othello')} and ${a(P[1].live, 'Minesweeper')} for the browser, and I keep ${a(P[2].code, 'my competitive programming library')} in public. In contests, I won an ICPC regional bronze medal in 2025, and a silver medal at the Indian National Olympiad in Informatics in 2023.</p>
<p>${me.looking} If you think I’d be a good fit, I’d love to hear from you: ${mail('write to me')}.</p>
<p>Warmly,</p><div class="sig">Saayan</div>
<p class="ps">P.S. I’m also on ${link('github')}, ${link('linkedin')}, ${link('atcoder')} and ${link('codeforces')}.</p>
<div class="enc"><h2>Enclosed: projects</h2>${[F, ...P].map((p) => `<div class="r"><b>${p.name}</b><span>${liveCode(p)}</span><p>${p.line}</p></div>`).join('')}
<h2 id="cv">Enclosed: CV</h2>${X.map((x) => `<div class="r"><b>${x.role}</b><span>${x.when}</span><p>${x.org}</p></div>`).join('')}${A.map((x) => `<div class="r"><b>${x.what}</b><span>${x.year}</span><p>${x.detail}</p></div>`).join('')}${E.map((x) => `<div class="r"><b>${x.what}</b><span>${x.when}</span><p>${x.where}</p></div>`).join('')}
<h2 id="writing">Enclosed: writing</h2>${W.map((w) => `<div class="r"><b>${w.title}</b><span>${w.date}</span></div>`).join('')}</div></div>`,
},

// ───────────────────────────── 12. Folder tabs
{
  slug: 'folder-tabs', title: 'Folder tabs', family: 'Interactive',
  note: 'One screen, no scrolling on a laptop: a set of folder tabs, each holding one part.',
  fonts: ['ibm-plex-sans', 'ibm-plex-mono'],
  css: `
:root{--desk:#3a4a5c;--f1:#f3d58b;--f2:#f0c27b;--f3:#e9b46e;--f4:#dfa868;--f5:#d89e62;--ink:#2b2418}
body{background:var(--desk);background-image:radial-gradient(rgba(255,255,255,.05) 1px,transparent 1px);background-size:18px 18px;color:var(--ink);font:16.5px/1.6 "IBM Plex Sans",sans-serif;min-height:100vh;padding:40px 18px 100px}
.box{max-width:1000px;margin:0 auto}
.label{color:#dde5ee;font:500 13px/1 "IBM Plex Mono",monospace;letter-spacing:.1em;text-transform:uppercase;margin:0 0 14px 6px}
.tabs{display:flex;gap:4px;padding-left:12px;flex-wrap:wrap}
.tabs a{position:relative;display:block;padding:10px 22px 12px;border-radius:12px 12px 0 0;color:var(--ink);text-decoration:none;font:600 14px/1 "IBM Plex Mono",monospace;margin-bottom:-4px;transition:transform .15s}
.tabs a:hover{transform:translateY(-3px)}
.tabs a:nth-child(1){background:var(--f1)}.tabs a:nth-child(2){background:var(--f2)}.tabs a:nth-child(3){background:var(--f3)}.tabs a:nth-child(4){background:var(--f4)}.tabs a:nth-child(5){background:var(--f5)}
.tabs a.on{transform:translateY(-6px);box-shadow:0 -3px 8px rgba(0,0,0,.12)}
.panel{display:none;min-height:540px;border-radius:4px 14px 14px 14px;padding:38px 42px;box-shadow:0 18px 40px rgba(0,0,0,.35);position:relative}
.panel.on{display:block}html.nojs .panel{display:block;margin-bottom:18px}
#home{background:var(--f1)}#projects{background:var(--f2)}#writing{background:var(--f3)}#cv{background:var(--f4)}#contact{background:var(--f5)}
.panel::after{content:"";position:absolute;inset:12px;border:1px dashed rgba(43,36,24,.2);border-radius:8px;pointer-events:none}
.stamp{font:600 12px/1 "IBM Plex Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:rgba(43,36,24,.55);margin-bottom:22px}
.hm{display:grid;grid-template-columns:200px 1fr;gap:38px;align-items:start}
.hm .photo{aspect-ratio:3/4;background:#fff8e6;border:8px solid #fff;box-shadow:0 4px 10px rgba(0,0,0,.15);transform:rotate(-2deg);color:#d8c79f}
.clip{position:absolute;left:96px;top:24px;width:22px;height:56px;border:4px solid #8e98a3;border-radius:12px;transform:rotate(8deg);z-index:2}
h1{font-size:44px;line-height:1.05;margin:0 0 14px;letter-spacing:-.02em}
.btn{display:inline-block;background:var(--ink);color:#fff8e6;text-decoration:none;font:600 14px/1 "IBM Plex Mono",monospace;padding:12px 18px;border-radius:6px;margin-top:6px}.btn:hover{background:#5a4a2e}
.pj{display:grid;grid-template-columns:1.2fr .8fr;gap:30px}
.pj .art{background:#fff8e6;padding:12px;border-radius:6px;--art-line:#2b2418;--art-box:#fff8e6;--art-text:#2b2418;--art-hi:#b4561d}
.pj h2{margin:0 0 6px;font-size:28px}.mini{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:26px}
.mini div{background:rgba(255,248,230,.6);border-radius:8px;padding:14px}.mini .art{width:46px;background:none;padding:0;margin-bottom:6px}.mini b{display:block}.mini p{margin:4px 0 8px;font-size:14.5px}
a{color:#7a3a10}.lk{display:flex;gap:14px;font-weight:600;font-size:15px}
.cvg{display:grid;grid-template-columns:1fr 1fr;gap:12px 36px}.cvg h3{font:600 12px/1 "IBM Plex Mono",monospace;letter-spacing:.12em;text-transform:uppercase;margin:6px 0 4px;color:rgba(43,36,24,.6)}
.r{padding:8px 0;border-bottom:1px solid rgba(43,36,24,.15)}.r b{display:block}.r span{font-size:14.5px;color:#5a4a2e}
.big{font-size:30px;font-weight:600;line-height:1.2;max-width:640px}
@media (max-width:760px){.panel{padding:28px 22px;min-height:0}.hm,.pj,.mini,.cvg{grid-template-columns:1fr}.hm .photo{max-width:180px}.clip{left:70px}}`,
  htmlClass: 'nojs',
  body: () => `<div class="box"><p class="label">${me.name} — files</p>
<nav class="tabs"><a href="#home">Home</a>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}<a href="#contact">Contact</a></nav>
<section class="panel" id="home"><div class="stamp">File 01 · about</div><div class="hm"><div style="position:relative"><i class="clip"></i>${photo()}</div>
<div><h1>${me.name}</h1><p>${me.long}</p><p><b>${me.looking}</b></p>${mail('Contact me', 'btn')}</div></div></section>
<section class="panel" id="projects"><div class="stamp">File 02 · projects</div><div class="pj"><div><h2>${F.name}</h2><p>${F.line}</p><p>${F.why}</p><div class="lk">${liveCode(F, '')}</div></div>${bracket()}</div>
<div class="mini">${P.map((p) => `<div>${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p><div class="lk">${liveCode(p, '')}</div></div>`).join('')}</div></section>
<section class="panel" id="writing"><div class="stamp">File 03 · writing · ${C.writingNote}</div>${W.map((w) => `<div class="r"><b>${w.title}</b><span>${w.blurb}</span></div>`).join('')}</section>
<section class="panel" id="cv"><div class="stamp">File 04 · CV</div><div class="cvg"><div><h3>Experience</h3>${X.map((x) => `<div class="r"><b>${x.role}</b><span>${x.org} · ${x.when}</span></div>`).join('')}</div>
<div><h3>Awards</h3>${A.map((x) => `<div class="r"><b>${x.what}</b><span>${x.detail} · ${x.year}</span></div>`).join('')}<h3 style="margin-top:18px">Education</h3>${E.map((x) => `<div class="r"><b>${x.what}</b><span>${x.when}</span></div>`).join('')}</div></div></section>
<section class="panel" id="contact"><div class="stamp">File 05 · contact</div><p class="big">${me.looking} The quickest way to reach me is email.</p>${mail('Contact me', 'btn')}<div class="lk" style="margin-top:26px">${socials()}</div></section></div>`,
  js: `document.documentElement.classList.remove('nojs');var T=[...document.querySelectorAll('.tabs a')],P=[...document.querySelectorAll('.panel')];
function show(){var h=location.hash.slice(1)||'home';if(!document.getElementById(h)||!document.getElementById(h).classList.contains('panel'))h='home';
P.forEach(function(p){p.classList.toggle('on',p.id===h)});T.forEach(function(t){t.classList.toggle('on',t.getAttribute('href')==='#'+h)})}
addEventListener('hashchange',show);show();`,
},
];
