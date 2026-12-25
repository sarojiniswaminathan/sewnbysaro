/* Sewn by Saro — shared script (all pages) */

/* ════════════ EDIT ME ════════════ */
const SHOP = {
  currency:'₹',
  bands:[30,32,34,36],            /* bra band sizes */
  cups:['A','B','C','D','E','F','G'],  /* bra cup sizes  */
  instagram:'sewnbysaro',
  /* Custom-order form: leave empty to send briefs by Instagram DM.
     Or paste a Formspree / Getform endpoint (e.g. 'https://formspree.io/f/xxxx') to receive them by email, photos included. */
  formEndpoint:'',
  colours:{
    stripe:{ name:'blue stripe', full:'the blue stripe everything halter', fabric:'linen', price:1299,
             photos:['stripe-1','stripe-4'], flat:'flat-stripe',
             card:'every stripe on this top was lined up by hand. thank you for giving it a home.',
             cnote:'stripes may shift slightly between pieces — each one is cut by hand.',
             hand:'stripes are matched by eye and lined up one at a time, so no two halters are exactly alike.' },
    navy:  { name:'navy', full:'the navy everything halter', fabric:'linen', price:1299,
             photos:['navy-1','navy-2'], flat:'flat-navy',
             card:'every seam on this top was sewn by hand. thank you for giving it a home.',
             cnote:'linen softens and creases with wear — each piece is cut and sewn by hand.',
             hand:'every seam is sewn by hand in soft linen that relaxes the more you wear it.' },
    cocoa: { name:'cocoa', full:'the cocoa everything halter', fabric:'poplin', price:1299,
             photos:['cocoa-1'], flat:'flat-cocoa',
             card:'every seam on this top was sewn by hand. thank you for giving it a home.',
             cnote:'crisp cotton poplin that softens with every wash — each piece is cut and sewn by hand.',
             hand:'crisp cotton poplin, cut and sewn by hand, that gets softer every time it is washed.' },
    /* marigold fabric + care: confirm with Saro (using linen care for now) */
    marigold:{ name:'marigold', full:'the marigold everything halter', fabric:'linen', price:1299,
             photos:['marigold-1','marigold-2'], flat:'flat-marigold',
             card:'every seam on this top was sewn by hand. thank you for giving it a home.',
             cnote:'each piece is cut and sewn by hand, so the weave and finish vary a little from piece to piece.',
             hand:'cut and sewn by hand in a warm, textured weave that catches the light differently on everyone.' }
  }
};
/* Thread swirls: smooth curves only. Each one starts exactly on an edge of its box,
   and the pages pin that box to the page edge, so the thread always grows out of an edge. */
const THREADS = {
  tr:{w:300,h:360,d:"M300 22C238 26 172 52 150 122C137 166 150 214 178 232C210 252 242 214 224 178C208 148 160 160 150 198C140 238 150 296 172 358"},
  bl:{w:600,h:170,d:"M0 62C60 30 132 30 202 72C272 112 342 120 402 98C452 80 484 42 472 24C463 8 430 10 422 32C412 62 450 102 502 124C542 140 576 146 600 138"}
};
const SBS_VERSION = '4';
const IG_URL = 'https://www.instagram.com/sewnbysaro';
const IG_DM  = 'https://ig.me/m/sewnbysaro';
/* ═════════════════════════════════ */

const $ = (s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const money = n => SHOP.currency + n.toLocaleString('en-IN');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;

/* bag + note persist across pages */
const state = { colour:'stripe', slide:0, size:null, bag:[], note:{to:'',text:'',on:true} };
try{ const s=JSON.parse(localStorage.getItem('sbs-bag')||'null'); if(s){ state.bag=(s.bag||[]).filter(b=>SHOP.colours[b.colour]); if(s.note) state.note=Object.assign({to:'',text:'',on:true},s.note); } }catch(e){}
const save = ()=>{ try{ localStorage.setItem('sbs-bag',JSON.stringify({bag:state.bag,note:state.note})); }catch(e){} };

/* ── threads (traced from the brand book) ── */
function fillThreads(){
  $$('svg[data-thread]').forEach(s=>{ const t=THREADS[s.dataset.thread]; s.setAttribute('viewBox',`0 0 ${t.w} ${t.h}`); s.setAttribute('aria-hidden','true'); s.classList.add('thread'); s.innerHTML=`<path pathLength="1" d="${t.d}"/>`; });
}
function drawThreads(scope){
  $$('.thread',scope||document).forEach(t=>{ t.classList.remove('draw'); void t.getBoundingClientRect(); t.classList.add('draw'); });
}

/* ── theme: the whole site re-dyes itself ── */
function setTheme(key,ev){
  if(root.dataset.theme===key) return;
  root.dataset.theme=key;
  if(!reduce){
    const b=$('#bloom'); const r=ev&&ev.currentTarget&&ev.currentTarget.getBoundingClientRect?ev.currentTarget.getBoundingClientRect():null;
    b.style.left=(r?r.left+r.width/2:innerWidth/2)+'px'; b.style.top=(r?r.top+r.height/2:innerHeight/2)+'px';
    b.classList.remove('go'); void b.offsetWidth; b.classList.add('go');
    setTimeout(drawThreads,120);
  }
  const rt=$('#resetTheme'); if(rt) rt.hidden = key==='green';
}

let _tt; function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('on'); clearTimeout(_tt); _tt=setTimeout(()=>t.classList.remove('on'),2600); }

