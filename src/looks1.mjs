import { C, a, link, mail, socials, esc, bracket, othello, mines, code, artFor, ball, photo } from './kit.mjs';
const { me, featured: F, projects: P, awards: A, experience: X, education: E, skills: S, writing: W } = C;
const allProjects = [F, ...P];
const liveCode = (p, sep = ' · ') => [p.live && a(p.live, 'Live'), p.code && a(p.code, 'Code')].filter(Boolean).join(sep);

export default [
// ───────────────────────────── 1. Quiet column
{
  slug: 'quiet-column', title: 'Quiet column', family: 'Minimal',
  note: 'One narrow column of text, like leerob.com. Nothing competes with the words.',
  fonts: ['newsreader', 'ibm-plex-sans'],
  css: `
body{background:#fbfaf7;color:#25231f;font:18px/1.65 Newsreader,Georgia,serif}
.w{max-width:620px;margin:0 auto;padding:56px 24px 110px}
header{display:flex;justify-content:space-between;align-items:baseline;gap:16px;flex-wrap:wrap;margin-bottom:56px;font:500 14px/1 "IBM Plex Sans",sans-serif}
header .nm{font-weight:600;color:#25231f;text-decoration:none}
header nav{display:flex;gap:18px;flex-wrap:wrap}header nav a{color:#76716a;text-decoration:none}header nav a:hover{color:#25231f}
.hello{display:flex;gap:22px;align-items:center;margin-bottom:28px}
.hello .photo{width:72px;height:72px;border-radius:50%;background:#ebe7df;color:#9b958a;flex:none}.hello .photo span{display:none}
h1{font:500 32px/1.2 Newsreader,serif;margin:0;letter-spacing:-.01em}
p{margin:0 0 16px}a{color:inherit;text-decoration:underline;text-decoration-color:#c9c3b8;text-underline-offset:3px;text-decoration-thickness:1px}
a:hover{text-decoration-color:#25231f}
.muted{color:#76716a}
.btn{display:inline-block;margin-top:6px;font:500 14px/1 "IBM Plex Sans",sans-serif;text-decoration:none;color:#fbfaf7;background:#25231f;padding:11px 18px;border-radius:6px}
.btn:hover{background:#45413a}
h2{font:600 13px/1 "IBM Plex Sans",sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#a39d92;margin:64px 0 20px}
.it{display:block;padding:14px 0;border-top:1px solid #ebe7df}
.it .t{display:flex;justify-content:space-between;gap:12px}.it .t b{font-weight:600}.it .t span{color:#a39d92;font-size:15px;white-space:nowrap}
.it p{margin:2px 0 0;color:#5c5850}.it .l{font:14px/1.6 "IBM Plex Sans",sans-serif;color:#76716a}
footer{margin-top:64px;font:14px/1.6 "IBM Plex Sans",sans-serif;color:#76716a;display:flex;gap:18px;flex-wrap:wrap}`,
  body: () => `<div class="w">
<header><a class="nm" href="#">${me.name}</a><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}${mail('Contact')}</nav></header>
<div class="hello">${photo()}<h1>Hi, I’m ${me.first}.</h1></div>
<p>${me.long}</p>
<p class="muted">${me.looking}</p>
${mail('Contact me', 'btn')}
<h2 id="projects">Projects</h2>
${allProjects.map((p) => `<div class="it"><div class="t"><b>${p.name}</b><span>${p.year}</span></div><p>${p.line}</p><div class="l">${liveCode(p)}</div></div>`).join('')}
<h2 id="writing">Writing</h2>
${W.map((w) => `<div class="it"><div class="t"><b>${w.title}</b><span>${w.date}</span></div></div>`).join('')}
<h2 id="cv">Experience</h2>
${X.map((x) => `<div class="it"><div class="t"><b>${x.role}</b><span>${x.when}</span></div><p>${x.org}</p></div>`).join('')}
<h2>Awards</h2>
${A.map((x) => `<div class="it"><div class="t"><b>${x.what}</b><span>${x.year}</span></div><p>${x.detail}</p></div>`).join('')}
<h2>Education</h2>
${E.map((x) => `<div class="it"><div class="t"><b>${x.what}</b><span>${x.when}</span></div><p>${x.where}</p></div>`).join('')}
<footer>${socials()}</footer></div>`,
},

// ───────────────────────────── 2. Side rail
{
  slug: 'side-rail', title: 'Side rail', family: 'Two-part',
  note: 'brittanychiang.com, fixed: the left is a narrow, tinted rail with a clear border, and it doesn’t pretend to scroll.',
  fonts: ['space-grotesk', 'ibm-plex-mono'],
  css: `
:root{--bg:#0c1524;--rail:#101c30;--ln:#22324d;--tx:#c5cfdf;--hi:#f2f5fa;--mut:#7f8da6;--acc:#f4b860}
body{background:var(--bg);color:var(--tx);font:16px/1.65 "Space Grotesk",system-ui,sans-serif}
.rail{position:fixed;inset:0 auto 0 0;width:340px;background:var(--rail);border-right:1px solid var(--ln);padding:64px 40px;display:flex;flex-direction:column;overflow:auto}
.rail .photo{width:84px;height:84px;border-radius:14px;background:#1a2944;color:#4f6283;margin-bottom:28px}.rail .photo span{display:none}
.rail h1{color:var(--hi);font-size:34px;line-height:1.1;margin:0 0 10px;letter-spacing:-.02em}
.rail .sub{color:var(--acc);font:500 13px/1.5 "IBM Plex Mono",monospace;margin:0 0 18px}
.rail p{margin:0;color:var(--mut);font-size:15px}
.rail nav{margin:44px 0;display:flex;flex-direction:column;gap:4px}
.rail nav a{color:var(--mut);text-decoration:none;font:500 12px/1 "IBM Plex Mono",monospace;letter-spacing:.14em;text-transform:uppercase;padding:9px 0;display:flex;align-items:center;gap:14px}
.rail nav a::before{content:"";width:28px;height:1px;background:currentColor;transition:width .2s}
.rail nav a:hover,.rail nav a.on{color:var(--hi)}.rail nav a:hover::before,.rail nav a.on::before{width:60px}
.btn{display:inline-block;align-self:flex-start;border:1px solid var(--acc);color:var(--acc);text-decoration:none;padding:11px 18px;border-radius:6px;font:500 13px/1 "IBM Plex Mono",monospace}
.btn:hover{background:rgba(244,184,96,.1)}
.soc{margin-top:auto;padding-top:28px;display:flex;flex-wrap:wrap;gap:6px 16px}.soc a{color:var(--mut);font-size:14px;text-decoration:none}.soc a:hover{color:var(--hi)}
main{margin-left:340px;padding:64px 64px 110px;max-width:1000px}
section{padding-top:8px;margin-bottom:84px}
h2{font:500 12px/1 "IBM Plex Mono",monospace;letter-spacing:.16em;text-transform:uppercase;color:var(--hi);margin:0 0 28px;display:flex;align-items:center;gap:14px}
h2::after{content:"";flex:1;height:1px;background:var(--ln)}
.card{display:grid;grid-template-columns:140px 1fr;gap:24px;padding:22px;margin:0 -22px;border-radius:10px;transition:background .2s}
.card:hover{background:rgba(255,255,255,.03)}
.card .yr{color:var(--mut);font:12px/2 "IBM Plex Mono",monospace;text-transform:uppercase}
.card h3{color:var(--hi);margin:0 0 6px;font-size:18px;font-weight:600}.card p{margin:0 0 12px;font-size:15px}
.card .art{max-width:280px;margin:4px 0 14px;--art-line:#4a5d7e;--art-box:#13213a;--art-text:#c5cfdf;--art-hi:#f4b860;--art-board:#1f5a3a}
.tags{display:flex;flex-wrap:wrap;gap:8px}.tags span{font:12px/1 "IBM Plex Mono",monospace;color:var(--acc);background:rgba(244,184,96,.1);padding:6px 10px;border-radius:99px}
.lk{display:flex;gap:16px;margin-top:12px}.lk a{color:var(--hi);font-size:14px;text-decoration:none;border-bottom:1px solid var(--acc)}
.feat{background:var(--rail);border:1px solid var(--ln)}
@media (max-width:900px){.rail{position:static;width:auto;border-right:0;border-bottom:1px solid var(--ln);padding:40px 24px}.rail nav{margin:28px 0}main{margin:0;padding:40px 24px 110px}.card{grid-template-columns:1fr;gap:4px;margin:0;padding:18px 0}.feat{padding:18px}}`,
  body: () => `<aside class="rail">${photo()}<h1>${me.name}</h1><p class="sub">Math + physics · builds software</p><p>${me.short}</p>
<nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}</nav>${mail('Contact me', 'btn')}<div class="soc">${socials()}</div></aside>
<main>
<section id="projects"><h2>Projects</h2>
<div class="card feat"><div class="yr">${F.year}<br>Featured</div><div><h3>${F.name}</h3>${bracket()}<p>${F.line}</p><p>${F.why}</p><div class="tags">${F.tags.map((t) => `<span>${t}</span>`).join('')}</div><div class="lk">${liveCode(F, '')}</div></div></div>
${P.map((p) => `<div class="card"><div class="yr">${p.year}</div><div><h3>${p.name}</h3><p>${p.line}</p><div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join('')}</div><div class="lk">${liveCode(p, '')}</div></div></div>`).join('')}</section>
<section id="writing"><h2>Writing</h2>${W.map((w) => `<div class="card"><div class="yr">${w.date}</div><div><h3>${w.title}</h3><p>${w.blurb}</p></div></div>`).join('')}</section>
<section id="cv"><h2>Experience</h2>${X.map((x) => `<div class="card"><div class="yr">${x.when}</div><div><h3>${x.role}</h3><p>${x.org}. ${x.line}</p></div></div>`).join('')}
<h2 style="margin-top:56px">Awards</h2>${A.map((x) => `<div class="card"><div class="yr">${x.year}</div><div><h3>${x.what}</h3><p>${x.detail}</p></div></div>`).join('')}
<h2 style="margin-top:56px">Education</h2>${E.map((x) => `<div class="card"><div class="yr">${x.when}</div><div><h3>${x.what}</h3><p>${x.where}</p></div></div>`).join('')}</section>
</main>`,
  js: `var L=[...document.querySelectorAll('.rail nav a')],S=L.map(function(l){return document.querySelector(l.getAttribute('href'))});
addEventListener('scroll',function(){var y=scrollY+innerHeight*.35,on=0;S.forEach(function(s,i){if(s&&s.offsetTop<=y)on=i});L.forEach(function(l,i){l.classList.toggle('on',i===on)})},{passive:true});dispatchEvent(new Event('scroll'));`,
},

