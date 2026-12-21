import { C, a, link, mail, socials, esc, bracket, othello, mines, code, artFor, ball, photo } from './kit.mjs';
const { me, featured: F, projects: P, awards: A, experience: X, education: E, skills: S, writing: W } = C;
const liveCode = (p, sep = ' · ') => [p.live && a(p.live, 'Live'), p.code && a(p.code, 'Code')].filter(Boolean).join(sep);

export default [
// ───────────────────────────── 13. Bracket
{
  slug: 'bracket', title: 'Bracket', family: 'Themed',
  note: 'The opening line from Night sky (20), then a tournament run: you beat math, then physics, then software engineering, and come out as champion. Below it, everything is a match card.',
  fonts: ['outfit', 'ibm-plex-mono'],
  css: `
:root{--bg:#101418;--card:#182028;--ln:#33404d;--tx:#e8edf2;--mut:#98a6b5;--acc:#ff8a3d;--win:#ffcf4a}
body{background:var(--bg);color:var(--tx);font:16.5px/1.6 Outfit,system-ui,sans-serif}
.w{max-width:1120px;margin:0 auto;padding:34px 22px 110px}
.hd{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;font-weight:600}.hd nav{display:flex;gap:22px}.hd a{color:var(--mut);text-decoration:none}.hd a:hover{color:var(--acc)}
h1{font-size:clamp(34px,4.7vw,58px);line-height:1.08;letter-spacing:-.025em;font-weight:700;max-width:940px;margin:64px 0 36px}h1 em{font-style:normal;color:var(--win)}
.run{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr 1fr 1.15fr;gap:36px;align-items:start}
.run li{position:relative;background:var(--card);border:1px solid var(--ln);border-radius:12px}
.run li:nth-child(1){margin-top:84px}.run li:nth-child(2){margin-top:56px}.run li:nth-child(3){margin-top:28px}
.run li:not(:last-child)::after{content:"";position:absolute;left:100%;top:62px;width:37px;height:2px;background:var(--win)}
.run small{display:block;font:500 11.5px/1 "IBM Plex Mono",monospace;letter-spacing:.1em;text-transform:uppercase;color:var(--mut);padding:12px 16px;border-bottom:1px solid var(--ln)}
.run .p{display:flex;justify-content:space-between;gap:10px;padding:10px 16px;font-weight:600}.run .p.a{color:var(--win);background:rgba(255,207,74,.07)}.run .p.b{color:var(--mut);border-top:1px solid var(--ln)}
.run p{margin:0;padding:10px 16px 14px;border-top:1px solid var(--ln);color:#c6d0da;font-size:15px;line-height:1.45}
.run .ch{border:2px solid var(--win);background:linear-gradient(135deg,#2a2410,#182028);padding:22px 20px}.run .ch small{border:0;padding:0;color:var(--win)}.run .ch b{display:block;font-size:32px;line-height:1.05;margin:10px 0 8px}.run .ch p{border:0;padding:0}
.intro{display:grid;grid-template-columns:120px 1fr auto;gap:26px;align-items:center;margin:44px 0 0;padding:24px;border:1px solid var(--ln);border-radius:14px;background:var(--card)}
.intro .photo{width:120px;height:120px;border-radius:50%;background:#22303c;color:#4a5b6c}.intro .photo span{display:none}
.intro p{margin:0;color:#c6d0da}.intro p b{color:var(--tx)}
.btn{background:var(--acc);color:#1a1008;text-decoration:none;font-weight:700;padding:13px 20px;border-radius:10px;white-space:nowrap}.btn:hover{background:var(--win)}
h2{font:500 13px/1 "IBM Plex Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--acc);margin:76px 0 20px}
.cards{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
.mc{background:var(--card);border:1px solid var(--ln);border-radius:12px;overflow:hidden}
.mc .top{display:flex;justify-content:space-between;gap:12px;font:500 11px/1.3 "IBM Plex Mono",monospace;color:var(--mut);letter-spacing:.08em;text-transform:uppercase;padding:10px 16px;border-bottom:1px solid var(--ln)}
.mc .row{display:flex;justify-content:space-between;gap:16px;padding:12px 16px}
.mc .row.w{background:rgba(255,207,74,.07)}.mc .row.w b{color:var(--win)}
.mc .row span{color:var(--mut);text-align:right}
.mc p{margin:0;padding:12px 16px;color:#c6d0da;border-top:1px solid var(--ln)}
.mc .lk{padding:0 16px 14px;display:flex;gap:16px}.mc .lk a{color:var(--acc);font-weight:600}
.feat{grid-column:1/3;display:grid;grid-template-columns:1fr 1fr}.feat .art{padding:18px;--art-line:#4a5b6c;--art-box:#101418;--art-text:#e8edf2;--art-hi:#c9601c}
.soc{margin-top:60px;display:flex;gap:20px;flex-wrap:wrap}.soc a{color:var(--mut)}
@media (max-width:860px){.run{grid-template-columns:1fr;gap:26px}.run li:nth-child(n){margin-top:0}.run li:not(:last-child)::after{left:28px;top:100%;width:2px;height:27px}h1{margin:44px 0 28px}}
@media (max-width:760px){.intro{grid-template-columns:1fr}.cards,.feat{grid-template-columns:1fr}.feat{grid-column:auto}}`,
  body: () => {
    const m = (round, foe, why) => `<li><small>${round}</small><div class="p a"><span>${me.first}</span><span>Won</span></div><div class="p b"><span>${foe}</span><span>Out</span></div><p>${why}</p></li>`;
    return `<div class="w"><div class="hd"><span>${me.name}</span><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}${mail('Contact')}</nav></div>
<h1>Hello, I’m ${me.first}. I study the <em>physical</em> and the <em>abstract</em>, and build <em>software</em>.</h1>
<ol class="run">${m('Round 1', 'Math', 'Highest Honors at Budapest Semesters in Mathematics.')}${m('Semifinal', 'Physics', 'My other major, and I help teach problem solving in it.')}${m('Final', 'Software engineering', 'Built Cue Ball, which a pool league uses every week.')}
<li class="ch"><small>Champion</small><b>${me.name}</b><p>${me.school}, class of 2028</p></li></ol>
<div class="intro">${photo()}<p><b>${me.short}</b> ${me.looking}</p>${mail('Contact me', 'btn')}</div>
<h2 id="projects">Projects</h2><div class="cards">
<div class="mc feat"><div><div class="top"><span>Featured</span><span>${F.year}</span></div><div class="row w"><b>${F.name}</b><span>${F.kicker}</span></div><p>${F.line}</p><p>${F.why}</p><div class="lk">${liveCode(F, '')}</div></div>${bracket()}</div>
${P.map((p) => `<div class="mc"><div class="top"><span>${p.tags.join(' · ')}</span><span>${p.year}</span></div><div class="row w"><b>${p.name}</b></div><p>${p.line}</p><div class="lk">${liveCode(p, '')}</div></div>`).join('')}</div>
<h2 id="cv">Results</h2><div class="cards">
${A.map((x) => `<div class="mc"><div class="top"><span>Contest</span><span>${x.year}</span></div><div class="row w"><b>${x.short}</b><span>${x.detail}</span></div></div>`).join('')}
${X.map((x) => `<div class="mc"><div class="top"><span>${x.org}</span><span>${x.when}</span></div><div class="row"><b>${x.role}</b></div></div>`).join('')}
${E.map((x) => `<div class="mc"><div class="top"><span>Education</span><span>${x.when}</span></div><div class="row"><b>${x.what}</b><span>${x.where}</span></div></div>`).join('')}</div>
<h2 id="writing">Writing</h2><div class="cards">${W.map((w) => `<div class="mc"><div class="top"><span>Post</span><span>${w.date}</span></div><div class="row"><b>${w.title}</b></div></div>`).join('')}</div>
<div class="soc">${socials()}</div></div>`;
  },
},

// ───────────────────────────── 14. Timeline
{
  slug: 'timeline', title: 'Timeline', family: 'Story',
  note: 'Your story as a timeline from 2022 to now, with both sides of the line filled, ending with an open slot for Summer 2027. Color shows the kind of thing. Blog posts could join the line later.',
  fonts: ['bricolage-grotesque'],
  css: `
:root{--bg:#f6f5f1;--ink:#1d1c1a;--mut:#6f6c66;--build:#2f6fde;--win:#e0861a;--work:#1f9d6b;--study:#9a4fd1}
body{background:var(--bg);color:var(--ink);font:17px/1.6 "Bricolage Grotesque",system-ui,sans-serif}
.w{max-width:1000px;margin:0 auto;padding:30px 22px 110px}
.top{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;font-weight:600}.top nav{display:flex;gap:20px}.top a{color:var(--ink);text-decoration:none}.top a:hover{color:var(--build)}
.hero{display:grid;grid-template-columns:1fr 160px;gap:36px;align-items:center;margin:70px 0 40px}
.hero h1{font-size:clamp(40px,6vw,72px);line-height:.98;letter-spacing:-.035em;margin:0 0 18px;font-weight:700}
.hero p{margin:0 0 8px;color:var(--mut);font-size:19px;max-width:620px}
.hero .photo{width:160px;height:160px;border-radius:50%;background:#e6e3dc;color:#bdb8ad}
.btn{display:inline-block;margin-top:14px;background:var(--ink);color:#fff;text-decoration:none;font-weight:600;padding:12px 20px;border-radius:99px}.btn:hover{background:var(--build)}
.key{display:flex;gap:8px;flex-wrap:wrap;margin:30px 0 6px}.key button{font:600 14px/1 "Bricolage Grotesque",sans-serif;border:1.5px solid currentColor;background:transparent;border-radius:99px;padding:8px 14px;cursor:pointer}
.key button[aria-pressed=true]{color:#fff!important}
.key .build{color:var(--build)}.key .win{color:var(--win)}.key .work{color:var(--work)}.key .study{color:var(--study)}
.key .build[aria-pressed=true]{background:var(--build);border-color:var(--build)}.key .win[aria-pressed=true]{background:var(--win);border-color:var(--win)}.key .work[aria-pressed=true]{background:var(--work);border-color:var(--work)}.key .study[aria-pressed=true]{background:var(--study);border-color:var(--study)}
.tl{position:relative;margin-top:30px}.tl::before{content:"";position:absolute;left:50%;top:0;bottom:0;width:2px;background:#d9d6ce;transform:translateX(-1px)}
.yr{position:relative;text-align:center;margin:40px 0 18px}.yr span{display:inline-block;background:var(--bg);padding:6px 16px;font-weight:700;font-size:26px;letter-spacing:-.02em;border:2px solid #d9d6ce;border-radius:99px}
.g{display:grid;grid-template-columns:1fr 1fr;gap:18px 68px}
.ev{position:relative;background:#fff;border-radius:14px;padding:18px 22px;border-top:4px solid var(--c);box-shadow:0 1px 3px rgba(0,0,0,.06)}
.ev::before{content:"";position:absolute;top:18px;width:14px;height:14px;border-radius:50%;background:var(--c);border:3px solid var(--bg)}
.g>:nth-child(odd)::before{right:-41px}.g>:nth-child(even)::before{left:-41px}
.fact{position:relative;align-self:center;padding:8px 6px;color:var(--mut);font-size:18px;line-height:1.35}.fact b{display:block;color:var(--ink);font-size:clamp(38px,4.6vw,60px);line-height:1;letter-spacing:-.035em;margin-bottom:6px}.g>.fact:nth-child(odd){text-align:right}
.ev small{font-weight:700;color:var(--c);text-transform:uppercase;letter-spacing:.08em;font-size:12px}.ev b{display:block;font-size:19px;line-height:1.25;margin:2px 0}.ev p{margin:4px 0 0;color:var(--mut);font-size:15.5px}
.ev a{color:var(--c);font-weight:600}.ev .art{max-width:300px;max-height:150px;margin:10px 0 6px;--art-line:#9bb5e6;--art-box:#fff;--art-text:#1d1c1a;--art-hi:#2f6fde}
.ev.build{--c:var(--build)}.ev.win{--c:var(--win)}.ev.work{--c:var(--work)}.ev.study{--c:var(--study)}
.ev.next{--c:#1d1c1a;border:2px dashed #b9b5ab;border-top:4px solid #1d1c1a;background:transparent}
.hide{display:none!important}
.tl.one::before{left:10px}.one .yr{text-align:left}.one .g{grid-template-columns:1fr;margin-left:38px}.one .ev:nth-child(n)::before{left:-35px;right:auto}
h2{font-size:30px;letter-spacing:-.02em;margin:80px 0 16px}
.ws{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.ws div{background:#fff;border-radius:14px;padding:18px}.ws b{display:block;line-height:1.3}.ws span{color:var(--mut);font-size:14px}
.soc{display:flex;gap:20px;flex-wrap:wrap;margin-top:50px}.soc a{color:var(--ink)}
@media (max-width:760px){.hero{grid-template-columns:1fr}.tl::before{left:10px}.yr{text-align:left}.g{grid-template-columns:1fr;margin-left:38px}.g>.ev:nth-child(n)::before{left:-35px;right:auto}.g>.fact:nth-child(n){text-align:left}.ws{grid-template-columns:1fr}}`,
  body: () => {
    const ev = (k, lab, t, d, art = '') => `<div class="ev ${k}" data-k="${k}"><small>${lab}</small><b>${t}</b>${art}<p>${d}</p></div>`;
    const fact = (big, t) => `<div class="fact"><b>${big}</b>${t}</div>`;
    const proj = (p, art) => ev('build', 'Built', p.name, `${p.line} ${liveCode(p)}`, art);
    const years = [
      ['2022', ev('work', 'Teaching', X[3].role, `${X[3].org}. ${X[3].line}`), fact('Weekly', 'contests on Codeforces that I helped prepare')],
      ['2023', fact('Top 30', 'in India, and a place at the national training camp'), ev('win', 'Olympiad', 'INOI silver medal', 'Indian National Olympiad in Informatics.')],
      ['2024', ev('win', 'Contest', 'MetaCTF: 5th place', 'Cybersports security contest.'), ev('study', 'Study', `Started at ${me.school}`, 'Mathematics and physics major, class of 2028.')],
      ['2025', ev('work', 'Work', 'Software developer, Academic Technologies', `${X[0].line} (${X[0].when})`), ev('win', 'Contest', 'ICPC regional bronze medal', 'And a national honorable mention.'),
        ev('work', 'Teaching', 'Math tutor and physics facilitator', `${X[1].line} Ongoing.`), ev('work', 'Teaching', 'ICPC practice organizer', X[2].line)],
      ['2026', ev('build', 'Built', F.name, `${F.line} ${liveCode(F)}`, bracket()), fact('Every week', 'a pool league runs its tournament on Cue Ball'),
        proj(P[0], othello()), proj(P[1], mines()), ev('study', 'Study', 'Budapest Semesters in Mathematics', 'Fall 2026, Highest Honors.'), proj(P[2], '')],
      ['2027', fact('Open', 'Summer 2027 is still free'), `<div class="ev next"><small>Next</small><b>Summer internship</b><p>Your team? ${mail('Get in touch')}.</p></div>`],
    ];
    const html = years.map(([y, ...cells]) => `<div class="yb"><div class="yr"><span>${y}</span></div><div class="g">${cells.join('')}</div></div>`).join('');
    return `<div class="w"><div class="top"><span>${me.name}</span><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}</nav></div>
<div class="hero"><div><h1>Math, physics, and things I’ve built along the way.</h1><p>${me.short}</p><p>${me.looking}</p>${mail('Contact me', 'btn')}</div>${photo()}</div>
<div id="projects"></div><div class="key" role="group" aria-label="Show only"><button class="build" aria-pressed="false" data-k="build">Built</button><button class="win" aria-pressed="false" data-k="win">Contests</button><button class="work" aria-pressed="false" data-k="work">Work and teaching</button><button class="study" aria-pressed="false" data-k="study">Study</button></div>
<div class="tl" id="cv">${html}</div>
<h2 id="writing">Writing</h2><div class="ws">${W.map((w) => `<div><b>${w.title}</b><span>${w.date}</span></div>`).join('')}</div>
<div class="soc">${socials()}</div></div>`;
  },
  js: `var B=[...document.querySelectorAll('.key button')],E=[...document.querySelectorAll('.ev[data-k]')];
B.forEach(function(b){b.onclick=function(){var on=b.getAttribute('aria-pressed')!=='true';B.forEach(function(x){x.setAttribute('aria-pressed','false')});if(on)b.setAttribute('aria-pressed','true');
E.forEach(function(e){e.classList.toggle('hide',on&&e.dataset.k!==b.dataset.k)});
document.querySelector('.tl').classList.toggle('one',on);document.querySelectorAll('.yb').forEach(function(y){y.classList.toggle('hide',on&&!y.querySelector('.ev[data-k]:not(.hide)'))});document.querySelectorAll('.fact').forEach(function(x){x.classList.toggle('hide',on)})}});
if(location.hash==='#projects'){document.querySelector('.key .build').click()}
addEventListener('hashchange',function(){if(location.hash==='#projects'){var b=document.querySelector('.key .build');if(b.getAttribute('aria-pressed')!=='true')b.click()}});`,
},

// ───────────────────────────── 15. One sentence
{
  slug: 'one-sentence', title: 'Big introduction', family: 'Typographic',
  note: 'A short introduction in very large type with your photo sitting in the line, then one normal paragraph and buttons. Details follow in small type.',
  fonts: ['bricolage-grotesque', 'ibm-plex-mono'],
  css: `
body{background:#efebe3;color:#191714;font:17px/1.55 "Bricolage Grotesque",system-ui,sans-serif}
.w{max-width:1180px;margin:0 auto;padding:34px 28px 110px}
.top{display:flex;justify-content:space-between;font:500 13px/1 "IBM Plex Mono",monospace;color:#7a756b;gap:12px;flex-wrap:wrap}.top a{color:#7a756b}
.big{font-size:clamp(34px,5.4vw,74px);line-height:1.12;letter-spacing:-.035em;font-weight:500;margin:11vh 0 26px;max-width:1040px}
.big a{color:inherit;text-decoration:none;background-image:linear-gradient(var(--c,#ffcf33),var(--c,#ffcf33));background-size:100% .16em;background-position:0 88%;background-repeat:no-repeat;transition:background-size .25s}
.big a:hover{background-size:100% 88%}
.big .photo{display:inline-grid;width:1.05em;height:1.05em;border-radius:50%;vertical-align:-.16em;background:#d8d2c5;color:#a8a090;margin:0 .06em}.big .photo span{display:none}
.sub{max-width:640px;font-size:20px;color:#4d483f;margin:0 0 22px}.btns{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:11vh}.btn{background:#191714;color:#efebe3;text-decoration:none;font-weight:600;padding:13px 22px;border-radius:99px}.btn:hover{background:#4d483f}.btn.o{background:none;color:#191714;box-shadow:inset 0 0 0 1.5px #191714}.btn.o:hover{background:#e2dccf}
.cols{display:grid;grid-template-columns:repeat(4,1fr);gap:30px;border-top:1.5px solid #191714;padding-top:20px}
.cols h2{font:500 12px/1 "IBM Plex Mono",monospace;letter-spacing:.12em;text-transform:uppercase;margin:0 0 14px;color:#7a756b}
.cols p{margin:0 0 12px;font-size:15.5px}.cols b{display:block;font-weight:600}.cols a{color:#191714}
.cols span{color:#7a756b}
.cols .art{max-width:220px;margin:4px 0 10px;--art-line:#191714;--art-box:#efebe3;--art-text:#191714;--art-hi:#191714}
@media (max-width:860px){.cols{grid-template-columns:1fr 1fr}}@media (max-width:520px){.cols{grid-template-columns:1fr}.big{margin:8vh 0 22px}}`,
  body: () => `<div class="w"><div class="top"><span>${me.name}</span><span>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join(' · ')}</span></div>
<div class="big">Hi, I’m ${me.first} ${photo()}. I study math and physics, and I build ${a('#projects', 'software people use', '', 'style="--c:#9fe0b8"')}.</div>
<p class="sub">I’m at ${me.school}, class of 2028. My pool league runs on ${a(F.live, 'a tournament tracker I wrote', '', 'style="color:inherit"')}, and I’ve won ${a('#cv', 'a few contest medals', '', 'style="color:inherit"')}. ${me.looking}</p>
<div class="btns">${mail('Contact me', 'btn')}<a class="btn o" href="#projects">See my projects</a></div>
<div class="cols">
<div id="projects"><h2>Projects</h2>${bracket()}<p><b>${F.name}</b>${F.line} ${liveCode(F)}</p>${P.map((p) => `<p><b>${p.name}</b>${p.line} ${liveCode(p)}</p>`).join('')}</div>
<div id="cv"><h2>Experience</h2>${X.map((x) => `<p><b>${x.role}</b><span>${x.org}, ${x.when}</span></p>`).join('')}</div>
<div><h2>Awards &amp; study</h2>${A.map((x) => `<p><b>${x.what}</b><span>${x.detail}, ${x.year}</span></p>`).join('')}${E.map((x) => `<p><b>${x.what}</b><span>${x.when}</span></p>`).join('')}</div>
<div id="writing"><h2>Writing</h2>${W.map((w) => `<p><b>${w.title}</b><span>${w.date}</span></p>`).join('')}<h2 style="margin-top:28px">Elsewhere</h2><p>${socials('', '<br>')}</p></div>
</div></div>`,
},

// ───────────────────────────── 16. Magazine profile
{
  slug: 'profile', title: 'Magazine profile', family: 'Editorial',
  note: 'A big portrait at the top, then a short magazine-style Q&A. Best once there’s a good photo.',
  fonts: ['syne', 'literata'],
  css: `
body{background:#fff;color:#141414;font:18px/1.7 Literata,Georgia,serif}
.hero{position:relative;height:min(88vh,820px);min-height:520px;background:#2d3a3a;color:#fff;overflow:hidden}
.hero .photo{position:absolute;inset:0;background:linear-gradient(160deg,#4d6262,#1f2929);color:#6e8585}.hero .photo svg{width:46%;height:46%;margin-top:30%}.hero .photo span{bottom:auto;top:40%;font-size:13px}
.hero::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 45%,rgba(0,0,0,.65))}
.nav{position:absolute;z-index:2;top:0;left:0;right:0;display:flex;justify-content:space-between;gap:16px;padding:24px 32px;font:600 14px/1 Syne,sans-serif;letter-spacing:.04em;flex-wrap:wrap}
.nav nav{display:flex;gap:22px}.nav a{color:#fff;text-decoration:none}.nav a:hover{text-decoration:underline}
.cap{position:absolute;z-index:2;left:32px;right:32px;bottom:40px;max-width:900px}
.cap small{font:700 13px/1 Syne,sans-serif;letter-spacing:.2em;text-transform:uppercase;opacity:.85}
.cap h1{font:800 clamp(52px,10vw,140px)/.88 Syne,sans-serif;letter-spacing:-.04em;margin:12px 0 16px}
.cap p{font-size:clamp(17px,1.8vw,21px);margin:0;max-width:640px;opacity:.92}
.body{max-width:720px;margin:0 auto;padding:70px 24px 40px}
.stand{font-size:24px;line-height:1.5;margin:0 0 40px}.stand::first-letter{font:800 70px/.8 Syne;float:left;padding:8px 10px 0 0}
.q{font:700 19px/1.4 Syne,sans-serif;margin:40px 0 10px}
.body p{margin:0 0 18px}.body a{color:#b23a1c}
.pull{margin:46px -80px;padding:26px 0;border-top:3px solid #141414;border-bottom:1px solid #141414;font:800 clamp(26px,3.2vw,38px)/1.15 Syne,sans-serif;letter-spacing:-.02em}
.fig{margin:30px -80px;background:#f3f1ec;padding:30px;--art-line:#141414;--art-box:#fff;--art-text:#141414;--art-hi:#b23a1c}.fig figcaption{font:13px/1.4 Syne,sans-serif;color:#666;margin-top:10px}
.facts{max-width:1040px;margin:40px auto 0;padding:0 24px;display:grid;grid-template-columns:repeat(4,1fr);gap:26px;border-top:1px solid #141414;padding-top:20px}
.facts h2{font:700 12px/1 Syne,sans-serif;letter-spacing:.14em;text-transform:uppercase;margin:0 0 12px}.facts p{margin:0 0 10px;font-size:15px;line-height:1.5}.facts span{color:#666}.facts a{color:#141414}
.end{text-align:center;padding:80px 24px 120px}.end a.btn{display:inline-block;background:#141414;color:#fff;text-decoration:none;font:700 15px/1 Syne,sans-serif;padding:16px 26px;letter-spacing:.04em}.end a.btn:hover{background:#b23a1c}
@media (max-width:900px){.pull,.fig{margin-left:0;margin-right:0}.facts{grid-template-columns:1fr 1fr}}`,
  body: () => `<header class="hero">${photo()}<div class="nav"><span>${me.name}</span><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}${mail('Contact')}</nav></div>
<div class="cap"><small>Profile · Class of 2028</small><h1>Saayan<br>Prasad</h1><p>${me.short}</p></div></header>
<article class="body"><p class="stand">${me.long}</p>
<p class="q">What do you build?</p><p>Mostly software that people around me actually need. My pool league’s tournament trackers were either insecure or too complicated for the organizer, so I wrote ${a(F.live, F.name)}: the organizer taps the winner, and every phone updates live.</p>
<figure class="fig" id="projects">${bracket()}<figcaption>A Cue Ball bracket. Odd numbers of players are paired without byes, and any result can be undone.</figcaption></figure>
<p>Before that, I made ${a(P[0].live, 'Othello')} and ${a(P[1].live, 'Minesweeper')} for the browser, both with tests, and I keep ${a(P[2].code, 'my contest library')} public.</p>
<div class="pull">“Games already played never change, even when someone arrives late.”</div>
<p class="q">And contests?</p><p>I won a silver medal at the Indian National Olympiad in Informatics in 2023, and a regional bronze at ICPC in 2025. I’ve also helped prepare weekly contests and mentored students, and I organized my college team’s practice.</p>
<p class="q">What’s next?</p><p>${me.looking} ${mail('Email me')} if your team might be a fit.</p></article>
<section class="facts" id="cv"><div><h2>Experience</h2>${X.map((x) => `<p>${x.role}<br><span>${x.org}, ${x.when}</span></p>`).join('')}</div>
<div><h2>Awards</h2>${A.map((x) => `<p>${x.what}<br><span>${x.year}</span></p>`).join('')}</div>
<div><h2>Education</h2>${E.map((x) => `<p>${x.what}<br><span>${x.when}</span></p>`).join('')}</div>
<div id="writing"><h2>Writing</h2>${W.map((w) => `<p>${w.title}<br><span>${w.date}</span></p>`).join('')}</div></section>
<div class="end">${mail('Contact me', 'btn')}<p>${socials('', ' · ')}</p></div>`,
},

// ───────────────────────────── 17. Index table
{
  slug: 'index-table', title: 'Index table', family: 'Technical',
  note: 'Everything in one sortable, filterable table, like a well-kept spreadsheet. Fast to scan.',
  fonts: ['ibm-plex-sans', 'ibm-plex-mono'],
  css: `
body{background:#fafafa;color:#111;font:15px/1.55 "IBM Plex Sans",sans-serif}
.w{max-width:1100px;margin:0 auto;padding:48px 24px 110px}
.hd{display:grid;grid-template-columns:auto 1fr auto;gap:24px;align-items:center;border-bottom:1px solid #111;padding-bottom:24px}
.hd .photo{width:76px;height:76px;background:#e8e8e8;color:#bbb}.hd .photo span{display:none}
.hd h1{font-size:28px;margin:0;font-weight:600;letter-spacing:-.01em}.hd p{margin:4px 0 0;color:#555}
.btn{font:500 14px/1 "IBM Plex Mono",monospace;background:#111;color:#fff;text-decoration:none;padding:12px 16px}.btn:hover{background:#0050d8}
.ctl{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:22px 0 12px;font:13px/1 "IBM Plex Mono",monospace}
.ctl button{font:inherit;background:#fff;border:1px solid #c8c8c8;padding:7px 11px;cursor:pointer}.ctl button[aria-pressed=true]{background:#111;color:#fff;border-color:#111}
.ctl input{font:inherit;border:1px solid #c8c8c8;padding:7px 10px;margin-left:auto;min-width:200px;background:#fff}
.cnt{color:#777;margin-left:6px}
table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #e2e2e2}
th{font:500 12px/1 "IBM Plex Mono",monospace;text-transform:uppercase;letter-spacing:.06em;text-align:left;padding:12px;border-bottom:1px solid #111;cursor:pointer;user-select:none;white-space:nowrap;background:#fff;position:sticky;top:0}
th:hover{color:#0050d8}th[aria-sort=ascending]::after{content:" ↑"}th[aria-sort=descending]::after{content:" ↓"}
td{padding:12px;border-bottom:1px solid #eee;vertical-align:top}tr:hover td{background:#f5f8ff}
td.y{font:13px/1.55 "IBM Plex Mono",monospace;color:#555;white-space:nowrap}td.k span{font:12px/1 "IBM Plex Mono",monospace;padding:3px 7px;border-radius:3px;white-space:nowrap}
.k-project{background:#e3edff;color:#0b3d91}.k-award{background:#fff1d6;color:#7a4b00}.k-work{background:#e1f5ea;color:#145c36}.k-study{background:#f1e6fb;color:#5a2a86}.k-writing{background:#eee;color:#444}
td b{font-weight:600}td p{margin:2px 0 0;color:#555}td a{color:#0050d8;font:13px/1.55 "IBM Plex Mono",monospace;margin-right:10px}
.anch{display:block;height:0}
.foot{display:flex;gap:18px;flex-wrap:wrap;margin-top:28px;font:13px/1 "IBM Plex Mono",monospace}.foot a{color:#111}
@media (max-width:700px){.hd{grid-template-columns:auto 1fr}.hd .btn{grid-column:1/3;justify-self:start}.ctl input{margin-left:0;width:100%}td.k{display:none}th:nth-child(2){display:none}}`,
  body: () => {
    const rows = [
      ['2026', 'project', F.name, F.line, liveCode(F, '')],
      ...P.map((p) => [p.year === 'ongoing' ? '2026' : p.year, 'project', p.name, p.line, liveCode(p, '')]),
      ...A.map((x) => [x.year, 'award', x.what, x.detail, '']),
      ...X.map((x) => [String(x.start), 'work', x.role, `${x.org}, ${x.when}`, '']),
      ['2024', 'study', E[0].what, `${E[0].where}, ${E[0].when}`, ''], ['2026', 'study', E[1].what, `${E[1].where}, ${E[1].when}`, ''],
      ...W.map((w) => ['—', 'writing', w.title, w.blurb + ' (sample)', '']),
    ];
    return `<div class="w"><div class="hd">${photo()}<div><h1>${me.name}</h1><p>${me.short} ${me.looking}</p></div>${mail('Contact me', 'btn')}</div>
<span class="anch" id="projects"></span><span class="anch" id="writing"></span><span class="anch" id="cv"></span>
<div class="ctl" role="group" aria-label="Filter"><button aria-pressed="true" data-k="">All</button><button aria-pressed="false" data-k="project">Projects</button><button aria-pressed="false" data-k="award">Awards</button><button aria-pressed="false" data-k="work">Work</button><button aria-pressed="false" data-k="study">Study</button><button aria-pressed="false" data-k="writing">Writing</button><span class="cnt"></span><input type="search" placeholder="Search…" aria-label="Search"></div>
<table><thead><tr><th data-c="0" aria-sort="descending">Year</th><th data-c="1">Kind</th><th data-c="2">What</th><th>Links</th></tr></thead><tbody>
${rows.map(([y, k, t, d, l]) => `<tr data-k="${k}"><td class="y">${y}</td><td class="k"><span class="k-${k}">${k}</span></td><td><b>${t}</b><p>${d}</p></td><td>${l}</td></tr>`).join('')}</tbody></table>
<div class="foot">${socials()}</div></div>`;
  },
  js: `var tb=document.querySelector('tbody'),R=[...tb.rows],B=[...document.querySelectorAll('.ctl button')],q=document.querySelector('.ctl input'),cnt=document.querySelector('.cnt'),k='';
function apply(){var s=q.value.toLowerCase(),n=0;R.forEach(function(r){var ok=(!k||r.dataset.k===k)&&r.textContent.toLowerCase().indexOf(s)>=0;r.hidden=!ok;if(ok)n++});cnt.textContent=n+' rows'}
B.forEach(function(b){b.onclick=function(){k=b.dataset.k;B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});apply()}});q.oninput=apply;
document.querySelectorAll('th[data-c]').forEach(function(th){th.onclick=function(){var c=+th.dataset.c,d=th.getAttribute('aria-sort')==='descending'?1:-1;
document.querySelectorAll('th').forEach(function(x){x.removeAttribute('aria-sort')});th.setAttribute('aria-sort',d>0?'ascending':'descending');
R.sort(function(a,b){return a.cells[c].textContent.localeCompare(b.cells[c].textContent)*d}).forEach(function(r){tb.appendChild(r)})}});
function fromHash(){var m={'#projects':'project','#writing':'writing','#cv':''}[location.hash];if(m!==undefined){var b=B.filter(function(x){return x.dataset.k===m})[0];if(b)b.click()}}
addEventListener('hashchange',fromHash);fromHash();apply();`,
},

// ───────────────────────────── 18. Paper
{
  slug: 'paper', title: 'Math paper', family: 'Academic',
  note: 'Typeset like a math paper: abstract, numbered sections, a figure and footnotes. Playful for a math major.',
  fonts: ['eb-garamond'],
  css: `
body{background:#f2f0eb;color:#111;font:19px/1.5 "EB Garamond",Georgia,serif}
.pg{max-width:760px;margin:36px auto 110px;background:#fff;padding:80px 90px 70px;box-shadow:0 1px 3px rgba(0,0,0,.1),0 10px 30px rgba(0,0,0,.06)}
.ttl{text-align:center;margin-bottom:34px}.ttl h1{font-size:30px;font-weight:500;margin:0 0 16px;line-height:1.25}
.ttl .au{font-variant:small-caps;letter-spacing:.04em;font-size:20px}.ttl .af{font-style:italic;font-size:16px;margin-top:4px}.ttl .dt{font-size:16px;margin-top:10px}
.ttl .photo{width:96px;height:96px;margin:18px auto 0;border-radius:50%;background:#efefef;color:#c4c4c4}.ttl .photo span{display:none}
.abs{margin:0 40px 30px;font-size:17px;text-align:justify}.abs b{font-variant:small-caps;letter-spacing:.04em;font-weight:500}
h2{font-size:21px;font-weight:600;margin:36px 0 10px}h2 .n{margin-right:12px}
p{margin:0 0 10px;text-align:justify;hyphens:auto}p+p{text-indent:1.5em}
.thm{margin:14px 0;font-style:italic}.thm b{font-style:normal;font-weight:600}.thm .rm{font-style:normal}
.prf{margin:6px 0 16px}.prf i{font-style:italic}.qed{float:right}
figure{margin:24px 0;text-align:center}figure .art{max-width:440px;margin:0 auto;--art-line:#111;--art-box:#fff;--art-text:#111;--art-hi:#111}
figcaption{font-size:16px;margin-top:8px}figcaption b{font-weight:600}
ol.refs{font-size:16px;padding-left:28px}ol.refs li{margin:6px 0}
a{color:#00008b;text-decoration:none}a:hover{text-decoration:underline}
sup a{font-size:12px}
.fn{border-top:1px solid #111;width:160px;margin-top:36px}.fns{font-size:14.5px}.fns p{text-indent:0!important;margin:4px 0}
nav.top{max-width:760px;margin:0 auto;display:flex;justify-content:flex-end;gap:20px;padding:16px 0 0;font-size:16px}nav.top a{color:#555}
table.cv{width:100%;border-collapse:collapse;font-size:17px;border-top:1.5px solid #111;border-bottom:1.5px solid #111}table.cv th{font-weight:500;text-align:left;border-bottom:.8px solid #111;padding:4px 8px}table.cv td{padding:3px 8px;vertical-align:top}
@media (max-width:700px){.pg{padding:40px 24px;margin:0}.abs{margin:0 0 24px}}`,
  body: () => `<nav class="top">${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}${mail('Contact')}</nav>
<div class="pg"><div class="ttl"><h1>On the Making of Useful Software<br>by a Mathematics and Physics Student</h1><div class="au">${me.name}</div><div class="af">${me.school}, ${me.place}</div><div class="dt">Class of 2028 · ${mail('Contact')}</div>${photo()}</div>
<div class="abs"><b>Abstract.</b> We present ${me.first}, a mathematics and physics major who builds software that people use and competes in programming contests. We describe a tournament tracker deployed in a weekly pool league, two browser games, and a public library of contest solutions. ${me.looking}<sup>${a('#fn1', '1')}</sup></div>
<h2 id="projects"><span class="n">1</span>Projects</h2>
<p>Our main object of study is ${a(F.live, F.name)} [${a('#r1', '1')}]. ${F.why}</p>
<div class="thm"><b>Result 1.</b> <span class="rm">(${F.name})</span> Every phone viewing a tournament updates live when the organizer taps a winner. A late arrival never changes a game already played, and any result can be undone as long as no later result depends on it.</div>
<div class="prf"><i>Proof.</i> See the code and its tests [${a('#r1', '1')}], which run on every push. <span class="qed">∎</span></div>
<figure>${bracket()}<figcaption><b>Figure 1.</b> A bracket as drawn by Cue Ball. Names are fictitious.</figcaption></figure>
<p>We also present ${a(P[0].live, 'Othello')} [${a('#r2', '2')}] and ${a(P[1].live, 'Minesweeper')} [${a('#r3', '3')}], and a library of contest solutions [${a('#r4', '4')}].</p>
<h2 id="cv"><span class="n">2</span>Prior work</h2>
<table class="cv"><tr><th>Year</th><th>Item</th></tr>${[...A.map((x) => [x.year, `${x.what}, ${x.detail}`]), ...X.map((x) => [x.when, `${x.role}, ${x.org}`]), ...E.map((x) => [x.when, `${x.what}`])].map(([y, t]) => `<tr><td>${y}</td><td>${t}</td></tr>`).join('')}</table>
<h2 id="writing"><span class="n">3</span>Further reading</h2><p>The following are in preparation:<sup>${a('#fn2', '2')}</sup> ${W.map((w) => `<i>${w.title}</i>`).join('; ')}.</p>
<h2><span class="n"></span>References</h2><ol class="refs">
<li id="r1">S. Prasad, <i>Cue Ball</i>, ${a(F.code, 'github.com/saayan-prasad/cue-ball')}, 2026.</li><li id="r2">S. Prasad, <i>Othello</i>, ${a(P[0].code, 'github.com/saayan-prasad/othello-game')}, 2026.</li>
<li id="r3">S. Prasad, <i>Minesweeper</i>, ${a(P[1].code, 'github.com/saayan-prasad/minesweeper-game')}, 2026.</li><li id="r4">S. Prasad, <i>Competitive programming</i>, ${a(P[2].code, 'github.com/saayan-prasad/competitive-programming')}.</li></ol>
<div class="fn"></div><div class="fns"><p id="fn1"><sup>1</sup> Correspondence: ${mail('email')}; also ${socials('', ', ')}.</p><p id="fn2"><sup>2</sup> Sample titles, to be replaced by real posts.</p></div></div>`,
},
];
