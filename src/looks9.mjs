// Looks 47-52. Each comes from an idea in a tutorial or write-up; the note says which.
import { C, a, link, mail, socials, esc, bracket, othello, mines, code, artFor, ball, photo } from './kit.mjs';
const { me, featured: F, projects: P, awards: A, experience: X, education: E, skills: S, writing: W } = C;
const liveCode = (p, sep = ' · ') => [p.live && a(p.live, 'Live'), p.code && a(p.code, 'Code')].filter(Boolean).join(sep);
const cvRows = () => [...A.map((x) => [x.year, `${x.what}, ${x.detail}`]), ...X.map((x) => [x.when, `${x.role}, ${x.org}`]), ...E.map((x) => [x.when, x.what])];
const navL = (sep = '') => C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join(sep);
const ALL = [F, ...P];

// What I'm doing now. Every line comes from content.mjs facts.
const NOW = [
  me.looking,
  `Adding to ${F.name}, which my pool league uses every week.`,
  'Back at Carleton after a semester at Budapest Semesters in Mathematics.',
  'Tutoring introductory math and physics.',
  'Solving contest problems on AtCoder and Codeforces.',
];

export default [
// ───────────────────────────── 47. Now page
{
  slug: 'now-page', title: 'Now page', family: 'Minimal',
  note: 'From Derek Sivers’ “/now page” idea: the home page says what you’re focused on right now, then everything else. Easy to keep fresh.',
  fonts: ['crimson-pro', 'space-mono'],
  css: `
:root{--bg:#f6f1e7;--ink:#22201c;--mut:#6d665b;--red:#c8102e;--line:#ddd3c2}
body{background:var(--bg);color:var(--ink);font:19px/1.6 "Crimson Pro",Georgia,serif}
.w{max-width:1000px;margin:0 auto;padding:48px 28px 120px;display:grid;grid-template-columns:210px 1fr;gap:56px}
aside{position:sticky;top:40px;align-self:start}
.now{font:italic 300 128px/.8 "Crimson Pro",serif;color:var(--red);letter-spacing:-.04em;margin:0 0 18px}
.upd{font:12px/1.4 "Space Mono",monospace;color:var(--mut);display:flex;align-items:center;gap:8px}
.upd i{width:9px;height:9px;border-radius:50%;background:var(--red);animation:p 2s infinite}@keyframes p{50%{opacity:.25}}
aside nav{display:flex;flex-direction:column;gap:6px;margin-top:34px;font:13px/1.5 "Space Mono",monospace}
aside a{color:var(--ink)}aside nav a{text-decoration:none}aside nav a:hover{color:var(--red)}
h1{font-weight:600;font-size:46px;line-height:1.05;letter-spacing:-.02em;margin:0 0 8px}
.lead{font-size:22px;color:#3d3830;margin:0 0 30px}
ul.n{list-style:none;padding:0;margin:0 0 30px;border-top:1px solid var(--line)}
ul.n li{padding:14px 0 14px 34px;border-bottom:1px solid var(--line);position:relative;font-size:21px}
ul.n li::before{content:"→";position:absolute;left:0;color:var(--red);font-family:"Space Mono"}
.btn{display:inline-block;background:var(--red);color:#fff;text-decoration:none;font:700 14px/1 "Space Mono",monospace;padding:14px 20px;border-radius:2px}.btn:hover{background:var(--ink)}
h2{font:700 13px/1 "Space Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--red);margin:70px 0 18px}
.p{display:grid;grid-template-columns:90px 1fr;gap:22px;padding:18px 0;border-top:1px solid var(--line)}
.p .art{--art-line:#6d665b;--art-hi:#c8102e;--art-box:#fffaf0;--art-text:#22201c}
.p b{font-size:22px}.p p{margin:2px 0 6px}.p a{color:var(--red);font:13px "Space Mono",monospace;margin-right:12px}
.r{display:grid;grid-template-columns:120px 1fr;gap:18px;padding:9px 0;border-top:1px solid var(--line)}.r span{font:13px/1.9 "Space Mono",monospace;color:var(--mut)}
.foot{margin-top:60px;font:13px/1.7 "Space Mono",monospace;color:var(--mut)}.foot a{color:var(--ink)}
@media (max-width:760px){.w{grid-template-columns:1fr;gap:10px}aside{position:static}.now{font-size:88px}aside nav{flex-direction:row;gap:18px;margin-top:16px}.r{grid-template-columns:1fr;gap:0}}`,
  body: () => `<div class="w"><aside><p class="now">now</p><div class="upd"><i></i>Updated December 2026</div><nav>${navL()}${mail('Contact')}</nav></aside>
<main><h1>${me.name}</h1><p class="lead">${me.short}</p>
<p style="font:13px 'Space Mono';color:var(--mut);margin:0 0 6px">What I’m focused on at the moment:</p>
<ul class="n">${NOW.map((x) => `<li>${x}</li>`).join('')}</ul>${mail('Contact me', 'btn')}
<h2 id="projects">Things I’ve made</h2>${ALL.map((p) => `<div class="p">${artFor(p.key)}<div><b>${p.name}</b><p>${p.line}</p>${liveCode(p, '')}</div></div>`).join('')}
<h2 id="cv">Before now</h2>${cvRows().map(([y, t]) => `<div class="r"><span>${y}</span><div>${t}</div></div>`).join('')}
<h2 id="writing">Writing</h2>${W.map((w) => `<div class="r"><span>${w.date}</span><div>${w.title}</div></div>`).join('')}
<p class="foot">${socials('', ' · ')}<br>This is a now page. ${a('https://nownownow.com/about', 'What’s that?')}</p></main></div>`,
},

// ───────────────────────────── 48. Theme switcher
{
  slug: 'theme-switcher', title: 'Theme switcher', family: 'Modern',
  note: 'From Ed Mann’s and Tania Rascia’s rebuild write-ups (CSS variables, light and dark modes): one clean layout with five themes the visitor can pick. It remembers the choice.',
  fonts: ['geist', 'geist-mono', 'dm-serif-display', 'crimson-pro'],
  css: `
:root{--bg:#fafaf9;--tx:#18181b;--mut:#63636b;--ac:#2563eb;--card:#fff;--ln:#e4e4e7;--hf:"Geist",system-ui,sans-serif;--bf:"Geist",system-ui,sans-serif;--art-board:#2f7d4f}
[data-theme=ink]{--bg:#0e0f12;--tx:#ececf1;--mut:#9a9aa6;--ac:#7aa2ff;--card:#17181d;--ln:#2a2b33}
[data-theme=sepia]{--bg:#f4ecd8;--tx:#3b2f20;--mut:#7a6a52;--ac:#a3461f;--card:#fbf5e6;--ln:#e0d3b6;--hf:"DM Serif Display",Georgia,serif;--bf:"Crimson Pro",Georgia,serif}
[data-theme=felt]{--bg:#0f4d32;--tx:#f3eedd;--mut:#b9cbb9;--ac:#f2c12e;--card:#135c3c;--ln:#2b6e4e;--hf:"DM Serif Display",Georgia,serif}
[data-theme=mono]{--bg:#000;--tx:#c8f7c5;--mut:#7fbf7a;--ac:#3cff6e;--card:#071107;--ln:#1d3a1d;--hf:"Geist Mono",monospace;--bf:"Geist Mono",monospace}
body{background:var(--bg);color:var(--tx);font:16.5px/1.6 var(--bf);transition:background .3s,color .3s}
.w{max-width:960px;margin:0 auto;padding:22px 26px 120px}
.top{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap}
.top nav{display:flex;gap:20px}.top a{color:var(--tx);text-decoration:none}.top a:hover{color:var(--ac)}
.pick{display:flex;gap:4px;padding:4px;border:1px solid var(--ln);border-radius:999px;background:var(--card)}
.pick button{all:unset;cursor:pointer;display:flex;align-items:center;gap:6px;font:500 12.5px/1 "Geist Mono",monospace;padding:7px 10px;border-radius:999px;color:var(--mut)}
.pick button i{width:12px;height:12px;border-radius:50%;background:var(--sw);border:1px solid rgba(128,128,128,.5)}
.pick button[aria-pressed=true]{background:var(--tx);color:var(--bg)}
.pick button:focus-visible{outline:2px solid var(--ac)}
.hero{padding:90px 0 60px}.hero h1{font:600 clamp(44px,7vw,76px)/1 var(--hf);letter-spacing:-.03em;margin:0 0 18px}
.hero p{font-size:19px;color:var(--mut);max-width:620px;margin:0 0 10px}
.btns{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}
.btn{text-decoration:none;font-weight:600;padding:12px 18px;border-radius:10px;background:var(--ac);color:var(--bg)}.btn.o{background:none;color:var(--tx);border:1px solid var(--ln)}.btn:hover{opacity:.85}
h2{font:600 28px/1.1 var(--hf);margin:70px 0 20px;letter-spacing:-.01em}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.c{background:var(--card);border:1px solid var(--ln);border-radius:14px;padding:20px}
.c .art{height:120px;width:auto;max-width:100%;margin-bottom:12px;--art-line:var(--mut);--art-box:var(--card);--art-text:var(--tx);--art-hi:var(--ac)}
.c b{font:600 20px var(--hf)}.c p{margin:4px 0 10px;color:var(--mut)}.c a{color:var(--ac);margin-right:12px;font-weight:600}
.tags{font:12px "Geist Mono",monospace;color:var(--mut)}
.r{display:flex;justify-content:space-between;gap:20px;padding:12px 0;border-bottom:1px solid var(--ln)}.r span{color:var(--mut);white-space:nowrap;font-family:"Geist Mono",monospace;font-size:13.5px}
.foot{margin-top:50px;display:flex;gap:18px;flex-wrap:wrap}.foot a{color:var(--tx)}
@media (max-width:700px){.grid{grid-template-columns:1fr}.hero{padding:50px 0 30px}.r{flex-direction:column;gap:0}.pick button span{display:none}}`,
  body: () => {
    const th = [['paper', 'Paper', '#fafaf9'], ['ink', 'Ink', '#0e0f12'], ['sepia', 'Sepia', '#f4ecd8'], ['felt', 'Felt', '#0f4d32'], ['mono', 'Mono', '#3cff6e']];
    return `<div class="w"><div class="top"><nav>${navL()}</nav><div class="pick" role="group" aria-label="Theme">${th.map(([k, n, c]) => `<button data-t="${k}" aria-pressed="false" style="--sw:${c}" title="${n} theme"><i></i><span>${n}</span></button>`).join('')}</div></div>
<section class="hero"><h1>${me.name}</h1><p>${me.long}</p><p>${me.looking}</p><div class="btns">${mail('Contact me', 'btn')}${link('github', 'GitHub', 'btn o')}</div></section>
<h2 id="projects">Projects</h2><div class="grid">${ALL.map((p) => `<div class="c">${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p><p class="tags">${p.tags.join(' · ')}</p>${liveCode(p, '')}</div>`).join('')}</div>
<h2 id="cv">CV</h2>${cvRows().map(([y, t]) => `<div class="r"><div>${t}</div><span>${y}</span></div>`).join('')}
<h2 id="writing">Writing</h2>${W.map((w) => `<div class="r"><div>${w.title}</div><span>${w.date}</span></div>`).join('')}
<p class="foot">${socials()}</p></div>`;
  },
  js: `var d=document.documentElement,K='saayan-theme',bs=document.querySelectorAll('.pick button');
function set(t){d.setAttribute('data-theme',t);bs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===t)});try{localStorage.setItem(K,t)}catch(e){}}
var s=null;try{s=localStorage.getItem(K)}catch(e){}set(s||(matchMedia('(prefers-color-scheme: dark)').matches?'ink':'paper'));
bs.forEach(function(b){b.addEventListener('click',function(){set(b.dataset.t)})});`,
},

// ───────────────────────────── 49. Hats
{
  slug: 'hats', title: 'Hats', family: 'Interactive',
  note: 'From Ahmad Shadeed’s 2024 redesign write-up: the roles you play arranged in a circle around your photo. Click a hat to see that side of you.',
  fonts: ['sora'],
  css: `
:root{--bg:#f3f6ff;--ink:#0f1b3d;--mut:#55607e;--b:#2f6fed;--b2:#dfe7ff;--r:200px;--hs:96px}
body{background:var(--bg);color:var(--ink);font:16px/1.6 Sora,system-ui,sans-serif}
.top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;max-width:1100px;margin:0 auto;padding:22px 26px;font-weight:600}
.top nav{display:flex;gap:22px}.top a{color:var(--ink);text-decoration:none}.top a:hover{color:var(--b)}
.hero{max-width:1100px;margin:0 auto;padding:20px 26px 40px;display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center}
.hero h1{font-size:clamp(40px,5vw,62px);line-height:1.02;letter-spacing:-.03em;margin:0 0 16px}.hero h1 em{font-style:normal;color:var(--b)}
.hero p{color:var(--mut);margin:0 0 10px;max-width:480px}
.btn{display:inline-block;margin-top:12px;background:var(--b);color:#fff;text-decoration:none;font-weight:600;padding:13px 22px;border-radius:999px}.btn:hover{background:var(--ink)}
.ring{position:relative;width:calc(var(--r)*2 + var(--hs));aspect-ratio:1;margin:0 auto}
.ring::before{content:"";position:absolute;inset:calc(var(--hs)/2);border:2px dashed #b9c8f5;border-radius:50%}
.mid{position:absolute;left:50%;top:50%;width:42%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:var(--b2);color:#9fb3ec;border:6px solid #fff;box-shadow:0 12px 30px rgba(47,111,237,.2)}
.hat{all:unset;box-sizing:border-box;position:absolute;left:50%;top:50%;width:var(--hs);height:var(--hs);margin:calc(var(--hs)/-2) 0 0 calc(var(--hs)/-2);border-radius:50%;background:#fff;
 display:grid;place-items:center;text-align:center;font-weight:600;font-size:13px;line-height:1.2;cursor:pointer;box-shadow:0 6px 18px rgba(15,27,61,.12);
 transform:rotate(var(--a)) translate(var(--r)) rotate(calc(-1 * var(--a)));transition:background .2s,color .2s,box-shadow .2s}
.hat svg{width:28px;height:28px;display:block;margin:0 auto 4px}
.hat:hover{box-shadow:0 0 0 3px var(--b)}.hat[aria-selected=true]{background:var(--b);color:#fff}
.hat:focus-visible{outline:3px solid var(--ink)}
.panel{max-width:1100px;margin:0 auto;padding:0 26px}
.pn{display:none;background:#fff;border-radius:22px;padding:28px 30px;box-shadow:0 10px 30px rgba(15,27,61,.08)}.pn.on{display:block;animation:up .35s}
@keyframes up{from{opacity:0;transform:translateY(10px)}}
.pn h3{margin:0 0 4px;font-size:24px}.pn .sub{color:var(--mut);margin:0 0 16px}.pn ul{margin:0;padding-left:20px}.pn li{margin:6px 0}.pn a{color:var(--b);font-weight:600}
.w{max-width:1100px;margin:0 auto;padding:0 26px 120px}
h2{font-size:30px;letter-spacing:-.02em;margin:80px 0 20px}
.cards{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.cd{background:#fff;border-radius:18px;padding:18px;box-shadow:0 6px 20px rgba(15,27,61,.06)}
.cd .art{height:96px;width:auto;margin-bottom:10px;--art-line:#7d8bb0;--art-hi:#2f6fed;--art-box:#fff;--art-text:#0f1b3d}
.cd b{font-size:17px}.cd p{margin:4px 0 8px;color:var(--mut);font-size:14.5px}.cd a{color:var(--b);font-weight:600;margin-right:10px;font-size:14px}
.r{display:flex;justify-content:space-between;gap:20px;padding:12px 0;border-bottom:1px solid #d9e1f7}.r span{color:var(--mut);white-space:nowrap}
.foot{margin-top:40px;display:flex;gap:18px;flex-wrap:wrap}.foot a{color:var(--ink)}
@media (max-width:960px){.hero{grid-template-columns:1fr;text-align:center}.hero p{margin-left:auto;margin-right:auto}.cards{grid-template-columns:1fr 1fr}}
@media (max-width:560px){:root{--r:118px;--hs:74px}.hat{font-size:11px}.hat svg{width:20px;height:20px}.cards{grid-template-columns:1fr}.r{flex-direction:column;gap:0}}`,
  body: () => {
    const ic = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const hats = [
      ['build', 'Builder', ic('<path d="M14 7l3-3 3 3-3 3M4 20l9-9M13 7l4 4"/>'), 'I build software real people use.',
        ALL.map((p) => `<li><b>${p.name}</b>: ${p.line} ${liveCode(p)}</li>`).join('')],
      ['compete', 'Competitor', ic('<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/>'), 'Programming contests since school.',
        A.map((x) => `<li><b>${x.what}</b>, ${x.detail} (${x.year})</li>`).join('') + `<li>Profiles: ${link('atcoder')} · ${link('codeforces')}</li>`],
      ['teach', 'Teacher', ic('<path d="M3 8l9-4 9 4-9 4zM7 10v5c3 2 7 2 10 0v-5"/>'), 'Helping other people get better.',
        X.filter((x) => /tutor|mentor/i.test(x.role)).map((x) => `<li><b>${x.role}</b>, ${x.org} (${x.when}). ${x.line}</li>`).join('')],
      ['organize', 'Organizer', ic('<path d="M4 5h16v14H4zM4 9h16M9 13h6"/>'), 'Running things so others can compete.',
        X.filter((x) => /organizer|trainee/i.test(x.role)).map((x) => `<li><b>${x.role}</b>, ${x.org} (${x.when}). ${x.line}</li>`).join('')],
      ['study', 'Student', ic('<path d="M5 4h10a4 4 0 0 1 4 4v12H9a4 4 0 0 1-4-4z"/>'), 'Math and physics, with a semester in Budapest.',
        E.map((x) => `<li><b>${x.what}</b>, ${x.where} (${x.when})</li>`).join('')],
      ['dev', 'Developer', ic('<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 6l-2 12"/>'), 'Software work for the college.',
        X.filter((x) => /developer/i.test(x.role)).map((x) => `<li><b>${x.role}</b>, ${x.org} (${x.when}). ${x.line}</li>`).join('') + `<li>Skills: ${S.join(', ')}</li>`],
    ];
    return `<div class="top"><span>${me.name}</span><nav>${navL()}</nav></div>
<section class="hero"><div><h1>One person, <em>six hats</em>.</h1><p>${me.long}</p><p>${me.looking}</p>${mail('Contact me', 'btn')}</div>
<div class="ring" role="tablist" aria-label="My roles">${photo('mid', false)}${hats.map(([k, n, svg], i) => `<button class="hat" role="tab" id="hat-${k}" aria-controls="pn-${k}" aria-selected="${i === 0}" style="--a:${-90 + i * 60}deg">${svg}${n}</button>`).join('')}</div></section>
<div class="panel">${hats.map(([k, n, , sub, li], i) => `<div class="pn${i === 0 ? ' on' : ''}" id="pn-${k}" role="tabpanel" aria-labelledby="hat-${k}"><h3>${n}</h3><p class="sub">${sub}</p><ul>${li}</ul></div>`).join('')}</div>
<div class="w"><h2 id="projects">Projects</h2><div class="cards">${ALL.map((p) => `<div class="cd">${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p>${liveCode(p, '')}</div>`).join('')}</div>
<h2 id="cv">CV</h2>${cvRows().map(([y, t]) => `<div class="r"><div>${t}</div><span>${y}</span></div>`).join('')}
<h2 id="writing">Writing</h2>${W.map((w) => `<div class="r"><div>${w.title}</div><span>${w.date}</span></div>`).join('')}
<p class="foot">${socials()}</p></div>`;
  },
  js: `var hs=[].slice.call(document.querySelectorAll('.hat'));
function pick(h){hs.forEach(function(x){x.setAttribute('aria-selected',x===h);x.tabIndex=x===h?0:-1});document.querySelectorAll('.pn').forEach(function(p){p.classList.toggle('on',p.id===h.getAttribute('aria-controls'))})}
hs.forEach(function(h,i){h.tabIndex=i?-1:0;h.addEventListener('click',function(){pick(h)});h.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();e.stopPropagation();var n=hs[(i+d+hs.length)%hs.length];pick(n);n.focus()}})});`,
},

// ───────────────────────────── 50. Stickers (neobrutalism)
{
  slug: 'stickers', title: 'Stickers', family: 'Playful',
  note: 'From a 2026 “neobrutalist portfolio” breakdown: pastel cards with thick borders and hard shadows, tilted sticker badges, and numbers that count up as you scroll to them.',
  fonts: ['unbounded', 'space-grotesk'],
  css: `
:root{--bg:#fdf3e1;--ink:#111;--y:#ffd84d;--p:#ff9ecf;--b:#8ecbff;--g:#9df0b5;--o:#ffb36b;--l:#c9b6ff}
body{background:var(--bg) radial-gradient(#e6d6b8 1.2px,transparent 1.3px) 0 0/22px 22px;color:var(--ink);font:17px/1.55 "Space Grotesk",system-ui,sans-serif}
.w{max-width:1080px;margin:0 auto;padding:24px 24px 120px}
.box{border:3px solid var(--ink);box-shadow:6px 6px 0 var(--ink);border-radius:14px;background:#fff}
.top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 16px;font-family:Unbounded,sans-serif;font-weight:700}
.top nav{display:flex;gap:8px;flex-wrap:wrap}.top nav a{color:var(--ink);text-decoration:none;padding:6px 12px;border:2px solid var(--ink);border-radius:999px;font-size:13px;background:var(--y)}
.top nav a:hover{background:var(--p)}
.hero{position:relative;margin:40px 0 30px;padding:46px 40px;background:var(--b)}
.hero h1{font:800 clamp(40px,7vw,86px)/.95 Unbounded,sans-serif;letter-spacing:-.04em;margin:0 0 18px}
.hero p{font-size:19px;max-width:600px;margin:0 0 10px}
.btn{display:inline-block;margin-top:14px;font:700 15px Unbounded,sans-serif;color:var(--ink);text-decoration:none;background:var(--y);border:3px solid var(--ink);box-shadow:5px 5px 0 var(--ink);padding:14px 22px;border-radius:12px;transition:transform .08s,box-shadow .08s}
.btn:hover{transform:translate(-2px,-2px);box-shadow:7px 7px 0 var(--ink)}.btn:active{transform:translate(5px,5px);box-shadow:0 0 0 var(--ink)}
.st{position:absolute;display:grid;place-items:center;text-align:center;font:800 13px/1.1 Unbounded,sans-serif;border:3px solid var(--ink);box-shadow:4px 4px 0 var(--ink)}
.s1{right:30px;top:-26px;width:116px;height:116px;border-radius:50%;background:var(--o);transform:rotate(12deg)}
.s2{right:150px;bottom:-30px;padding:10px 16px;border-radius:10px;background:var(--g);transform:rotate(-7deg)}
.s3{right:22px;bottom:40px;width:96px;height:96px;background:var(--p);clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);border:0;box-shadow:none}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:46px 0}
.nums div{padding:18px;text-align:center}.nums b{display:block;font:800 44px/1 Unbounded,sans-serif}.nums small{font-weight:600}
.nums div:nth-child(1){background:var(--y);transform:rotate(-1.5deg)}.nums div:nth-child(2){background:var(--g);transform:rotate(1deg)}.nums div:nth-child(3){background:var(--l);transform:rotate(-.6deg)}.nums div:nth-child(4){background:var(--o);transform:rotate(1.6deg)}
h2{font:800 34px/1 Unbounded,sans-serif;margin:70px 0 22px;letter-spacing:-.03em}h2 span{background:var(--y);padding:0 8px;border:3px solid var(--ink);border-radius:8px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.pj{padding:20px;transition:transform .15s}.pj:hover{transform:rotate(-1deg) translateY(-3px)}
.pj .art{height:120px;width:auto;margin-bottom:12px;--art-line:#111;--art-box:#fff;--art-text:#111;--art-hi:#ff5fa8}
.pj b{font:700 21px Unbounded,sans-serif}.pj p{margin:6px 0 12px}
.pj a{display:inline-block;color:var(--ink);font-weight:700;text-decoration:none;border:2px solid var(--ink);padding:4px 12px;border-radius:999px;margin-right:8px;background:var(--g)}.pj a:hover{background:var(--p)}
.tg{font-size:13px;font-weight:600;display:inline-block;border:2px solid var(--ink);border-radius:6px;padding:0 6px;margin:0 4px 8px 0;background:var(--bg)}
.r{display:flex;justify-content:space-between;gap:16px;padding:14px 18px;margin-bottom:12px}.r span{font-weight:700;white-space:nowrap}
.foot{margin-top:40px;display:flex;gap:10px;flex-wrap:wrap}.foot a{color:var(--ink);font-weight:700;border:2px solid var(--ink);border-radius:999px;padding:6px 14px;background:#fff;text-decoration:none}
@media (max-width:760px){.grid{grid-template-columns:1fr}.nums{grid-template-columns:1fr 1fr}.hero{padding:34px 22px 70px}.s1{width:90px;height:90px;font-size:11px;right:10px}.s3{display:none}.s2{right:auto;left:20px}.r{flex-direction:column;gap:0}}`,
  body: () => `<div class="w"><div class="top box"><span>saayan.</span><nav>${navL()}</nav></div>
<section class="hero box"><h1>Hi! I’m ${me.first}.</h1><p>${me.long}</p><p><b>${me.looking}</b></p>${mail('Contact me →', 'btn')}
<div class="st s1">ICPC<br>bronze<br>2025</div><div class="st s2">INOI silver ★</div><div class="st s3"></div></section>
<div class="nums"><div class="box"><b data-to="162">162</b><small>CSES problems solved</small></div><div class="box"><b data-to="${ALL.length}">${ALL.length}</b><small>projects shipped</small></div><div class="box"><b data-to="11">11</b><small>Cue Ball themes</small></div><div class="box"><b data-to="${A.length}">${A.length}</b><small>contest awards</small></div></div>
<h2 id="projects"><span>Projects</span></h2><div class="grid">${ALL.map((p) => `<div class="pj box">${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p>${p.tags.map((t) => `<span class="tg">${t}</span>`).join('')}<br>${liveCode(p, '')}</div>`).join('')}</div>
<h2 id="cv"><span>CV</span></h2>${cvRows().map(([y, t], i) => `<div class="r box" style="background:${['#fff', '#fff7d1', '#eafbf0'][i % 3]}"><div>${t}</div><span>${y}</span></div>`).join('')}
<h2 id="writing"><span>Writing</span></h2>${W.map((w) => `<div class="r box"><div><b>${w.title}</b><br>${w.blurb}</div><span>${w.date}</span></div>`).join('')}
<p class="foot">${socials()}</p></div>`,
  js: `if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var el=e.target,to=+el.dataset.to,t0=performance.now();
function f(t){var k=Math.min(1,(t-t0)/900);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)}el.textContent='0';requestAnimationFrame(f)})},{threshold:.6});
document.querySelectorAll('[data-to]').forEach(function(x){io.observe(x)})}`,
},

// ───────────────────────────── 51. Contribution graph
{
  slug: 'contribution-graph', title: 'Contribution graph', family: 'Developer',
  note: 'From a write-up on building a developer portfolio around a GitHub-style contribution graph: the page is laid out like a code profile, and the graph’s squares spell your name.',
  fonts: ['geist', 'geist-mono'],
  css: `
:root{--bg:#0d1117;--card:#161b22;--ln:#30363d;--tx:#e6edf3;--mut:#8d96a0;--ac:#4493f8;--g0:#161b22;--g1:#0e4429;--g2:#006d32;--g3:#26a641;--g4:#39d353}
body{background:var(--bg);color:var(--tx);font:15px/1.55 Geist,system-ui,sans-serif}
a{color:var(--ac);text-decoration:none}a:hover{text-decoration:underline}
.bar{border-bottom:1px solid var(--ln);background:#010409;padding:14px 24px;display:flex;gap:20px;align-items:center;flex-wrap:wrap}
.bar b{font-weight:600}.bar nav{display:flex;gap:4px}.bar nav a{color:var(--tx);padding:6px 10px;border-radius:6px}.bar nav a:hover{background:var(--card);text-decoration:none}
.w{max-width:1240px;margin:0 auto;padding:30px 24px 120px;display:grid;grid-template-columns:280px 1fr;gap:34px}
.side .photo{width:100%;aspect-ratio:1;border-radius:50%;border:1px solid var(--ln);background:#1c2330;color:#3d4a5e}
.side h1{font-size:26px;margin:16px 0 0;line-height:1.2}.side .h{font:300 20px/1.3 Geist;color:var(--mut);margin:0 0 14px}
.side p{margin:0 0 14px}
.follow{display:block;text-align:center;background:#238636;color:#fff;font-weight:600;padding:7px;border-radius:6px;border:1px solid rgba(240,246,252,.1)}.follow:hover{background:#2ea043;text-decoration:none}
.side ul{list-style:none;padding:0;margin:16px 0;color:var(--mut)}.side li{margin:6px 0}.side li a{color:var(--tx)}
.box{border:1px solid var(--ln);border-radius:6px;background:var(--bg)}
.readme{padding:22px 26px;margin-bottom:24px}.readme .fn{font:12px "Geist Mono",monospace;color:var(--mut);margin-bottom:10px}
.readme h2{font-size:22px;border-bottom:1px solid var(--ln);padding-bottom:8px;margin:0 0 12px}.readme ul{padding-left:20px;margin:8px 0}
h3{font-size:16px;font-weight:400;margin:24px 0 10px}
.pins{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.pin{padding:16px;display:flex;flex-direction:column;gap:8px}.pin .nm{font-weight:600;display:flex;justify-content:space-between;gap:10px}.pin .nm span{font:12px "Geist Mono";color:var(--mut);border:1px solid var(--ln);border-radius:999px;padding:0 7px}
.pin p{margin:0;color:var(--mut);font-size:13.5px;flex:1}.pin .lg{font-size:12.5px;color:var(--mut);display:flex;gap:14px;flex-wrap:wrap}.pin .lg i{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:5px;vertical-align:-1px}
.heat{padding:16px;overflow-x:auto}
.cells{display:grid;grid-template-rows:repeat(7,11px);grid-auto-flow:column;grid-auto-columns:11px;gap:3px;width:max-content}
.cells i{border-radius:2px;background:var(--g0);outline:1px solid rgba(27,31,35,.06);outline-offset:-1px}
.cells .l1{background:var(--g1)}.cells .l2{background:var(--g2)}.cells .l3{background:var(--g3)}.cells .l4{background:var(--g4)}
.cells i{animation:pop .4s backwards;animation-delay:calc(var(--c) * 12ms)}@keyframes pop{from{transform:scale(0)}}
.key{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:12px;color:var(--mut);margin-top:10px}.key span i{display:inline-block;width:11px;height:11px;border-radius:2px;margin:0 2px;vertical-align:-1px}
.act{padding:0 16px}.act .r{display:grid;grid-template-columns:110px 1fr;gap:14px;padding:12px 0;border-bottom:1px solid var(--ln)}.act .r:last-child{border:0}.act .r span{color:var(--mut);font:12.5px/1.9 "Geist Mono"}
@media (max-width:860px){.w{grid-template-columns:1fr}.side{display:grid;grid-template-columns:96px 1fr;gap:0 18px;align-items:center}.side .photo{grid-row:span 2}.side h1{margin:0}.side>p,.side .follow,.side ul{grid-column:1/-1}.pins{grid-template-columns:1fr}.act .r{grid-template-columns:1fr;gap:0}}`,
  body: () => {
    const font = { S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'], A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
      Y: ['#...#', '#...#', '.#.#.', '..#..', '..#..', '..#..', '..#..'], N: ['#...#', '##..#', '#.#.#', '#..##', '#...#', '#...#', '#...#'] };
    const word = 'SAAYAN', cols = 53, start = 9, on = new Set();
    [...word].forEach((ch, li) => font[ch].forEach((row, y) => [...row].forEach((c, x) => { if (c === '#') on.add(`${start + li * 6 + x},${y}`); })));
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    let cells = '';
    for (let x = 0; x < cols; x++) for (let y = 0; y < 7; y++) {
      const lv = on.has(`${x},${y}`) ? 4 : (rnd() < 0.3 ? 1 + (rnd() < 0.3 ? 1 : 0) : 0);
      cells += `<i class="l${lv}" style="--c:${x}"></i>`;
    }
    const lang = { TypeScript: '#3178c6', JavaScript: '#f1e05a', 'C++': '#f34b7d' };
    const repo = { cueball: 'cue-ball', othello: 'othello-game', mines: 'minesweeper-game', cp: 'competitive-programming' };
    return `<div class="bar"><b>${me.name}</b><nav>${navL()}</nav></div>
<div class="w"><aside class="side">${photo('', false)}<h1>${me.name}</h1><p class="h">${L_handle()}</p><p>${me.short}</p>${mail('Contact me', 'follow')}
<ul><li>${me.school}</li><li>${me.place}</li><li>${link('github')}</li><li>${link('linkedin')}</li><li>${link('atcoder')} · ${link('codeforces')}</li></ul></aside>
<main><div class="readme box"><div class="fn">saayan-prasad / README.md</div><h2>Hi, I’m ${me.first} 👋</h2><p>${me.long}</p><ul><li>${me.looking}</li><li>Awards: ${A.map((x) => `${x.short} (${x.year})`).join(', ')}</li><li>I write: ${S.slice(0, 4).join(', ')}</li></ul></div>
<h3 id="projects">Pinned</h3><div class="pins">${ALL.map((p) => `<div class="pin box"><div class="nm">${p.code ? a(p.code, repo[p.key]) : p.name}<span>Public</span></div><p>${p.line}</p><div class="lg"><span><i style="background:${lang[p.tags[0]] || '#8d96a0'}"></i>${p.tags[0]}</span>${p.live ? a(p.live, 'Live site') : ''}</div></div>`).join('')}</div>
<h3>A year on the graph <span style="color:var(--mut)">(decorative)</span></h3><div class="heat box"><div class="cells" aria-label="A contribution graph whose squares spell SAAYAN" role="img">${cells}</div>
<div class="key"><span>The squares spell my name.</span><span>Less <i style="background:var(--g0)"></i><i style="background:var(--g1)"></i><i style="background:var(--g2)"></i><i style="background:var(--g3)"></i><i style="background:var(--g4)"></i> More</span></div></div>
<h3 id="cv">Activity</h3><div class="act box">${cvRows().map(([y, t]) => `<div class="r"><span>${y}</span><div>${t}</div></div>`).join('')}</div>
<h3 id="writing">Writing</h3><div class="act box">${W.map((w) => `<div class="r"><span>${w.date}</span><div>${w.title}</div></div>`).join('')}</div></main></div>`;
  },
},

// ───────────────────────────── 52. Drag timeline
{
  slug: 'drag-timeline', title: 'Drag timeline', family: 'Interactive',
  note: 'From Gedalya Krycer’s “dream portfolio” write-up: a career timeline you drag sideways, from 2022 to the internship you might offer in 2027.',
  fonts: ['instrument-sans', 'instrument-serif'],
  css: `
:root{--bg:#f2efe6;--ink:#122a2a;--mut:#5b6b69;--t:#0f6b66;--t2:#d4ebe6;--ln:#c9c2b0}
body{background:var(--bg);color:var(--ink);font:16.5px/1.6 "Instrument Sans",system-ui,sans-serif}
.top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;max-width:1180px;margin:0 auto;padding:22px 26px;font-weight:600}
.top nav{display:flex;gap:22px}.top a{color:var(--ink);text-decoration:none}.top a:hover{color:var(--t)}
.hero{max-width:1180px;margin:0 auto;padding:40px 26px 20px}
.hero h1{font:400 clamp(48px,8vw,104px)/.95 "Instrument Serif",serif;letter-spacing:-.02em;margin:0 0 16px}.hero h1 i{color:var(--t)}
.hero p{max-width:620px;color:#33413f;margin:0 0 8px}
.btn{display:inline-block;margin-top:14px;background:var(--t);color:#fff;text-decoration:none;font-weight:600;padding:12px 20px;border-radius:8px}.btn:hover{background:var(--ink)}
.hint{max-width:1180px;margin:30px auto 8px;padding:0 26px;font-size:13px;color:var(--mut);display:flex;justify-content:space-between;gap:10px}
.track{overflow-x:auto;cursor:grab;user-select:none;-webkit-user-select:none;scrollbar-width:thin;padding:0 0 20px}.track.drag{cursor:grabbing}
.track:focus-visible{outline:2px solid var(--t)}
.rail{position:relative;display:flex;width:max-content;padding:0 40px;height:520px}
.rail::before{content:"";position:absolute;left:0;right:0;top:50%;height:3px;background:var(--ink)}
.yr{position:relative;width:340px;flex:none}
.yr>b{position:absolute;left:0;top:50%;transform:translate(-50%,-50%);background:var(--bg);font:400 34px "Instrument Serif",serif;padding:0 10px}
.ev{position:absolute;width:250px;left:var(--x);background:#fff;border-radius:12px;padding:14px 16px;box-shadow:0 8px 24px rgba(18,42,42,.1);font-size:14.5px;line-height:1.45}
.ev::after{content:"";position:absolute;left:24px;width:2px;background:var(--ln)}
.ev.up{bottom:calc(50% + 26px)}.ev.up::after{top:100%;height:26px}
.ev.dn{top:calc(50% + 26px)}.ev.dn::after{bottom:100%;height:26px}
.ev small{display:block;font-weight:600;color:var(--t);text-transform:uppercase;letter-spacing:.08em;font-size:11px;margin-bottom:2px}
.ev b{display:block;font-size:16px}.ev a{color:var(--t);font-weight:600;margin-right:10px}
.ev.fut{background:var(--t);color:#fff}.ev.fut small,.ev.fut a{color:#cdeee9}
.ev .art{height:60px;width:auto;margin:6px 0;--art-line:#5b6b69;--art-hi:#0f6b66;--art-box:#fff;--art-text:#122a2a}
.w{max-width:1180px;margin:0 auto;padding:0 26px 120px}
h2{font:400 46px/1 "Instrument Serif",serif;margin:70px 0 20px}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.c{border-top:3px solid var(--ink);padding-top:12px}.c .art{height:90px;width:auto;margin-bottom:8px;--art-line:#5b6b69;--art-hi:#0f6b66;--art-box:#fff;--art-text:#122a2a}
.c p{margin:4px 0 8px;color:#33413f;font-size:15px}.c a{color:var(--t);font-weight:600;margin-right:10px}
.r{display:flex;justify-content:space-between;gap:20px;padding:12px 0;border-bottom:1px solid var(--ln)}.r span{color:var(--mut)}
.foot{margin-top:40px;display:flex;gap:18px;flex-wrap:wrap}.foot a{color:var(--ink)}
@media (max-width:800px){.grid{grid-template-columns:1fr 1fr}.yr{width:290px}.ev{width:220px}}
@media (max-width:520px){.grid{grid-template-columns:1fr}}`,
  body: () => {
    const ev = {
      2022: [['up', 30, 'Olympiad', 'Chennai Mathematical Institute', 'Trainee, then mentor: helped prepare weekly contests on Codeforces.']],
      2023: [['dn', 20, 'Medal', 'INOI silver', 'Top 30 in India; national training camp.']],
      2024: [['up', 40, 'Contest', 'MetaCTF, 5th place', 'Cybersports security contest.'], ['dn', 120, 'Start', 'Carleton College', 'Math and physics major.']],
      2025: [['up', 20, 'Job', 'Software developer', 'Academic Technologies: web apps for psychology experiments.'], ['dn', 60, 'Medal', 'ICPC regional bronze', 'And a national honorable mention. Also organizer.']],
      2026: [['up', 10, 'Project', 'Othello and Minesweeper', `${a(P[0].live, 'Othello')} ${a(P[1].live, 'Minesweeper')}`], ['dn', 40, 'Project', F.name, `${F.line} ${liveCode(F, ' ')}`], ['up', 290, 'Abroad', 'Budapest Semesters in Mathematics', 'Highest Honors, Fall 2026.']],
      2027: [['dn', 40, 'Next', 'Your internship?', `${me.looking} ${mail('Contact me')}`, 'fut']],
      2028: [['up', 30, 'Degree', 'B.A., Mathematics and Physics', 'Carleton College, expected.']],
    };
    return `<div class="top"><span>${me.name}</span><nav>${navL()}</nav></div>
<section class="hero"><h1>From 2022 to <i>whatever’s next</i>.</h1><p>${me.long}</p>${mail('Contact me', 'btn')}</section>
<div class="hint" id="cv"><span>Drag the timeline sideways (or scroll, or use the arrow keys).</span><span>2022 → 2028</span></div>
<div class="track" tabindex="0" aria-label="Timeline, 2022 to 2028"><div class="rail">${Object.entries(ev).map(([y, es]) => `<div class="yr"><b>${y}</b>${es.map(([d, x, k, t, body, cls]) => `<div class="ev ${d}${cls ? ' ' + cls : ''}" style="--x:${x}px"><small>${k}</small><b>${t}</b>${body}</div>`).join('')}</div>`).join('')}</div></div>
<div class="w"><h2 id="projects">Projects</h2><div class="grid">${ALL.map((p) => `<div class="c">${artFor(p.key)}<b>${p.name}</b><p>${p.line}</p>${liveCode(p, '')}</div>`).join('')}</div>
<h2 id="writing">Writing</h2>${W.map((w) => `<div class="r"><div>${w.title}</div><span>${w.date}</span></div>`).join('')}
<p class="foot">${socials()}</p></div>`;
  },
  js: `var t=document.querySelector('.track'),down=false,x0,s0,moved=0;
t.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.target.closest('a'))return;down=true;moved=0;x0=e.clientX;s0=t.scrollLeft;t.classList.add('drag')});
addEventListener('pointermove',function(e){if(!down)return;moved=Math.abs(e.clientX-x0);t.scrollLeft=s0-(e.clientX-x0)});
addEventListener('pointerup',function(){down=false;t.classList.remove('drag')});
t.addEventListener('keydown',function(e){var d={ArrowRight:200,ArrowLeft:-200}[e.key];if(d){e.preventDefault();e.stopPropagation();t.scrollBy({left:d,behavior:'smooth'})}});`,
},
];

function L_handle() { return C.links.github.handle; }