// ───────────────────────────── 3. Storybook
{
  slug: 'storybook', title: 'Storybook', family: 'Warm',
  note: 'Warm paper, soft colors and hand-drawn notes, in the spirit of maggieappleton.com.',
  fonts: ['fraunces', 'karla', 'caveat'],
  css: `
:root{--paper:#f7f1e6;--ink:#2d2a26;--mut:#6f675c;--sage:#dbe5d3;--peach:#f6d9c4;--lav:#e3ddf0;--sky:#d6e6ee;--acc:#c4532d}
body{background:var(--paper);color:var(--ink);font:18px/1.65 Karla,system-ui,sans-serif}
a{color:var(--acc)}
.top{max-width:1100px;margin:0 auto;padding:26px 28px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
.top .nm{font:600 20px/1 Fraunces,serif;color:var(--ink);text-decoration:none;font-variation-settings:"SOFT" 100}
.top nav{display:flex;gap:22px;align-items:center;flex-wrap:wrap}.top nav a{color:var(--ink);text-decoration:none;font-weight:500}.top nav a:hover{color:var(--acc)}
.pill{background:var(--ink);color:var(--paper)!important;padding:9px 16px;border-radius:99px}.pill:hover{background:var(--acc)}
.hero{max-width:1100px;margin:0 auto;padding:56px 28px 40px;display:grid;grid-template-columns:1.25fr .75fr;gap:48px;align-items:center}
.hero h1{font:400 clamp(40px,5.6vw,66px)/1.06 Fraunces,serif;letter-spacing:-.02em;margin:0 0 22px;font-variation-settings:"SOFT" 100,"WONK" 1}
.hero h1 em{color:var(--acc)}.hero p{color:var(--mut);max-width:520px;margin:0 0 14px}
.me{position:relative;justify-self:center;width:min(300px,80%)}
.me .photo{aspect-ratio:1;border-radius:46% 54% 48% 52%/52% 44% 56% 48%;background:var(--peach);color:#d9a98a}
.me .note{position:absolute;left:-88px;bottom:6px;font:600 24px/1.1 Caveat,cursive;color:var(--mut);transform:rotate(-6deg);width:110px}
.me svg.arr{position:absolute;left:-22px;bottom:44px;width:58px;color:var(--mut)}
.wrap{max-width:1100px;margin:0 auto;padding:0 28px}
h2{font:400 38px/1.1 Fraunces,serif;margin:84px 0 8px;font-variation-settings:"SOFT" 100}
.lede{color:var(--mut);margin:0 0 30px;font:600 22px/1.2 Caveat,cursive}
.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:22px}
.c{border-radius:20px;padding:26px;display:flex;flex-direction:column;gap:10px;transition:transform .25s}.c:hover{transform:translateY(-3px) rotate(-.4deg)}
.c h3{font:500 26px/1.15 Fraunces,serif;margin:0}.c p{margin:0;color:#4a443c;font-size:16px}.c .k{font:600 20px/1 Caveat,cursive;color:var(--acc)}
.c .lk{margin-top:auto;display:flex;gap:16px;font-weight:600;font-size:15px}
.c .art{margin:6px 0;--art-line:#7c8f6e;--art-box:#f1f5ec;--art-text:#2d2a26;--art-hi:#c4532d}
.big{grid-column:span 4;background:var(--sage)}.big .row{display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:center}
.c1{grid-column:span 2;background:var(--peach)}.c2{grid-column:span 3;background:var(--lav)}.c3{grid-column:span 3;background:var(--sky)}
.c1 .art,.c2 .art,.c3 .art{max-width:110px}
.notes{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.n{background:#fffaf1;border:1px solid #e8dcc8;border-radius:4px;padding:20px 22px;box-shadow:2px 3px 0 #e8dcc8}
.n:nth-child(2){transform:rotate(.6deg)}.n:nth-child(3){transform:rotate(-.5deg)}
.n b{font:500 20px/1.25 Fraunces,serif;display:block;margin-bottom:6px}.n span{font:600 18px/1 Caveat,cursive;color:var(--acc)}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:44px}
.ln{padding:14px 0;border-bottom:1px dashed #d8ccb8}.ln b{display:block;font:500 19px/1.3 Fraunces,serif}.ln span{color:var(--mut);font-size:15px}
.end{margin:96px 0 0;padding:52px 28px 120px;background:#efe6d6;text-align:center}
.end h2{margin:0 0 10px}.end p{color:var(--mut);margin:0 0 22px}.end .soc{display:flex;gap:22px;justify-content:center;flex-wrap:wrap;margin-top:26px}
@media (max-width:820px){.hero{grid-template-columns:1fr}.me .note,.me svg.arr{display:none}.grid{grid-template-columns:1fr}.big,.c1,.c2,.c3{grid-column:auto}.big .row,.notes,.cols{grid-template-columns:1fr}}`,
  body: () => `<div class="top"><a class="nm" href="#">${me.name}</a><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}${mail('Say hello', 'pill')}</nav></div>
<section class="hero"><div><h1>I study math and physics, and I <em>build things</em> people use.</h1><p>${me.long}</p><p>${me.looking}</p></div>
<div class="me">${photo()}<svg class="arr" viewBox="0 0 60 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 34C18 30 34 22 52 8"/><path d="M42 8h10v10"/></svg><div class="note">that’s me!</div></div></section>
<div class="wrap">
<h2 id="projects">Things I’ve made</h2><p class="lede">mostly for people I know, and all of them in use</p>
<div class="grid">
<div class="c big"><div class="row"><div><span class="k">${F.kicker}</span><h3>${F.name}</h3><p>${F.line}</p><p>${F.why}</p><div class="lk">${liveCode(F, '')}</div></div>${bracket()}</div></div>
${P.map((p, i) => `<div class="c c${i + 1}">${artFor(p.key)}<h3>${p.name}</h3><p>${p.line}</p><div class="lk">${liveCode(p, '')}</div></div>`).join('')}
</div>
<h2 id="writing">Notes &amp; essays</h2><p class="lede">${C.writingNote.toLowerCase()}</p>
<div class="notes">${W.map((w) => `<div class="n"><b>${w.title}</b><span>${w.blurb}</span></div>`).join('')}</div>
<h2 id="cv">Along the way</h2><p class="lede">work, teaching and contests</p>
<div class="cols"><div>${X.map((x) => `<div class="ln"><b>${x.role}</b><span>${x.org} · ${x.when}</span></div>`).join('')}</div>
<div>${A.map((x) => `<div class="ln"><b>${x.what}</b><span>${x.detail} · ${x.year}</span></div>`).join('')}${E.map((x) => `<div class="ln"><b>${x.what}</b><span>${x.where} · ${x.when}</span></div>`).join('')}</div></div>
</div>
<div class="end"><h2>Let’s talk</h2><p>${me.looking}</p>${mail('Write to me', 'pill')}<div class="soc">${socials()}</div></div>`,
},

