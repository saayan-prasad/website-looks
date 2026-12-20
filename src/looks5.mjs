import { C, a, link, mail, socials, esc, bracket, othello, mines, code, artFor, ball, photo } from './kit.mjs';
const { me, featured: F, projects: P, awards: A, experience: X, education: E, skills: S, writing: W } = C;
const liveCode = (p, sep = ' · ') => [p.live && a(p.live, 'Live'), p.code && a(p.code, 'Code')].filter(Boolean).join(sep);

export default [
// ───────────────────────────── 25. Chat
{
  slug: 'chat', title: 'Chat', family: 'Interactive',
  note: 'The page is a chat: a visitor asks the questions recruiters ask, and you answer. Quick replies jump to each part.',
  fonts: ['manrope'],
  css: `
:root{--bg:#eef1f6;--me:#2b6ef2;--them:#fff;--ink:#141a24;--mut:#6b7486}
body{background:var(--bg);color:var(--ink);font:16.5px/1.5 Manrope,system-ui,sans-serif}
.phone{max-width:720px;margin:0 auto;min-height:100vh;background:#f7f8fb;box-shadow:0 0 0 1px #dde2eb;display:flex;flex-direction:column}
.hd{position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:12px;padding:14px 18px;background:rgba(247,248,251,.92);backdrop-filter:blur(8px);border-bottom:1px solid #e3e7ee}
.hd .photo{width:44px;height:44px;border-radius:50%;background:#dfe5ef;color:#a8b3c6;flex:none}.hd .photo span{display:none}
.hd b{display:block}.hd small{color:#20a35a;font-weight:600}.hd nav{margin-left:auto;display:flex;gap:4px}.hd nav a{color:var(--mut);text-decoration:none;font-weight:600;font-size:14px;padding:6px 10px;border-radius:8px}.hd nav a:hover{background:#e8ecf3;color:var(--ink)}
.log{padding:22px 18px 40px;display:flex;flex-direction:column;gap:6px}
.day{align-self:center;font-size:12px;font-weight:700;color:var(--mut);background:#e6eaf1;padding:4px 10px;border-radius:99px;margin:10px 0}
.b{max-width:78%;padding:11px 15px;border-radius:20px;opacity:0;transform:translateY(8px);transition:opacity .4s,transform .4s}.b.in{opacity:1;transform:none}
.q{align-self:flex-start;background:var(--them);border:1px solid #e3e7ee;border-bottom-left-radius:6px}
.a{align-self:flex-end;background:var(--me);color:#fff;border-bottom-right-radius:6px}.a+.a{margin-top:-2px}
.a a{color:#fff;font-weight:700}.q a{color:var(--me);font-weight:700}
.card{align-self:flex-end;max-width:78%;background:#fff;border:1px solid #e3e7ee;border-radius:18px;overflow:hidden;opacity:0;transform:translateY(8px);transition:opacity .4s,transform .4s}.card.in{opacity:1;transform:none}
.card .art{padding:16px;background:#f2f6ff;--art-line:#8aa6de;--art-box:#fff;--art-text:#141a24;--art-hi:#2b6ef2}
.card div.t{padding:12px 16px}.card b{display:block}.card p{margin:2px 0 8px;color:var(--mut);font-size:15px}.card a{color:var(--me);font-weight:700;margin-right:12px}
.sm{font-size:12px;color:var(--mut);margin:0 6px 8px}.sm.r{align-self:flex-end}
.chips{position:sticky;bottom:0;display:flex;gap:8px;flex-wrap:wrap;padding:12px 18px 70px;background:linear-gradient(transparent,#f7f8fb 30%)}
.chips a{background:#fff;border:1.5px solid var(--me);color:var(--me);text-decoration:none;font-weight:700;font-size:14px;padding:8px 14px;border-radius:99px}.chips a:hover,.chips a.ct{background:var(--me);color:#fff}
@media (max-width:560px){.b,.card{max-width:90%}.hd nav{display:none}}`,
  body: () => {
    const q = (t) => `<div class="b q">${t}</div>`, an = (t) => `<div class="b a">${t}</div>`;
    return `<div class="phone"><div class="hd">${photo()}<div><b>${me.name}</b><small>● open to Summer 2027 internships</small></div><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}</nav></div>
<div class="log"><span class="day">Today</span>
${q('Hi! Who are you?')}${an(`Hi! I’m ${me.first}. I study math and physics at ${me.school}, class of 2028.`)}${an('I like building software people actually use, and I compete in programming contests.')}
<span id="projects"></span>${q('What have you built?')}${an(`My favorite is ${F.name}: ${F.line.charAt(0).toLowerCase() + F.line.slice(1)}`)}
<div class="card">${bracket()}<div class="t"><b>${F.name}</b><p>${F.why}</p>${liveCode(F, '')}</div></div>
${an(`I’ve also made ${a(P[0].live, 'Othello')} and ${a(P[1].live, 'Minesweeper')} for the browser, and my ${a(P[2].code, 'contest library')} is public.`)}
<span id="cv"></span>${q('Any contests or awards?')}${an(`${A[1].what} in 2023 (top 30 in India), an ${A[0].what} in 2025, and 5th place at MetaCTF in 2024.`)}
${q('And work experience?')}${X.map((x) => an(`<b>${x.role}</b>, ${x.org} (${x.when}). ${x.line}`)).join('')}${an(`I also spent Fall 2026 at Budapest Semesters in Mathematics, with Highest Honors.`)}
<span id="writing"></span>${q('Do you write?')}${an(`Starting to! Coming up: ${W.map((w) => `<i>${w.title}</i>`).join(', ')}.`)}
${q('How do I reach you?')}${an(`${mail('Email me')}, or find me on ${socials('', ', ')}.`)}<span class="sm r">Read ✓✓</span></div>
<div class="chips"><a href="#projects">Projects</a><a href="#cv">Awards &amp; work</a><a href="#writing">Writing</a>${mail('Contact me', 'ct')}</div></div>`;
  },
  js: `var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}})},{rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.b,.card').forEach(function(b){o.observe(b)});setTimeout(function(){document.querySelectorAll('.b,.card').forEach(function(b){if(b.getBoundingClientRect().top<innerHeight)b.classList.add('in')})},50);`,
},

// ───────────────────────────── 26. Hills
{
  slug: 'hills', title: 'Hills at dusk', family: 'Warm',
  note: 'A soft illustrated landscape at the top, layered hills at dusk, then calm reading below.',
  fonts: ['gabarito', 'literata'],
  css: `
:root{--ink:#2b2338;--mut:#6d6479;--cream:#fbf6ef}
body{background:var(--cream);color:var(--ink);font:18px/1.7 Literata,Georgia,serif}
.sky{position:relative;height:min(92vh,760px);min-height:540px;background:linear-gradient(#f9c9a6,#f4a6a0 38%,#b98bb7 72%,#8f7fb3);overflow:hidden}
.sky svg.land{position:absolute;left:0;bottom:-1px;width:100%;height:62%}
.sun{position:absolute;left:62%;top:30%;width:140px;height:140px;border-radius:50%;background:#fff1d6;box-shadow:0 0 80px 30px rgba(255,236,200,.6)}
.nav{position:relative;z-index:2;display:flex;justify-content:space-between;gap:16px;padding:24px 34px;font:600 15px/1 Gabarito,sans-serif;flex-wrap:wrap}.nav nav{display:flex;gap:22px}.nav a{color:var(--ink);text-decoration:none}
.hi{position:relative;z-index:2;max-width:760px;margin:9vh auto 0;text-align:center;padding:0 24px}
.hi h1{font:700 clamp(46px,7vw,84px)/1 Gabarito,sans-serif;letter-spacing:-.03em;margin:0 0 16px}.hi p{margin:0 auto;max-width:560px;color:#4a3f57}
.btn{display:inline-block;margin-top:24px;background:var(--ink);color:var(--cream);text-decoration:none;font:600 16px/1 Gabarito,sans-serif;padding:15px 26px;border-radius:99px}.btn:hover{background:#5b4b78}
.w{max-width:900px;margin:0 auto;padding:30px 24px 110px}
.me{display:grid;grid-template-columns:150px 1fr;gap:34px;align-items:center;margin:20px 0 60px}.me .photo{width:150px;height:150px;border-radius:50%;background:#efe2d8;color:#cfb9a8}.me .photo span{display:none}
.me p{margin:0}
h2{font:700 34px/1.1 Gabarito,sans-serif;letter-spacing:-.02em;margin:80px 0 22px}
.feat{background:#fff;border-radius:24px;padding:30px;box-shadow:0 12px 34px rgba(80,50,90,.08)}.feat h3{font:700 26px/1.1 Gabarito;margin:0 0 8px}
.feat .art{margin:18px 0;--art-line:#b98bb7;--art-box:#fff;--art-text:#2b2338;--art-hi:#e07a5f}
a{color:#a24c5a}
.pr{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:18px}.pr div{background:#fff;border-radius:20px;padding:22px;box-shadow:0 8px 24px rgba(80,50,90,.06)}
.pr .art{width:52px;margin-bottom:12px}.pr b{font:700 19px/1.2 Gabarito;display:block;margin-bottom:4px}.pr p{margin:0 0 8px;font-size:16px;color:var(--mut)}
.r{display:flex;justify-content:space-between;gap:20px;padding:14px 0;border-bottom:1px solid #eadfd2}.r span{color:var(--mut);white-space:nowrap;font-size:16px}
.end{text-align:center;margin-top:80px}.end p a{margin:0 10px}
@media (max-width:760px){.me,.pr{grid-template-columns:1fr}.sun{left:60%;top:42%;width:90px;height:90px}.r{flex-direction:column;gap:0}}`,
  body: () => `<header class="sky"><i class="sun"></i>
<svg class="land" viewBox="0 0 1440 460" preserveAspectRatio="none" aria-hidden="true"><path fill="#a184b8" d="M0 190C180 120 320 150 470 190S760 230 930 160s330-70 510-20V460H0z"/><path fill="#7d6aa6" d="M0 270c160-40 300-30 450 10s320 50 480 0 340-60 510-10V460H0z"/><path fill="#5d5390" d="M0 340c200-50 380-40 560 0s360 40 520 0 260-30 360-10V460H0z"/><path fill="#fbf6ef" d="M0 410c240-30 480-30 720 0s480 30 720 0V460H0z"/></svg>
<div class="nav"><span>${me.name}</span><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}</nav></div>
<div class="hi"><h1>Hi, I’m ${me.first}.</h1><p>${me.short}</p>${mail('Contact me', 'btn')}</div></header>
<div class="w"><div class="me">${photo()}<p>${me.long} ${me.looking}</p></div>
<h2 id="projects">Projects</h2><div class="feat"><h3>${F.name}</h3><p>${F.line}</p>${bracket()}<p>${F.why}</p><p>${liveCode(F)}</p></div>
<div class="pr">${P.map((p) => `<div>${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p>${liveCode(p)}</div>`).join('')}</div>
<h2 id="cv">Experience &amp; awards</h2>${[...X.map((x) => [`${x.role}, ${x.org}`, x.when]), ...A.map((x) => [x.what, x.year]), ...E.map((x) => [x.what, x.when])].map(([t, y]) => `<div class="r"><span style="color:inherit;white-space:normal">${t}</span><span>${y}</span></div>`).join('')}
<h2 id="writing">Writing</h2>${W.map((w) => `<div class="r"><span style="color:inherit;white-space:normal">${w.title}</span><span>${w.date}</span></div>`).join('')}
<div class="end">${mail('Contact me', 'btn')}<p>${socials()}</p></div></div>`,
},

// ───────────────────────────── 27. Thick lines
{
  slug: 'thick-lines', title: 'Thick lines', family: 'Graphic',
  note: 'Neo-brutalist: thick black outlines, hard shadows, flat bright colors and sticker badges. Loud but very clear.',
  fonts: ['archivo', 'ibm-plex-mono'],
  css: `
:root{--y:#ffe14d;--p:#ff90c2;--g:#7ef0a8;--b:#8fb8ff;--k:#000}
body{background:#fffdf5;color:#000;font:17px/1.55 Archivo,sans-serif}
.w{max-width:1140px;margin:0 auto;padding:24px 22px 110px}
.bx{border:3px solid #000;box-shadow:6px 6px 0 #000;border-radius:14px;background:#fff}
.top{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;padding:12px 16px;background:var(--y)}
.top b{font-size:20px;font-weight:900}.top nav{display:flex;gap:8px;flex-wrap:wrap}.top nav a{color:#000;text-decoration:none;font-weight:800;border:2.5px solid #000;border-radius:10px;padding:6px 12px;background:#fff}.top nav a:hover{background:#000;color:#fff}
.hero{display:grid;grid-template-columns:1.3fr .7fr;gap:26px;margin-top:26px}
.hero .t{padding:34px;background:var(--b)}.hero h1{font-size:clamp(44px,6.6vw,86px);line-height:.92;font-weight:900;letter-spacing:-.03em;margin:0 0 18px}
.hero p{font-size:19px;margin:0 0 10px;max-width:560px}
.btn{display:inline-block;margin-top:12px;background:var(--p);color:#000;text-decoration:none;font-weight:900;border:3px solid #000;box-shadow:5px 5px 0 #000;border-radius:12px;padding:13px 22px;transition:transform .1s,box-shadow .1s}
.btn:hover{transform:translate(2px,2px);box-shadow:3px 3px 0 #000}.btn:active{transform:translate(5px,5px);box-shadow:0 0 0 #000}
.ph{position:relative;padding:14px;background:var(--g)}.ph .photo{height:100%;min-height:260px;border:3px solid #000;border-radius:10px;background:#fff;color:#bbb}
.stk{position:absolute;top:-16px;right:-12px;background:var(--y);border:3px solid #000;border-radius:99px;font:700 13px/1 "IBM Plex Mono",monospace;padding:10px 14px;transform:rotate(8deg)}
h2{display:inline-block;font-size:40px;font-weight:900;margin:70px 0 22px;background:var(--y);border:3px solid #000;box-shadow:5px 5px 0 #000;padding:4px 16px;transform:rotate(-1.5deg)}
.feat{display:grid;grid-template-columns:1fr 1fr;gap:26px;padding:28px;align-items:center}.feat h3{font-size:36px;font-weight:900;margin:0 0 10px}
.feat .art{border:3px solid #000;border-radius:10px;padding:14px;background:#fffdf5;--art-line:#000;--art-box:#fff;--art-text:#000;--art-hi:#ff5fa8}
.tags{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.tags span{font:700 13px/1 "IBM Plex Mono";border:2.5px solid #000;border-radius:99px;padding:6px 10px;background:var(--g)}
a{color:#000;font-weight:800}
.gr{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:26px}.gr .bx{padding:22px}.gr .bx:nth-child(1){background:var(--p)}.gr .bx:nth-child(2){background:var(--g)}.gr .bx:nth-child(3){background:var(--b)}
.gr .art{width:80px;border:3px solid #000;border-radius:8px;background:#fff;margin-bottom:14px}.gr h3{font-size:24px;font-weight:900;margin:0 0 6px}.gr p{margin:0 0 10px}
.aw{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}.aw .bx{padding:22px}.aw b{display:block;font-size:34px;font-weight:900;line-height:1}
.list{padding:8px 22px}.list .r{display:flex;justify-content:space-between;gap:16px;padding:14px 0;border-bottom:2.5px dashed #000}.list .r:last-child{border:0}.list .r span{font:600 14px/1.6 "IBM Plex Mono",monospace;white-space:nowrap}
@media (max-width:820px){.hero,.feat,.gr,.aw{grid-template-columns:1fr}.list .r{flex-direction:column;gap:0}}`,
  body: () => `<div class="w"><div class="bx top"><b>${me.name}</b><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}</nav></div>
<div class="hero"><div class="bx t"><h1>I study math &amp; physics. I build stuff.</h1><p>${me.long}</p>${mail('Contact me →', 'btn')}</div><div class="bx ph">${photo()}<span class="stk">open to work ’27</span></div></div>
<h2 id="projects">Projects</h2><div class="bx feat"><div><h3>${F.name}</h3><p>${F.line}</p><p>${F.why}</p><div class="tags">${F.tags.map((t) => `<span>${t}</span>`).join('')}</div>${liveCode(F)}</div>${bracket()}</div>
<div class="gr">${P.map((p) => `<div class="bx">${artFor(p.key)}<h3>${p.name}</h3><p>${p.line}</p>${liveCode(p)}</div>`).join('')}</div>
<h2 id="cv">Wins</h2><div class="aw">${A.map((x, i) => `<div class="bx" style="background:${['var(--y)', 'var(--b)', 'var(--p)'][i]}"><b>${x.short}</b>${x.detail}, ${x.year}</div>`).join('')}</div>
<div class="bx list" style="margin-top:26px">${X.map((x) => `<div class="r"><b>${x.role}, ${x.org}</b><span>${x.when}</span></div>`).join('')}${E.map((x) => `<div class="r"><b>${x.what}</b><span>${x.when}</span></div>`).join('')}</div>
<h2 id="writing">Writing</h2><div class="bx list">${W.map((w) => `<div class="r"><b>${w.title}</b><span>${w.date}</span></div>`).join('')}</div>
<p style="margin-top:40px;display:flex;gap:20px;flex-wrap:wrap">${socials()}</p></div>`,
},

// ───────────────────────────── 28. Product launch
{
  slug: 'product', title: 'Product launch', family: 'Modern',
  note: 'Styled like a polished product page, with you as the product: a big centered headline and Cue Ball shown on a phone.',
  fonts: ['manrope'],
  css: `
:root{--ink:#0e1222;--mut:#5d6479;--acc:#5b5bd6;--soft:#f1f1fd}
body{background:#fff;color:var(--ink);font:17px/1.6 Manrope,system-ui,sans-serif}
.nav{position:sticky;top:0;z-index:4;display:flex;align-items:center;gap:20px;padding:14px 28px;background:rgba(255,255,255,.85);backdrop-filter:blur(10px);border-bottom:1px solid #eef0f5}
.nav b{font-weight:800}.nav nav{display:flex;gap:22px;margin-left:auto}.nav nav a{color:var(--mut);text-decoration:none;font-weight:600;font-size:15px}.nav nav a:hover{color:var(--ink)}
.cta{background:var(--ink);color:#fff;text-decoration:none;font-weight:700;font-size:15px;padding:10px 16px;border-radius:10px}.cta:hover{background:var(--acc)}
.hero{text-align:center;padding:90px 24px 0;background:radial-gradient(900px 420px at 50% 0,#ecebff,transparent)}
.pill{display:inline-flex;gap:8px;align-items:center;background:#fff;border:1px solid #e3e4f0;border-radius:99px;padding:6px 14px 6px 6px;font-size:14px;font-weight:600;color:var(--mut)}
.pill .photo{width:28px;height:28px;border-radius:50%;background:var(--soft);color:#b5b5e6}.pill .photo span{display:none}
.hero h1{font-size:clamp(42px,6.4vw,80px);line-height:1.02;letter-spacing:-.045em;font-weight:800;margin:22px auto 18px;max-width:920px}
.hero h1 span{background:linear-gradient(90deg,#5b5bd6,#c04fd6);-webkit-background-clip:text;background-clip:text;color:transparent}
.hero p{max-width:620px;margin:0 auto;color:var(--mut);font-size:19px}
.btns{display:flex;gap:12px;justify-content:center;margin:28px 0 56px;flex-wrap:wrap}.b2{border:1px solid #d9dbe6;color:var(--ink);text-decoration:none;font-weight:700;padding:12px 18px;border-radius:12px}.b2:hover{border-color:var(--ink)}
.btns .cta{padding:13px 20px;font-size:16px;border-radius:12px}
.dev{display:flex;justify-content:center;gap:28px;align-items:flex-end;padding:0 24px}
.phn{width:260px;aspect-ratio:9/18.5;background:#0e1222;border-radius:40px;padding:12px;box-shadow:0 30px 60px rgba(30,30,90,.25)}
.scr{height:100%;background:#fff;border-radius:30px;padding:30px 14px 14px;display:flex;flex-direction:column;gap:10px;overflow:hidden}
.scr .bar{height:8px;width:40%;background:#e6e6f6;border-radius:4px}.scr .art{--art-line:#a5a5e6;--art-box:#fff;--art-text:#0e1222;--art-hi:#5b5bd6}
.scr .rw{display:flex;justify-content:space-between;font-size:12px;font-weight:700;background:var(--soft);border-radius:8px;padding:8px 10px}
.lap{width:min(560px,60vw);background:#fff;border:10px solid #0e1222;border-bottom-width:22px;border-radius:18px;padding:16px;box-shadow:0 30px 60px rgba(30,30,90,.2)}
.lap .art{--art-line:#a5a5e6;--art-box:#fff;--art-text:#0e1222;--art-hi:#5b5bd6}
.logos{max-width:900px;margin:70px auto 0;padding:0 24px;text-align:center;color:var(--mut);font-size:14px;font-weight:600}.logos div{display:flex;flex-wrap:wrap;justify-content:center;gap:12px 30px;margin-top:14px;font-size:17px;color:#9aa0b4;font-weight:800}
.sec{max-width:1080px;margin:0 auto;padding:110px 24px 0}.eb{color:var(--acc);font-weight:800;font-size:14px;letter-spacing:.06em;text-transform:uppercase}
.sec h2{font-size:clamp(32px,4vw,46px);letter-spacing:-.035em;line-height:1.08;margin:8px 0 34px;max-width:700px}
.fg{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.fc{background:#fbfbfe;border:1px solid #eef0f5;border-radius:18px;padding:24px}
.fc .art{width:48px;margin-bottom:14px}.fc b{display:block;font-size:18px}.fc p{color:var(--mut);margin:6px 0 10px;font-size:15.5px}.fc a{color:var(--acc);font-weight:700;margin-right:12px}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.stats div{border-top:2px solid var(--ink);padding-top:16px}.stats b{display:block;font-size:44px;letter-spacing:-.04em;line-height:1}.stats span{color:var(--mut)}
.tl .r{display:flex;justify-content:space-between;gap:20px;padding:16px 0;border-bottom:1px solid #eef0f5}.tl .r span{color:var(--mut);white-space:nowrap}
.end{margin:110px 24px 0;border-radius:28px;background:var(--ink);color:#fff;text-align:center;padding:70px 24px 90px}.end h2{font-size:clamp(32px,4.4vw,52px);letter-spacing:-.04em;margin:0 0 12px}.end p{color:#b7bccc;margin:0 0 26px}
.end .cta{background:#fff;color:var(--ink)}.end .soc{margin-top:26px;display:flex;gap:22px;justify-content:center;flex-wrap:wrap}.end .soc a{color:#b7bccc}
.foot{height:90px}
@media (max-width:820px){.nav nav{display:none}.lap{display:none}.fg,.stats{grid-template-columns:1fr}.tl .r{flex-direction:column;gap:0}}`,
  body: () => `<div class="nav"><b>${me.name}</b><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}</nav>${mail('Contact me', 'cta')}</div>
<section class="hero"><span class="pill">${photo()}Math + physics · ${me.school} · Class of 2028</span><h1>Software that people <span>actually use</span>.</h1><p>${me.short} ${me.looking}</p>
<div class="btns">${mail('Contact me', 'cta')}<a class="b2" href="#projects">See projects</a></div>
<div class="dev"><div class="lap">${bracket()}</div><div class="phn"><div class="scr"><div class="bar"></div>${bracket()}<div class="rw"><span>Ann</span><span>1530</span></div><div class="rw"><span>Dan</span><span>1488</span></div><div class="rw"><span>Bob</span><span>1462</span></div></div></div></div></section>
<div class="logos">Built with<div>${['TypeScript', 'Firebase', 'Python', 'C++', 'Vite', 'GitHub Actions'].map((t) => `<span>${t}</span>`).join('')}</div></div>
<section class="sec" id="projects"><span class="eb">Projects</span><h2>${F.name}, and a few smaller things.</h2>
<div class="fg"><div class="fc" style="grid-column:span 3;display:grid;grid-template-columns:1fr 1fr;gap:26px;align-items:center"><div><b style="font-size:24px">${F.name}</b><p>${F.line} ${F.why}</p>${liveCode(F, '')}</div><ul style="margin:0;color:var(--mut);padding-left:20px">${F.points.map((x) => `<li>${x}</li>`).join('')}</ul></div>
${P.map((p) => `<div class="fc">${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p>${liveCode(p, '')}</div>`).join('')}</div></section>
<section class="sec" id="cv"><span class="eb">Track record</span><h2>Contests, teaching and work.</h2><div class="stats">${A.map((x) => `<div><b>${x.short}</b><span>${x.detail}, ${x.year}</span></div>`).join('')}</div>
<div class="tl" style="margin-top:34px">${X.map((x) => `<div class="r"><b>${x.role}, ${x.org}</b><span>${x.when}</span></div>`).join('')}${E.map((x) => `<div class="r"><b>${x.what}</b><span>${x.when}</span></div>`).join('')}</div></section>
<section class="sec" id="writing"><span class="eb">Writing</span><h2>Notes on building things.</h2><div class="tl">${W.map((w) => `<div class="r"><b>${w.title}</b><span>${w.date}</span></div>`).join('')}</div></section>
<section class="end"><h2>Let’s work together.</h2><p>${me.looking}</p>${mail('Contact me', 'cta')}<div class="soc">${socials()}</div></section><div class="foot"></div>`,
},

// ───────────────────────────── 29. Dictionary entry
{
  slug: 'dictionary', title: 'Dictionary entry', family: 'Typographic',
  note: 'Your name as a dictionary entry, with numbered senses, usage examples and “see also” links. Witty and very readable.',
  fonts: ['newsreader', 'libre-franklin'],
  css: `
body{background:#fdfcf8;color:#1b1a17;font:19px/1.6 Newsreader,Georgia,serif}
.w{max-width:780px;margin:0 auto;padding:40px 28px 120px}
.top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font:600 12px/1 "Libre Franklin",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#8b867b;border-bottom:1px solid #e6e1d5;padding-bottom:12px}.top a{color:#8b867b;text-decoration:none;margin-left:16px}.top a:hover{color:#1b1a17}
.guide{display:flex;justify-content:space-between;font:italic 15px/1 Newsreader;color:#8b867b;margin:10px 0 70px}
.hw{display:flex;gap:22px;align-items:flex-start}.hw .photo{width:84px;height:84px;flex:none;border-radius:4px;background:#efebe2;color:#c8c1b2}.hw .photo span{display:none}
h1{font:700 clamp(46px,7vw,72px)/1 Newsreader,serif;letter-spacing:-.02em;margin:0}h1 .dot{color:#c0392b}
.pos{font-style:italic;color:#6b665c;margin:8px 0 0}.pos b{font:600 13px/1 "Libre Franklin";letter-spacing:.08em;text-transform:uppercase;font-style:normal;background:#1b1a17;color:#fdfcf8;padding:4px 7px;border-radius:3px;margin-right:8px}
ol.sn{padding-left:0;list-style:none;counter-reset:s;margin:34px 0 0}
ol.sn>li{counter-increment:s;position:relative;padding-left:46px;margin:0 0 30px}
ol.sn>li::before{content:counter(s);position:absolute;left:0;top:0;font:700 22px/1.3 Newsreader;color:#c0392b}
.lab{font:600 12px/1 "Libre Franklin";letter-spacing:.1em;text-transform:uppercase;color:#8b867b;margin-right:6px}
.ex{display:block;font-style:italic;color:#5c574d;margin-top:6px;padding-left:16px;border-left:2px solid #e6e1d5}
.ex a,.def a{color:#1b1a17;text-decoration-color:#c0392b;text-underline-offset:3px}
.sub{margin:10px 0 0;padding-left:0;list-style:none}.sub li{margin:6px 0}.sub li b{font-variant:small-caps;letter-spacing:.03em}
.sub li i{color:#6b665c}
.art.mini{width:220px;margin:12px 0 4px;--art-line:#1b1a17;--art-box:#fdfcf8;--art-text:#1b1a17;--art-hi:#c0392b}
.see{margin-top:46px;padding-top:18px;border-top:1px solid #e6e1d5}.see b{font:600 12px/1 "Libre Franklin";letter-spacing:.14em;text-transform:uppercase;color:#8b867b;display:block;margin-bottom:10px}
.see a{color:#1b1a17;margin-right:18px}
.ety{margin-top:28px;font-size:17px;color:#5c574d}.ety b{font-variant:small-caps}
.btn{display:inline-block;margin-top:10px;font:600 14px/1 "Libre Franklin";letter-spacing:.06em;text-transform:uppercase;color:#fdfcf8;background:#c0392b;text-decoration:none;padding:12px 18px;border-radius:4px}.btn:hover{background:#1b1a17}`,
  body: () => `<div class="w"><div class="top"><span>The Saayan Prasad Dictionary</span><span>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}${mail('Contact')}</span></div>
<div class="guide"><span>sa·ay·an</span><span>page 2028</span></div>
<div class="hw">${photo()}<div><h1>Saa·yan Pra·sad<span class="dot">.</span></h1><p class="pos"><b>n.</b> a math and physics major at ${me.school}, class of 2028.</p></div></div>
<ol class="sn">
<li><span class="def">A student of mathematics and physics who builds software that people actually use.</span><span class="ex">“The league’s old tracker was too complicated, so ${me.first} built a better one.”</span></li>
<li id="projects"><span class="lab">computing</span><span class="def">The author of ${a(F.live, F.name)}, ${F.line.charAt(0).toLowerCase() + F.line.slice(1)}</span>${bracket('mini')}
<ul class="sub">${P.map((p) => `<li><b>${p.name.toLowerCase()}</b> <i>${p.line}</i> ${liveCode(p)}</li>`).join('')}</ul></li>
<li id="cv"><span class="lab">sport</span><span class="def">A competitive programmer.</span><ul class="sub">${A.map((x) => `<li><b>${x.short.toLowerCase()}</b> <i>${x.what}, ${x.detail}, ${x.year}.</i></li>`).join('')}</ul></li>
<li><span class="lab">work</span><span class="def">One who teaches and helps.</span><ul class="sub">${X.map((x) => `<li><b>${x.role.toLowerCase()}</b> <i>${x.org}, ${x.when}.</i></li>`).join('')}</ul></li>
<li id="writing"><span class="lab">rare</span><span class="def">A writer of short essays (forthcoming).</span><ul class="sub">${W.map((w) => `<li><i>${w.title}</i> (${w.date})</li>`).join('')}</ul></li>
<li><span class="lab">informal</span><span class="def">A candidate for a Summer 2027 internship.</span><span class="ex">“We should talk to ${me.first}.” ${mail('Contact me', 'btn')}</span></li></ol>
<p class="ety"><b>Education:</b> ${E.map((x) => `${x.what} (${x.when})`).join('; ')}.</p>
<div class="see"><b>See also</b>${socials()}</div></div>`,
},

// ───────────────────────────── 30. Chalkboard
{
  slug: 'chalkboard', title: 'Chalkboard', family: 'Handmade',
  note: 'A classroom chalkboard: chalk lettering, a few equations in the margins and a wooden ledge at the bottom.',
  fonts: ['cabin-sketch', 'patrick-hand'],
  css: `
:root{--board:#2f3f39;--chalk:#f2f0e6;--y:#f6e08a;--pk:#f4a9b8;--bl:#a9d3f4}
body{background:#2a1f16;color:var(--chalk);font:21px/1.55 "Patrick Hand",cursive}
.board{position:relative;max-width:1160px;margin:22px auto 0;background:var(--board);border:18px solid #6b4a2e;border-radius:6px;box-shadow:inset 0 0 120px rgba(0,0,0,.45),0 20px 40px rgba(0,0,0,.5);padding:46px 56px 70px;overflow:hidden}
.board::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.18;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.6' numOctaves='3'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .5 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.eq{position:absolute;font:400 22px/1.2 "Cabin Sketch",cursive;color:rgba(242,240,230,.28);white-space:nowrap}
h1,h2,h3{font-family:"Cabin Sketch",cursive;font-weight:700;margin:0}
.top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;position:relative}.top nav{display:flex;gap:22px}.top a{color:var(--chalk)}
h1{font-size:clamp(50px,7.6vw,96px);line-height:1;margin:40px 0 14px;position:relative}
.u{display:inline-block;border-bottom:3px solid var(--y);border-radius:0 0 50% 50%/0 0 8px 8px}
.intro{display:grid;grid-template-columns:1fr 210px;gap:40px;align-items:start;position:relative}
.intro .photo{aspect-ratio:1;border:3px dashed rgba(242,240,230,.7);border-radius:50%;color:rgba(242,240,230,.4);background:transparent}
.btn{display:inline-block;margin-top:14px;color:var(--y);font:700 28px/1 "Cabin Sketch",cursive;text-decoration:none;border:3px solid var(--y);border-radius:12px 20px 14px 22px;padding:10px 20px}.btn:hover{background:rgba(246,224,138,.12)}
h2{font-size:46px;color:var(--y);margin:64px 0 18px;position:relative}
.feat{display:grid;grid-template-columns:1fr 1fr;gap:34px;align-items:center;position:relative}
.feat h3,.pr h3{font-size:34px;color:var(--pk)}.feat .art{--art-line:#f2f0e6;--art-box:transparent;--art-text:#f2f0e6;--art-hi:#f4a9b8}
.pr{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-top:30px;position:relative}.pr h3{font-size:28px;color:var(--bl)}.pr p{margin:6px 0}
.pr .art{width:70px;margin-bottom:8px;opacity:.9;--art-board:transparent;--art-dark:#f2f0e6;--art-light:transparent;--art-grid:rgba(242,240,230,.55);--art-cover:rgba(242,240,230,.18);--art-open:transparent;--art-line:#f2f0e6;--art-hi:#f4a9b8}
a{color:var(--bl)}
ul{list-style:none;padding:0;margin:0;position:relative}ul li{padding-left:30px;position:relative;margin:8px 0}ul li::before{content:"→";position:absolute;left:0;color:var(--y)}
ul li span{color:rgba(242,240,230,.65)}
.two{display:grid;grid-template-columns:1fr 1fr;gap:40px;position:relative}
.ledge{max-width:1196px;margin:0 auto 110px;height:26px;background:linear-gradient(#8a623f,#5a3d24);border-radius:0 0 8px 8px;position:relative}
.ledge i{position:absolute;top:-8px;height:10px;border-radius:3px}
@media (max-width:820px){.board{padding:30px 22px 50px;border-width:12px}.eq{display:none}.intro,.feat,.pr,.two{grid-template-columns:1fr}.intro .photo{max-width:170px}}`,
  body: () => `<div class="board"><span class="eq" style="right:4%;top:6%">e<sup>iπ</sup> + 1 = 0</span><span class="eq" style="right:9%;top:40%">Σ 1/n² = π²/6</span><span class="eq" style="left:46%;top:82%">F = ma</span><span class="eq" style="right:3%;top:70%">∇·E = ρ/ε₀</span>
<div class="top"><span>${me.name}</span><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}</nav></div>
<div class="intro"><div><h1>Hi, I’m <span class="u">${me.first}</span>.</h1><p>${me.long}</p><p>${me.looking}</p>${mail('Contact me!', 'btn')}</div>${photo()}</div>
<h2 id="projects">Today’s lesson: things I built</h2><div class="feat"><div><h3>${F.name}</h3><p>${F.line}</p><p>${F.why}</p><p>${liveCode(F)}</p></div>${bracket()}</div>
<div class="pr">${P.map((p) => `<div>${artFor(p.key)}<h3>${p.name}</h3><p>${p.line}</p><p>${liveCode(p)}</p></div>`).join('')}</div>
<div class="two"><div><h2 id="cv">Homework I’ve done</h2><ul>${A.map((x) => `<li>${x.what} <span>(${x.year})</span></li>`).join('')}${X.map((x) => `<li>${x.role} <span>(${x.when})</span></li>`).join('')}${E.map((x) => `<li>${x.what} <span>(${x.when})</span></li>`).join('')}</ul></div>
<div><h2 id="writing">Reading list</h2><ul>${W.map((w) => `<li>${w.title} <span>(${w.date})</span></li>`).join('')}</ul><h2>Office hours</h2><ul><li>${mail('Email me')}</li>${['github', 'linkedin', 'atcoder', 'codeforces'].map((k) => `<li>${link(k)}</li>`).join('')}</ul></div></div></div>
<div class="ledge"><i style="left:12%;width:60px;background:#f2f0e6"></i><i style="left:20%;width:46px;background:#f4a9b8"></i><i style="left:72%;width:90px;height:18px;top:-16px;background:#c9b18c;border-radius:4px"></i></div>`,
},
];
