// Shared helpers for every look: links, drawings and the page wrapper.
import * as C from './content.mjs';
export { C };

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// A link. Placeholders get data-todo, so clicking one explains itself instead of going nowhere.
export function a(href, text, cls = '', extra = '') {
  const todo = String(href).includes('TODO-FILL');
  const ext = /^https?:/.test(href);
  return `<a href="${esc(href)}"${cls ? ` class="${cls}"` : ''}${todo ? ' data-todo="1"' : ''}${ext ? ' target="_blank" rel="noopener"' : ''}${extra ? ' ' + extra : ''}>${text}</a>`;
}
export const L = C.links;
export const link = (k, text, cls = '') => a(L[k].href, text ?? L[k].label, cls);
export const mail = (text = 'Contact me', cls = '') => a(C.email.href, text, cls);
export const socials = (cls = '', sep = '') =>
  ['github', 'linkedin', 'atcoder', 'codeforces'].map((k) => link(k, L[k].label, cls)).join(sep);

// ---------- Drawings. Colors come from CSS variables, with fallbacks. ----------
const v = (name, fb) => `var(${name}, ${fb})`;

// A tiny double-elimination style bracket with made-up names.
export function bracket(cls = '') {
  const ln = v('--art-line', 'currentColor'), bx = v('--art-box', 'transparent'), hi = v('--art-hi', '#e4572e'), tx = v('--art-text', 'currentColor');
  const box = (x, y, t, win) => `<rect x="${x}" y="${y}" width="78" height="22" rx="4" fill="${win ? hi : bx}" stroke="${ln}" stroke-width="1.4"/><text x="${x + 9}" y="${y + 15}" font-size="11" font-family="inherit" fill="${win ? '#fff' : tx}">${t}</text>`;
  return `<svg class="art ${cls}" viewBox="0 0 330 150" role="img" aria-label="A small tournament bracket">
  <g fill="none" stroke="${ln}" stroke-width="1.4">
   <path d="M82 18 H100 V40 H116 M82 62 H100 V40"/><path d="M82 96 H100 V118 H116 M82 140 H100 V118"/>
   <path d="M194 40 H212 V79 H228 M194 118 H212 V79"/></g>
  ${box(4, 7, 'Ann')}${box(4, 51, 'Bob')}${box(4, 85, 'Cat')}${box(4, 129, 'Dan')}
  ${box(116, 29, 'Ann')}${box(116, 107, 'Dan')}${box(228, 68, 'Ann', true)}
 </svg>`;
}

// An Othello position.
export function othello(cls = '', n = 6) {
  const b = v('--art-board', '#2f7d4f'), g = v('--art-grid', 'rgba(0,0,0,.35)'), k = v('--art-dark', '#151515'), w = v('--art-light', '#f6f3ea');
  const pos = ['......', '..wb..', '.bbw..', '..wbw.', '...b..', '......'];
  let s = `<svg class="art ${cls}" viewBox="0 0 ${n * 20} ${n * 20}" role="img" aria-label="An Othello board"><rect width="${n * 20}" height="${n * 20}" rx="4" fill="${b}"/>`;
  for (let i = 1; i < n; i++) s += `<path d="M${i * 20} 0V${n * 20}M0 ${i * 20}H${n * 20}" stroke="${g}" stroke-width="1"/>`;
  pos.forEach((r, y) => [...r].forEach((c, x) => { if (c !== '.') s += `<circle cx="${x * 20 + 10}" cy="${y * 20 + 10}" r="7.5" fill="${c === 'b' ? k : w}"/>`; }));
  return s + '</svg>';
}