// ───────────────────────────── 4. Bento grid
{
  slug: 'bento', title: 'Bento grid', family: 'Modern',
  note: 'Everything at once, in tidy tiles of different sizes. Each tile is one fact.',
  fonts: ['figtree'],
  css: `
body{background:#eceef2;color:#16181d;font:16px/1.5 Figtree,system-ui,sans-serif}
.w{max-width:1120px;margin:0 auto;padding:28px 20px 110px}
.g{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:minmax(150px,auto);gap:14px}
.t{background:#fff;border-radius:22px;padding:22px;display:flex;flex-direction:column;gap:8px;position:relative;overflow:hidden;color:inherit;text-decoration:none}
a.t:hover{box-shadow:0 0 0 2px #16181d}
.lab{font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#8a909c}
.hi{grid-column:span 2;grid-row:span 2;justify-content:flex-end;background:#16181d;color:#f4f5f7}
.hi h1{font-size:clamp(34px,4.2vw,50px);line-height:1.02;margin:0;font-weight:700;letter-spacing:-.03em}
.hi p{color:#b8bdc8;margin:6px 0 0;max-width:440px}
.ph{padding:0;background:#dfe3ea}.ph .photo{position:absolute;inset:0;color:#b4bbc7}
.cu{grid-column:span 2;grid-row:span 2;background:#e9f3ec;--art-line:#5f8f71;--art-box:#fff;--art-text:#16181d;--art-hi:#1f8a4c}
.cu h2{font-size:30px;margin:0;letter-spacing:-.02em}.cu .art{margin:auto 0 8px}
.chip{display:inline-flex;gap:6px;flex-wrap:wrap}.chip span{font-size:12px;font-weight:600;background:rgba(0,0,0,.06);padding:5px 9px;border-radius:99px}
.mini h3{margin:0;font-size:19px}.mini p{margin:0;color:#5d6370;font-size:14px}.mini .art{width:64px;margin-bottom:auto}
.aw{background:#fff6dc}.aw b{font-size:34px;line-height:1;letter-spacing:-.02em}
.ct{background:#3156f5;color:#fff;justify-content:space-between}.ct b{font-size:26px;line-height:1.1}.ct .lab{color:rgba(255,255,255,.75)}
.ct .go{align-self:flex-end;width:46px;height:46px;border-radius:50%;background:#fff;color:#3156f5;display:grid;place-items:center;font-size:22px}
.wide{grid-column:span 2}
.xp ul{list-style:none;margin:4px 0 0;padding:0}.xp li{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-top:1px solid #eef0f3;font-size:14px}.xp li span{color:#8a909c;white-space:nowrap}
.loc b{font-size:22px}.loc p{margin:0;color:#5d6370;font-size:14px}
.so{display:grid;grid-template-columns:1fr 1fr;gap:8px}.so a{background:#f1f3f6;border-radius:12px;padding:12px;color:#16181d;text-decoration:none;font-weight:600;font-size:14px}.so a:hover{background:#e3e7ee}
.wr p{margin:0;font-weight:600}.wr small{color:#8a909c}
.top{display:flex;justify-content:space-between;align-items:center;margin:0 4px 16px;font-weight:600}.top nav{display:flex;gap:18px}.top a{color:#16181d;text-decoration:none}
@media (max-width:900px){.g{grid-template-columns:repeat(2,1fr)}}
@media (max-width:560px){.g{grid-template-columns:1fr}.hi,.cu,.wide{grid-column:auto}.hi{grid-row:auto;min-height:300px}.ph{min-height:260px}}`,
  body: () => `<div class="w"><div class="top"><span>${me.name}</span><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}</nav></div><div class="g">
<div class="t hi"><span class="lab">Hi, I’m ${me.first}</span><h1>Math and physics student who builds software.</h1><p>${me.short}</p></div>
<div class="t ph">${photo()}</div>
${a(C.email.href, `<span class="lab">${me.looking.replace('Looking for', 'Open to')}</span><b>Contact me</b><span class="go">→</span>`, 't ct')}
<div class="t cu" id="projects"><span class="lab">Featured · ${F.kicker}</span><h2>${F.name}</h2><p style="margin:0;color:#44604f">${F.line}</p>${bracket()}<div class="chip">${F.tags.map((t) => `<span>${t}</span>`).join('')}</div><div style="display:flex;gap:16px;font-weight:600">${liveCode(F, '')}</div></div>
${P.map((p) => a(p.live || p.code, `${artFor(p.key)}<h3>${p.name}</h3><p>${p.line}</p>`, 't mini')).join('')}
<div class="t aw"><span class="lab">Contests</span><b>Bronze</b><span>ICPC regional, 2025</span></div>
<div class="t aw"><span class="lab">Olympiad</span><b>Silver</b><span>INOI 2023, top 30 in India</span></div>
<div class="t wide xp" id="cv"><span class="lab">Experience</span><ul>${X.map((x) => `<li><b>${x.role}</b><span>${x.when}</span></li>`).join('')}</ul></div>
<div class="t loc"><span class="lab">Studying at</span><b>${me.school}</b><p>Class of 2028 · ${E[1].what.replace(', Highest Honors', '')}, Highest Honors</p></div>
<div class="t wr" id="writing"><span class="lab">Writing</span>${W.slice(0, 2).map((w) => `<p>${w.title}</p>`).join('')}<small>${C.writingNote}</small></div>
<div class="t wide"><span class="lab">Elsewhere</span><div class="so">${socials()}</div></div>
<div class="t wide"><span class="lab">Tools</span><div class="chip">${S.map((s) => `<span>${s}</span>`).join('')}</div></div>
</div></div>`,
},

