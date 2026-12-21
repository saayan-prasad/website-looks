import { C, a, link, mail, socials, esc, bracket, othello, mines, code, artFor, ball, photo } from './kit.mjs';
const { me, featured: F, projects: P, awards: A, experience: X, education: E, skills: S, writing: W } = C;
const liveCode = (p, sep = ' · ') => [p.live && a(p.live, 'Live'), p.code && a(p.code, 'Code')].filter(Boolean).join(sep);

export default [
// ───────────────────────────── 19. Blueprint
{
  slug: 'blueprint', title: 'Blueprint', family: 'Technical',
  note: 'An engineering drawing: white lines on blueprint blue, dimension arrows and a title block in the corner.',
  fonts: ['ibm-plex-mono', 'space-grotesk'],
  css: `
:root{--bp:#174a8b;--ln:rgba(255,255,255,.85);--fa:rgba(255,255,255,.14)}
body{background:var(--bp);color:#fff;font:15px/1.65 "IBM Plex Mono",monospace;
 background-image:linear-gradient(var(--fa) 1px,transparent 1px),linear-gradient(90deg,var(--fa) 1px,transparent 1px),linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px);
 background-size:100px 100px,100px 100px,20px 20px,20px 20px}
.sheet{max-width:1120px;margin:26px auto 110px;border:2px solid var(--ln);padding:8px}.in{border:1px solid var(--ln);padding:40px 44px;position:relative}
.top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:12px;letter-spacing:.14em;text-transform:uppercase}.top nav{display:flex;gap:18px}.top a{color:#fff}
h1{font:600 clamp(44px,7vw,92px)/1 "Space Grotesk",sans-serif;letter-spacing:-.03em;margin:60px 0 10px}
.dim{display:flex;align-items:center;gap:10px;font-size:12px;opacity:.85;max-width:560px;margin-bottom:30px}.dim i{flex:1;height:1px;background:#fff;position:relative}
.dim i::before,.dim i::after{content:"";position:absolute;top:-4px;width:0;height:0;border:4px solid transparent}.dim i::before{left:-1px;border-right-color:#fff;border-left:0}.dim i::after{right:-1px;border-left-color:#fff;border-right:0}
.lead{display:grid;grid-template-columns:1fr 220px;gap:40px;align-items:start}.lead p{margin:0 0 12px;max-width:620px}
.lead .photo{aspect-ratio:1;border:1.5px dashed #fff;color:rgba(255,255,255,.4)}
.tag{display:inline-block;border:1.5px solid #fff;padding:12px 18px;color:#fff;text-decoration:none;text-transform:uppercase;letter-spacing:.1em;font-size:13px;margin-top:10px}.tag:hover{background:#fff;color:var(--bp)}
h2{font:500 13px/1 "IBM Plex Mono";letter-spacing:.18em;text-transform:uppercase;margin:70px 0 22px;display:flex;gap:14px;align-items:center}h2 b{border:1.5px solid #fff;border-radius:50%;width:30px;height:30px;display:grid;place-items:center;font-weight:500}
h2::after{content:"";flex:1;border-top:1px dashed rgba(255,255,255,.6)}
.part{display:grid;grid-template-columns:1fr 1fr;gap:36px;align-items:center;border:1px solid rgba(255,255,255,.5);padding:26px;position:relative}
.part .art{--art-line:#fff;--art-box:transparent;--art-text:#fff;--art-hi:#ff9d5c}
.part h3,.sm h3{font:600 26px/1.1 "Space Grotesk",sans-serif;margin:0 0 8px}.part p{margin:0 0 10px}.part ul{padding-left:18px;margin:8px 0}
.callout{position:absolute;right:-1px;top:-1px;background:#fff;color:var(--bp);font-size:11px;letter-spacing:.12em;padding:4px 10px}
.sms{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:20px}.sm{border:1px solid rgba(255,255,255,.5);padding:18px}.sm .art{width:70px;margin-bottom:12px;--art-board:transparent;--art-dark:#fff;--art-light:transparent;--art-grid:rgba(255,255,255,.5);--art-cover:transparent;--art-open:rgba(255,255,255,.12);--art-line:#fff;--art-hi:#ff9d5c}
.sm h3{font-size:19px}.sm p{margin:0 0 8px;font-size:14px}
a{color:#fff}
.spec{width:100%;border-collapse:collapse}.spec td{border:1px solid rgba(255,255,255,.5);padding:8px 12px;vertical-align:top}.spec td:first-child{width:130px;opacity:.85}
.tb{margin-top:60px;margin-left:auto;width:min(460px,100%);border:1.5px solid #fff;display:grid;grid-template-columns:1fr 1fr;font-size:11px;letter-spacing:.08em;text-transform:uppercase}
.tb div{border:1px solid rgba(255,255,255,.6);padding:8px 10px}.tb b{display:block;font:600 15px/1.3 "Space Grotesk";text-transform:none;letter-spacing:0;margin-top:3px}.tb .w2{grid-column:1/3}
@media (max-width:760px){.in{padding:24px 18px}.lead,.part,.sms{grid-template-columns:1fr}.lead .photo{max-width:180px}}`,
  body: () => `<div class="sheet"><div class="in"><div class="top"><span>Drawing no. SP-2028</span><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}${mail('Contact')}</nav></div>
<h1>${me.name}</h1><div class="dim"><span>math</span><i></i><span>physics</span><i></i><span>software</span></div>
<div class="lead"><div><p>${me.long}</p><p>${me.looking}</p>${mail('Contact me →', 'tag')}</div>${photo()}</div>
<h2 id="projects"><b>A</b>Main assembly</h2>
<div class="part"><span class="callout">PART A-1 · ${F.year}</span><div><h3>${F.name}</h3><p>${F.line}</p><ul>${F.points.map((x) => `<li>${x}</li>`).join('')}</ul><p>${liveCode(F)}</p></div>${bracket()}</div>
<div class="sms">${P.map((p, i) => `<div class="sm">${artFor(p.key)}<h3>A-${i + 2} ${p.name}</h3><p>${p.line}</p><p>${liveCode(p)}</p></div>`).join('')}</div>
<h2 id="cv"><b>B</b>Specifications</h2>
<table class="spec">${A.map((x) => `<tr><td>${x.year}</td><td>${x.what}, ${x.detail}</td></tr>`).join('')}${X.map((x) => `<tr><td>${x.when}</td><td>${x.role}, ${x.org}</td></tr>`).join('')}${E.map((x) => `<tr><td>${x.when}</td><td>${x.what}</td></tr>`).join('')}</table>
<h2 id="writing"><b>C</b>Notes</h2><table class="spec">${W.map((w, i) => `<tr><td>Note ${i + 1}</td><td>${w.title} (${w.date})</td></tr>`).join('')}</table>
<div class="tb"><div class="w2">Project<b>${me.name}: portfolio</b></div><div>Drawn by<b>S. Prasad</b></div><div>Scale<b>1 : 1</b></div><div>School<b>${me.school}</b></div><div>Sheet<b>1 of 1</b></div><div class="w2">Links<b>${socials('', ' · ')}</b></div></div></div></div>`,
},

// ───────────────────────────── 20. Night sky
{
  slug: 'night-sky', title: 'Night sky', family: 'Atmospheric',
  note: 'A dark night sky where the menu is a small constellation. Calm, with a physics feel.',
  fonts: ['literata', 'outfit'],
  css: `
:root{--sky:#070b1d;--ink:#e9ecf7;--mut:#9aa3c7;--gold:#ffd88a}
body{background:var(--sky);color:var(--ink);font:17px/1.7 Outfit,system-ui,sans-serif;
 background-image:radial-gradient(1.2px 1.2px at 12% 18%,#fff 98%,transparent),radial-gradient(1px 1px at 72% 9%,#fff 98%,transparent),radial-gradient(1.4px 1.4px at 42% 32%,#cfd8ff 98%,transparent),radial-gradient(1px 1px at 88% 42%,#fff 98%,transparent),radial-gradient(1px 1px at 22% 63%,#fff 98%,transparent),radial-gradient(1.3px 1.3px at 64% 71%,#fff 98%,transparent),radial-gradient(1px 1px at 5% 88%,#cfd8ff 98%,transparent),radial-gradient(1px 1px at 93% 86%,#fff 98%,transparent),radial-gradient(1px 1px at 52% 94%,#fff 98%,transparent),radial-gradient(900px 600px at 80% -10%,#1b2554,transparent),radial-gradient(800px 500px at -10% 40%,#151a3e,transparent);
 background-size:420px 420px,380px 380px,520px 520px,460px 460px,400px 400px,540px 540px,430px 430px,470px 470px,390px 390px,100% 100%,100% 100%;background-attachment:fixed}
.w{max-width:1040px;margin:0 auto;padding:30px 24px 110px}
.hero{display:grid;grid-template-columns:1fr 1fr;gap:30px;align-items:center;min-height:82vh}
.hero h1{font:300 clamp(44px,6vw,76px)/1.04 Literata,serif;margin:0 0 18px;letter-spacing:-.02em}.hero h1 i,.hero h1 .y{color:var(--gold)}.hero h1 .v{color:#8fc7ff}
.hero p{color:var(--mut);margin:0 0 10px;max-width:470px}
.btn{display:inline-block;margin-top:14px;border:1px solid var(--gold);color:var(--gold);text-decoration:none;padding:12px 22px;border-radius:99px}.btn:hover{background:var(--gold);color:var(--sky)}
.con{position:relative;width:100%;aspect-ratio:1}
.con svg{position:absolute;inset:0;width:100%;height:100%}
.st{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--ink);text-decoration:none;font-size:14px;letter-spacing:.08em;text-transform:uppercase}
.st i{width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 0 12px 4px rgba(180,200,255,.55),0 0 34px 10px rgba(120,140,255,.25);transition:transform .25s}
.st:hover i{transform:scale(1.5);background:var(--gold)}.st:hover{color:var(--gold)}
.st.me i{width:20px;height:20px;background:var(--gold);box-shadow:0 0 18px 6px rgba(255,216,138,.6)}
.st .photo{width:86px;height:86px;border-radius:50%;background:rgba(255,255,255,.06);color:#4b5786;border:1px solid rgba(255,255,255,.2)}.st .photo span{display:none}
h2{font:300 40px/1.1 Literata,serif;margin:80px 0 26px}
.card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:26px;backdrop-filter:blur(2px)}
.feat{display:grid;grid-template-columns:1fr 1fr;gap:30px;align-items:center}.feat h3{font:400 30px/1.1 Literata,serif;margin:0 0 10px}.feat p{color:var(--mut);margin:0 0 10px}
.feat .art{--art-line:#5b67a3;--art-box:#0d1330;--art-text:#e9ecf7;--art-hi:#c8a75c}
.three{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:18px}.three h3{margin:0 0 6px;font-weight:500}.three p{color:var(--mut);margin:0 0 10px;font-size:15px}
.three .art{width:56px;margin-bottom:12px;opacity:.9}
a{color:var(--gold)}
.list .r{display:flex;justify-content:space-between;gap:20px;padding:14px 0;border-bottom:1px solid rgba(255,255,255,.1)}.list .r span{color:var(--mut);white-space:nowrap}
.soc{display:flex;gap:22px;flex-wrap:wrap;margin-top:60px}
@media (max-width:820px){.hero,.feat,.three{grid-template-columns:1fr}.hero{min-height:0;padding-top:40px}.con{max-width:420px;margin:0 auto}.list .r{flex-direction:column;gap:0}}`,
  body: () => `<div class="w"><section class="hero"><div><h1>Hello, I’m ${me.first}.<br>I <span class="v">study</span> the <i>physical</i> and the <i>abstract</i>, and <span class="v">build</span> <span class="y">software</span>.</h1><p>${me.short}</p><p>${me.looking}</p>${mail('Contact me', 'btn')}</div>
<div class="con"><svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="rgba(200,210,255,.35)" stroke-width=".35" fill="none"><path d="M50 48L22 24L18 64M50 48L78 26M50 48L74 74L18 64"/></g></svg>
<div class="st me" style="left:50%;top:48%">${photo()}</div><a class="st" style="left:22%;top:24%" href="#projects"><i></i>Projects</a><a class="st" style="left:78%;top:26%" href="#writing"><i></i>Writing</a>
<a class="st" style="left:18%;top:64%" href="#cv"><i></i>CV</a>${a(C.email.href, '<i></i>Contact', 'st', 'style="left:74%;top:74%"')}</div></section>
<h2 id="projects">Projects</h2><div class="card feat"><div><h3>${F.name}</h3><p>${F.line}</p><p>${F.why}</p><p>${liveCode(F)}</p></div>${bracket()}</div>
<div class="three">${P.map((p) => `<div class="card">${artFor(p.key)}<h3>${p.name}</h3><p>${p.line}</p><p>${liveCode(p)}</p></div>`).join('')}</div>
<h2 id="cv">Along the way</h2><div class="list">${[...A.map((x) => [x.what, x.year]), ...X.map((x) => [`${x.role}, ${x.org}`, x.when]), ...E.map((x) => [x.what, x.when])].map(([t, y]) => `<div class="r"><b style="font-weight:500">${t}</b><span>${y}</span></div>`).join('')}</div>
<h2 id="writing">Writing</h2><div class="list">${W.map((w) => `<div class="r"><b style="font-weight:500">${w.title}</b><span>${w.date}</span></div>`).join('')}</div>
<div class="soc">${socials()}</div></div>`,
},

// ───────────────────────────── 21. Sideways slides
{
  slug: 'slides', title: 'Sideways slides', family: 'Interactive',
  note: 'On a laptop, the site is a row of full-screen slides you move through sideways, like a short talk. On a phone it scrolls normally.',
  fonts: ['dm-sans', 'instrument-serif'],
  css: `
html,body{height:100%}body{color:#141414;font:18px/1.6 "DM Sans",system-ui,sans-serif;overflow:hidden}
.deck{display:flex;height:100vh;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:none}.deck::-webkit-scrollbar{display:none}
.sl{flex:0 0 100vw;height:100vh;scroll-snap-align:start;display:flex;flex-direction:column;padding:28px 9vw 140px;position:relative;overflow:auto}
.sl:nth-child(1){background:#f4efe6}.sl:nth-child(2){background:#dfe9e1}.sl:nth-child(3){background:#e6e4f3}.sl:nth-child(4){background:#f6e3d6}.sl:nth-child(5){background:#e1ebf2}.sl:nth-child(6){background:#141414;color:#f4efe6}
.no{flex:none;font-size:15px;font-weight:600;line-height:1.5;opacity:.75;margin-bottom:28px}
.in{width:100%;max-width:1100px;margin:auto}
h1{font:400 clamp(54px,8.5vw,128px)/.95 "Instrument Serif",serif;margin:0 0 22px;letter-spacing:-.02em}
h2{font:400 clamp(44px,6vw,86px)/1 "Instrument Serif",serif;margin:0 0 20px}
.two{display:grid;grid-template-columns:1.1fr .9fr;gap:56px;align-items:center}
.lead{font-size:clamp(19px,1.7vw,23px);max-width:620px;margin:0 0 14px}
.photo{aspect-ratio:4/5;border-radius:220px 220px 16px 16px;background:#e4dccd;color:#c3b8a3;max-width:340px;justify-self:center;width:100%}
.btn{display:inline-block;margin-top:12px;background:#141414;color:#f4efe6;text-decoration:none;font-weight:600;padding:14px 24px;border-radius:99px}.btn:hover{background:#3b5bdb}
.sl:nth-child(6) .btn{background:#f4efe6;color:#141414}
.art{--art-line:#4d7a5b;--art-box:#fff;--art-text:#141414;--art-hi:#2e6b45}
ul{padding-left:20px}li{margin:4px 0}
a{color:inherit;text-underline-offset:3px}
.gr3{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}.gr3 .art{width:90px;margin-bottom:14px}.gr3 h3{margin:0 0 6px;font-size:22px}.gr3 p{margin:0 0 10px;font-size:16px}
.rows .r{display:grid;grid-template-columns:150px 1fr;gap:20px;padding:9px 0;line-height:1.45;border-top:1px solid rgba(0,0,0,.15)}.rows .r span{opacity:.65}
.step{position:fixed;left:9vw;right:9vw;bottom:66px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;z-index:5;pointer-events:none}.step>*{pointer-events:auto}
.step button{font:600 16px/1 "DM Sans",sans-serif;color:#141414;background:rgba(255,255,255,.72);border:0;border-radius:99px;padding:13px 20px;cursor:pointer;justify-self:start}.step .nx{justify-self:end}.step button:hover{background:#141414;color:#fff}
.ctl{display:flex;gap:8px}.ctl a{width:9px;height:9px;border-radius:99px;background:rgba(0,0,0,.25);transition:width .2s}.ctl a.on{width:28px;background:#141414}.dk .ctl a{background:rgba(255,255,255,.35)}.dk .ctl a.on{background:#fff}
.menu{position:fixed;top:28px;right:9vw;display:flex;gap:20px;z-index:5;font-size:15px}.menu a{text-decoration:none}
@media (max-width:820px){html,body{height:auto}body{overflow:auto}.deck{display:block;height:auto;overflow:visible}.sl{height:auto;min-height:0;padding:70px 24px}.two,.gr3{grid-template-columns:1fr}.step{display:none}.menu{position:absolute;right:24px}.rows .r{grid-template-columns:1fr;gap:0}}`,
  body: () => `<nav class="menu">${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}</nav><main class="deck">
<section class="sl" id="hi"><span class="no">1 / 6</span><div class="in two"><div><h1>${me.name}</h1><p class="lead">${me.short}</p><p>${me.looking}</p>${mail('Contact me', 'btn')}</div>${photo()}</div></section>
<section class="sl" id="projects"><span class="no">2 / 6 · Featured project</span><div class="in two"><div><h2>${F.name}</h2><p class="lead">${F.line}</p><ul>${F.points.slice(0, 3).map((x) => `<li>${x}</li>`).join('')}</ul><p>${liveCode(F)}</p></div>${bracket()}</div></section>
<section class="sl"><span class="no">3 / 6 · More projects</span><div class="in"><h2>Smaller things</h2><div class="gr3">${P.map((p) => `<div>${artFor(p.key)}<h3>${p.name}</h3><p>${p.line}</p><p>${liveCode(p)}</p></div>`).join('')}</div></div></section>
<section class="sl" id="cv"><span class="no">4 / 6 · CV</span><div class="in"><h2>Contests and work</h2><div class="rows">${A.map((x) => `<div class="r"><span>${x.year}</span><b>${x.what} <span style="font-weight:400">· ${x.detail}</span></b></div>`).join('')}${X.map((x) => `<div class="r"><span>${x.when}</span><b>${x.role} <span style="font-weight:400">· ${x.org}</span></b></div>`).join('')}${E.map((x) => `<div class="r"><span>${x.when}</span><b>${x.what}</b></div>`).join('')}</div></div></section>
<section class="sl" id="writing"><span class="no">5 / 6 · Writing</span><div class="in"><h2>Writing</h2><div class="rows">${W.map((w) => `<div class="r"><span>${w.date}</span><b>${w.title}</b></div>`).join('')}</div></div></section>
<section class="sl" id="contact"><span class="no">6 / 6</span><div class="in"><h2>Let’s talk.</h2><p class="lead">${me.looking}</p>${mail('Contact me', 'btn')}<p style="margin-top:30px">${socials('', ' · ')}</p></div></section></main>
<div class="step"><button class="pv"></button><nav class="ctl" aria-label="Slides"></nav><button class="nx"></button></div>`,
  js: `var N=['Hello','Cue Ball','More projects','CV','Writing','Contact'],pv=document.querySelector('.pv'),nx=document.querySelector('.nx');
var d=document.querySelector('.deck'),S=[...d.children],ctl=document.querySelector('.ctl');
S.forEach(function(s,i){var x=document.createElement('a');x.href='#'+(s.id||'');x.setAttribute('aria-label','Slide '+(i+1));x.onclick=function(e){e.preventDefault();go(i)};ctl.appendChild(x)});
function cur(){return Math.round(d.scrollLeft/innerWidth)}function go(i){i=Math.max(0,Math.min(S.length-1,i));d.scrollTo({left:i*innerWidth})}
function mark(){var c=cur();[...ctl.children].forEach(function(x,i){x.classList.toggle('on',i===c)});pv.textContent='← '+(N[c-1]||'');nx.textContent=(N[c+1]||'')+' →';pv.style.visibility=c>0?'':'hidden';nx.style.visibility=c<S.length-1?'':'hidden';document.querySelector('.step').classList.toggle('dk',c===S.length-1)}d.addEventListener('scroll',mark,{passive:true});mark();
pv.onclick=function(){go(cur()-1)};nx.onclick=function(){go(cur()+1)};
d.addEventListener('wheel',function(e){if(innerWidth<=820||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;var s=e.target.closest('.sl');if(s&&s.scrollHeight>s.clientHeight+2)return;e.preventDefault();d.scrollLeft+=e.deltaY},{passive:false});
document.querySelectorAll('a[href^="#"]').forEach(function(l){var id=l.getAttribute('href').slice(1),i=S.findIndex(function(s){return s.id===id});if(i>=0&&!l.closest('.ctl'))l.addEventListener('click',function(e){if(innerWidth>820){e.preventDefault();go(i)}})});`,
},

// ───────────────────────────── 22. Risograph poster
{
  slug: 'riso', title: 'Risograph poster', family: 'Graphic',
  note: 'A two-color print look: pink and blue inks overlapping, big condensed type and slightly off registration.',
  fonts: ['archivo', 'space-grotesk'],
  css: `
:root{--pink:#ff4fa3;--blue:#1d5bd8;--paper:#f6f1e7}
body{background:var(--paper);color:var(--blue);font:17px/1.55 "Space Grotesk",sans-serif}
body::before{content:"";position:fixed;inset:0;pointer-events:none;opacity:.22;mix-blend-mode:multiply;z-index:1;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.w{max-width:1180px;margin:0 auto;padding:26px 26px 110px;position:relative}
.top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-weight:700;text-transform:uppercase;letter-spacing:.06em;font-size:14px}.top nav{display:flex;gap:18px}.top a{color:var(--blue);text-decoration:none}.top a:hover{color:var(--pink)}
.poster{position:relative;margin:30px 0 20px;min-height:560px}
.blob{position:absolute;border-radius:50%;mix-blend-mode:multiply}
.b1{width:420px;height:420px;background:var(--pink);right:6%;top:10px}.b2{width:300px;height:300px;background:var(--blue);right:26%;top:190px;opacity:.85}.b3{width:150px;height:150px;border:22px solid var(--pink);right:2%;top:360px}
.poster h1{position:relative;font:900 clamp(78px,15vw,220px)/.8 Archivo,sans-serif;font-stretch:62%;text-transform:uppercase;letter-spacing:-.01em;margin:0;color:var(--blue);mix-blend-mode:multiply;text-shadow:5px 4px 0 rgba(255,79,163,.85)}
.poster .sub{position:relative;max-width:440px;font-size:20px;margin:26px 0 0;color:#1a2a5a}
.poster .photo{position:absolute;right:12%;top:90px;width:250px;height:250px;border-radius:50%;background:transparent;color:var(--paper);mix-blend-mode:normal}.poster .photo span{display:none}
.btn{display:inline-block;position:relative;margin-top:20px;background:var(--pink);color:var(--paper);text-decoration:none;font-weight:700;text-transform:uppercase;letter-spacing:.06em;padding:14px 22px;box-shadow:5px 5px 0 var(--blue)}
.btn:hover{transform:translate(2px,2px);box-shadow:3px 3px 0 var(--blue)}
h2{font:900 clamp(54px,8vw,110px)/.85 Archivo,sans-serif;font-stretch:62%;text-transform:uppercase;margin:90px 0 26px;color:var(--pink);mix-blend-mode:multiply;text-shadow:-4px 3px 0 rgba(29,91,216,.7)}
.feat{display:grid;grid-template-columns:1fr 1fr;gap:30px;align-items:center;border:3px solid var(--blue);padding:26px;background:rgba(255,79,163,.08)}
.feat h3{font:900 54px/.9 Archivo;font-stretch:75%;text-transform:uppercase;margin:0 0 12px}.feat p{margin:0 0 10px;color:#1a2a5a}
.feat .art{mix-blend-mode:multiply;--art-line:#1d5bd8;--art-box:transparent;--art-text:#1d5bd8;--art-hi:#ff4fa3}
a{color:var(--pink);font-weight:700}
.three{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:22px}.three>div{border-top:3px solid var(--blue);padding-top:14px}
.three h3{font:900 34px/.95 Archivo;font-stretch:75%;text-transform:uppercase;margin:0 0 8px}.three p{color:#1a2a5a;margin:0 0 8px}
.three .art{width:70px;margin-bottom:10px;mix-blend-mode:multiply;--art-board:#1d5bd8;--art-dark:#ff4fa3;--art-light:#f6f1e7;--art-cover:#ffc2df;--art-open:#f6f1e7;--art-grid:#1d5bd8;--art-hi:#ff4fa3;--art-line:#1d5bd8}
.big{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}.big div{background:var(--blue);color:var(--paper);padding:22px}.big b{display:block;font:900 52px/.9 Archivo;font-stretch:62%;text-transform:uppercase;color:#ffd1e7}
.rows .r{display:flex;justify-content:space-between;gap:16px;border-bottom:2px dotted var(--blue);padding:12px 0;color:#1a2a5a}.rows .r b{color:var(--blue)}
@media (max-width:820px){.poster{min-height:0}.blob,.poster .photo{display:none}.feat,.three,.big{grid-template-columns:1fr}.rows .r{flex-direction:column;gap:0}}`,
  body: () => `<div class="w"><div class="top"><span>${me.name} · Class of 2028</span><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}</nav></div>
<section class="poster"><i class="blob b1"></i><i class="blob b2"></i><i class="blob b3"></i>${photo()}<h1>Saayan<br>Prasad</h1><p class="sub">${me.long}</p>${mail('Contact me', 'btn')}</section>
<h2 id="projects">Made it</h2><div class="feat"><div><h3>${F.name}</h3><p>${F.line}</p><p>${F.why}</p><p>${liveCode(F)}</p></div>${bracket()}</div>
<div class="three">${P.map((p) => `<div>${artFor(p.key)}<h3>${p.name}</h3><p>${p.line}</p><p>${liveCode(p)}</p></div>`).join('')}</div>
<h2 id="cv">Won it</h2><div class="big">${A.map((x) => `<div><b>${x.short}</b>${x.what.replace(x.short, '')} ${x.detail}, ${x.year}</div>`).join('')}</div>
<div class="rows" style="margin-top:30px">${X.map((x) => `<div class="r"><b>${x.role}</b><span>${x.org}, ${x.when}</span></div>`).join('')}${E.map((x) => `<div class="r"><b>${x.what}</b><span>${x.when}</span></div>`).join('')}</div>
<h2 id="writing">Wrote it</h2><div class="rows">${W.map((w) => `<div class="r"><b>${w.title}</b><span>${w.date}</span></div>`).join('')}</div>
<p style="margin-top:50px;display:flex;gap:20px;flex-wrap:wrap">${socials()}</p></div>`,
},

// ───────────────────────────── 23. Gallery wall
{
  slug: 'gallery-wall', title: 'Gallery wall', family: 'Minimal',
  note: 'A museum: lots of white space, each project framed on the wall with a small label beside it.',
  fonts: ['instrument-serif', 'public-sans'],
  css: `
body{background:#f7f6f3;color:#1c1c1a;font:15.5px/1.6 "Public Sans",system-ui,sans-serif}
.top{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;padding:26px 40px;font-size:14px;letter-spacing:.04em}.top nav{display:flex;gap:26px}.top a{color:#1c1c1a;text-decoration:none}.top a:hover{text-decoration:underline}
.intro{max-width:880px;margin:16vh auto 18vh;text-align:center;padding:0 24px}
.intro .photo{width:120px;height:150px;margin:0 auto 34px;background:#ebe9e3;color:#c8c4ba;border:10px solid #fff;box-shadow:0 10px 30px rgba(0,0,0,.1)}.intro .photo span{display:none}
.intro h1{font:400 clamp(48px,7vw,92px)/1 "Instrument Serif",serif;margin:0 0 18px}.intro p{color:#66645e;max-width:560px;margin:0 auto 10px}
.btn{display:inline-block;margin-top:18px;color:#1c1c1a;text-decoration:none;border-bottom:1px solid #1c1c1a;padding-bottom:3px;letter-spacing:.06em;text-transform:uppercase;font-size:13px}
.room{max-width:1200px;margin:0 auto;padding:0 40px}
.rl{font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#8c8a83;text-align:center;margin:0 0 70px}
.piece{display:grid;grid-template-columns:1fr 240px;gap:56px;align-items:end;margin:0 0 140px}
.piece:nth-child(even){grid-template-columns:240px 1fr}.piece:nth-child(even) .frame{order:2}
.frame{background:#fff;padding:clamp(24px,4vw,56px);box-shadow:0 1px 2px rgba(0,0,0,.06),0 24px 60px rgba(0,0,0,.09);border:14px solid #2b2925}
.frame.light{border-color:#d9d4c7}.frame .art{max-width:520px;margin:0 auto;--art-line:#2b2925;--art-box:#fff;--art-text:#2b2925;--art-hi:#b4472f}
.frame.small{max-width:420px;justify-self:center;width:100%}.frame.small .art{max-width:200px}
.label{font-size:13.5px;line-height:1.55;border-left:1px solid #c9c5bb;padding-left:16px}
.label b{display:block;font:italic 400 24px/1.15 "Instrument Serif",serif;margin-bottom:4px}.label .md{color:#8c8a83;margin-bottom:10px}.label p{margin:0 0 10px;color:#45433e}.label a{color:#1c1c1a}
.wall2{max-width:880px;margin:0 auto 120px;padding:0 24px}
.wall2 h2{font:400 44px/1 "Instrument Serif",serif;text-align:center;margin:0 0 36px}
.wall2 .r{display:flex;justify-content:space-between;gap:20px;padding:14px 0;border-bottom:1px solid #e3e0d8}.wall2 .r span{color:#8c8a83;white-space:nowrap}
.exit{text-align:center;padding:40px 24px 130px;color:#66645e}.exit h2{font:400 44px/1 "Instrument Serif",serif;color:#1c1c1a;margin:0 0 12px}.exit p a{color:#1c1c1a;margin:0 10px}
@media (max-width:820px){.top{padding:20px 24px}.room{padding:0 24px}.piece,.piece:nth-child(even){grid-template-columns:1fr;gap:24px;margin-bottom:90px}.piece:nth-child(even) .frame{order:0}.wall2 .r{flex-direction:column;gap:0}}`,
  body: () => `<div class="top"><span>${me.name}</span><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}${mail('Contact')}</nav></div>
<section class="intro">${photo()}<h1>${me.name}</h1><p>${me.short}</p><p>${me.looking}</p>${mail('Contact me', 'btn')}</section>
<section class="room" id="projects"><p class="rl">Room 1 · Selected work, 2026</p>
<div class="piece"><div class="frame">${bracket()}</div><div class="label"><b>${F.name}</b><div class="md">TypeScript and Firebase, ${F.year}</div><p>${F.line}</p><p>${F.why}</p>${liveCode(F)}</div></div>
${P.map((p, i) => `<div class="piece"><div class="frame light small">${artFor(p.key)}</div><div class="label"><b>${p.name}</b><div class="md">${p.tags.join(' and ')}, ${p.year}</div><p>${p.line}</p>${liveCode(p)}</div></div>`).join('')}</section>
<section class="wall2" id="cv"><h2>Room 2 · Record</h2>${[...A.map((x) => [x.what, x.year]), ...X.map((x) => [`${x.role}, ${x.org}`, x.when]), ...E.map((x) => [x.what, x.when])].map(([t, y]) => `<div class="r"><span style="color:inherit">${t}</span><span>${y}</span></div>`).join('')}</section>
<section class="wall2" id="writing"><h2>Room 3 · Writing</h2>${W.map((w) => `<div class="r"><span style="color:inherit">${w.title}</span><span>${w.date}</span></div>`).join('')}</section>
<div class="exit"><h2>Exit through the inbox</h2><p>${mail('Contact me')} ${socials()}</p></div>`,
},

// ───────────────────────────── 24. Transit map
{
  slug: 'transit-map', title: 'Transit map', family: 'Themed',
  note: 'Your path as a subway map: three colored lines (building, contests, school and work) meeting at “Summer 2027”. Stations are clickable.',
  fonts: ['public-sans'],
  css: `
:root{--b:#e0412b;--c:#0a7ac2;--s:#2a9a4a;--ink:#141414}
body{background:#fff;color:var(--ink);font:16.5px/1.55 "Public Sans",Helvetica,Arial,sans-serif}
.sign{background:var(--ink);color:#fff;display:flex;align-items:center;gap:16px;padding:16px 26px;flex-wrap:wrap}
.sign .lg{width:38px;height:38px;border-radius:50%;background:#fff;color:var(--ink);display:grid;place-items:center;font-weight:800;font-size:16px}
.sign h1{font-size:22px;margin:0;font-weight:700}.sign nav{margin-left:auto;display:flex;gap:6px;flex-wrap:wrap}
.sign nav a{color:#fff;text-decoration:none;font-weight:600;font-size:14px;padding:7px 12px;border-radius:4px}.sign nav a:hover{background:#333}
.sign nav a.ct{background:#fff;color:var(--ink)}
.w{max-width:1160px;margin:0 auto;padding:30px 24px 110px}
.hero{display:grid;grid-template-columns:1fr auto;gap:30px;align-items:center;margin:16px 0 10px}.hero p{margin:0;font-size:19px;max-width:700px}
.hero .photo{width:96px;height:96px;border-radius:50%;background:#eee;color:#bbb;border:5px solid var(--ink)}.hero .photo span{display:none}
.mapw{overflow-x:auto;margin:24px 0;border:1px solid #e5e5e5;border-radius:10px;background:#fcfcfa}
svg.map{display:block;min-width:900px;width:100%;height:auto}
.stn{cursor:pointer}.stn circle{fill:#fff;stroke:var(--ink);stroke-width:4;transition:r .15s}.stn:hover circle,.stn.on circle{r:12}.stn text{font:600 13px "Public Sans",sans-serif;fill:var(--ink)}.stn .yr{font-weight:400;fill:#777;font-size:11.5px}
.hub circle{fill:var(--ink)}.hub text{font-weight:800;font-size:15px}
.legend{display:flex;gap:20px;flex-wrap:wrap;font-weight:600;font-size:14px}.legend span::before{content:"";display:inline-block;width:26px;height:6px;border-radius:3px;background:var(--k);margin-right:8px;vertical-align:middle}
.info{min-height:100px;border-left:8px solid var(--k,#141414);background:#f6f6f4;padding:16px 20px;margin:14px 0 0;border-radius:0 8px 8px 0}.info b{font-size:19px}.info p{margin:4px 0 0}.info a{color:var(--ink);font-weight:600}
h2{display:flex;align-items:center;gap:12px;font-size:24px;margin:60px 0 16px}h2 i{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;color:#fff;font-style:normal;font-size:15px;font-weight:800}
.cards{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.cd{border:2px solid var(--ink);border-radius:8px;padding:16px}.cd .art{width:56px;margin-bottom:10px;--art-line:#141414;--art-box:#fff;--art-text:#141414;--art-hi:#e0412b}.cd b{display:block;font-size:18px}.cd p{margin:4px 0 8px;font-size:14.5px}.cd a{color:var(--ink);font-weight:600;margin-right:10px}
.cd.big{grid-column:span 2}.cd.big .art{width:100%;max-width:340px}
.tb .r{display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-bottom:1px solid #e5e5e5}.tb .r span{color:#666;white-space:nowrap}
@media (max-width:820px){.cards{grid-template-columns:1fr}.cd.big{grid-column:auto}.hero{grid-template-columns:1fr}.tb .r{flex-direction:column;gap:0}}`,
  body: () => {
    // Stations: [x, y, label, year, line, detail]
    const st = [
      [90, 90, 'Othello', '2026', 'b', P[0].line + ' ' + liveCode(P[0])], [250, 90, 'Minesweeper', '2026', 'b', P[1].line + ' ' + liveCode(P[1])], [410, 90, 'Cue Ball', '2026', 'b', F.line + ' ' + liveCode(F)],
      [90, 220, 'CMI training', '2022', 'c', X[3].line], [230, 220, 'INOI silver', '2023', 'c', A[1].what + ': ' + A[1].detail + '.'], [370, 220, 'MetaCTF 5th', '2024', 'c', A[2].detail + '.'], [510, 220, 'ICPC bronze', '2025', 'c', A[0].what + ', ' + A[0].detail + '.'],
      [90, 350, 'Carleton', '2024', 's', E[0].what + ', ' + E[0].when + '.'], [230, 350, 'Software dev', '2025', 's', X[0].role + ', ' + X[0].org + '. ' + X[0].line], [370, 350, 'Tutoring', '2025', 's', X[1].role + '. ' + X[1].line], [510, 350, 'Budapest', '2026', 's', E[1].what + '.'],
    ];
    const col = { b: 'var(--b)', c: 'var(--c)', s: 'var(--s)' };
    const map = `<svg class="map" viewBox="0 0 1000 420" role="img" aria-label="A transit map of projects, contests and school">
<g fill="none" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"><path d="M90 90H560Q620 90 650 150L700 205" stroke="var(--b)"/><path d="M90 220H690" stroke="var(--c)" transform="translate(0 -6)"/><path d="M90 350H560Q620 350 650 290L700 235" stroke="var(--s)"/><path d="M700 215H860" stroke="#141414"/></g>
${st.map(([x, y, t, yr, k, d], i) => `<g class="stn" data-i="${i}" tabindex="0" role="button" aria-label="${esc(t)}"><circle cx="${x}" cy="${k === 'c' ? y - 6 : y}" r="9"/><text x="${x}" y="${k === 'c' ? y - 26 : k === 'b' ? y - 22 : y + 32}" text-anchor="middle">${t}</text><text class="yr" x="${x}" y="${k === 'c' ? y + 24 : k === 'b' ? y + 30 : y + 48}" text-anchor="middle">${yr}</text></g>`).join('')}
<g class="stn hub" data-i="hub" tabindex="0" role="button" aria-label="Summer 2027"><circle cx="860" cy="215" r="16"/><circle cx="860" cy="215" r="8" style="fill:#fff;stroke:none"/><text x="860" y="262" text-anchor="middle">Summer 2027</text><text class="yr" x="860" y="280" text-anchor="middle">next stop: an internship</text></g></svg>`;
    const data = { list: st.map(([, , t, yr, k, d]) => ({ t: `${t} · ${yr}`, d, k: col[k] })), hub: { t: 'Summer 2027', d: me.looking + ' ' + a(C.email.href, 'Get in touch'), k: '#141414' } };
    return `<div class="sign"><span class="lg">SP</span><h1>${me.name}</h1><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}${mail('Contact me', 'ct')}</nav></div>
<div class="w"><div class="hero"><p>${me.long}</p>${photo()}</div>
<div class="legend"><span style="--k:var(--b)">Building</span><span style="--k:var(--c)">Contests</span><span style="--k:var(--s)">School and work</span></div>
<div class="mapw">${map}</div><div class="info" aria-live="polite"><b>Tap a station</b><p>Each one is a project, a contest or a step in school and work.</p></div>
<h2 id="projects"><i style="background:var(--b)">B</i>Building line</h2><div class="cards"><div class="cd big">${bracket()}<b>${F.name}</b><p>${F.line}</p>${liveCode(F, '')}</div>${P.map((p) => `<div class="cd">${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p>${liveCode(p, '')}</div>`).join('')}</div>
<h2 id="cv"><i style="background:var(--c)">C</i>Contests, school and work</h2><div class="tb">${[...A.map((x) => [x.what, x.year]), ...X.map((x) => [`${x.role}, ${x.org}`, x.when]), ...E.map((x) => [x.what, x.when])].map(([t, y]) => `<div class="r"><b>${t}</b><span>${y}</span></div>`).join('')}</div>
<h2 id="writing"><i style="background:#141414">W</i>Writing</h2><div class="tb">${W.map((w) => `<div class="r"><b>${w.title}</b><span>${w.date}</span></div>`).join('')}</div>
<p style="margin-top:40px;display:flex;gap:20px;flex-wrap:wrap">${socials()}</p></div>
<script type="application/json" id="stations">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
  },
  js: `var info=document.querySelector('.info'),raw=JSON.parse(document.getElementById('stations').textContent);
document.querySelectorAll('.stn').forEach(function(g){function pick(){var x=g.dataset.i==='hub'?raw.hub:raw.list[+g.dataset.i];if(!x)return;
document.querySelectorAll('.stn').forEach(function(o){o.classList.remove('on')});g.classList.add('on');info.style.setProperty('--k',x.k);info.innerHTML='<b>'+x.t+'</b><p>'+x.d+'</p>'}
g.addEventListener('click',pick);g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick()}})});`,
},
];