// A Minesweeper corner with numbers and a flag.
export function mines(cls = '') {
  const cov = v('--art-cover', '#c9ced6'), op = v('--art-open', '#eef0f3'), ln = v('--art-grid', '#9aa1ab'), hi = v('--art-hi', '#e4572e');
  const g = ['11100', '1F211', '12F1o', 'o1110', 'ooooo'];
  const colors = { 1: '#2563eb', 2: '#15803d' };
  let s = `<svg class="art ${cls}" viewBox="0 0 100 100" role="img" aria-label="A Minesweeper board">`;
  g.forEach((r, y) => [...r].forEach((c, x) => {
    const covered = c === 'F' || c === 'o';
    s += `<rect x="${x * 20}" y="${y * 20}" width="20" height="20" fill="${covered ? cov : op}" stroke="${ln}" stroke-width=".8"/>`;
    if (c === 'F') s += `<path d="M${x * 20 + 8} ${y * 20 + 15}V${y * 20 + 5}L${x * 20 + 15} ${y * 20 + 8}L${x * 20 + 8} ${y * 20 + 11}" fill="${hi}" stroke="${hi}" stroke-width="1.2"/>`;
    if (/[0-9]/.test(c)) s += `<text x="${x * 20 + 10}" y="${y * 20 + 14.5}" text-anchor="middle" font-size="12" font-weight="700" font-family="sans-serif" fill="${colors[c] || '#333'}">${c}</text>`;
  }));
  return s + '</svg>';
}

// A few lines of code, drawn as bars.
export function code(cls = '') {
  const c1 = v('--art-hi', '#e4572e'), c2 = v('--art-line', 'currentColor');
  const rows = [[0, 30, 1], [12, 46, 0], [12, 22, 1], [24, 40, 0], [24, 30, 0], [12, 14, 1], [0, 10, 1]];
  return `<svg class="art ${cls}" viewBox="0 0 100 80" role="img" aria-label="Lines of code">` +
    rows.map(([x, w, h], i) => `<rect x="${8 + x}" y="${8 + i * 10}" width="${w}" height="5" rx="2.5" fill="${h ? c1 : c2}" opacity="${h ? 1 : .55}"/>`).join('') + '</svg>';
}

export const artFor = (key, cls = '') => ({ cueball: bracket, othello, mines, cp: code }[key](cls));

// A numbered pool ball. Solid colors for 1-8; 9-15 are striped.
const BALL = ['#f2c12e', '#1f4fb4', '#d33b2c', '#6b3fa0', '#ef7a21', '#1d7a46', '#7a2a1c', '#151515'];
export function ball(n, size = 60, cls = '') {
  const col = BALL[(n - 1) % 8], stripe = n > 8;
  return `<svg class="ball ${cls}" width="${size}" height="${size}" viewBox="0 0 60 60" aria-hidden="true">
  <defs><clipPath id="bc${n}"><circle cx="30" cy="30" r="28"/></clipPath><radialGradient id="bs${n}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient></defs>
  <circle cx="30" cy="30" r="28" fill="${stripe ? '#f7f3e8' : col}"/>
  ${stripe ? `<rect x="0" y="16" width="60" height="28" fill="${col}" clip-path="url(#bc${n})"/>` : ''}
  <circle cx="30" cy="30" r="11" fill="#fbf8f0"/><text x="30" y="34.5" text-anchor="middle" font-size="13" font-weight="700" font-family="sans-serif" fill="#111">${n}</text>
  <circle cx="30" cy="30" r="28" fill="url(#bs${n})"/></svg>`;
}

// Placeholder for the photo: initials in a shape. Swap for <img> once there's a photo.
export function photo(cls = '', label = true) {
  return `<div class="photo ${cls}" data-todo="1" title="Photo still to come (TODO-FILL)"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="38" r="17" fill="currentColor" opacity=".55"/><path d="M18 92c4-20 17-30 32-30s28 10 32 30" fill="currentColor" opacity=".55"/></svg>${label ? '<span>photo</span>' : ''}</div>`;
}