// ───────────────────────────── 5. Playful
{
  slug: 'playful', title: 'Playful', family: 'Colorful',
  note: 'Bright, rounded and a bit bouncy, like joshwcomeau.com, with wavy section edges.',
  fonts: ['nunito'],
  css: `
:root{--deep:#2a1b5e;--pink:#ff4f8b;--yel:#ffd23f;--mint:#3ddc97;--sky:#4cc9f0;--ink:#1c1530;--bg:#fffaf3}
body{background:var(--bg);color:var(--ink);font:18px/1.6 Nunito,system-ui,sans-serif}
.hero{background:var(--deep);color:#fff;padding:26px 24px 0;position:relative}
.top{max-width:1080px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
.logo{font-weight:900;font-size:22px;color:#fff;text-decoration:none}.logo i{color:var(--yel);font-style:normal}
.top nav{display:flex;gap:6px;flex-wrap:wrap}.top nav a{color:#fff;text-decoration:none;font-weight:800;padding:8px 14px;border-radius:99px}.top nav a:hover{background:rgba(255,255,255,.12)}
.hin{max-width:1080px;margin:0 auto;padding:70px 0 120px;display:grid;grid-template-columns:1.4fr .6fr;gap:40px;align-items:center}
.hin h1{font-size:clamp(40px,6vw,70px);line-height:1.02;font-weight:900;margin:0 0 20px;letter-spacing:-.02em}
.hin h1 span{background:linear-gradient(90deg,var(--yel),var(--pink));-webkit-background-clip:text;background-clip:text;color:transparent}
.hin p{font-size:20px;color:#d9d1f5;margin:0 0 26px;max-width:560px}
.b{display:inline-block;background:var(--pink);color:#fff;text-decoration:none;font-weight:900;padding:14px 24px;border-radius:16px;box-shadow:0 6px 0 #c22a64;transition:transform .15s,box-shadow .15s}
.b:hover{transform:translateY(-3px) rotate(-1deg);box-shadow:0 9px 0 #c22a64}.b:active{transform:translateY(4px);box-shadow:0 2px 0 #c22a64}
.ph{position:relative}.ph .photo{aspect-ratio:1;border-radius:32px;background:#3d2b80;color:#7f6cc4;transform:rotate(3deg);border:6px solid var(--yel)}
.dots{position:absolute;inset:auto -14px -18px auto;display:flex;gap:8px}.dots i{width:18px;height:18px;border-radius:50%;display:block}
.wave{display:block;width:100%;height:70px;position:absolute;left:0;bottom:-1px}
.w{max-width:1080px;margin:0 auto;padding:0 24px}
h2{font-size:42px;font-weight:900;margin:90px 0 30px;letter-spacing:-.02em}h2 small{display:block;font-size:16px;color:var(--pink);letter-spacing:.1em;text-transform:uppercase}
.feat{display:grid;grid-template-columns:1fr 1fr;gap:34px;align-items:center;background:#fff;border:3px solid var(--ink);border-radius:28px;padding:34px;box-shadow:10px 10px 0 var(--mint)}
.feat h3{font-size:34px;font-weight:900;margin:0 0 10px}.feat ul{padding-left:20px;margin:12px 0}.feat li{margin:4px 0}
.feat .art{--art-line:#2a1b5e;--art-box:#fff;--art-text:#1c1530;--art-hi:#ff4f8b}
.lk{display:flex;gap:12px;flex-wrap:wrap}.lk a{font-weight:900;color:var(--ink);text-decoration:none;background:var(--yel);padding:8px 16px;border-radius:12px}.lk a:hover{background:var(--mint)}
.three{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:30px}
.card{border-radius:24px;padding:26px;transition:transform .2s}.card:hover{transform:translateY(-6px) rotate(1deg)}
.card .art{width:80px;margin-bottom:14px}.card h3{margin:0 0 6px;font-size:23px;font-weight:900}.card p{margin:0 0 16px;font-size:16px}
.card:nth-child(1){background:#e4f8ff}.card:nth-child(2){background:#fff1c9}.card:nth-child(3){background:#e6fbef}
.posts{display:grid;gap:14px}.post{display:flex;gap:18px;align-items:center;background:#fff;border-radius:18px;padding:18px 22px;border:2px solid #eee4d6}
.post i{font-style:normal;font-size:26px}.post b{font-size:19px}.post span{color:#7a7088;font-size:15px;display:block}
.cv{display:grid;grid-template-columns:1fr 1fr;gap:24px}.box{background:#fff;border-radius:24px;padding:24px 26px;border:2px solid #eee4d6}
.box h3{margin:0 0 10px;font-size:20px;font-weight:900}.row{padding:10px 0;border-top:2px dotted #eee4d6}.row:first-of-type{border:0}.row b{display:block}.row span{color:#7a7088;font-size:15px}
.foot{margin-top:100px;background:var(--deep);color:#fff;text-align:center;padding:70px 24px 120px;position:relative}
.foot h2{margin:0 0 12px;color:#fff}.foot p{color:#d9d1f5}.foot .soc{display:flex;gap:18px;justify-content:center;flex-wrap:wrap;margin-top:28px}.foot .soc a{color:var(--yel);font-weight:800}
@media (max-width:820px){.hin,.feat,.three,.cv{grid-template-columns:1fr}.ph{max-width:260px}}`,
  body: () => {
    const wave = (fill) => `<svg class="wave" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true"><path fill="${fill}" d="M0 40C120 10 240 10 360 34s240 36 360 14 240-38 360-30 240 30 360 22V70H0z"/></svg>`;
    return `<header class="hero"><div class="top"><a class="logo" href="#">saayan<i>.</i></a><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}</nav></div>
<div class="hin"><div><h1>Hi! I’m ${me.first}.<br><span>I like making things work.</span></h1><p>${me.long}</p>${mail('Contact me ✉', 'b')}</div>
<div class="ph">${photo()}<div class="dots"><i style="background:var(--mint)"></i><i style="background:var(--sky)"></i><i style="background:var(--pink)"></i></div></div></div>${wave('#fffaf3')}</header>
<div class="w"><h2 id="projects"><small>Things I made</small>Projects</h2>
<div class="feat"><div><h3>${F.name} 🎱</h3><p>${F.line}</p><ul>${F.points.slice(0, 3).map((x) => `<li>${x}</li>`).join('')}</ul><div class="lk">${liveCode(F, '')}</div></div>${bracket()}</div>
<div class="three">${P.map((p) => `<div class="card">${artFor(p.key)}<h3>${p.name}</h3><p>${p.line}</p><div class="lk">${liveCode(p, '')}</div></div>`).join('')}</div>
<h2 id="writing"><small>${C.writingNote}</small>Writing</h2><div class="posts">${W.map((w, i) => `<div class="post"><i>${['✏️', '↩️', '🧩'][i]}</i><div><b>${w.title}</b><span>${w.blurb}</span></div></div>`).join('')}</div>
<h2 id="cv"><small>The short version</small>CV</h2><div class="cv">
<div class="box"><h3>Experience</h3>${X.map((x) => `<div class="row"><b>${x.role}</b><span>${x.org} · ${x.when}</span></div>`).join('')}</div>
<div class="box"><h3>Awards</h3>${A.map((x) => `<div class="row"><b>${x.what}</b><span>${x.detail} · ${x.year}</span></div>`).join('')}<h3 style="margin-top:20px">Education</h3>${E.map((x) => `<div class="row"><b>${x.what}</b><span>${x.where} · ${x.when}</span></div>`).join('')}</div></div></div>
<footer class="foot"><h2>Let’s build something</h2><p>${me.looking}</p>${mail('Contact me ✉', 'b')}<div class="soc">${socials()}</div></footer>`;
  },
},

