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
             photos:['marigold-1','marigold-2'], flat:null,
             card:'every seam on this top was sewn by hand. thank you for giving it a home.',
             cnote:'each piece is cut and sewn by hand, so the weave and finish vary a little from piece to piece.',
             hand:'cut and sewn by hand in a warm, textured weave that catches the light differently on everyone.' }
  }
};
const THREADS = {
  tr:{w:140,h:329,d:"M134.0 6.0C128.8 6.8 112.3 8.2 103.0 11.0C93.7 13.8 86.0 17.2 78.0 23.0C70.0 28.8 60.2 39.8 55.0 46.0C49.8 52.2 48.8 55.2 47.0 60.0C45.2 64.8 45.0 72.0 44.0 75.0C43.0 78.0 41.2 73.0 41.0 78.0C40.8 83.0 41.7 98.3 43.0 105.0C44.3 111.7 46.0 113.8 49.0 118.0C52.0 122.2 57.5 127.2 61.0 130.0C64.5 132.8 66.5 133.8 70.0 135.0C73.5 136.2 77.5 137.3 82.0 137.0C86.5 136.7 93.2 135.3 97.0 133.0C100.8 130.7 103.5 126.8 105.0 123.0C106.5 119.2 106.2 113.2 106.0 110.0C105.8 106.8 105.0 106.3 104.0 104.0C103.0 101.7 102.5 99.2 100.0 96.0C97.5 92.8 93.8 88.3 89.0 85.0C84.2 81.7 78.3 77.8 71.0 76.0C63.7 74.2 51.2 73.5 45.0 74.0C38.8 74.5 38.3 75.7 34.0 79.0C29.7 82.3 22.7 89.2 19.0 94.0C15.3 98.8 14.2 100.3 12.0 108.0C9.8 115.7 7.0 128.3 6.0 140.0C5.0 151.7 5.3 166.0 6.0 178.0C6.7 190.0 7.3 197.3 10.0 212.0C12.7 226.7 16.5 247.5 22.0 266.0C27.5 284.5 39.5 313.5 43.0 323.0"},
  bl:{w:594,h:148,d:"M6.0 49.0C9.5 47.7 20.5 42.8 27.0 41.0C33.5 39.2 35.0 38.2 45.0 38.0C55.0 37.8 73.5 37.5 87.0 40.0C100.5 42.5 109.8 46.0 126.0 53.0C142.2 60.0 168.7 75.0 184.0 82.0C199.3 89.0 206.8 91.8 218.0 95.0C229.2 98.2 241.2 100.2 251.0 101.0C260.8 101.8 267.5 101.5 277.0 100.0C286.5 98.5 299.2 95.0 308.0 92.0C316.8 89.0 323.2 85.7 330.0 82.0C336.8 78.3 343.0 74.7 349.0 70.0C355.0 65.3 361.3 60.3 366.0 54.0C370.7 47.7 375.2 37.5 377.0 32.0C378.8 26.5 378.5 25.0 377.0 21.0C375.5 17.0 371.0 10.5 368.0 8.0C365.0 5.5 363.0 5.7 359.0 6.0C355.0 6.3 349.0 7.0 344.0 10.0C339.0 13.0 332.0 20.3 329.0 24.0C326.0 27.7 326.3 27.8 326.0 32.0C325.7 36.2 324.5 41.8 327.0 49.0C329.5 56.2 335.2 67.3 341.0 75.0C346.8 82.7 354.8 89.2 362.0 95.0C369.2 100.8 372.8 104.2 384.0 110.0C395.2 115.8 414.3 125.0 429.0 130.0C443.7 135.0 454.8 138.0 472.0 140.0C489.2 142.0 515.7 142.5 532.0 142.0C548.3 141.5 560.7 138.7 570.0 137.0C579.3 135.3 585.0 132.8 588.0 132.0"}
};
const IG_URL = 'https://www.instagram.com/sewnbysaro';
const IG_DM  = 'https://ig.me/m/sewnbysaro';
/* ═════════════════════════════════ */

