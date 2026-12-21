import { C, a, link, mail, socials, esc, bracket, othello, mines, code, artFor, ball, photo } from './kit.mjs';
const { me, featured: F, projects: P, awards: A, experience: X, education: E, skills: S, writing: W } = C;
const liveCode = (p, sep = ' · ') => [p.live && a(p.live, 'Live'), p.code && a(p.code, 'Code')].filter(Boolean).join(sep);

export default [
// ───────────────────────────── 31. Big rows
{
  slug: 'big-rows', title: 'Big rows', family: 'Minimal',
  note: 'Four huge rows, one per section. Hover lights a row up; click opens it in place. Very little on screen at once.',
  fonts: ['archivo'],
  css: `
body{background:#f3f1ec;color:#111;font:17px/1.55 Archivo,sans-serif}
.hd{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:26px 30px;flex-wrap:wrap}
.hd .me{display:flex;gap:14px;align-items:center}.hd .photo{width:52px;height:52px;border-radius:50%;background:#e2ded5;color:#b9b3a6}.hd .photo span{display:none}
.hd b{display:block;font-size:18px}.hd small{color:#6d6a62}
.intro{padding:6vh 30px 7vh;max-width:1100px;font-size:clamp(24px,3vw,38px);line-height:1.2;letter-spacing:-.015em;font-weight:500}
details{border-top:1.5px solid #111;transition:background .25s,color .25s}details:last-of-type{border-bottom:1.5px solid #111}
summary{list-style:none;cursor:pointer;display:flex;align-items:baseline;gap:22px;padding:18px 30px;font-size:clamp(44px,8.4vw,120px);line-height:1;font-weight:800;font-stretch:118%;letter-spacing:-.04em}
summary::-webkit-details-marker{display:none}
summary small{font:500 14px/1 Archivo;letter-spacing:0;color:inherit;opacity:.6;font-stretch:100%}
summary .pl{margin-left:auto;font-weight:300;transition:transform .3s}details[open] summary .pl{transform:rotate(45deg)}
details:nth-of-type(1):hover,details:nth-of-type(1)[open]{background:#ffd23f}details:nth-of-type(2):hover,details:nth-of-type(2)[open]{background:#b8e0d2}
details:nth-of-type(3):hover,details:nth-of-type(3)[open]{background:#f4b6c2}details:nth-of-type(4):hover,details:nth-of-type(4)[open]{background:#111;color:#f3f1ec}
.in{padding:8px 30px 40px;display:grid;grid-template-columns:repeat(4,1fr);gap:28px}
.in .c b{display:block;font-size:20px;letter-spacing:-.01em}.in .c p{margin:4px 0 8px}.in a{color:inherit;font-weight:700}
.in .art{max-width:340px;--art-line:#111;--art-box:#fff;--art-text:#111;--art-hi:#111}
.in .sm .art{width:60px;margin-bottom:10px}
.in .wide{grid-column:span 2}
.ct{font-size:clamp(24px,3vw,36px);line-height:1.2;font-weight:500;grid-column:1/-1;max-width:800px}
.ct a{display:inline-block;margin-top:16px;background:#f3f1ec;color:#111;padding:12px 20px;text-decoration:none;font-size:18px}
.soc{display:flex;gap:22px;padding:30px 30px 120px;flex-wrap:wrap}.soc a{color:#111}
@media (max-width:820px){.in{grid-template-columns:1fr}.in .wide{grid-column:auto}summary{padding:16px 20px}.in{padding:8px 20px 30px}}`,
  body: () => `<div class="hd"><div class="me">${photo()}<div><b>${me.name}</b><small>Math + physics, ${me.school}</small></div></div>${mail('Contact me')}</div>
<p class="intro">I study math and physics, compete in programming contests, and build software people actually use. ${me.looking}</p>
<details id="projects"><summary>Projects <small>4</small><span class="pl">+</span></summary><div class="in"><div class="c wide">${bracket()}</div><div class="c wide"><b>${F.name}</b><p>${F.line}</p><p>${F.why}</p>${liveCode(F)}</div>
${P.map((p) => `<div class="c sm">${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p>${liveCode(p)}</div>`).join('')}</div></details>
<details id="cv"><summary>CV <small>${A.length + X.length + E.length}</small><span class="pl">+</span></summary><div class="in">
${A.map((x) => `<div class="c"><b>${x.what}</b><p>${x.detail}, ${x.year}</p></div>`).join('')}${X.map((x) => `<div class="c"><b>${x.role}</b><p>${x.org}, ${x.when}</p></div>`).join('')}${E.map((x) => `<div class="c"><b>${x.what}</b><p>${x.when}</p></div>`).join('')}</div></details>
<details id="writing"><summary>Writing <small>soon</small><span class="pl">+</span></summary><div class="in">${W.map((w) => `<div class="c"><b>${w.title}</b><p>${w.blurb} (${w.date})</p></div>`).join('')}</div></details>
<details id="contact"><summary>Contact <small>${C.links.github.handle}</small><span class="pl">+</span></summary><div class="in"><div class="ct">${me.looking}<br>${mail('Email me →')}</div></div></details>
<div class="soc">${socials()}</div>`,
  js: `function openHash(){var d=document.getElementById(location.hash.slice(1));if(d&&d.tagName==='DETAILS')d.open=true}addEventListener('hashchange',openHash);openHash();`,
},

// ───────────────────────────── 32. Othello board
{
  slug: 'othello-board', title: 'Othello board', family: 'Themed',
  note: 'The menu is an Othello board: hover a square to flip its disc, and the labeled discs take you places.',
  fonts: ['dm-sans', 'instrument-serif'],
  css: `
:root{--felt:#1e6b45;--ink:#0f1411;--cream:#f4f1e8}
body{background:var(--cream);color:var(--ink);font:17px/1.6 "DM Sans",system-ui,sans-serif}
.hero{background:#0f1411;color:var(--cream);padding:40px 24px 60px}
.hin{max-width:1120px;margin:0 auto;display:grid;grid-template-columns:1fr minmax(300px,520px);gap:56px;align-items:center}
.hin h1{font:400 clamp(50px,7vw,96px)/.95 "Instrument Serif",serif;margin:0 0 18px}.hin p{color:#b9c2bb;margin:0 0 12px;max-width:520px}
.btn{display:inline-block;margin-top:10px;background:var(--cream);color:var(--ink);text-decoration:none;font-weight:700;padding:13px 22px;border-radius:99px}.btn:hover{background:#7fd1a2}
.hin .photo{width:72px;height:72px;border-radius:50%;background:#26302a;color:#56665b;margin-bottom:22px}.hin .photo span{display:none}
.bd{display:grid;grid-template-columns:repeat(8,1fr);gap:3px;background:#0a3a24;padding:10px;border-radius:12px;box-shadow:0 20px 50px rgba(0,0,0,.5);aspect-ratio:1}
.sq{position:relative;background:var(--felt);border-radius:2px;display:grid;place-items:center;perspective:400px;text-decoration:none}
.dk{width:78%;height:78%;position:relative;transform-style:preserve-3d;transition:transform .5s cubic-bezier(.3,.7,.4,1.2)}
.dk i{position:absolute;inset:0;border-radius:50%;backface-visibility:hidden;box-shadow:inset 0 -3px 4px rgba(0,0,0,.35)}
.dk i:first-child{background:radial-gradient(circle at 35% 30%,#3a3a3a,#0b0b0b)}.dk i:last-child{background:radial-gradient(circle at 35% 30%,#fff,#d9d4c4);transform:rotateY(180deg)}
.sq.w .dk{transform:rotateY(180deg)}.sq:hover .dk,.sq.f .dk{transform:rotateY(180deg)}.sq.w:hover .dk,.sq.w.f .dk{transform:rotateY(0)}
.sq.e .dk{opacity:0;transform:scale(.4);transition:opacity .3s,transform .3s}.sq.e:hover .dk{opacity:1;transform:scale(1) rotateY(180deg)}
.sq b{position:absolute;inset:auto 0 -2px;z-index:2;text-align:center;font:700 clamp(8px,1vw,12px)/1 "DM Sans";letter-spacing:.06em;text-transform:uppercase;color:#fff;text-shadow:0 1px 3px #000;pointer-events:none}
.sq.lk{outline:2px solid #ffd25e;outline-offset:-2px}
.cap{color:#8fa596;font-size:13px;margin-top:10px;text-align:center}
.w{max-width:1040px;margin:0 auto;padding:0 24px 110px}
h2{font:400 46px/1 "Instrument Serif",serif;margin:80px 0 24px;display:flex;align-items:center;gap:14px}h2::before{content:"";width:26px;height:26px;border-radius:50%;background:#0f1411;box-shadow:inset 0 -3px 4px rgba(255,255,255,.15)}
h2.wt::before{background:#fff;border:1px solid #cfc9b8}
.feat{display:grid;grid-template-columns:1fr 1fr;gap:34px;align-items:center;background:#fff;border-radius:18px;padding:30px;border:1px solid #e3dfd3}
.feat h3{font:400 34px/1 "Instrument Serif";margin:0 0 10px}.feat .art{--art-line:#1e6b45;--art-box:#fff;--art-text:#0f1411;--art-hi:#1e6b45}
a{color:#1e6b45;font-weight:700}
.gr{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:18px}.gr div{background:#fff;border:1px solid #e3dfd3;border-radius:18px;padding:22px}.gr .art{width:64px;margin-bottom:10px}.gr b{font-size:19px}.gr p{margin:4px 0 8px}
.r{display:flex;justify-content:space-between;gap:20px;padding:14px 0;border-bottom:1px solid #ddd8ca}.r span{color:#6b6f68;white-space:nowrap}
@media (max-width:860px){.hin,.feat,.gr{grid-template-columns:1fr}.r{flex-direction:column;gap:0}}`,
  body: () => {
    const lab = { 19: ['Projects', '#projects'], 26: ['CV', '#cv'], 37: ['Writing', '#writing'], 44: ['Contact', C.email.href] };
    const white = new Set([27, 36, 20, 43]), black = new Set([28, 35, 21, 29]);
    let sq = '';
    for (let i = 0; i < 64; i++) {
      const cls = lab[i] ? (i % 2 ? 'w' : '') : white.has(i) ? 'w' : black.has(i) ? '' : 'e';
      const disc = '<span class="dk"><i></i><i></i></span>';
      sq += lab[i] ? a(lab[i][1], `${disc}<b>${lab[i][0]}</b>`, `sq lk ${cls}`) : `<span class="sq ${cls}">${disc}</span>`;
    }
    return `<header class="hero"><div class="hin"><div>${photo()}<h1>${me.name}</h1><p>${me.short}</p><p>${me.looking}</p>${mail('Contact me', 'btn')}</div>
<div><div class="bd">${sq}</div><p class="cap">Hover to flip a disc. The gold squares are links.</p></div></div></header>
<div class="w"><h2 id="projects">Projects</h2><div class="feat"><div><h3>${F.name}</h3><p>${F.line}</p><p>${F.why}</p><p>${liveCode(F)}</p></div>${bracket()}</div>
<div class="gr">${P.map((p) => `<div>${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p>${liveCode(p)}</div>`).join('')}</div>
<h2 class="wt" id="cv">CV</h2>${[...A.map((x) => [x.what, x.year]), ...X.map((x) => [`${x.role}, ${x.org}`, x.when]), ...E.map((x) => [x.what, x.when])].map(([t, y]) => `<div class="r"><b style="font-weight:500">${t}</b><span>${y}</span></div>`).join('')}
<h2 id="writing">Writing</h2>${W.map((w) => `<div class="r"><b style="font-weight:500">${w.title}</b><span>${w.date}</span></div>`).join('')}
<p style="margin-top:40px;display:flex;gap:20px;flex-wrap:wrap">${socials()}</p></div>`;
  },
  js: `document.querySelectorAll('.sq').forEach(function(s){s.addEventListener('touchstart',function(){s.classList.toggle('f')},{passive:true})});`,
},

// ───────────────────────────── 33. Color bands
{
  slug: 'color-bands', title: 'Color bands', family: 'Colorful',
  note: 'Each section is a full-width band of one strong color, with a large label down the side. Simple structure, lots of color.',
  fonts: ['gabarito'],
  css: `
body{color:#14110f;font:18px/1.6 Gabarito,system-ui,sans-serif;background:#f8f3e8}
.band{padding:80px 6vw}.bi{max-width:1160px;margin:0 auto;display:grid;grid-template-columns:260px 1fr;gap:50px}
.lbl{font-size:clamp(40px,5vw,64px);font-weight:800;line-height:.95;letter-spacing:-.03em;position:sticky;top:30px;align-self:start}
.b0{background:#f8f3e8;padding-top:30px}.b1{background:#e9b949}.b2{background:#1f6f78;color:#f8f3e8}.b3{background:#ef8354}.b4{background:#2d3047;color:#f8f3e8}
.top{max-width:1160px;margin:0 auto 70px;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;font-weight:700}.top nav{display:flex;gap:20px}.top a{color:inherit;text-decoration:none}.top a:hover{text-decoration:underline}
.hi h1{font-size:clamp(46px,6.5vw,92px);line-height:.95;letter-spacing:-.04em;font-weight:800;margin:0 0 20px}
.hi p{font-size:21px;max-width:680px;margin:0 0 10px}.hi .photo{width:100%;aspect-ratio:1;border-radius:50%;background:#e9b949;color:#b98d22}
.btn{display:inline-block;margin-top:14px;background:#14110f;color:#f8f3e8;text-decoration:none;font-weight:700;padding:14px 24px;border-radius:12px}.btn:hover{background:#ef8354}
.feat{display:grid;grid-template-columns:1fr 1fr;gap:30px;align-items:center}.feat h3{font-size:36px;font-weight:800;margin:0 0 8px;letter-spacing:-.02em}
.feat .art{background:#f8f3e8;border-radius:16px;padding:18px;--art-line:#14110f;--art-box:#fff;--art-text:#14110f;--art-hi:#1f6f78}
.gr{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:40px;border-top:2px solid #14110f;padding-top:26px}
.gr .art{width:60px;margin-bottom:10px}.gr b{font-size:21px}.gr p{margin:4px 0 8px}
a{color:inherit;font-weight:700}
.r{display:grid;grid-template-columns:130px 1fr;gap:20px;padding:14px 0;border-bottom:2px solid rgba(248,243,232,.25)}.b3 .r{border-color:rgba(20,17,15,.2)}.r span{opacity:.75}
.big{font-size:clamp(28px,3.4vw,44px);line-height:1.15;font-weight:700;letter-spacing:-.02em;margin:0 0 20px}
.b4 .btn{background:#e9b949;color:#14110f}.b4 .btn:hover{background:#f8f3e8}
.soc{display:flex;gap:22px;flex-wrap:wrap;margin-top:28px}
.end{height:80px;background:#2d3047}
@media (max-width:820px){.bi{grid-template-columns:1fr;gap:20px}.lbl{position:static}.feat,.gr{grid-template-columns:1fr}.hi .photo{max-width:200px}.r{grid-template-columns:1fr;gap:0}}`,
  body: () => `<section class="band b0"><div class="top"><span>${me.name}</span><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}</nav></div>
<div class="bi hi">${photo()}<div><h1>Math, physics and software.</h1><p>${me.long}</p>${mail('Contact me', 'btn')}</div></div></section>
<section class="band b1" id="projects"><div class="bi"><div class="lbl">Projects</div><div><div class="feat"><div><h3>${F.name}</h3><p>${F.line}</p><p>${F.why}</p><p>${liveCode(F)}</p></div>${bracket()}</div>
<div class="gr">${P.map((p) => `<div>${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p>${liveCode(p)}</div>`).join('')}</div></div></div></section>
<section class="band b2" id="cv"><div class="bi"><div class="lbl">CV</div><div>${[...A.map((x) => [x.year, `<b>${x.what}</b>, ${x.detail}`]), ...X.map((x) => [x.when, `<b>${x.role}</b>, ${x.org}`]), ...E.map((x) => [x.when, `<b>${x.what}</b>`])].map(([y, t]) => `<div class="r"><span>${y}</span><div>${t}</div></div>`).join('')}</div></div></section>
<section class="band b3" id="writing"><div class="bi"><div class="lbl">Writing</div><div>${W.map((w) => `<div class="r"><span>${w.date}</span><div><b>${w.title}</b><br>${w.blurb}</div></div>`).join('')}</div></div></section>
<section class="band b4"><div class="bi"><div class="lbl">Contact</div><div><p class="big">${me.looking}</p>${mail('Email me', 'btn')}<div class="soc">${socials()}</div></div></div></section><div class="end"></div>`,
},

// ───────────────────────────── 34. Moving curve
{
  slug: 'curve', title: 'Moving curve', family: 'Interactive',
  note: 'Minimal white page with one slowly drawing curve (a harmonograph). Two sliders let visitors change it: a quiet nod to math and physics.',
  fonts: ['instrument-serif', 'ibm-plex-mono'],
  css: `
body{background:#fbfbf9;color:#161616;font:17px/1.6 "IBM Plex Mono",monospace}
.w{max-width:1120px;margin:0 auto;padding:30px 26px 110px}
.top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:14px}.top nav{display:flex;gap:20px}.top a{color:#161616}
.hero{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center;min-height:78vh}
.hero h1{font:400 clamp(52px,7vw,100px)/.95 "Instrument Serif",serif;margin:0 0 20px}.hero p{max-width:460px;margin:0 0 12px;font-size:15.5px}
.btn{display:inline-block;margin-top:10px;background:#161616;color:#fbfbf9;text-decoration:none;padding:12px 18px;font-size:14px}.btn:hover{background:#c2410c}
.cv{position:relative}canvas{width:100%;aspect-ratio:1;display:block}
.ctl{display:flex;gap:18px;flex-wrap:wrap;font-size:12.5px;color:#666;margin-top:8px;align-items:center}.ctl label{display:flex;gap:8px;align-items:center}.ctl input{accent-color:#c2410c;width:110px}
.ctl button{font:inherit;background:none;border:1px solid #bbb;padding:4px 10px;cursor:pointer}
.ph{display:flex;gap:16px;align-items:center;margin-bottom:24px}.ph .photo{width:64px;height:64px;border-radius:50%;background:#eeeee9;color:#c4c4bb}.ph .photo span{display:none}.ph small{color:#666}
h2{font:400 44px/1 "Instrument Serif",serif;margin:90px 0 24px}
.feat{display:grid;grid-template-columns:1fr 1fr;gap:34px;align-items:center;border-top:1px solid #161616;padding-top:24px}.feat h3{font:400 32px/1 "Instrument Serif";margin:0 0 10px}
.feat .art{--art-line:#161616;--art-box:#fbfbf9;--art-text:#161616;--art-hi:#c2410c}.feat p{font-size:15.5px}
a{color:#c2410c}
.gr{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:30px}.gr .art{width:54px;margin-bottom:10px}.gr b{font-family:"Instrument Serif";font-size:26px;font-weight:400}.gr p{font-size:14.5px;margin:4px 0 8px}
.r{display:flex;justify-content:space-between;gap:20px;padding:12px 0;border-bottom:1px solid #e2e2dc;font-size:15px}.r span{color:#777;white-space:nowrap}
@media (max-width:820px){.hero,.feat,.gr{grid-template-columns:1fr}.hero{min-height:0;padding-top:30px}.r{flex-direction:column;gap:0}}`,
  body: () => `<div class="w"><div class="top"><span>${me.name}</span><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label.toLowerCase()}</a>`).join('')}${mail('contact')}</nav></div>
<section class="hero"><div><div class="ph">${photo()}<small>${me.school}<br>class of 2028</small></div><h1>Saayan<br>Prasad</h1><p>${me.short}</p><p>${me.looking}</p>${mail('Contact me', 'btn')}</div>
<div class="cv"><canvas width="900" height="900" aria-label="A harmonograph curve being drawn"></canvas><div class="ctl"><label>x <input type="range" id="fa" min="1" max="7" step="1" value="3"></label><label>y <input type="range" id="fb" min="1" max="7" step="1" value="2"></label><button id="rd">redraw</button><span id="rt">3 : 2</span></div></div></section>
<h2 id="projects">Projects</h2><div class="feat"><div><h3>${F.name}</h3><p>${F.line}</p><p>${F.why}</p><p>${liveCode(F)}</p></div>${bracket()}</div>
<div class="gr">${P.map((p) => `<div>${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p>${liveCode(p)}</div>`).join('')}</div>
<h2 id="cv">CV</h2>${[...A.map((x) => [x.what, x.year]), ...X.map((x) => [`${x.role}, ${x.org}`, x.when]), ...E.map((x) => [x.what, x.when])].map(([t, y]) => `<div class="r"><span style="color:inherit">${t}</span><span>${y}</span></div>`).join('')}
<h2 id="writing">Writing</h2>${W.map((w) => `<div class="r"><span style="color:inherit">${w.title}</span><span>${w.date}</span></div>`).join('')}
<p style="margin-top:40px;display:flex;gap:20px;flex-wrap:wrap">${socials()}</p></div>`,
  js: `var cv=document.querySelector('canvas'),g=cv.getContext('2d'),fa=document.getElementById('fa'),fb=document.getElementById('fb'),rt=document.getElementById('rt'),t=0,raf,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function P(t){var a=+fa.value,b=+fb.value,d=Math.exp(-t*.012);return[450+330*d*Math.sin(a*t+Math.PI/2)+40*d*Math.sin(t*.5),450+330*d*Math.sin(b*t)+40*d*Math.cos(t*.7)]}
function start(){cancelAnimationFrame(raf);g.clearRect(0,0,900,900);t=0;rt.textContent=fa.value+' : '+fb.value;g.lineWidth=1.3;g.strokeStyle='rgba(22,22,22,.75)';
if(still){g.beginPath();var p=P(0);g.moveTo(p[0],p[1]);for(t=0;t<180;t+=.02){p=P(t);g.lineTo(p[0],p[1])}g.stroke();return}step()}
function step(){g.beginPath();var p=P(t);g.moveTo(p[0],p[1]);for(var k=0;k<40;k++){t+=.02;p=P(t);g.lineTo(p[0],p[1])}g.stroke();if(t<180)raf=requestAnimationFrame(step)}
fa.oninput=fb.oninput=start;document.getElementById('rd').onclick=start;start();`,
},

// ───────────────────────────── 35. Mid-century
{
  slug: 'mid-century', title: 'Mid-century', family: 'Graphic',
  note: 'Mid-century modern graphics: flat geometric shapes in mustard, rust, teal and cream, like an old travel poster.',
  fonts: ['josefin-sans', 'bitter'],
  css: `
:root{--cream:#f3e9d2;--must:#e1a32a;--rust:#c2552d;--teal:#1d5e63;--ink:#22201c}
body{background:var(--cream);color:var(--ink);font:18px/1.6 Bitter,Georgia,serif}
.w{max-width:1140px;margin:0 auto;padding:28px 26px 110px}
.top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font:600 14px/1 "Josefin Sans",sans-serif;letter-spacing:.18em;text-transform:uppercase}.top nav{display:flex;gap:22px}.top a{color:var(--ink);text-decoration:none}.top a:hover{color:var(--rust)}
.hero{display:grid;grid-template-columns:1fr 1fr;gap:50px;align-items:center;margin:60px 0 40px}
.shapes{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);aspect-ratio:1;gap:0}
.shapes i{display:block}.s1{background:var(--teal);border-radius:100% 0 0 0}.s2{background:var(--must)}.s3{background:var(--rust);border-radius:50%}
.s4{background:var(--must);border-radius:0 0 100% 0}.s5{position:relative;background:var(--ink)}.s6{background:var(--teal);border-radius:0 100% 0 0}
.s7{background:var(--rust);clip-path:polygon(0 100%,50% 0,100% 100%)}.s8{background:var(--cream);border:14px solid var(--teal);border-radius:50%}.s9{background:var(--must);border-radius:0 0 0 100%}
.s5 .photo{position:absolute;inset:12%;border-radius:50%;background:var(--cream);color:#c9b996}.s5 .photo span{display:none}
.hero h1{font:600 clamp(32px,3.7vw,48px)/1.12 "Josefin Sans",sans-serif;letter-spacing:-.01em;margin:0 0 20px}
.hero h1 span{color:var(--rust)}.hero p{margin:0 0 12px;max-width:500px}
.btn{display:inline-block;margin-top:12px;background:var(--rust);color:var(--cream);text-decoration:none;font:600 15px/1 "Josefin Sans";letter-spacing:.14em;text-transform:uppercase;padding:16px 24px;border-radius:99px}.btn:hover{background:var(--teal)}
h2{display:flex;align-items:center;gap:16px;font:700 34px/1 "Josefin Sans";text-transform:uppercase;letter-spacing:.06em;margin:90px 0 30px}
h2 i{width:34px;height:34px;display:block}
.feat{display:grid;grid-template-columns:1fr 1fr;background:var(--teal);color:var(--cream);border-radius:0 120px 0 0;overflow:hidden}
.feat .t{padding:36px}.feat h3{font:700 40px/1 "Josefin Sans";text-transform:uppercase;margin:0 0 12px;color:var(--must)}.feat p{margin:0 0 12px}.feat a{color:var(--must)}
.feat .pic{background:var(--must);display:grid;place-items:center;padding:30px}.feat .art{--art-line:#22201c;--art-box:#f3e9d2;--art-text:#22201c;--art-hi:#c2552d}
.gr{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:26px}.gr>div{border-top:6px solid var(--c)}.gr .art{width:60px;margin:16px 0 10px}
.gr b{font:700 22px/1.1 "Josefin Sans";text-transform:uppercase;letter-spacing:.04em}.gr p{margin:6px 0 8px;font-size:16.5px}
a{color:var(--rust);font-weight:700}
.cvg{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}.cvg div{background:#efe2c4;border-radius:0 0 60px 0;padding:22px}.cvg b{display:block;font:700 17px/1.25 "Josefin Sans";text-transform:uppercase;letter-spacing:.04em;margin-bottom:6px}.cvg span{font-size:15.5px}
.r{display:flex;justify-content:space-between;gap:20px;padding:14px 0;border-bottom:2px dotted var(--ink)}.r span{white-space:nowrap}
@media (max-width:820px){.hero,.feat,.gr,.cvg{grid-template-columns:1fr}.shapes{max-width:360px}.r{flex-direction:column;gap:0}}`,
  body: () => `<div class="w"><div class="top"><span>${me.name}</span><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}</nav></div>
<section class="hero"><div class="shapes" aria-hidden="true"><i class="s1"></i><i class="s2"></i><i class="s3"></i><i class="s4"></i><i class="s5">${photo()}</i><i class="s6"></i><i class="s7"></i><i class="s8"></i><i class="s9"></i></div>
<div><h1>Hi, I’m ${me.first}. I build <span>software people use</span>.</h1><p>${me.long}</p><p>${me.looking}</p>${mail('Contact me', 'btn')}</div></section>
<h2 id="projects"><i style="background:var(--rust);border-radius:50%"></i>Projects</h2>
<div class="feat"><div class="t"><h3>${F.name}</h3><p>${F.line}</p><p>${F.why}</p><p>${liveCode(F)}</p></div><div class="pic">${bracket()}</div></div>
<div class="gr">${P.map((p, i) => `<div style="--c:${['var(--rust)', 'var(--teal)', 'var(--must)'][i]}">${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p>${liveCode(p)}</div>`).join('')}</div>
<h2 id="cv"><i style="background:var(--teal);border-radius:100% 0 0 0"></i>CV</h2><div class="cvg">${A.map((x) => `<div><b>${x.what}</b><span>${x.detail}, ${x.year}</span></div>`).join('')}${X.map((x) => `<div><b>${x.role}</b><span>${x.org}, ${x.when}</span></div>`).join('')}${E.map((x) => `<div><b>${x.what}</b><span>${x.where}, ${x.when}</span></div>`).join('')}</div>
<h2 id="writing"><i style="background:var(--must);clip-path:polygon(0 100%,50% 0,100% 100%)"></i>Writing</h2>${W.map((w) => `<div class="r"><span>${w.title}</span><span>${w.date}</span></div>`).join('')}
<p style="margin-top:40px;display:flex;gap:20px;flex-wrap:wrap">${socials()}</p></div>`,
},

// ───────────────────────────── 36. Arcade
{
  slug: 'arcade', title: 'Arcade', family: 'Themed',
  note: 'A retro arcade title screen. Press start (click it, or hit Enter) to jump to the projects. The menu works with the arrow keys, and awards are the high-score table.',
  fonts: ['silkscreen', 'vt323'],
  css: `
:root{--bg:#0b0820;--c1:#ff5ca8;--c2:#4cf2ff;--c3:#ffe34d;--g:#62ff7a;--tx:#e9e6ff}
body{background:var(--bg);color:var(--tx);font:24px/1.35 VT323,monospace;
 background-image:repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 2px,transparent 2px 4px)}
.cab{max-width:1000px;margin:0 auto;padding:40px 22px 110px}
.ttl{text-align:center;padding:40px 0 20px}
.ttl small{font:400 14px/1 Silkscreen,monospace;letter-spacing:.2em;color:var(--c2)}
.ttl h1{font:700 clamp(40px,8vw,88px)/1 Silkscreen,monospace;margin:18px 0 10px;color:var(--c3);text-shadow:4px 4px 0 var(--c1),8px 8px 0 #3b1d7a}
.ttl p{margin:0;color:#b9b3e6}
.start{display:inline-block;margin-top:14px;padding:12px 20px;text-decoration:none}.start:hover .blink{animation:none;color:var(--c3)}.blink{animation:bk 1s steps(1) infinite;color:var(--c1);font:400 18px/1 Silkscreen;display:inline-block}@keyframes bk{50%{opacity:0}}
.hero{display:grid;grid-template-columns:200px 1fr;gap:34px;align-items:center;margin:40px auto 0;max-width:760px}
.hero .photo{aspect-ratio:1;background:#1c1547;color:#4c3d9a;border:4px solid var(--c2);image-rendering:pixelated;box-shadow:6px 6px 0 var(--c1)}.hero .photo span{font:400 10px Silkscreen}
.menu{list-style:none;padding:0;margin:0}.menu li a{display:block;color:var(--tx);text-decoration:none;font:400 22px/1 Silkscreen,monospace;padding:12px 14px 12px 44px;position:relative}
.menu li a::before{content:"";position:absolute;left:12px;top:50%;width:0;height:0;border:8px solid transparent;border-left:12px solid var(--c3);transform:translateY(-50%);opacity:0}
.menu li a:hover,.menu li a.on{color:var(--c3)}.menu li a:hover::before,.menu li a.on::before{opacity:1}
.hint{font-size:20px;color:#8a83c2;margin-top:10px}
h2{font:700 26px/1 Silkscreen,monospace;color:var(--c2);text-align:center;margin:90px 0 30px;letter-spacing:.06em}
.lv{border:4px solid var(--c1);padding:24px;display:grid;grid-template-columns:1fr 1fr;gap:26px;align-items:center;box-shadow:8px 8px 0 #3b1d7a;background:#120d33}
.lv h3{font:700 26px/1 Silkscreen;color:var(--c3);margin:0 0 10px}.lv p{margin:0 0 10px}
.lv .art{image-rendering:pixelated;--art-line:#4cf2ff;--art-box:#0b0820;--art-text:#e9e6ff;--art-hi:#ff5ca8}
a{color:var(--g)}
.gr{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:22px}.gr div{border:3px solid #3b2f86;padding:18px;background:#120d33}.gr .art{width:60px;margin-bottom:8px}
.gr b{font:700 17px/1.2 Silkscreen;color:var(--c2)}.gr p{margin:6px 0 8px;font-size:21px}
table.hs{width:100%;max-width:760px;margin:0 auto;border-collapse:collapse;font-size:26px}
.hs td{padding:6px 10px}.hs tr:nth-child(1){color:var(--c3)}.hs tr:nth-child(2){color:#d9d9d9}.hs tr:nth-child(3){color:#ff9e5c}.hs td:last-child{text-align:right;color:var(--g)}
.lst{max-width:760px;margin:0 auto}.lst .r{display:flex;justify-content:space-between;gap:20px;padding:6px 0;border-bottom:2px dashed #2a2266}.lst .r span{color:#8a83c2;white-space:nowrap}
.go{text-align:center;margin-top:90px}.go a.btn{display:inline-block;font:700 22px/1 Silkscreen;background:var(--c1);color:var(--bg);padding:16px 26px;text-decoration:none;box-shadow:6px 6px 0 var(--c3)}.go a.btn:hover{background:var(--c3)}
.go p{color:#8a83c2}
@media (max-width:760px){.hero,.lv,.gr{grid-template-columns:1fr}.hero .photo{max-width:160px;margin:0 auto}.lst .r{flex-direction:column;gap:0}}`,
  body: () => `<div class="cab"><div class="ttl"><small>Carleton · class of 2028 · 1 player</small><h1>SAAYAN<br>PRASAD</h1><p>Math + physics · builds software · competes</p><a class="start" href="#projects"><span class="blink">Press start</span></a></div>
<div class="hero">${photo()}<div><ul class="menu">${C.nav.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}<li>${mail('Contact')}</li></ul><p class="hint">↑ ↓ to choose · Enter to select</p></div></div>
<h2 id="projects">World 1: Projects</h2><div class="lv"><div><h3>${F.name}</h3><p>${F.line}</p><p>${F.why}</p><p>${liveCode(F)}</p></div>${bracket()}</div>
<div class="gr">${P.map((p, i) => `<div>${artFor(p.key)}<b>1-${i + 2} ${p.name}</b><p>${p.line}</p>${liveCode(p)}</div>`).join('')}</div>
<h2 id="cv">High scores</h2><table class="hs">${A.map((x, i) => `<tr><td>${['1ST', '2ND', '3RD'][i]}</td><td>${x.short.toUpperCase()}</td><td>${x.year}</td></tr>`).join('')}</table>
<h2>Save points</h2><div class="lst">${X.map((x) => `<div class="r"><b style="font-weight:400">${x.role}, ${x.org}</b><span>${x.when}</span></div>`).join('')}${E.map((x) => `<div class="r"><b style="font-weight:400">${x.what}</b><span>${x.when}</span></div>`).join('')}</div>
<h2 id="writing">Lore</h2><div class="lst">${W.map((w) => `<div class="r"><b style="font-weight:400">${w.title}</b><span>${w.date}</span></div>`).join('')}</div>
<div class="go"><p>${me.looking}</p>${mail('Insert coin: contact me', 'btn')}<p style="margin-top:26px">${socials('', ' · ')}</p></div></div>`,
  js: `var L=[...document.querySelectorAll('.menu a')],k=0;L[0].classList.add('on');
document.addEventListener('keydown',function(e){if(e.target.closest('input,textarea'))return;if(e.key==='Enter'&&!e.repeat&&!e.target.closest('a,button')&&scrollY<innerHeight){e.preventDefault();document.querySelector('.start').click();return}if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(scrollY>innerHeight)return;e.preventDefault();L[k].classList.remove('on');k=(k+(e.key==='ArrowDown'?1:L.length-1))%L.length;L[k].classList.add('on');L[k].focus()}});
L.forEach(function(l,i){l.addEventListener('mouseenter',function(){L[k].classList.remove('on');k=i;l.classList.add('on')})});`,
},
];
