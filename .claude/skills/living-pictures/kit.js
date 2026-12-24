// Living pictures, engine: helpers, the drawn world in four times of day, runs that can be stopped, and mount().
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const mq=matchMedia('(prefers-reduced-motion: reduce)'),root=document.documentElement;
/* RM.matches = hold still: the computer asks for it and the reader has not pressed "Play the animations" */
const RM={get matches(){return mq.matches&&!root.classList.contains('move')}};
try{if(localStorage.getItem('move')==='1')root.classList.add('move')}catch(e){}
const range=n=>[...Array(n).keys()];
const IC={doc:'<path d="M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h5"/>',code:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',tick:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/>',page:'<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',down:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l3 3"/>',tap:'<path d="M9 11V5a2 2 0 014 0v6m0-1a2 2 0 014 0v1m0 0a2 2 0 013 2v3c0 4-2 6-6 6h-2c-3 0-4-1-6-4l-2-3c-1-2 1-3 3-1l2 2"/>',hand:'<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const bar=w=>`<div class="bar" style="width:${w}%"></div>`;
const bars=(a,c='cb')=>`<div class="${c}">${a.map((h,i)=>`<i style="height:${h}%;animation-delay:${i*60}ms"></i>`).join('')}</div>`;

/* landscape: one drawing, four times of day */
const SKY={
 morning:{a:'#58c3c8',b:'#ffe7a0',o:'#ff6b4a',f:'#8fcfc8',m:'#3c8c9e',n:'#1d6378',w:'#2f93a3',x:'#0f4a63',k:'#0b2a3d',g:'#ffe2b0'},
 noon:{a:'#3fa9dc',b:'#d3f1ee',o:'#fff3b4',f:'#8fd0c0',m:'#43a58f',n:'#217567',w:'#1d93b5',x:'#0e5f82',k:'#0d4148',g:'#fff6c8'},
 dusk:{a:'#f2603f',b:'#ffd28a',o:'#fff0c4',f:'#d9626a',m:'#93405f',n:'#5a2549',w:'#2c7287',x:'#173f5c',k:'#2a1030',g:'#ffe9bd'},
 night:{a:'#0c1a40',b:'#46629e',o:'#f5efd6',f:'#2c3f74',m:'#1d2b59',n:'#131e42',w:'#1a3768',x:'#0a1431',k:'#050b1c',g:'#cfdcff'}};
let lid=0;
const rnd=(i,s)=>{const v=Math.sin(i*12.9898+s*78.233)*43758.5453;return v-Math.floor(v)};
const peaks=(w,y,amp,step,s,col)=>{let d=`M-30 ${y+4}L-30 ${y-amp*.3}`,lit='',px=-30,py;
  for(let i=1;px<w+30;i++){const tx=px+step*(.7+.6*rnd(i,s)),ty=y-amp*(.5+.5*rnd(i+9,s)),vx=tx+step*(.6+.5*rnd(i+3,s)),vy=y-amp*(.1+.2*rnd(i+5,s));
    d+=`L${tx.toFixed(1)} ${ty.toFixed(1)}L${vx.toFixed(1)} ${vy.toFixed(1)}`;lit+=`M${tx.toFixed(1)} ${ty.toFixed(1)}L${vx.toFixed(1)} ${vy.toFixed(1)}L${(tx+(vx-tx)*.2).toFixed(1)} ${y+4}Z`;px=vx}
  return`<path fill="${col}" d="${d}L${w+40} ${y+4}Z"/><path fill="#fff" opacity=".13" d="${lit}"/>`};
const pine=(x,y,h,c)=>`<path fill="${c}" d="${range(4).map(i=>{const t=y-h+h*i*.23,b=t+h*.33,q=h*(.09+.055*i);return`M${x} ${t}L${x+q} ${b}L${x-q} ${b}Z`}).join('')}"/>`;
/* a world = far (behind the water) + near (in front). The lake is the default; write two small functions for another one */
const lakeFar=(c,w,h,hy,s,o)=>`${peaks(w,hy,h*(o.low?.12:.27),h*.2,s,c.f)}${peaks(w,hy,h*(o.low?.08:.17),h*.15,s+4,c.m)}<path fill="${c.n}" d="M0 ${hy+2}V${hy-h*.05}Q${w*.12} ${hy-h*.11} ${w*.3} ${hy-h*.03}T${w*.6} ${hy-h*.01}T${w} ${hy-h*.06}V${hy+2}Z"/>`;
const lakeNear=(c,w,h,s)=>`${range(5).map(i=>pine(w*.012+i*h*.075,h*(.9+.012*i),h*(.2+.1*rnd(i,s)),c.k)).join('')}${range(3).map(i=>pine(w-h*.03-i*h*.085,h*(.95+.01*i),h*(.17+.1*rnd(i,s+6)),c.k)).join('')}
<path fill="${c.k}" d="M0 ${h}V${h*.87}Q${h*.3} ${h*.87} ${h*.62} ${h}ZM${w} ${h}V${h*.92}Q${w-h*.25} ${h*.92} ${w-h*.45} ${h}Z"/>`;
function land(k,o={}){const c=SKY[k],w=o.w||400,h=o.h||320,s=o.seed||1,u=++lid,hy=h*(o.hy||.67),[sx,sy,r]=o.sun||[w*(.3+.42*rnd(s,3)),hy-h*.2,h*.115];
  return`<svg class="land" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="s${u}" x2="0" y2="1"><stop stop-color="${c.a}"/><stop offset="1" stop-color="${c.b}"/></linearGradient><linearGradient id="w${u}" x2="0" y2="1"><stop stop-color="${c.w}"/><stop offset="1" stop-color="${c.x}"/></linearGradient><clipPath id="c${u}"><rect width="${w}" height="${hy}"/></clipPath></defs>
<rect width="${w}" height="${h}" fill="url(#s${u})"/>${k==='night'&&!o.low?`<g fill="#fff">${range(Math.round(w/9)).map(i=>`<circle cx="${(rnd(i,1)*w).toFixed(0)}" cy="${(rnd(i,2)*hy*.8).toFixed(0)}" r="${(.5+rnd(i,4)).toFixed(1)}" opacity="${(.3+.6*rnd(i,5)).toFixed(2)}"/>`).join('')}</g>`:''}
<g clip-path="url(#c${u})"><g class="orb"><circle cx="${sx}" cy="${sy}" r="${r*1.8}" fill="${c.g}" opacity=".22"/><circle cx="${sx}" cy="${sy}" r="${r*1.36}" fill="${c.g}" opacity=".32"/><circle cx="${sx}" cy="${sy}" r="${r}" fill="${c.o}"/></g></g>
<g fill="#fff" opacity="${k==='night'?.1:.42}">${range(Math.max(3,Math.round(w/190))).map(i=>{const x=w*rnd(i,s+7)-20,y=h*(.07+.3*rnd(i,s+2)),q=50+60*rnd(i,s+4);return`<g class="cl" style="animation-delay:-${i*3}s"><rect x="${x}" y="${y}" width="${q}" height="8" rx="4"/><rect x="${x+q*.3}" y="${y+6}" width="${q*.9}" height="7" rx="3.5"/></g>`}).join('')}</g>
${(o.far||lakeFar)(c,w,h,hy,s,o)}
<rect y="${hy}" width="${w}" height="${h-hy}" fill="url(#w${u})"/><g fill="${c.g}">${range(7).map(i=>`<rect class="gl" style="animation-delay:-${(i*.7).toFixed(1)}s" x="${sx-r*(.95-i*.09)}" y="${hy+h*(.018+i*.04)}" width="${r*(1.9-i*.18)}" height="${h*.0125}" rx="${h*.006}" opacity="${(.9-i*.11).toFixed(2)}"/>`).join('')}</g>
${(o.near||lakeNear)(c,w,h,s,o)}</svg>`}

/* a run can be stopped by the next one, so a second press never fights the first */
const STOP={};
const runner=play=>{let n=0;const f=async(...a)=>{const me=++n,s={w:ms=>new Promise((ok,no)=>setTimeout(()=>me===n?ok():no(STOP),RM.matches?0:ms)),live:()=>me===n};
  try{await play(s,...a)}catch(e){if(e!==STOP)throw e}};f.stop=()=>{n++};return f};
const type=async(s,n,t,ms=24)=>{if(RM.matches){n.textContent=t;return}for(let i=1;i<=t.length;i++){n.textContent=t.slice(0,i);await s.w(ms)}};
const tween=async(s,ms,f)=>{if(RM.matches)return f(1);const t0=performance.now();return new Promise(ok=>{const q=now=>{if(!s.live())return;const t=Math.min(1,Math.max(0,(now-t0)/ms));f(t);t<1?requestAnimationFrame(q):ok()};requestAnimationFrame(q)})};
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const go=(n,k,o)=>RM.matches?null:n.animate(k,{easing:'cubic-bezier(.2,.8,.2,1)',...o});
/* row of buttons: press(i) marks one and calls f */
const btns=(ctl,names,f,mark=true)=>{ctl.innerHTML=names.map(n=>`<button class="pill"${mark?' aria-pressed="false"':''}>${n}</button>`).join('');const b=$$('button',ctl);
  const show=i=>mark&&b.forEach((x,j)=>x.setAttribute('aria-pressed',i===j));b.forEach((x,i)=>x.onclick=()=>{show(i);f(i)});return{show,b}};
const D={};

/* mount(options): draws each .scene (data-d = its function in D, data-s = time of day) and starts it when it is in view.
   options[name] = options of land(); a function D[name] gets (stage, buttons, scene) and returns the run that plays once */
const mount=(opt={})=>{
  const start=new Map(),play=new Map();
  $$('.scene').forEach((sc,i)=>{const d=sc.dataset.d;sc.insertAdjacentHTML('afterbegin',land(sc.dataset.s||'morning',{seed:i+1,...opt.all,...opt[d]}));
    sc.insertAdjacentHTML('beforeend','<div class="st"></div><div class="ctl"></div>');play.set(sc,D[d]($('.st',sc),$('.ctl',sc),sc))});
  const io=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('on',e.isIntersecting);if(e.intersectionRatio>=.55&&start.has(e.target)){const f=start.get(e.target);start.delete(e.target);f&&f()}}),{threshold:[0,.3,.55]});
  const arm=()=>{play.forEach((f,sc)=>start.set(sc,f));$$('.scene,.live').forEach(s=>{io.unobserve(s);io.observe(s)})};arm();
  $$('.tap').forEach(p=>p.insertAdjacentHTML('afterbegin',ic('tap')));
  addEventListener('click',e=>{if(e.target.closest('.scene button,.live button'))root.classList.add('knows')});
  /* the button for a computer that asks for less motion; without it that reader sees only still pictures */
  const mv=$('#move');if(!mv)return;const say=()=>{mv.hidden=!mq.matches;mv.textContent=RM.matches?'Play the animations':'Stop the animations'};say();mq.addEventListener('change',say);
  mv.onclick=()=>{const on=root.classList.toggle('move');try{localStorage.setItem('move',on?'1':'0')}catch(e){}say();arm()}};