// ---------- Page wrapper ----------
// The review bar and placeholder notice are for choosing looks only; they're not part of the design.
// Ratings, 1 to 5: shared by every look and the galleries. Saved in the browser with the notes.
export const RATINGS = ['Remove', 'Between remove and fine', 'Doesn’t float my boat, but fine', 'Between fine and great', 'This could be your website for recruiters'];
export const rateButtons = (cls = '') => RATINGS.map((t, i) => `<button type="button"${cls ? ` class="${cls}"` : ''} data-r="${i + 1}" aria-pressed="false" title="${i + 1}: ${t}">${i + 1}</button>`).join('');
// Each friend sees the looks in their own order. It comes from a random seed kept in their browser, so it stays put,
// and dropping a look later doesn't reshuffle the rest.
export const ORDER_JS = `function seed(){try{var s=localStorage.getItem('saayan-looks-seed');if(!s){s=String(Math.random()).slice(2);localStorage.setItem('saayan-looks-seed',s)}return s}catch(e){return ''}}
function place(s,n){if(!s)return +n;var t=s+':'+n+':'+s,h=2166136261;for(var i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;return h>>>0}`;
// The "Keys" panel, shared by every look and the gallery. The on/off choice is saved in the browser.
export const KEYS_CSS = `
.ky-p{position:fixed;left:50%;top:50px;transform:translateX(-50%);z-index:2147483002;display:none;width:min(320px,calc(100vw - 24px));box-sizing:border-box;background:#fff;color:#1b1b1a;border-radius:12px;padding:14px 16px;
 box-shadow:0 10px 36px rgba(0,0,0,.35);font:14px/1.4 system-ui,sans-serif;text-align:left;cursor:auto}.ky-p.on{display:block}
.ky-p strong{display:block;font:600 14px/1.3 system-ui,sans-serif;color:#1b1b1a;margin:0 0 8px}
.ky-p .ky-r{display:flex;align-items:center;gap:10px;margin:5px 0;color:#1b1b1a}.ky-p .ky-r i{all:unset;width:92px;flex:none;font:600 12px/1.6 ui-monospace,Menlo,Consolas,monospace;color:#1b1b1a}
.ky-p button{all:unset;box-sizing:border-box;display:block;width:100%;text-align:center;cursor:pointer;margin-top:12px;padding:9px;border-radius:8px;background:#e6e6e2;color:#1b1b1a;font:600 13px/1.2 system-ui,sans-serif}
.ky-p button[aria-checked=true]{background:#1d7a46;color:#fff}.ky-p button:focus-visible{outline:2px solid #1b1b1a;outline-offset:2px}.ky-p small{display:block;color:#666;font:12px/1.35 system-ui,sans-serif;margin-top:8px}`;
export const KEYS_HTML = `<div class="ky-p" id="ky-p" role="dialog" aria-label="Keyboard shortcuts"><strong>vim bindings</strong>${[['h / l', 'previous / next look'], ['j / k', 'scroll down / up'], ['1 – 5', 'rate the look (again to clear)'], ['n', 'write a note'], ['b', 'hide or show the menu, for every look'], ['Esc', 'back to the gallery']].map(([k, t]) => `<div class="ky-r"><i>${k}</i><span>${t}</span></div>`).join('')}<button type="button" class="ky-t" role="switch" aria-checked="false">Off: click to turn on</button><small>The ← and → arrows always work inside a look. In the gallery, only j and k do anything.</small></div>`;
export const KEYS_JS = `var KY='saayan-looks-vim',kp=document.getElementById('ky-p'),kt=kp.querySelector('.ky-t'),ko=document.querySelector('.ky-o'),kon=false;
function kdraw(){kt.setAttribute('aria-checked',kon);kt.textContent=kon?'On: click to turn off':'Off: click to turn on';ko.classList.toggle('ky-on',kon);document.documentElement.classList.toggle('rv-nokeys',!kon)}
function kshow(){try{kon=localStorage.getItem(KY)==='on'}catch(e){}kdraw()}
function kopen(on){kp.classList.toggle('on',on);ko.setAttribute('aria-expanded',on)}
ko.addEventListener('click',function(){kopen(!kp.classList.contains('on'))});
kt.addEventListener('click',function(){kon=!kon;try{localStorage.setItem(KY,kon?'on':'off')}catch(e){}kdraw()});
document.addEventListener('click',function(e){if(!e.target.closest('.ky-p,.ky-o'))kopen(false)});addEventListener('storage',kshow);addEventListener('pageshow',kshow);kshow();`;
const REVIEW_CSS = `${KEYS_CSS}
.rv-keys{position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:2147483000}
.rv-keys button{all:unset;box-sizing:border-box;cursor:pointer;background:rgba(20,20,22,.8);color:#fff;font:500 12px/1 system-ui,sans-serif;padding:7px 12px;border-radius:999px;box-shadow:0 2px 10px rgba(0,0,0,.2);white-space:nowrap}
.rv-keys button:hover{background:#000}.rv-keys button:focus-visible{outline:2px solid #fff}.rv-keys button.ky-on{color:#8ff0b0}
@media (max-width:760px),(hover:none){.rv-keys{display:none}}
.rv-rate{position:fixed;left:8px;top:8px;z-index:2147483000;display:flex;align-items:center;gap:2px;background:rgba(20,20,22,.88);color:#fff;border-radius:999px;padding:4px 5px 4px 11px;font:500 12px/1 system-ui,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.25);opacity:.72;transition:opacity .15s}
.rv-rate:hover,.rv-rate:focus-within{opacity:1}@media (hover:none){.rv-rate{opacity:.92}}.rv-rate span{margin-right:4px}
.rv-rate button{all:unset;box-sizing:border-box;cursor:pointer;width:26px;height:26px;border-radius:50%;text-align:center;font:600 13px/26px system-ui,sans-serif;color:#fff}.rv-rate button:hover{background:rgba(255,255,255,.22)}.rv-rate button:focus-visible{outline:2px solid #fff}.rv-rate button[aria-pressed=true]{background:#ffd54a;color:#1b1b1a}
.rv-show{position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:2147483000;display:none}.rv-show button{all:unset;cursor:pointer;background:rgba(20,20,22,.7);color:#fff;font:500 12px/1 system-ui,sans-serif;padding:7px 12px;border-radius:999px}.rv-show button:focus-visible{outline:2px solid #fff}
html.rv-hide.rv-nokeys:not(.rv-embed) .rv-show{display:block}html.rv-embed .rv-rate,html.rv-hide .rv-rate{display:none}
html.rv-embed .rv-keys,html.rv-hide .rv-keys,html.rv-embed .ky-p,html.rv-hide .ky-p{display:none}
.rv-bar{position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:2147483000;display:flex;gap:4px;align-items:center;
 font:500 13px/1 system-ui,-apple-system,"Segoe UI",sans-serif;background:rgba(20,20,22,.88);color:#fff;padding:5px;border-radius:999px;
 box-shadow:0 4px 18px rgba(0,0,0,.25);backdrop-filter:blur(6px);white-space:nowrap;max-width:calc(100vw - 16px)}
.rv-bar a{color:#fff;text-decoration:none;padding:7px 11px;border-radius:999px}.rv-bar a:hover{background:rgba(255,255,255,.16)}
.rv-bar b{padding:0 6px;font-weight:600;overflow:hidden;text-overflow:ellipsis;min-width:0}
.rv-bar button.rv-b{all:unset;box-sizing:border-box;cursor:pointer;color:#fff;font:500 13px/1 system-ui,sans-serif;padding:7px 10px;border-radius:999px;flex:none}
.rv-bar button.rv-b:hover{background:rgba(255,255,255,.16)}.rv-bar button.rv-b:focus-visible{outline:2px solid #fff}.rv-bar button.rv-on{color:#ffd54a}
.rv-note{position:fixed;left:50%;bottom:60px;transform:translateX(-50%);z-index:2147483000;width:min(380px,calc(100vw - 24px));display:none;
 background:#fff;color:#1b1b1a;border-radius:12px;padding:12px;box-shadow:0 10px 36px rgba(0,0,0,.35);font:14px/1.45 system-ui,sans-serif;text-align:left;cursor:auto}
.rv-note.on{display:block}.rv-note label{display:block;font:600 13px/1.3 system-ui,sans-serif;color:#1b1b1a;margin:0 0 6px}
.rv-note textarea{display:block;width:100%;height:96px;box-sizing:border-box;resize:vertical;font:16px/1.4 system-ui,sans-serif;color:#1b1b1a;background:#fff;border:1px solid #bbb;border-radius:8px;padding:8px;margin:0}
.rv-note small{display:block;color:#666;font:12px/1.3 system-ui,sans-serif;margin-top:6px}
@media (max-width:560px){.rv-bar .rv-t,.rv-bar .rv-w{display:none}.rv-bar a,.rv-bar button.rv-b{padding:9px 9px}}.rv-bar .rv-x{opacity:.6}
html.rv-embed .rv-bar,html.rv-hide .rv-bar,html.rv-embed .rv-note{display:none}
.rv-toast{position:fixed;left:50%;top:46px;transform:translateX(-50%);z-index:2147483001;background:#fff6d6;color:#3d2f00;border:1px solid #e6c65c;
 font:500 13px/1.4 system-ui,sans-serif;padding:8px 14px;border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,.15);opacity:0;transition:opacity .2s;pointer-events:none}
.rv-toast.on{opacity:1}`;
const REVIEW_JS = `
(function(){var d=document.documentElement;if(window.self!==window.top)d.classList.add('rv-embed');
var t;document.addEventListener('click',function(e){var el=e.target.closest('[data-todo]');if(!el)return;e.preventDefault();
say('Placeholder: '+(el.getAttribute('title')||'this link')+' comes later.')});
function say(x){var m=document.querySelector('.rv-toast');m.textContent=x;m.classList.add('on');clearTimeout(t);t=setTimeout(function(){m.classList.remove('on')},1800)}
document.querySelectorAll('a[data-todo]').forEach(function(x){if(!x.title)x.title=(x.getAttribute('href')||'').replace('#TODO-FILL-','')+' (TODO-FILL)'});
${KEYS_JS}
document.addEventListener('keydown',function(e){if(e.altKey||e.metaKey||e.ctrlKey)return;var typing=e.target.closest('input,textarea,select,[contenteditable]');
 if(e.key==='Escape'){if(kp.classList.contains('on')){kopen(false);return}if(box.classList.contains('on')){panel(false);return}if(!kon||e.repeat||e.defaultPrevented||document.querySelector('dialog[open]'))return;if(typing){e.target.blur();return}document.querySelector('.rv-g').click();return}
 if(typing||(!kon&&!/^Arrow/.test(e.key)))return;
 var k={ArrowLeft:'.rv-prev',h:'.rv-prev',ArrowRight:'.rv-next',l:'.rv-next'}[e.key];if(k){if(!e.repeat)document.querySelector(k).click();return}
 if(e.key==='j'||e.key==='k'){e.preventDefault();move(e.key==='j'?1:-1,e.repeat);return}
 if(/^[1-5]$/.test(e.key)){if(!e.repeat){e.preventDefault();rate(+e.key)}return}
 if(e.key==='b')hide(!d.classList.contains('rv-hide'));if(e.key==='n'){e.preventDefault();panel(true)}});
// Hiding the menu is remembered from look to look. With vim bindings off, a small Show menu button is left to bring it back.
var BK='saayan-looks-bars';function bars(){var h=false;try{h=localStorage.getItem(BK)==='hidden'}catch(x){}d.classList.toggle('rv-hide',h)}bars();
function hide(on){d.classList.toggle('rv-hide',on);try{localStorage.setItem(BK,on?'hidden':'shown')}catch(x){}if(on){kopen(false);box.classList.remove('on')}}
document.querySelector('.rv-x').addEventListener('click',function(e){e.preventDefault();hide(true)});document.querySelector('.rv-show button').addEventListener('click',function(){hide(false)});addEventListener('pageshow',bars);addEventListener('storage',bars);
// j and k scroll the page. If the page itself doesn't scroll, they scroll its biggest panel, or step sideways through slides.
function move(dir,rep){var pg=document.scrollingElement||d,still=matchMedia('(prefers-reduced-motion: reduce)').matches,o={behavior:rep||still?'instant':'smooth'},by=dir*(rep?60:140);
 if(pg.scrollHeight>innerHeight+8&&getComputedStyle(document.body).overflowY!=='hidden'){o.top=by;scrollBy(o);return}
 var best=null,side=null,ba=0,sa=0;document.querySelectorAll('body *').forEach(function(x){var v=x.scrollHeight>x.clientHeight+8,w=x.scrollWidth>x.clientWidth+8;if(!v&&!w||x.closest('.rv-note,.rv-bar'))return;
  var r=x.getBoundingClientRect(),c=getComputedStyle(x),a=Math.max(0,Math.min(r.right,innerWidth)-Math.max(r.left,0))*Math.max(0,Math.min(r.bottom,innerHeight)-Math.max(r.top,0));
  var room=dir>0?x.scrollTop+x.clientHeight<x.scrollHeight-2:x.scrollTop>2;
  if(v&&room&&/auto|scroll/.test(c.overflowY)&&a>ba){best=x;ba=a}if(w&&/auto|scroll/.test(c.overflowX)&&a>sa){side=x;sa=a}});
 if(best){o.top=by;best.scrollBy(o)}else if(side){var snap=/mandatory/.test(getComputedStyle(side).scrollSnapType);if(snap&&rep)return;o.left=snap?dir*side.clientWidth:by;side.scrollBy(o)}}
if(d.classList.contains('rv-embed'))return;
// Ratings and notes: the same saved data the gallery uses. Always re-read before writing, so open tabs don't overwrite each other.
var K='saayan-looks-v1',bar=document.querySelector('.rv-bar'),n=bar.getAttribute('data-n'),rb=[].slice.call(document.querySelectorAll('.rv-rate button')),nb=bar.querySelector('.rv-nb'),box=document.querySelector('.rv-note'),ta=box.querySelector('textarea');
// Opened from the friends' page (?f): previous and next follow this friend's own order, and nothing mentions tiers.
${ORDER_JS}
if(/[?&]f(&|$)/.test(location.search)){var sd=seed(),fr=JSON.parse(bar.getAttribute('data-friends')).sort(function(x,y){return place(sd,x[0])-place(sd,y[0])||x[0]-y[0]}),at=fr.findIndex(function(x){return x[0]===+n});
bar.querySelector('.rv-prev').href=fr[(Math.max(at,0)-1+fr.length)%fr.length][1]+'?f';bar.querySelector('.rv-next').href=fr[(at+1)%fr.length][1]+'?f';bar.querySelector('.rv-g').href='../index.html#look-'+n;
bar.querySelector('b').innerHTML=(at<0?'':(at+1)+' of '+fr.length)+bar.querySelector('.rv-t').outerHTML}
// Opened from first-tier.html (?ft): previous and next go through every first-tier look, genre by genre.
if(/[?&]ft(&|$)/.test(location.search)){var ft=JSON.parse(bar.getAttribute('data-ft')||'[]'),fa=ft.findIndex(function(x){return x[0]===+n});if(ft.length){
bar.querySelector('.rv-prev').href=ft[(Math.max(fa,0)-1+ft.length)%ft.length][1]+'?ft';bar.querySelector('.rv-next').href=ft[(fa+1)%ft.length][1]+'?ft';bar.querySelector('.rv-g').href='../first-tier.html#look-'+n;
bar.querySelector('b').innerHTML=(fa<0?'':(fa+1)+' of '+ft.length+' · '+ft[fa][2])+bar.querySelector('.rv-t').outerHTML}}
// Opened from tiers.html: previous, next and Gallery stay with this look's tier.
var T=JSON.parse(bar.getAttribute('data-tier')||'null');if(T&&/[?&]tier(&|$)/.test(location.search)){bar.querySelector('.rv-prev').href=T.prev+'?tier';bar.querySelector('.rv-next').href=T.next+'?tier';bar.querySelector('.rv-g').href='../tiers.html#look-'+n;var tt=document.createElement('span');tt.className='rv-t';tt.textContent=' · '+T.title;bar.querySelector('b').appendChild(tt)}
function all(){try{return JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){return {}}}
function put(f){var s=all(),o=s[n]||{};f(o);s[n]=o;try{localStorage.setItem(K,JSON.stringify(s))}catch(e){say('This browser would not save that.')}show()}
function show(){var o=all()[n]||{};rb.forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.r===o.rate)});nb.classList.toggle('rv-on',!!o.note);if(document.activeElement!==ta)ta.value=o.note||''}
function rate(v){if((all()[n]||{}).rate===v)v=0;put(function(o){if(v)o.rate=v;else delete o.rate});say(v?rb[v-1].title:'Rating removed')}
function panel(on){box.classList.toggle('on',on);nb.setAttribute('aria-expanded',on);if(on)ta.focus();else nb.focus()}
rb.forEach(function(b){b.addEventListener('click',function(){rate(+b.dataset.r)})});nb.addEventListener('click',function(){panel(!box.classList.contains('on'))});
ta.addEventListener('input',function(){put(function(o){o.note=ta.value})});
ta.addEventListener('keydown',function(e){e.stopPropagation();if(e.key==='Escape')panel(false)});
addEventListener('storage',show);addEventListener('pageshow',show);show();})();`;

