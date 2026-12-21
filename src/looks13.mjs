// Looks 70 on: combinations of earlier looks, made from the feedback.
import { C, a, mail, socials, bracket, artFor, photo } from './kit.mjs';
const { me, featured: F, projects: P, awards: A, experience: X, education: E, writing: W } = C;
const liveCode = (p, sep = ' · ') => [p.live && a(p.live, 'Live'), p.code && a(p.code, 'Code')].filter(Boolean).join(sep);

export default [
// ───────────────────────────── 70. Dusk gallery: top of Hills at dusk (26), bottom of Gallery wall (23)
{
  slug: 'dusk-gallery', title: 'Dusk gallery', family: 'Combination',
  note: 'The dusk landscape from Hills at dusk (26) at the top; the hills then fade into the white rooms of Gallery wall (23), with your portrait and each project framed beside a small label.',
  fonts: ['gabarito', 'instrument-serif', 'public-sans'],
  css: `
:root{--ink:#2b2338;--mut:#6d6776;--wall:#f8f5f1}
body{background:var(--wall);color:var(--ink);font:16px/1.6 "Public Sans",system-ui,sans-serif}
.sky{position:relative;height:min(92vh,760px);min-height:540px;background:linear-gradient(#f9c9a6,#f4a6a0 38%,#b98bb7 72%,#8f7fb3);overflow:hidden}
.sky svg.land{position:absolute;left:0;bottom:-1px;width:100%;height:62%}
.sun{position:absolute;left:62%;top:30%;width:140px;height:140px;border-radius:50%;background:#fff1d6;box-shadow:0 0 80px 30px rgba(255,236,200,.6)}
.nav{position:relative;z-index:2;display:flex;justify-content:space-between;gap:16px;padding:24px 34px;font:600 15px/1 Gabarito,sans-serif;flex-wrap:wrap}.nav nav{display:flex;gap:22px}.nav a{color:var(--ink);text-decoration:none}.nav a:hover{text-decoration:underline;text-underline-offset:4px}
.hi{position:relative;z-index:2;max-width:760px;margin:9vh auto 0;text-align:center;padding:0 24px}
.hi h1{font:700 clamp(46px,7vw,84px)/1 Gabarito,sans-serif;letter-spacing:-.03em;margin:0 0 16px}.hi p{margin:0 auto;max-width:560px;font-size:18px;color:#43384f}
.btn{display:inline-block;margin-top:24px;background:var(--ink);color:var(--wall);text-decoration:none;font:600 16px/1 Gabarito,sans-serif;padding:15px 26px;border-radius:99px}.btn:hover{background:#5b4b78}
.room{max-width:1200px;margin:0 auto;padding:70px 40px 0}
.rl{font-weight:400;font-size:12.5px;letter-spacing:.18em;text-transform:uppercase;color:var(--mut);text-align:center;margin:0 0 60px}
.piece{display:grid;grid-template-columns:1fr 260px;gap:56px;align-items:end;margin:0 0 130px}
.piece:nth-child(even){grid-template-columns:260px 1fr}.piece:nth-child(even) .frame{order:2}
.frame{background:#fff;padding:clamp(24px,4vw,56px);box-shadow:0 1px 2px rgba(43,35,56,.06),0 24px 60px rgba(80,50,90,.13);border:14px solid var(--ink)}
.frame.light{border-color:#d9cbd6}.frame .art{max-width:520px;margin:0 auto;--art-line:#5d5390;--art-box:#fff;--art-text:#2b2338;--art-hi:#b0485c}
.frame.small{max-width:420px;justify-self:center;width:100%}.frame.small .art{max-width:200px}
.label{font-size:14.5px;line-height:1.55;border-left:1px solid #cdbfcb;padding-left:16px}
.label b{display:block;font:italic 400 27px/1.15 "Instrument Serif",serif;margin-bottom:4px}.label .md{color:var(--mut);margin-bottom:10px}.label p{margin:0 0 10px;color:#453c52}.label a,.exit p a{color:#8c3a4d}
.me{display:grid;grid-template-columns:260px minmax(0,460px);gap:50px;align-items:end;justify-content:center;padding:40px 40px 50px}.me .photo{aspect-ratio:4/5;background:#efe2e0;color:#cbb0bb;border:12px solid var(--ink);box-shadow:0 24px 60px rgba(80,50,90,.16)}.me .label{font-size:16px}.me .label b{font-size:32px}
.wall2{max-width:880px;margin:0 auto 110px;padding:0 24px}
.wall2 h2,.exit h2{font:400 44px/1 "Instrument Serif",serif;text-align:center;margin:0 0 34px}
.wall2 .r{display:flex;justify-content:space-between;gap:20px;padding:14px 0;border-bottom:1px solid #e6dce3}.wall2 .r span{color:var(--mut);white-space:nowrap}
.exit{text-align:center;padding:20px 24px 130px}.exit h2{margin:0}.exit p{margin:26px 0 0}.exit p a{margin:0 10px}
@media (max-width:820px){.sun{left:60%;top:42%;width:90px;height:90px}.nav{padding:20px 24px}.room{padding:50px 24px 0}.piece,.piece:nth-child(even),.me{grid-template-columns:1fr;gap:24px}.piece{margin-bottom:80px}.piece:nth-child(even) .frame{order:0}.me{padding:30px 24px 30px}.me .photo{max-width:230px}.wall2 .r{flex-direction:column;gap:0}}`,
  body: () => {
    const rows = (l) => l.map(([t, y]) => `<div class="r"><div>${t}</div><span>${y}</span></div>`).join('');
    return `<header class="sky"><i class="sun"></i>
<svg class="land" viewBox="0 0 1440 460" preserveAspectRatio="none" aria-hidden="true"><path fill="#a184b8" d="M0 190C180 120 320 150 470 190S760 230 930 160s330-70 510-20V460H0z"/><path fill="#7d6aa6" d="M0 270c160-40 300-30 450 10s320 50 480 0 340-60 510-10V460H0z"/><path fill="#5d5390" d="M0 340c200-50 380-40 560 0s360 40 520 0 260-30 360-10V460H0z"/><path fill="#f8f5f1" d="M0 410c240-30 480-30 720 0s480 30 720 0V460H0z"/></svg>
<div class="nav"><span>${me.name}</span><nav>${C.nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}${mail('Contact')}</nav></div>
<div class="hi"><h1>Hi, I’m ${me.first}.</h1><p>${me.short}</p>${mail('Contact me', 'btn')}</div></header>
<section class="me">${photo()}<div class="label"><b>${me.name}</b><div class="md">${me.school}, class of 2028</div><p>${me.long}</p><p>${me.looking}</p></div></section>
<section class="room" id="projects"><h2 class="rl">Room 1 · Projects</h2>
<div class="piece"><div class="frame">${bracket()}</div><div class="label"><b>${F.name}</b><div class="md">TypeScript and Firebase, ${F.year}</div><p>${F.line}</p><p>${F.why}</p>${liveCode(F)}</div></div>
${P.map((p) => `<div class="piece"><div class="frame light small">${artFor(p.key)}</div><div class="label"><b>${p.name}</b><div class="md">${p.tags.join(' and ')}, ${p.year}</div><p>${p.line}</p>${liveCode(p)}</div></div>`).join('')}</section>
<section class="wall2" id="cv"><h2>Room 2 · CV</h2>${rows([...A.map((x) => [x.what, x.year]), ...X.map((x) => [`${x.role}, ${x.org}`, x.when]), ...E.map((x) => [x.what, x.when])])}</section>
<section class="wall2" id="writing"><h2>Room 3 · Writing</h2>${rows(W.map((w) => [w.title, w.date]))}</section>
<div class="exit"><h2>Exit through the inbox</h2>${mail('Contact me', 'btn')}<p>${socials()}</p></div>`;
  },
},
];