const $ = (s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const money = n => SHOP.currency + n.toLocaleString('en-IN');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;

/* bag + note persist across pages */
const state = { colour:'stripe', slide:0, size:null, bag:[], note:{to:'',text:'',on:false} };
try{ const s=JSON.parse(localStorage.getItem('sbs-bag')||'null'); if(s){ state.bag=(s.bag||[]).filter(b=>SHOP.colours[b.colour]); state.note=s.note||state.note; } }catch(e){}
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
function mountChrome(){
  const page=document.body.dataset.page||'home';
  const cur=p=>page===p?' aria-current="page"':'';
  document.body.insertAdjacentHTML('afterbegin',`
  <div id="stitch" aria-hidden="true"></div><div id="bloom" aria-hidden="true"></div><canvas id="trail" aria-hidden="true"></canvas>
  <nav class="top" aria-label="main"><div class="wrap">
    <a class="logo-link" href="index.html" aria-label="Sewn by Saro, home"><img src="assets/brand/logo.jpg" alt="Sewn by Saro" width="806" height="443"></a>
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
      <img class="fl" src="assets/brand/logo-cream.png" alt="Sewn by Saro" width="806" height="443">
      <p class="tagline">handmade, for you ♥</p>
      <a class="ig" href="${IG_URL}" target="_blank" rel="noopener">@sewnbysaro</a>
      <p class="small"><a href="index.html">about</a> · <a href="shop.html">shop</a> · <a href="custom.html">custom</a></p>
      <p class="small" style="margin-top:14px">cut, sewn and finished by hand · 2026</p>
    </div></footer>
  <div id="scrim"></div>
  <aside id="bag" role="dialog" aria-modal="true" aria-label="Your bag" aria-hidden="true">
    <div class="hd"><img src="assets/brand/logo.jpg" alt="Sewn by Saro">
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

/* ── chalk cursor: soft, smoothed, organic. no corners, just dust ── */
function chalkCursor(){
  if(reduce||matchMedia('(pointer:coarse)').matches) return;
  const c=$('#trail'), x=c.getContext('2d');
  let W=0,H=0; const rs=()=>{ W=innerWidth;H=innerHeight;c.width=W*devicePixelRatio;c.height=H*devicePixelRatio;x.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0); }; rs(); addEventListener('resize',rs);
  let tx=-999,ty=-999,sx=-999,sy=-999,lx=null,ly=null,seen=false,col='#8E9A8B',tick=0,t0=0;
  const P=[];
  addEventListener('pointermove',e=>{ tx=e.clientX; ty=e.clientY; if(!seen){ seen=true; sx=tx; sy=ty; } },{passive:true});
  const g=()=>{ let s=0; for(let i=0;i<4;i++) s+=Math.random(); return (s-2)/2; };  // soft gaussian-ish
  function stamp(px,py,sp){
    const w=Math.min(1,sp/18);
    // soft smudge body (big, faint, round)
    for(let i=0;i<2;i++) P.push({x:px+g()*3,y:py+g()*3,r:5+Math.random()*7+w*3,a:.045+Math.random()*.045,l:1,d:.011+Math.random()*.006,k:0});
    // chalk grain
    const n=9+Math.round(w*6);
    for(let i=0;i<n;i++){ const a=Math.random()*6.283, d=Math.abs(g())*(6+w*5);
      P.push({x:px+Math.cos(a)*d,y:py+Math.sin(a)*d,r:.5+Math.random()*1.5,a:.3+Math.random()*.55,l:1,d:.014+Math.random()*.014,k:Math.random()<.14?2:1}); }
  }
  (function loop(now){
    x.clearRect(0,0,W,H);
    if(tick++%8===0) col=getComputedStyle(root).getPropertyValue('--accent').trim()||col;
    if(seen){
      sx+=(tx-sx)*.2; sy+=(ty-sy)*.2;                              // smoothing = no sharp turns
      const wob=Math.sin(now/230)*1.6, wob2=Math.cos(now/310)*1.6;
      const px=sx+wob, py=sy+wob2;
      if(lx!==null){
        const dist=Math.hypot(px-lx,py-ly);
        if(dist>1.2){ const steps=Math.min(24,Math.ceil(dist/2.6)); for(let i=1;i<=steps;i++) stamp(lx+(px-lx)*i/steps,ly+(py-ly)*i/steps,dist); lx=px;ly=py; }
      } else { lx=px; ly=py; }
    }
    for(let i=P.length-1;i>=0;i--){
      const p=P[i]; p.l-=p.d; if(p.l<=0){ P.splice(i,1); continue; }
      const a=p.a*p.l*p.l;
      x.globalAlpha=a; x.fillStyle=p.k===2?'#342215':col;
      x.beginPath(); x.arc(p.x,p.y,p.k===0?p.r*(1.1-p.l*.2):p.r,0,6.283); x.fill();
    }
    x.globalAlpha=1;
    if(P.length>3200) P.splice(0,P.length-3200);
    requestAnimationFrame(loop);
  })(0);
}

/* marquee (optional) */
function mountMarquee(){
  const el=$('#mq'); if(!el)return;
  const phr=['handmade, worn your way','every stripe lined up by hand','cut, sewn & finished','made for you','no two alike'];
  const sq='<svg viewBox="0 0 42 18"><path d="M1 12C8 2 14 2 15 9s-6 8-4 2 14-10 18-4 8 3 12-2"/></svg>';
  const one=phr.map(p=>`<span>${p}${sq}</span>`).join(''); el.innerHTML=one+one;
}

document.addEventListener('DOMContentLoaded',()=>{ mountChrome(); chalkCursor(); mountMarquee(); if(window.pageInit) window.pageInit(); });