// ───────────────────────────── 6. Pool table
{
  slug: 'pool-table', title: 'Pool table', family: 'Themed',
  note: 'The top of the page is a pool table, and the balls are the menu. A nod to Cue Ball without being a gimmick below the fold.',
  fonts: ['young-serif', 'public-sans'],
  css: `
:root{--felt:#1f6e4a;--wood:#5a3720;--cream:#f5efe1;--ink:#1d1a16;--brass:#c9a227}
body{background:var(--cream);color:var(--ink);font:17px/1.65 "Public Sans",system-ui,sans-serif}
.room{background:#14110e;padding:34px 18px 46px}
.table{position:relative;max-width:1060px;margin:0 auto;aspect-ratio:2/1;border-radius:34px;background:linear-gradient(145deg,#6d4426,var(--wood) 40%,#3e2515);padding:32px;box-shadow:0 30px 60px rgba(0,0,0,.5),inset 0 2px 0 rgba(255,255,255,.12)}
.felt{position:relative;height:100%;border-radius:10px;background:radial-gradient(ellipse at 50% 45%,#2b8a5d,var(--felt) 60%,#175438);box-shadow:inset 0 0 40px rgba(0,0,0,.45);overflow:hidden}
.pk{position:absolute;width:44px;height:44px;border-radius:50%;background:#0b0907;box-shadow:inset 0 3px 8px #000}
.pk.a{left:-6px;top:-6px}.pk.b{right:-6px;top:-6px}.pk.c{left:-6px;bottom:-6px}.pk.d{right:-6px;bottom:-6px}.pk.e{left:calc(50% - 22px);top:-14px}.pk.f{left:calc(50% - 22px);bottom:-14px}
.spot{position:absolute;left:72%;top:50%;width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.35)}
.title{position:absolute;left:7%;top:50%;transform:translateY(-50%);color:var(--cream);max-width:48%}
.title h1{font:400 clamp(30px,4.6vw,58px)/1.02 "Young Serif",serif;margin:0 0 12px;text-shadow:0 2px 0 rgba(0,0,0,.25)}
.title p{margin:0;color:#cfe5d6;font-size:clamp(14px,1.6vw,18px)}
.bl{position:absolute;display:flex;flex-direction:column;align-items:center;gap:6px;text-decoration:none;color:var(--cream);font:600 13px/1 "Public Sans",sans-serif;letter-spacing:.06em;text-transform:uppercase;transition:transform .25s}
.bl:hover{transform:translateY(-4px) scale(1.05)}.bl .ball{filter:drop-shadow(0 6px 5px rgba(0,0,0,.4));width:clamp(38px,5.8vw,64px);height:auto}
.b1{left:64%;top:16%}.b2{left:78%;top:30%}.b3{left:66%;top:56%}.b8{left:82%;top:62%}
.cue{position:absolute;left:44%;top:78%;width:30%;height:9px;border-radius:5px;background:linear-gradient(90deg,#f1e2bf 0 6%,#2a73b8 6% 8%,#d9b77e 8% 60%,#3a2413 60%);transform:rotate(-14deg);transform-origin:right;box-shadow:0 4px 6px rgba(0,0,0,.35)}
.w{max-width:1000px;margin:0 auto;padding:0 24px}
.sec{display:grid;grid-template-columns:220px 1fr;gap:36px;padding:64px 0;border-bottom:1px solid #e1d7c2}
.sec .hd{display:flex;gap:14px;align-items:flex-start}.sec .hd h2{font:400 28px/1.1 "Young Serif",serif;margin:6px 0 0}
.feat{display:grid;grid-template-columns:1.1fr .9fr;gap:28px;align-items:center;background:#fffbf1;border:1px solid #e1d7c2;border-radius:14px;padding:26px;margin-bottom:22px}
.feat h3{font:400 26px/1.1 "Young Serif",serif;margin:0 0 8px}.feat p{margin:0 0 10px}.feat .art{--art-line:#1f6e4a;--art-box:#fff;--art-text:#1d1a16;--art-hi:#1f6e4a}
.lk{display:flex;gap:16px;font-weight:600}.lk a{color:var(--felt)}
.it{display:grid;grid-template-columns:56px 1fr;gap:18px;padding:16px 0;border-top:1px dashed #e1d7c2}.it .art{width:56px}
.it h3{margin:0;font-size:18px}.it p{margin:2px 0 6px;color:#5d564b}
.row{display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-top:1px dashed #e1d7c2}.row:first-child{border:0}.row span{color:#8a8172;white-space:nowrap}
.k{font:600 12px/1 "Public Sans";letter-spacing:.12em;text-transform:uppercase;color:#8a8172;margin:24px 0 6px}
.end{text-align:center;padding:70px 24px 120px}.end h2{font:400 34px/1.1 "Young Serif",serif;margin:0 0 10px}
.btn{display:inline-block;margin-top:14px;background:var(--felt);color:#fff;text-decoration:none;font-weight:700;padding:13px 22px;border-radius:99px}.btn:hover{background:#175438}
.soc{display:flex;gap:18px;justify-content:center;margin-top:22px;flex-wrap:wrap}.soc a{color:var(--ink)}
@media (max-width:760px){.table{aspect-ratio:auto;padding:18px;border-radius:24px}.felt{min-height:440px}.title{left:7%;right:7%;top:12%;transform:none;max-width:none}
.b1{left:10%;top:62%}.b2{left:34%;top:70%}.b3{left:58%;top:62%}.b8{left:78%;top:72%}.cue,.spot{display:none}.sec,.feat{grid-template-columns:1fr}.sec{gap:18px}}`,
  body: () => `<div class="room"><div class="table"><div class="felt"><i class="pk a"></i><i class="pk b"></i><i class="pk c"></i><i class="pk d"></i><i class="pk e"></i><i class="pk f"></i><i class="spot"></i>
<div class="title"><h1>${me.name}</h1><p>${me.short}</p></div>
<a class="bl b1" href="#projects">${ball(1)}Projects</a><a class="bl b2" href="#writing">${ball(2)}Writing</a><a class="bl b3" href="#cv">${ball(3)}CV</a>${a(C.email.href, ball(8) + 'Contact', 'bl b8')}<i class="cue"></i>
</div></div></div>
<div class="w">
<div class="sec" id="projects"><div class="hd">${ball(1, 40)}<h2>Projects</h2></div><div>
<div class="feat"><div><h3>${F.name}</h3><p>${F.line}</p><p style="color:#5d564b">${F.why}</p><div class="lk">${liveCode(F, '')}</div></div>${bracket()}</div>
${P.map((p) => `<div class="it">${artFor(p.key)}<div><h3>${p.name}</h3><p>${p.line}</p><div class="lk">${liveCode(p, '')}</div></div></div>`).join('')}</div></div>
<div class="sec" id="writing"><div class="hd">${ball(2, 40)}<h2>Writing</h2></div><div>${W.map((w) => `<div class="row"><b>${w.title}</b><span>${w.date}</span></div>`).join('')}</div></div>
<div class="sec" id="cv"><div class="hd">${ball(3, 40)}<h2>CV</h2></div><div>
<div class="k">Experience</div>${X.map((x) => `<div class="row"><span style="color:inherit"><b>${x.role}</b>, ${x.org}</span><span>${x.when}</span></div>`).join('')}
<div class="k">Awards</div>${A.map((x) => `<div class="row"><span style="color:inherit"><b>${x.what}</b>, ${x.detail}</span><span>${x.year}</span></div>`).join('')}
<div class="k">Education</div>${E.map((x) => `<div class="row"><span style="color:inherit"><b>${x.what}</b>, ${x.where}</span><span>${x.when}</span></div>`).join('')}</div></div>
</div>
<div class="end">${ball(8, 56)}<h2>Rack ’em up</h2><p>${me.looking}</p>${mail('Contact me', 'btn')}<div class="soc">${socials()}</div></div>`,
},
];