export function page({ n, slug, title, fonts = [], css, body, js = '', prev, next, total, htmlClass = '', lang = 'en', tier = null, friends = [], ft = [] }) {
  const fontLinks = fonts.map((f) => `<link rel="stylesheet" href="fonts/${f}.css">`).join('\n');
  return `<!DOCTYPE html>
<html lang="${lang}"${htmlClass ? ` class="${htmlClass}"` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(C.me.name)}</title>
<meta name="description" content="${esc(C.me.short)}">
${fontLinks}
<style>
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;text-size-adjust:100%}
body{margin:0}img,svg{max-width:100%}
.art{display:block;width:100%;height:auto}
.photo{position:relative;display:grid;place-items:center;overflow:hidden;cursor:help}
.photo svg{width:72%;height:72%;margin-top:18%}
.photo span{position:absolute;bottom:8%;left:0;right:0;text-align:center;font-size:11px;letter-spacing:.12em;text-transform:uppercase;opacity:.75}
:focus-visible{outline:2px solid currentColor;outline-offset:3px}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.001s!important;animation-iteration-count:1!important;transition-duration:.001s!important;scroll-behavior:auto!important}}
${css}
${REVIEW_CSS}
</style>
</head>
<body>
${body}
<div class="rv-toast" role="status" aria-live="polite"></div>
<div class="rv-rate" role="group" aria-label="Rate this look from 1 to 5"><span>Rate</span>${rateButtons()}</div><div class="rv-show"><button type="button">Show menu</button></div>
<div class="rv-keys"><button type="button" class="ky-o" aria-expanded="false" aria-controls="ky-p">⌨ vim bindings</button></div>${KEYS_HTML}
<div class="rv-note" role="dialog" aria-label="Note on this look"><label for="rv-ta">Note on ${String(n).padStart(2, '0')} · ${esc(title)}</label><textarea id="rv-ta" placeholder="What you like or don’t…"></textarea><small>Saves as you type. Esc closes.</small></div>
<nav class="rv-bar" data-n="${n}" data-friends="${esc(JSON.stringify(friends))}" data-ft="${esc(JSON.stringify(ft))}"${tier ? ` data-tier="${esc(JSON.stringify(tier))}"` : ''} aria-label="Choosing a look">
<a class="rv-prev" href="${prev}" title="Previous look (← or h)">←</a><b>${String(n).padStart(2, '0')}/${total}<span class="rv-t"> · ${esc(title)}</span></b><button type="button" class="rv-b rv-nb" aria-expanded="false" aria-label="Write a note" title="Write a note (n)">✎<span class="rv-w"> Note</span></button>
<a class="rv-g" href="../all.html#look-${n}" title="Back to the gallery (Esc)">Gallery</a><a class="rv-next" href="${next}" title="Next look (→ or l)">→</a><a class="rv-x" href="#" title="Hide the menu (b)">✕</a>
</nav>
<script>${REVIEW_JS}</script>
${js ? `<script>${js}</script>` : ''}
</body>
</html>
`;
}