/* thread-loop confetti */
function loops(x,y,n){
  if(reduce)return;
  const cols=['var(--accent)','var(--product)','var(--brown)'];
  for(let i=0;i<n;i++){
    const s=document.createElement('div'); s.className='loop';
    s.innerHTML=`<svg viewBox="0 0 34 34" width="34" height="34"><path style="stroke:${cols[i%3]}" d="M3 24C8 6 22 4 20 14S6 22 14 28 30 20 31 8"/></svg>`;
    s.style.left=x-17+'px'; s.style.top=y-17+'px'; document.body.appendChild(s);
    const a=Math.random()*Math.PI*2, d=70+Math.random()*130;
    s.animate([{transform:'translate(0,0) scale(.4) rotate(0)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d-40}px) scale(${.9+Math.random()*.8}) rotate(${Math.random()*360}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish=()=>s.remove();
  }
}

/* ── flat-lay illustration (used for marigold + the custom designer) ──
   opts: {color, pattern:'plain'|'stripe'|'grid'|'slub', depth:0|1|2, flare:bool, slit:bool, label} */
function flatSVG(o){
  o=Object.assign({color:'#E0712F',pattern:'slub',depth:1,flare:true,slit:true,label:'the top laid flat'},o);
  const id='f'+Math.random().toString(36).slice(2,7);
  const apex=[298,318,342][o.depth], hl=o.flare?88:106, hr=o.flare?312:294, wl=o.flare?108:112, wr=o.flare?292:288;
  const body=`M122 196L172 16H190L150 204L200 ${apex}L250 204L210 16H228L278 196C298 240 300 285 ${wr+4} 330L${hr} 468H${hl}L${wl-4} 330C100 285 102 240 122 196Z`;
  const cupL=`M122 196L150 204L200 ${apex}L106 ${apex}C102 285 102 240 122 196Z`;
  const cupR=`M278 196L250 204L200 ${apex}L294 ${apex}C298 285 298 240 278 196Z`;
  const c=o.color;
  let defs='', fillBase=c, fillL=c, fillR=c;
  if(o.pattern==='stripe'){
    const tile=`<rect width="26" height="26" fill="${c}"/><rect width="6" height="26" fill="#FDF4EB" opacity=".92"/><rect x="12.5" width="2.4" height="26" fill="#FDF4EB" opacity=".45"/>`;
    defs=`<pattern id="${id}s" width="26" height="26" patternUnits="userSpaceOnUse">${tile}</pattern>
      <pattern id="${id}sl" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(-16 150 260)">${tile}</pattern>
      <pattern id="${id}sr" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(16 250 260)">${tile}</pattern>`;
    fillBase=`url(#${id}s)`; fillL=`url(#${id}sl)`; fillR=`url(#${id}sr)`;
  } else if(o.pattern==='grid'){
    defs=`<pattern id="${id}s" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="${c}"/><rect x="9" width="3" height="12" fill="#fff" opacity=".1"/><rect y="4" width="12" height="2" fill="#fff" opacity=".1"/><rect y="10" width="12" height="2" fill="#fff" opacity=".18"/></pattern>`;
    fillBase=fillL=fillR=`url(#${id}s)`;
  }
  const noiseOp = o.pattern==='slub'?.75:.5;
  return `<svg viewBox="0 0 400 500" role="img" aria-label="${o.label}">
  <defs>${defs}
    <clipPath id="${id}c"><path d="${body}"/></clipPath>
    <filter id="${id}w" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${o.pattern==='slub'?'.03 .6':'.02 .9'}" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 -.18"/></filter>
    <filter id="${id}l" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".5 .04" numOctaves="2" seed="9" result="n"/><feColorMatrix in="n" values="0 0 0 0 1  0 0 0 0 .93  0 0 0 0 .8  0 0 0 .5 -.2"/></filter>
    <filter id="${id}d" x="-20%" y="-10%" width="140%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="10" flood-color="#342215" flood-opacity=".28"/></filter>
    <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient>
  </defs>
  <circle cx="200" cy="262" r="196" style="fill:var(--accent)" opacity=".28"/>
  <circle cx="200" cy="262" r="212" fill="none" style="stroke:var(--accent)" stroke-width="2" stroke-dasharray="8 9" stroke-linecap="round"/>
  <g filter="url(#${id}d)">
    <path d="${body}" fill="${fillBase}"/>
    <g clip-path="url(#${id}c)">
      ${o.pattern==='stripe'?`<path d="${cupL}" fill="${fillL}"/><path d="${cupR}" fill="${fillR}"/>`:''}
      <rect width="400" height="500" filter="url(#${id}w)" opacity="${noiseOp}" style="mix-blend-mode:multiply"/>
      ${o.pattern==='slub'?`<rect width="400" height="500" filter="url(#${id}l)" opacity=".55"/>`:''}
      <rect width="400" height="500" fill="url(#${id}g)"/>
      <path d="M200 ${apex}V468" stroke="#000" stroke-opacity=".16" stroke-width="1.6"/>
      <path d="M108 ${apex+4}Q154 ${apex+18} 200 ${apex}Q246 ${apex+18} 292 ${apex+4}" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="2"/>
      <path d="M${hl+8} 454H${hr-8}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.8" stroke-dasharray="7 6" stroke-linecap="round"/>
      <path d="M150 204L200 ${apex}L250 204" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="2"/>
      ${o.slit?`<path d="M${hr-4} 428L${hr} 468" stroke="#000" stroke-opacity=".3" stroke-width="2"/>`:''}
    </g>
    <path d="${body}" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="1.2"/>
  </g></svg>`;
}

/* ── page chrome: nav, footer, bag ── */
const IG_ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor" stroke="none"/></svg>';
function versionCheck(){
  const m=document.querySelector('meta[name="sbs-version"]');
  if(!m||m.content!==SBS_VERSION){ document.body.insertAdjacentHTML('afterbegin','<div style="position:relative;z-index:200;background:#9a4414;color:#fff;padding:10px 16px;text-align:center;font:600 16px Georgia,serif">some site files are out of date. re-upload every file from the latest zip, then hard-refresh (ctrl/cmd + shift + R).</div>'); }
}
function mountChrome(){
  versionCheck();
  const page=document.body.dataset.page||'home';
  const cur=p=>page===p?' aria-current="page"':'';
  document.body.insertAdjacentHTML('afterbegin',`
  <div id="stitch" aria-hidden="true"></div><div id="bloom" aria-hidden="true"></div><canvas id="trail" aria-hidden="true"></canvas>
  <nav class="top" aria-label="main"><div class="wrap">
    <a class="logo-link" href="index.html" aria-label="Sewn by Saro, home"><img src="assets/brand/logo.png" alt="Sewn by Saro" width="806" style="height:auto"></a>
    <div class="links"><a href="index.html"${cur('home')}>about</a><a href="shop.html"${cur('shop')}>shop</a><a href="custom.html"${cur('custom')}>custom</a></div>
    <div class="nav-right">
      <button class="dot-theme" id="resetTheme" hidden aria-label="Back to the sage palette" title="back to sage"></button>
      <a class="nav-ig" href="${IG_URL}" target="_blank" rel="noopener" aria-label="Sewn by Saro on Instagram">${IG_ICON}</a>
      <button class="bag-btn" id="openBag" aria-haspopup="dialog">bag <span class="n" id="bagN">0</span></button>
    </div></div></nav>`);
  document.body.insertAdjacentHTML('beforeend',`
  <footer>
    <svg class="thread th-a" data-thread="tr"></svg><svg class="thread th-b" data-thread="bl"></svg>
    <div class="wrap">
      <img class="fl" src="assets/brand/logo-cream.png" alt="Sewn by Saro" width="806" style="height:auto">
      <p class="tagline">handmade, for you ♥</p>
      <a class="ig" href="${IG_URL}" target="_blank" rel="noopener">@sewnbysaro</a>
      <p class="small"><a href="index.html">about</a> · <a href="shop.html">shop</a> · <a href="custom.html">custom</a></p>
      <p class="small" style="margin-top:14px">cut, sewn and finished by hand · 2026</p>
    </div></footer>
  <div id="scrim"></div>
  <aside id="bag" role="dialog" aria-modal="true" aria-label="Your bag" aria-hidden="true">
    <div class="hd"><img src="assets/brand/logo.png" style="height:auto" alt="Sewn by Saro">
      <button class="x" id="closeBag" aria-label="Close bag"><svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M3 3l12 12M15 3L3 15"/></svg></button></div>
    <div class="label">your bag</div><hr class="rule">
    <div class="items" id="items"></div>
    <p class="noteflag" id="noteFlag" hidden></p>
    <div class="tot"><span>total</span><span class="mono" id="total">₹0</span></div>
    <button class="btn" id="checkout">send my order on instagram</button>
    <div class="ty">thank you!</div>
  </aside>
  <div id="toast" role="status" aria-live="polite"></div>`);
  fillThreads();

  /* bag */
  const bag=$('#bag'), scrim=$('#scrim');
  const open=()=>{ bag.classList.add('on'); scrim.classList.add('on'); bag.setAttribute('aria-hidden','false'); $('#closeBag').focus(); };
  const close=()=>{ bag.classList.remove('on'); scrim.classList.remove('on'); bag.setAttribute('aria-hidden','true'); };
  $('#openBag').addEventListener('click',open); $('#closeBag').addEventListener('click',close); scrim.addEventListener('click',close);
  addEventListener('keydown',e=>{ if(e.key==='Escape')close(); });
  $('#resetTheme').addEventListener('click',e=>{ setTheme('green',e); toast('back to sage ✦'); });
  $('#checkout').addEventListener('click',()=>{
    const lines=state.bag.map(b=>`${b.qty} x ${SHOP.colours[b.colour].full} (size ${b.size.toUpperCase()}) - ${money(b.qty*SHOP.colours[b.colour].price)}`);
    const total=state.bag.reduce((a,b)=>a+b.qty*SHOP.colours[b.colour].price,0);
    let txt=`hi saro! i'd like to order:\n${lines.join('\n')}\ntotal: ${money(total)}`;
    if(state.note.on) txt+=`\nnote card - dear ${state.note.to||'you'}: ${state.note.text}`;
    const done=()=>{ toast('order copied. paste it in the dm ✦'); window.open(IG_DM,'_blank','noopener'); };
    (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(done,done);
  });
  renderBag();
  window.openBag=open;

  /* scroll stitch */
  const onScroll=()=>{ const h=document.documentElement; const p=h.scrollTop/(h.scrollHeight-h.clientHeight||1); $('#stitch').style.transform=`scaleX(${p})`; if(window.onPageScroll)window.onPageScroll(); };
  addEventListener('scroll',onScroll,{passive:true}); addEventListener('resize',onScroll); onScroll();

  /* footer threads redraw when seen */
  new IntersectionObserver((es)=>es.forEach(e=>{ if(e.isIntersecting){ $$('.thread',e.target).forEach(t=>{t.classList.remove('draw');void t.getBoundingClientRect();t.classList.add('draw','slow');}); } }),{threshold:.3}).observe($('footer'));
  requestAnimationFrame(()=>{ document.body.classList.add('loaded'); drawThreads(); });
}

function renderBag(){
  const n=state.bag.reduce((a,b)=>a+b.qty,0);
  $('#bagN').textContent=n;
  const total=state.bag.reduce((a,b)=>a+b.qty*SHOP.colours[b.colour].price,0);
  $('#total').textContent=money(total);
  $('#items').innerHTML = state.bag.length ? state.bag.map((it,i)=>{
    const C=SHOP.colours[it.colour];
    return `<div class="it"><img src="assets/img/${C.photos[0]}.jpg" alt=""><div><div class="nm">${C.full}</div><div class="meta">size ${it.size.toUpperCase()}</div>
      <div class="qty"><button data-d="-1" data-i="${i}" aria-label="Fewer">−</button><span class="mono">${it.qty}</span><button data-d="1" data-i="${i}" aria-label="More">+</button></div></div>
      <div><div class="amt">${money(it.qty*C.price)}</div><button class="rm" data-rm="${i}">remove</button></div></div>`;
  }).join('') : `<div class="empty"><div class="script">nothing here yet</div><p>pick a halter and it'll land here.</p><a class="btn" style="margin-top:14px" href="shop.html">go to the shop</a></div>`;
  $$('.qty button').forEach(b=>b.addEventListener('click',()=>{ const it=state.bag[+b.dataset.i]; it.qty+=+b.dataset.d; if(it.qty<1) state.bag.splice(+b.dataset.i,1); save(); renderBag(); }));
  $$('.rm').forEach(b=>b.addEventListener('click',()=>{ state.bag.splice(+b.dataset.rm,1); save(); renderBag(); }));
  const nf=$('#noteFlag'); nf.hidden=!(state.note.on&&state.bag.length);
  nf.textContent=state.note.on?`note card: dear ${state.note.to||'you'}, ${(state.note.text||'(blank for now)').slice(0,60)}${(state.note.text||'').length>60?'…':''}`:'';
  $('#checkout').disabled=!state.bag.length; $('#checkout').style.opacity=state.bag.length?1:.4;
}

/* ── chalk cursor: pastel dust, the chalk tip stays on the pointer and only a short tail is left behind ── */
function chalkCursor(){
  if(reduce||matchMedia('(pointer:coarse)').matches) return;
  const c=$('#trail'), x=c.getContext('2d');
  let W=0,H=0; const rs=()=>{ W=innerWidth;H=innerHeight;c.width=W*devicePixelRatio;c.height=H*devicePixelRatio;x.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0); }; rs(); addEventListener('resize',rs);
  let lx=null,ly=null,px=-99,py=-99,seen=false,tick=0,run=0,rgb=[200,210,196],rgb2=[255,255,255];
  const P=[];
  const g=()=>(Math.random()+Math.random()+Math.random()-1.5)/1.5;
  const pastel=(v,k)=>Math.round(v+(255-v)*k);
  function readColour(){
    const m=(getComputedStyle(root).getPropertyValue('--accent')||'').match(/\d+(\.\d+)?/g);
    if(m&&m.length>=3){ const r=+m[0],gg=+m[1],b=+m[2]; rgb=[pastel(r,.38),pastel(gg,.38),pastel(b,.38)]; rgb2=[pastel(r,.62),pastel(gg,.62),pastel(b,.62)]; }
  }
  readColour();
  function stamp(sx,sy){
    run+=2; const press=.6+.4*Math.sin(run/23)*Math.sin(run/9.7);
    const n=Math.round(8+press*9);
    for(let i=0;i<n;i++){ const a=Math.random()*6.283, d=Math.abs(g())*(2+press*2.2);
      P.push({x:sx+Math.cos(a)*d,y:sy+Math.sin(a)*d,r:.5+Math.random()*1.3,a:.5+Math.random()*.4,l:1,d:.05+Math.random()*.04,k:Math.random()<.35?2:1}); }
  }
  function seg(x1,y1){
    px=x1; py=y1; seen=true;
    if(lx===null){ lx=x1; ly=y1; }
    const d=Math.hypot(x1-lx,y1-ly), steps=Math.max(1,Math.ceil(d/1.6));
    for(let i=1;i<=steps;i++) stamp(lx+(x1-lx)*i/steps, ly+(y1-ly)*i/steps);
    lx=x1; ly=y1;
  }
  addEventListener('pointermove',e=>{ const ev=(e.getCoalescedEvents&&e.getCoalescedEvents())||[]; (ev.length?ev:[e]).forEach(q=>seg(q.clientX,q.clientY)); },{passive:true});
  document.addEventListener('pointerleave',()=>{ lx=null; seen=false; });
  (function loop(){
    x.clearRect(0,0,W,H);
    if(tick++%10===0) readColour();
    for(let i=P.length-1;i>=0;i--){
      const p=P[i]; p.l-=p.d; if(p.l<=0){ P.splice(i,1); continue; }
      const q=p.k===2?rgb2:rgb; x.globalAlpha=p.a*p.l; x.fillStyle=`rgb(${q[0]},${q[1]},${q[2]})`;
      x.beginPath(); x.arc(p.x,p.y,p.r,0,6.283); x.fill();
    }
    if(seen){   // the chalk tip: always sitting exactly on the pointer
      for(let i=0;i<7;i++){ const a=Math.random()*6.283, d=Math.abs(g())*4.2;
        x.globalAlpha=.5+Math.random()*.4; x.fillStyle=`rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;
        x.beginPath(); x.arc(px+Math.cos(a)*d,py+Math.sin(a)*d,.6+Math.random()*1.2,0,6.283); x.fill(); }
    }
    x.globalAlpha=1;
    if(P.length>2500) P.splice(0,P.length-2500);
    requestAnimationFrame(loop);
  })();
}

/* marquee (optional) */
function mountMarquee(){
  const el=$('#mq'); if(!el)return;
  const phr=['handmade, worn your way','every stripe lined up by hand','cut, sewn & finished','made for you','no two alike'];
  const sq='<i class="mdot" aria-hidden="true"></i>';
  const one=phr.map(p=>`<span>${p}${sq}</span>`).join(''); el.innerHTML=one+one;
}

document.addEventListener('DOMContentLoaded',()=>{ mountChrome(); chalkCursor(); mountMarquee(); if(window.pageInit) window.pageInit(); });
