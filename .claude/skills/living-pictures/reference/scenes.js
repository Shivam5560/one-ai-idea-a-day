// Shared helpers, the SVG landscape, and one small function for each animated scene (D.<name>).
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
function land(k,o={}){const c=SKY[k],w=o.w||400,h=o.h||320,s=o.seed||1,u=++lid,hy=h*(o.hy||.67),[sx,sy,r]=o.sun||[w*(.3+.42*rnd(s,3)),hy-h*.2,h*.115];
  return`<svg class="land" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="s${u}" x2="0" y2="1"><stop stop-color="${c.a}"/><stop offset="1" stop-color="${c.b}"/></linearGradient><linearGradient id="w${u}" x2="0" y2="1"><stop stop-color="${c.w}"/><stop offset="1" stop-color="${c.x}"/></linearGradient><clipPath id="c${u}"><rect width="${w}" height="${hy}"/></clipPath></defs>
<rect width="${w}" height="${h}" fill="url(#s${u})"/>${k==='night'&&!o.low?`<g fill="#fff">${range(Math.round(w/9)).map(i=>`<circle cx="${(rnd(i,1)*w).toFixed(0)}" cy="${(rnd(i,2)*hy*.8).toFixed(0)}" r="${(.5+rnd(i,4)).toFixed(1)}" opacity="${(.3+.6*rnd(i,5)).toFixed(2)}"/>`).join('')}</g>`:''}
<g clip-path="url(#c${u})"><g class="orb"><circle cx="${sx}" cy="${sy}" r="${r*1.8}" fill="${c.g}" opacity=".22"/><circle cx="${sx}" cy="${sy}" r="${r*1.36}" fill="${c.g}" opacity=".32"/><circle cx="${sx}" cy="${sy}" r="${r}" fill="${c.o}"/></g></g>
<g fill="#fff" opacity="${k==='night'?.1:.42}">${range(Math.max(3,Math.round(w/190))).map(i=>{const x=w*rnd(i,s+7)-20,y=h*(.07+.3*rnd(i,s+2)),q=50+60*rnd(i,s+4);return`<g class="cl" style="animation-delay:-${i*3}s"><rect x="${x}" y="${y}" width="${q}" height="8" rx="4"/><rect x="${x+q*.3}" y="${y+6}" width="${q*.9}" height="7" rx="3.5"/></g>`}).join('')}</g>
${peaks(w,hy,h*(o.low?.12:.27),h*.2,s,c.f)}${peaks(w,hy,h*(o.low?.08:.17),h*.15,s+4,c.m)}<path fill="${c.n}" d="M0 ${hy+2}V${hy-h*.05}Q${w*.12} ${hy-h*.11} ${w*.3} ${hy-h*.03}T${w*.6} ${hy-h*.01}T${w} ${hy-h*.06}V${hy+2}Z"/>
<rect y="${hy}" width="${w}" height="${h-hy}" fill="url(#w${u})"/><g fill="${c.g}">${range(7).map(i=>`<rect class="gl" style="animation-delay:-${(i*.7).toFixed(1)}s" x="${sx-r*(.95-i*.09)}" y="${hy+h*(.018+i*.04)}" width="${r*(1.9-i*.18)}" height="${h*.0125}" rx="${h*.006}" opacity="${(.9-i*.11).toFixed(2)}"/>`).join('')}</g>
${range(5).map(i=>pine(w*.012+i*h*.075,h*(.9+.012*i),h*(.2+.1*rnd(i,s)),c.k)).join('')}${range(3).map(i=>pine(w-h*.03-i*h*.085,h*(.95+.01*i),h*(.17+.1*rnd(i,s+6)),c.k)).join('')}
<path fill="${c.k}" d="M0 ${h}V${h*.87}Q${h*.3} ${h*.87} ${h*.62} ${h}ZM${w} ${h}V${h*.92}Q${w-h*.25} ${h*.92} ${w-h*.45} ${h}Z"/></svg>`}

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

/* ---------- results ---------- */
D.files=(st,ctl)=>{
  const K=[['PDF','Release 4.2.pdf'],['Word','Release 4.2.docx'],['Slides','Release 4.2.pptx'],['Excel','Release 4.2.xlsx']];
  //            sheet            title        k1            k2            k3            chart         note          grid
  const L=[[[4,4,45,59],[0,0,100,19],[6,24,27,13],[36.5,24,27,13],[67,24,27,13],[6,43,56,25],[66,43,28,25],[6,74,88,20]],
           [[4,4,45,59],[4,6,92,9],[8,72,25,12],[37.5,72,25,12],[67,72,25,12],[8,22,84,22],[8,88,84,6],[8,49,84,18]],
           [[10,8,80,45],[0,0,37,100],[42,10,16,24],[61,10,16,24],[80,10,16,24],[43,44,52,44],[43,92,52,3],[100,100,0,0]],
           [[9,5,82,55],[0,0,100,13],[25.5,20.4,24,6],[25.5,26.6,24,6],[25.5,32.8,24,6],[56,26,36,52],[0,100,0,0],[0,13,100,87]]];
  st.innerHTML=`<div class="sheet"><div class="sG"></div><div class="sN"></div><div class="sT"><span>Release 4.2 can go live</span></div><div class="sK">412</div><div class="sK">98%</div><div class="sK">2</div>${bars([45,62,52,88,74],'sC')}</div><div class="pap fc" style="right:3cqw;top:50cqw"><span style="color:var(--pop)">${ic('doc')}</span><span class="nm"></span>${ic('eye')}${ic('down')}</div>`;
  const sh=$('.sheet',st),[g,n,t,a,b,c]=$$('.sG,.sN,.sT,.sK',sh),ch=$('.sC',sh),fc=$('.fc',st),nm=$('.nm',st),put=(e,p,u)=>{['left','top','width','height'].forEach((k,i)=>e.style[k]=p[i]+u)};
  const show=i=>{const l=L[i];put(sh,l[0],'cqw');[t,a,b,c,ch,n,g].forEach((e,j)=>{e.style.transitionDelay=j*35+'ms';put(e,l[j+1],'%')});
    t.style.background=i===1?'transparent':'var(--navy)';t.style.color=i===1?'var(--navy)':'#fff';[a,b,c].forEach(e=>e.style.background=i===3?'#fff':'#f5f0e5');
    nm.innerHTML=`${K[i][1]}<small>ready to save</small>`;fc.classList.remove('hop');void fc.offsetWidth;fc.classList.add('hop')};
  let user=false;const ui=btns(ctl,K.map(x=>x[0]),i=>{user=true;show(i)});ui.show(0);show(0);
  return runner(async s=>{for(const i of [1,2,3,0]){await s.w(1600);if(user)return;ui.show(i);show(i)}})};

D.look=(st,ctl)=>{
  const Q=[{n:'brand.pptx',a:'#0b6b4f',b:'#f4b63f',g:'#f3fbf5',i:'#0b3b2e',f:'Gabarito,sans-serif',v:1,t:'Whole layout'},
    {n:'logo.png',a:'#c2261c',b:'#1f5fa8',g:'#fff',i:'#3a1210',f:'Newsreader,Georgia,serif',v:0,t:'Colours of the picture'},
    {n:'report.pdf',a:'#0b7285',b:'#f0702a',g:'#f4fbfc',i:'#0a3a44',f:'Verdana,Figtree,sans-serif',v:0,t:'Colours and fonts'}];
  const base={a:'#1b3663',b:'#8c6f3a',g:'#fbf7ee',i:'#1b3663',f:'Newsreader,Georgia,serif',v:0};
  const vars=q=>`--a:${q.a};--b:${q.b};--g:${q.g};--i:${q.i};--f:${q.f}`;
  const inner=v=>v?`<div class="p" style="inset:0 0 auto;height:30%"></div><div class="r" style="right:6%;top:18%;width:20%;aspect-ratio:1;border-radius:50%"></div><b style="left:6%;top:38%;width:46%">Defects are down</b><div style="left:6%;top:76%;width:34%"><div class="bar"></div><div class="bar" style="width:70%;margin-top:1.4cqw"></div></div>${bars([90,72,60,44,30,18]).replace('class="cb"','class="cb" style="left:56%;top:48%;width:38%;height:42%"')}`
    :`<div class="p" style="inset:0 auto 0 0;width:4%"></div><b style="left:9%;top:11%;width:80%">Defects are down</b><div class="r" style="left:9%;top:29%;width:16%;height:1.6%"></div><div style="left:9%;top:44%;width:32%"><div class="bar"></div><div class="bar" style="width:80%;margin-top:1.6cqw"></div><div class="bar" style="width:60%;margin-top:1.6cqw"></div></div>${bars([90,72,60,44,30,18]).replace('class="cb"','class="cb" style="left:50%;top:38%;width:42%;height:50%"')}`;
  st.innerHTML=`<div class="sl" style="${vars(base)}">${inner(0)}</div><div class="pap note">Name a file to follow</div><div class="pap tile"></div>`;
  const tile=$('.tile',st),note=$('.note',st);
  const run=runner(async(s,i)=>{const q=Q[i];$$('.sl',st).slice(0,-1).forEach(e=>e.remove());note.style.opacity=0;
    tile.innerHTML=`${ic('doc')}<span>${q.n.split('.')[1].toUpperCase()}</span><span class="dots"><i style="background:${q.a}"></i><i style="background:${q.b}"></i></span>`;
    go(tile,[{opacity:0,transform:'translate(0,-14cqw) rotate(-14deg)'},{opacity:1,transform:'none',offset:.35},{opacity:1,transform:'none',offset:.6},{opacity:0,transform:'translate(0,24cqw) scale(.15) rotate(20deg)'}],{duration:1250,easing:'cubic-bezier(.5,0,.4,1)'});
    await s.w(1080);const n=document.createElement('div');n.className='sl';n.style.cssText=vars(q);n.innerHTML=inner(q.v);$$('.sl',st).pop().after(n);
    go(n,[{clipPath:'circle(0% at 50% 50%)'},{clipPath:'circle(75% at 50% 50%)'}],{duration:850,easing:'cubic-bezier(.3,.6,.2,1)'});
    await s.w(500);note.textContent=q.t;note.style.opacity=1;note.classList.remove('hop');void note.offsetWidth;note.classList.add('hop')});
  note.style.transition='opacity .2s';
  const ui=btns(ctl,Q.map(q=>q.n),run);return()=>{ui.show(0);run(0)}};

D.diagrams=(st,ctl)=>{
  const ln=(a,b,c,d)=>[a,b,a+(c-a)*.4,b+(d-b)*.4,a+(c-a)*.6,b+(d-b)*.6,c,d],hz=(a,b,c,d)=>[a,b,(a+c)/2,b,(a+c)/2,d,c,d],vt=(a,b,c,d)=>[a,b,a,(b+d)/2,c,(b+d)/2,c,d];
  const G=[{n:'Flowchart',b:[[3,20,19,10,'Ask'],[30,20,19,10,'Check'],[58,7,19,10,'Write'],[58,33,19,10,'Change'],[82,7,15,10,'Done'],[30,40,19,8,'Stop']],e:[hz(22,25,30,25),hz(49,25,58,12),hz(49,25,58,38),hz(77,12,82,12),vt(39,30,39,40),hz(77,38,89,17)]},
   {n:'Tree',b:[[39,3,22,10,'Shop'],[7,21,22,10,'Sales'],[39,21,22,10,'Stock'],[71,21,22,10,'Staff'],[7,39,22,10,'Orders'],[71,39,22,10,'Rota']],e:[vt(50,13,18,21),vt(50,13,50,21),vt(50,13,82,21),vt(18,31,18,39),vt(82,31,82,39),vt(82,31,82,39)]},
   {n:'Sequence',b:[[6,3,22,9,'You'],[39,3,22,9,'Shop'],[72,3,22,9,'Bank'],[15.5,18,3,30,''],[48.5,18,3,26,''],[81.5,26,3,10,'']],e:[ln(17,12,17,50),ln(50,12,50,50),ln(83,12,83,50),ln(19,21,48,21),ln(52,28,81,28),ln(48,42,19,42)]},
   {n:'Plan',b:[[5,5,32,6,'Design'],[24,13,30,6,'Build'],[46,21,24,6,'Test'],[56,29,26,6,'Review'],[74,37,16,6,'Ship'],[89,45,6,4,'']],e:[5,23,41,59,77,95].map(x=>ln(x,2,x,51))}];
  const C=[['#e4ecfa','#2a5296'],['#fff0cf','#a3700a'],['#dff3e8','#1a7a50'],['#fde3da','#c23c17'],['#e9e4f7','#5b46a5'],['#dff1f5','#177084']];
  st.innerHTML=`<div class="pap note"></div><div class="pap dg"><svg viewBox="0 0 100 53" preserveAspectRatio="xMidYMid meet" font-family="JetBrains Mono,monospace" font-size="3.5" font-weight="600" text-anchor="middle">${range(6).map(()=>'<path fill="none" stroke="#4e5a72" stroke-width=".55"/>').join('')}${C.map(c=>`<rect rx="1.8" fill="${c[0]}" stroke="${c[1]}" stroke-width=".5"/>`).join('')}${C.map(c=>`<text fill="${c[1]}"></text>`).join('')}</svg></div>`;
  const P=$$('.dg path',st),R=$$('.dg rect',st),X=$$('.dg text',st),note=$('.note',st);let cur=G[0],at=0;
  const mix=(a,b,t)=>a.map((v,i)=>typeof v==='number'?v+(b[i]-v)*t:v);
  const draw=(b,e,names,o)=>{b.forEach((r,i)=>{['x','y','width','height'].forEach((k,j)=>R[i].setAttribute(k,r[j].toFixed(2)));X[i].setAttribute('x',r[0]+r[2]/2);X[i].setAttribute('y',r[1]+r[3]/2+1.25);X[i].textContent=names[i];X[i].setAttribute('opacity',o)});
    e.forEach((q,i)=>P[i].setAttribute('d',`M${q[0]} ${q[1]}C${q.slice(2).map(v=>v.toFixed(2)).join(' ')}`))};
  const back=t=>{const c=1.4;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
  const to=runner(async(s,i)=>{const a=cur,z=G[i];at=i;note.textContent=z.n;note.classList.remove('hop');void note.offsetWidth;note.classList.add('hop');
    await tween(s,800,t=>{const q=back(t);cur={b:a.b.map((r,j)=>mix(r,z.b[j],q)),e:a.e.map((r,j)=>mix(r,z.e[j],q))};draw(cur.b,cur.e,z.b.map(r=>r[4]),Math.max(0,t*2-1))});cur=z});
  draw(cur.b,cur.e,cur.b.map(r=>r[4]),1);note.textContent=G[0].n;let user=false;
  btns(ctl,['Next kind'],()=>{user=true;to((at+1)%4)},false);
  return runner(async s=>{for(let i=1;i<=4;i++){await s.w(1700);if(user)return;to(i%4)}})};

D.box=sc=>{
  const J=[{n:'Count a table',q:'Which shop sells the most bread?',f:'sales.csv',c:['rows = <u class="f">read_csv</u>(<u class="s">"sales.csv"</u>)','bread = rows[rows.item == <u class="s">"bread"</u>]','shop = bread.<u class="f">groupby</u>(<u class="s">"shop"</u>).<u class="f">sum</u>()','<u class="f">print</u>(shop.<u class="f">sort_values</u>(<u class="s">"sold"</u>))'],b:[92,28,46,64],r:'North: 92 loaves a day',o:''},
    {n:'Draw a chart',q:'Show the late orders for each month',f:'orders.csv',c:['rows = <u class="f">read_csv</u>(<u class="s">"orders.csv"</u>)','late = rows[rows.days > 3]','count = late.<u class="f">groupby</u>(<u class="s">"month"</u>).<u class="f">size</u>()','count.<u class="f">to_excel</u>(<u class="s">"Late.xlsx"</u>)'],b:[80,66,60,44,30,20],r:'20 late, down from 80',o:'Late.xlsx'},
    {n:'Join two files',q:'Which customers have no address?',f:'2 files',c:['people = <u class="f">read_csv</u>(<u class="s">"people.csv"</u>)','homes = <u class="f">read_csv</u>(<u class="s">"homes.csv"</u>)','both = people.<u class="f">merge</u>(homes, how=<u class="s">"left"</u>)','<u class="f">print</u>(both.street.<u class="f">isna</u>().<u class="f">sum</u>())'],b:null,r:'6 have no address',o:'Missing.xlsx'}];
  sc.insertAdjacentHTML('beforeend',`<div class="bq"><div class="pap bqq"></div><div class="pap fc bqf"></div></div><div class="room"><pre></pre><div class="rooms" aria-hidden="true"><i></i><i class="b"></i><i></i><i></i></div><div class="lk">${ic('lock')}<span>Ready</span></div><div class="sweep"></div></div><div class="bo"></div><div class="ctl"></div>`);
  $$('u',sc).forEach(u=>u.style.textDecoration='none');
  const q=$('.bqq',sc),f=$('.bqf',sc),pre=$('pre',sc),lk=$('.lk span',sc),bo=$('.bo',sc),room=$('.room',sc),dots=$$('.rooms i',sc),sw=$('.sweep',sc);let turn=0;
  const st0=j=>{q.textContent=j.q;f.innerHTML=`<span style="color:var(--pop)">${ic('doc')}</span>${j.f}`};
  const run=runner(async(s,i)=>{const j=J[i],me=turn++%4;st0(j);q.classList.remove('hop');void q.offsetWidth;q.classList.add('hop');bo.innerHTML='';pre.innerHTML='';lk.textContent='Ready';dots.forEach((d,x)=>d.classList.toggle('b',x===(me+2)%4));
    await s.w(700);const a=f.getBoundingClientRect(),b=room.getBoundingClientRect();
    go(f,[{transform:'none',opacity:1},{transform:`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top+b.height/2-a.top-a.height/2}px) scale(.2)`,opacity:0,offset:.8},{transform:'none',opacity:0,offset:.81},{transform:'none',opacity:1}],{duration:1100,easing:'cubic-bezier(.6,0,.3,1)'});
    await s.w(820);dots[me].classList.add('b');lk.textContent='Sealed';go(room,[{transform:'scale(1)'},{transform:'scale(1.025)'},{transform:'scale(1)'}],{duration:420});
    for(const line of j.c){const n=document.createElement('span');pre.append(n);const t=document.createElement('template');t.innerHTML=line;const plain=t.content.textContent;
      await type(s,n,plain,13);n.innerHTML=line;$$('u',n).forEach(u=>u.style.textDecoration='none');await s.w(130)}
    lk.textContent='Running';for(const n of [...pre.children]){n.classList.add('done');await s.w(260)}
    bo.innerHTML=`<div class="pap">${j.b?bars(j.b,'cb '+(i?'hl':'hf')):''}<div style="margin-top:${j.b?10:0}px">${j.r}</div></div>${j.o?`<div class="pap fc">${ic('doc')}<span>${j.o}<small>ready to save</small></span></div>`:''}`;
    [...bo.children].forEach((e,x)=>go(e,[{transform:`translateX(${-140-x*40}px) scale(.2)`,opacity:0},{transform:'none',opacity:1}],{duration:750,delay:x*160,fill:'backwards',easing:'cubic-bezier(.3,1.4,.4,1)'}));
    if(RM.matches){lk.textContent='Done';return}await s.w(1900);lk.textContent='Wiping';go(sw,[{left:'-60%'},{left:'120%'}],{duration:900,easing:'ease-in-out'});
    const h=[...pre.children];for(const n of h){go(n,[{opacity:1},{opacity:0,transform:'translateX(40px)'}],{duration:420,fill:'forwards'});await s.w(90)}
    await s.w(500);pre.innerHTML='<span style="opacity:.75"># empty, ready for the next job</span>';dots[me].classList.remove('b');lk.textContent='Clean and ready'});
  st0(J[0]);const ui=btns($('.ctl',sc),J.map(j=>j.n),run);return()=>{ui.show(0);run(0)}};

/* ---------- questions ---------- */
D.tools=(st,ctl)=>{
  const T=[['doc','Files'],['code','Code'],['tick','Tasks'],['page','Wiki']];
  const J=[{b:'Why?',q:'Why did the opening hours change?',t:[0,1,2],a:'<span>The plan, the form and the task behind it<span class="sm">From 3 places</span></span>'},
    {b:'How many?',q:'How many tasks closed each month?',t:[2],a:bars([38,52,47,70,96],'cb mini')+'<span>96 in November<span class="sm">From 1 place</span></span>'},
    {b:'Change it',q:'Correct the phone number',t:[1,3],a:'<span>1 change, waits for your yes<span class="sm">In 2 places</span></span>'}];
  st.innerHTML=`<div class="q pap"><span class="car"></span></div>${T.map((t,i)=>`<div class="tool" style="left:${7+i*22.1}cqw">${ic(t[0])}${t[1]}</div>`).join('')}<svg class="wires" viewBox="0 0 100 80">${range(4).map(i=>`<path d="M${16.8+i*22.1} 38.6C${16.8+i*22.1} 46 50 41 50 50"/>`).join('')}</svg><div class="drop" style="left:42.5cqw;top:45cqw"></div><div class="ans pap"></div>`;
  const q=$('.q span',st),tl=$$('.tool',st),wr=$$('.wires path',st),dr=$('.drop',st),an=$('.ans',st);
  const run=runner(async(s,i)=>{const j=J[i];tl.concat(wr).forEach(e=>e.classList.remove('lit'));an.classList.remove('up');dr.style.opacity=1;dr.style.transform='';
    await type(s,q,j.q);await s.w(350);for(const t of j.t){tl[t].classList.add('lit');wr[t].classList.add('lit');await s.w(110)}
    dr.style.transform='scale(1.25)';await s.w(1500);wr.forEach(e=>e.classList.remove('lit'));dr.style.transform='scale(1.7)';dr.style.opacity=0;an.innerHTML=j.a;an.classList.add('up')});
  q.textContent=J[0].q;const ui=btns(ctl,J.map(j=>j.b),run);return()=>{ui.show(0);run(0)}};

D.tab=(st,ctl,sc)=>{
  const w=[92,78,86,60,94,70,88,46];
  st.innerHTML=`<div class="ring"><b>0%</b></div><div class="win pap"><header>${ic('doc')}Yearly report<i>Printing</i></header><section>${w.map(bar).join('')}</section></div>`;
  const win=$('.win',st),ring=$('.ring',st),pc=$('b',ring),lb=$('header i',st),bs=$$('.bar',win),orb=$('.orb',sc);let p=0,open=true,tm=0;
  const paint=()=>{bs.forEach((b,i)=>b.style.setProperty('--v',Math.max(0,Math.min(1,p*8-i))));ring.style.setProperty('--p',p*100+'%');pc.textContent=p<1?Math.round(p*100)+'%':'Done';lb.textContent=p<1?'Printing':'Done'};
  const tick=()=>{clearInterval(tm);tm=setInterval(()=>{p=Math.min(1,p+.011);paint();if(p>=1)clearInterval(tm)},80)};
  const set=v=>{open=v;win.classList.toggle('shut',!v);ring.classList.toggle('up',!v);orb.style.transform=v?'':'translateX(-90px)';b.textContent=v?'Close it':'Come back'};
  const start=()=>{p=0;paint();set(true);RM.matches?(p=1,paint()):tick()};
  let user=false;const{b:[b]}=btns(ctl,['Close it'],()=>{user=true;if(open&&p>=1)start();else set(!open)},false);
  p=.3;paint();return runner(async s=>{start();await s.w(2100);if(user)return;set(false);await s.w(3400);if(user)return;set(true)})};

D.choice=(st,ctl,sc)=>{
  const O=['Release 4.2','Release 4.1','Both','Type your own answer'];
  st.innerHTML='<div class="pap ask1"></div><div class="cap">2</div>';const card=$('.ask1',st),cap=$('.cap',st);let open=false,user=false;
  const reset=()=>{open=true;card.innerHTML=`<b>Which release do you mean?</b>${O.map((o,i)=>`<button class="row"><kbd>${i+1}</kbd>${o}</button>`).join('')}`;$$('.row',card).forEach((r,i)=>r.onclick=()=>{user=true;pick(i)})};
  const pick=runner(async(s,i)=>{if(!open)return;open=false;cap.classList.remove('up');$$('.row',card)[i].classList.add('pick');await s.w(650);
    card.innerHTML=`<b>${i===3?'You typed: the one of May':'You picked: '+O[i]}</b><div style="display:grid;gap:2.4cqw;padding:1.6cqw 0 1cqw">${[94,80,88,52].map(bar).join('')}</div>`;card.classList.remove('hop');void card.offsetWidth;card.classList.add('hop');
    $$('.bar',card).forEach((x,j)=>go(x,[{transform:'scaleX(0)',transformOrigin:'0 0'},{transform:'none',transformOrigin:'0 0'}],{duration:500,delay:300+j*220,fill:'backwards'}))});
  document.addEventListener('keydown',e=>{const k=+e.key;if(!(k>=1&&k<=4)||!sc.classList.contains('on')||e.ctrlKey||e.metaKey||e.altKey||e.target.matches?.('input'))return;user=true;if(!open)reset();cap.textContent=k;cap.classList.add('up','dn');setTimeout(()=>cap.classList.remove('dn'),140);setTimeout(()=>pick(k-1),160)});
  btns(ctl,['Ask again'],()=>{user=true;pick.stop();reset()},false);reset();
  return runner(async s=>{await s.w(1300);if(user)return;cap.textContent=2;cap.classList.add('up');await s.w(500);if(user)return;cap.classList.add('dn');await s.w(150);cap.classList.remove('dn');if(!user)pick(1)})};

D.own=(st,ctl)=>{
  const F=['Budget 2027.xlsx','Audit notes.pdf','Client brief.docx'],Q=['which cost grew most?','list the open points','what is the deadline?'],A=['Travel, up 18%','4 open points, 1 is late','30 January, in part 3'];
  st.innerHTML=`<div class="q pap" style="border-radius:3.4cqw"><span class="car"></span></div><div class="pap menu">${F.map(f=>`<button>${ic('doc')}${f}</button>`).join('')}</div><div class="drop" style="left:42.5cqw;top:44cqw"></div><div class="ans pap"></div>`;
  const box=$('.q',st),mn=$('.menu',st),mb=$$('button',mn),dr=$('.drop',st),an=$('.ans',st);let user=false;
  const open=()=>{box.innerHTML='<span class="car">@</span>';mn.classList.add('up');mb.forEach(b=>b.classList.remove('pick'));an.classList.remove('up');dr.style.opacity=0;dr.style.transform=''};
  const pick=runner(async(s,i)=>{mb[i].classList.add('pick');await s.w(420);mn.classList.remove('up');box.innerHTML=`<span class="tok">${F[i]}</span><span class="car"></span>`;$('.tok',box).classList.add('hop');await type(s,$('.car',box),Q[i],30);await s.w(250);
    dr.style.opacity=1;const t=$('.tok',box).cloneNode(true);t.style.cssText='position:absolute;left:12cqw;top:8cqw;z-index:5';st.append(t);const an1=go(t,[{transform:'none',opacity:1},{transform:'translate(26cqw,38cqw) scale(.2)',opacity:.4}],{duration:650,easing:'cubic-bezier(.5,0,.6,1)'});try{await s.w(640)}finally{an1?.cancel();t.remove()}
    dr.style.transform='scale(1.25)';await s.w(700);dr.style.transform='scale(1.7)';dr.style.opacity=0;an.innerHTML=`${ic('lock')}<span>${A[i]}<span class="sm">From the file you chose</span></span>`;an.classList.add('up')});
  mb.forEach((b,i)=>b.onclick=()=>{user=true;pick(i)});btns(ctl,['Type @'],()=>{user=true;pick.stop();open()},false);open();
  return runner(async s=>{await s.w(1300);if(!user)pick(0)})};

D.heap=(st,ctl)=>{
  st.innerHTML=`<div class="pap heap"><b>0</b><span style="font-weight:600">Attachments read</span><div>${range(100).map(i=>`<i style="transition-delay:${(i%20)*55+(i/20|0)*140}ms"></i>`).join('')}</div></div><div class="pap tb ghost"><span>Signed<b>81</b></span><span>Signature missing<b>14</b></span><span>Out of date<b>5</b></span></div>`;
  const h=$('.heap',st),n=$('b',h),tb=$('.tb',st);
  const run=runner(async s=>{h.classList.remove('go');tb.classList.remove('up');n.textContent=0;await s.w(700);h.classList.add('go');await tween(s,1750,t=>n.textContent=Math.round(t*100));await s.w(250);tb.classList.add('up')});
  btns(ctl,['Read them all'],run,false);return run};

D.cite=(st,ctl,sc)=>{
  const S=[['page','House rules','Page 4'],['tick','Task 12','Closed in March'],['code','door.py','Line 84']];
  const num=i=>`<button class="num" aria-pressed="false" aria-label="Source ${i+1}">${i+1}</button>`;
  st.innerHTML=`<div class="pap cite">The door locks at nine ${num(0)}. It was ten until March ${num(1)}, and the lock now sets it by itself ${num(2)}.</div><svg class="thr"><path/></svg>${S.map((s,i)=>`<div class="pap src" style="left:${6+i*30.2}cqw"><span style="color:#1d4fa3">${ic(s[0])}</span>${s[1]}<small>${s[2]}</small></div>`).join('')}`;
  const b=$$('.num',st),c=$$('.src',st),p=$('.thr path',st);let user=false;
  const show=i=>{b.forEach((x,j)=>x.setAttribute('aria-pressed',i===j));c.forEach((x,j)=>x.classList.toggle('up',i===j));const r=sc.getBoundingClientRect(),a=b[i].getBoundingClientRect(),z=c[i].getBoundingClientRect(),x1=a.left+a.width/2-r.left,y1=a.bottom-r.top,x2=z.left+z.width/2-r.left,y2=r.height*.59;
    p.setAttribute('d',`M${x1} ${y1}C${x1} ${y1+40} ${x2} ${y2-44} ${x2} ${y2}`);const l=p.getTotalLength();p.style.strokeDasharray=l;go(p,[{strokeDashoffset:l},{strokeDashoffset:0}],{duration:480})};
  b.forEach((x,i)=>x.onclick=()=>{user=true;show(i)});ctl.remove();
  return runner(async s=>{for(const i of [0,1,2]){await s.w(i?1300:700);if(user)return;show(i)}})};

/* ---------- edits ---------- */
D.review=(st,ctl)=>{
  const L=[['Task 12','Status: Open to Done'],['Task 12','Owner: Ana'],['Visitor guide','Door 2 to door 5'],['Visitor guide','New row: parking']];let on,user=false,done;
  st.innerHTML='<div class="pap rev"></div>';const r=$('.rev',st);
  const cnt=()=>on.filter(Boolean).length,label=()=>{const n=cnt();b.textContent=`Write ${n} change${n===1?'':'s'}`;b.disabled=!n;$('header',r).textContent=`${n} of 4 will be written`};
  const flip=i=>{on[i]=!on[i];$$('.sw',r)[i].setAttribute('aria-checked',on[i]);$$('.li',r)[i].classList.toggle('off',!on[i]);label()};
  const reset=()=>{on=[true,true,true,true];done=false;r.innerHTML=`<header></header>${L.map((l,i)=>`<div class="li"><span>${l[1]}<span class="sm">${l[0]}</span></span><button class="sw" role="switch" aria-checked="true" aria-label="${l[1]}"></button></div>`).join('')}`;$$('.sw',r).forEach((s,i)=>s.onclick=()=>{user=true;flip(i)});label()};
  const write=runner(async s=>{done=true;b.disabled=true;$('header',r).textContent='Writing';const rows=$$('.li',r);for(let i=0;i<4;i++){await s.w(on[i]?430:120);$('.sw',rows[i])?.replaceWith(Object.assign(document.createElement('span'),{className:'st8 '+(on[i]?'ok':'no'),textContent:on[i]?'Written ✓':'Not sent'}))}
    $('header',r).textContent=`${cnt()} written`;b.disabled=false;b.textContent='Start again'});
  const{b:[b]}=btns(ctl,['Write'],()=>{user=true;done?reset():write()},false);reset();
  return runner(async s=>{await s.w(1300);if(user)return;flip(1);await s.w(1300);if(!user)write()})};

D.words=(st,ctl)=>{
  st.innerHTML=`<div class="pap doc"><h4>Visitor guide <span class="lab">READY</span></h4>The tour starts at door <span class="wd">2</span>. <span class="cl2">Never</span> bring a drink. Ask the <span class="cm">front desk</span> if you come late.<div class="wipe"></div></div><div class="kept"><span>Label</span><span>Colour</span><span>Comment</span></div>`;
  const d=$('.doc',st),w=$('.wd',st),k=$$('.kept span',st),wp=$('.wipe',st);
  const run=runner(async(s,old)=>{d.classList.remove('lost');w.textContent='2';w.classList.remove('hit');k.forEach(e=>e.className='');wp.style.opacity=0;await s.w(650);
    if(old){go(wp,[{opacity:0},{opacity:.95},{opacity:0}],{duration:900});await s.w(400);w.textContent='5';d.classList.add('lost')}
    else{w.classList.add('hit');await s.w(450);go(w,[{transform:'rotateX(0)'},{transform:'rotateX(90deg)'}],{duration:180,easing:'ease-in'});await s.w(170);w.textContent='5';go(w,[{transform:'rotateX(-90deg)'},{transform:'rotateX(0) scale(1.35)'},{transform:'none'}],{duration:480})}
    await s.w(600);for(const e of k){e.className=old?'up bad':'up';await s.w(150)}if(!old){await s.w(500);w.classList.remove('hit')}});
  const ui=btns(ctl,['New','Old'],run);return()=>{ui.show(0);run(0)}};

D.pages=(st,ctl)=>{
  const txt=[96,88,92,64];
  st.innerHTML=`<div class="pg"><h4 style="font-weight:600">Release 4.2</h4>${txt.map(bar).join('')}<div style="height:1.6cqw"></div>${[90,94,58].map(bar).join('')}<div class="sG" style="height:18cqw;border-top-color:#b9b4a7;border-bottom:1px solid #cfd6dd;margin-top:3cqw"></div><div style="height:3cqw"></div>${[86,70].map(bar).join('')}</div>
<div class="pg pg2"><h4>Release 4.2 <span class="lab">READY</span></h4><div class="pnl">${ic('tick')}Go live on 9 January</div><div class="two"><div>${bars([90,70,52,30,14]).replace('class="cb"','class="cb" style="height:20cqw"')}</div><div>${[96,80,90,60].map(bar).join('')}</div></div>
<svg viewBox="0 0 100 24" style="display:block;margin-top:3cqw" fill="none" stroke-width=".9"><path d="M22 12h13M61 12h13" stroke="#4e5a72"/><g font-size="5" font-family="Figtree,sans-serif" font-weight="600" text-anchor="middle"><rect x="1" y="5" width="21" height="14" rx="3" fill="#e4ecfa" stroke="#2a5296"/><rect x="36" y="5" width="25" height="14" rx="3" fill="#fff0cf" stroke="#a3700a"/><rect x="75" y="5" width="24" height="14" rx="3" fill="#dff3e8" stroke="#1a7a50"/><g stroke="none"><text x="11.5" y="13.8" fill="#2a5296">Build</text><text x="48.5" y="13.8" fill="#8a5d05">Approve</text><text x="87" y="13.8" fill="#1a7a50">Live</text></g></g></svg>
<div class="pnl" style="background:#fde9e2;color:#8f2a0c;margin-top:3cqw">Owner needed for the rollback</div></div>
<input type="range" id="cmp" min="0" max="100" value="88" aria-label="Compare the old page with the new page"><div class="hnd"></div><div class="vt" style="left:12cqw">Old</div><div class="vt" style="right:12cqw">New</div>`;
  const r=$('#cmp',st);let user=false;const set=v=>{st.style.setProperty('--n',v);if(!user)r.value=v*100};r.oninput=()=>{user=true;set(r.value/100)};ctl.remove();set(.88);
  return runner(async s=>{await s.w(500);await tween(s,1500,t=>user||set(.88-.72*ease(t)));await s.w(500);await tween(s,1000,t=>user||set(.16+.3*ease(t)))})};

/* ---------- terminal ---------- */
D.term=sc=>{
  const t=$('#term'),pw=$('#pw'),pd=$('#pd'),pg=$('#page');
  pd.innerHTML='<svg viewBox="0 0 300 86" fill="none" stroke-width="2" font-family="Figtree,sans-serif" font-size="14" font-weight="600" text-anchor="middle"><path d="M86 43h26M188 43h26" stroke="#4e5a72"/><rect x="4" y="22" width="82" height="42" rx="8" fill="#e4ecfa" stroke="#2a5296"/><rect x="112" y="22" width="76" height="42" rx="8" fill="#fff0cf" stroke="#a3700a"/><rect x="214" y="22" width="82" height="42" rx="8" fill="#dff3e8" stroke="#1a7a50"/><g stroke="none"><text x="45" y="48" fill="#2a5296">Key</text><text x="150" y="48" fill="#8a5d05">Door</text><text x="255" y="48" fill="#1a7a50">Tour</text></g></svg>';
  const add=(c,x)=>{const p=document.createElement('p');p.className=c;p.textContent=x;t.append(p);return p};
  const play=runner(async s=>{t.innerHTML='';pw.textContent='2';pw.classList.remove('hit');pd.classList.remove('up');await s.w(400);
    await type(s,add('u',''),'> Update the visitor guide to match the new plan',22);await s.w(500);
    add('t','● guide open');await s.w(500);add('g','  Saved as visitor-guide.md');await s.w(800);
    add('t','● Read the plan, edited the file');await s.w(900);add('t','● guide send');await s.w(600);
    add('d','  "door 2" -> "door 5"');await s.w(350);add('d','  New diagram: the way in');await s.w(600);
    const q=add('u','Send these two changes?'),y=document.createElement('div');y.className='ys';y.innerHTML='<button class="pill go">Approve</button><button class="pill">Reject</button>';t.append(y);
    const[a,r]=$$('button',y);const again=()=>{const b=document.createElement('div');b.className='ys';b.innerHTML='<button class="pill">Run it again</button>';b.firstChild.onclick=()=>play();t.append(b)};
    a.onclick=()=>{y.remove();add('t','✓ Sent. The page is up to date.');pw.classList.add('hit');pw.textContent='5';go(pw,[{transform:'rotateX(-90deg)'},{transform:'scale(1.4)'},{transform:'none'}],{duration:600});pd.classList.add('up');go(pg,[{transform:'none'},{transform:'scale(1.03)'},{transform:'none'}],{duration:600});again()};
    r.onclick=()=>{y.remove();add('g','Nothing was sent.');again()}});
  add('u','> Update the visitor guide to match the new plan');return play};

/* ---------- speed and checks ---------- */
D.race=sc=>{
  const R=[{b:'Open the report',o:6,n:1.5,u:v=>v.toFixed(2)+' s',k:1,t:'4 times faster, shown in real time'},{b:'Save one row',o:100,n:20,u:v=>Math.round(v)+' ms',k:.04,t:'5 times faster, shown 40 times slower'}];
  const boat=(a,b)=>`<svg viewBox="0 0 92 88"><path d="M44 4v62" stroke="#0b2239" stroke-width="3"/><path d="M48 6c26 14 32 34 32 52H48z" fill="${a}"/><path d="M40 16C22 26 14 42 12 58h28z" fill="${b}"/><path d="M4 66h84c-5 14-13 18-20 18H22C14 84 8 78 4 66z" fill="#fffdf7"/><path d="M4 66h84l-2.600 6H6.600z" fill="${a}"/></svg>`;
  sc.insertAdjacentHTML('beforeend',`${[['Old',57,'#6d8794','#a9bcc4'],['New',79,'#ff5f3d','#ffd257']].map(l=>`<div class="lane" style="top:${l[1]}%"><div class="buoy"><svg viewBox="0 0 20 34"><path d="M10 0v14" stroke="#0b2239" stroke-width="2"/><path d="M10 1l9 4-9 4z" fill="#ff5f3d"/><path d="M4 16h12l4 16H0z" fill="#fffdf7"/><path d="M2.500 22h15l1.300 5H1.200z" fill="#ff5f3d"/></svg></div><div class="boat">${boat(l[2],l[3])}</div><b>${l[0]}</b><output></output></div>`).join('')}<div class="pap note" style="top:18px;padding:8px 18px;font-size:15px"></div><div class="ctl"></div>`);
  const ln=$$('.lane',sc),bt=$$('.boat',sc),out=$$('output',sc),nt=$('.note',sc);
  const run=runner(async(s,i)=>{const r=R[i];nt.textContent=r.b;const d=[r.o,r.n].map(v=>v*r.k*1000),w=()=>ln[0].clientWidth-92-126;
    const at=(j,t)=>{bt[j].style.transform=`translateX(${(1-Math.pow(1-t,1.5))*w()}px)`;out[j].textContent=r.u(t*(j?r.n:r.o))};at(0,0);at(1,0);await s.w(700);
    await tween(s,d[0],t=>{const ms=t*d[0];at(0,t);at(1,Math.min(1,ms/d[1]))});nt.textContent=r.t;nt.classList.remove('hop');void nt.offsetWidth;nt.classList.add('hop')});
  nt.textContent=R[0].b;out.forEach((o,i)=>o.textContent=R[0].u(i?R[0].n:R[0].o));const ui=btns($('.ctl',sc),['Open','Save'],run);return()=>{ui.show(0);run(0)}};

D.preview=(st,ctl)=>{
  const grid=range(24).map(i=>`<i style="border:solid #dcd6c8;border-width:0 1px 1px 0;background:${i<4?'#1b3663':[7,13,18].includes(i)?'#ffe08a':i===22?'#ffc7b5':'#fff'}"></i>`).join('');
  const V=[['PDF','Report.pdf',`<div class="sT" style="position:absolute;left:24%;top:20%;width:52%;height:15%">Release 4.2</div><div style="left:24%;top:40%;width:52%">${[100,88,94,60].map(w=>`<div class="bar" style="width:${w}%;margin-bottom:1.8cqw"></div>`).join('')}</div>${bars([40,60,50,90,75]).replace('class="cb"','class="cb" style="left:24%;top:69%;width:52%;height:24%"')}`],
    ['Excel','Bugs.xlsx',`<div style="left:4%;top:21%;width:92%;height:60%;display:grid;grid-template-columns:repeat(4,1fr)">${grid}</div><div style="left:4%;top:84%;display:flex;gap:3cqw;font-weight:600"><span style="border-bottom:.6cqw solid var(--navy)">Summary</span><span>Teams</span><span>Months</span></div>`],
    ['Picture','Login flow.png',`<svg viewBox="0 0 100 52" style="left:4%;top:22%;width:92%" fill="none" stroke-width="1"><path d="M28 26h12M64 26c6 0 4-14 10-14M64 26c6 0 4 14 10 14" stroke="#4e5a72"/><rect x="4" y="18" width="24" height="16" rx="3" fill="#e4ecfa" stroke="#2a5296"/><path d="M52 12l13 14-13 14-13-14z" fill="#fff0cf" stroke="#a3700a"/><rect x="74" y="5" width="22" height="14" rx="3" fill="#dff3e8" stroke="#1a7a50"/><rect x="74" y="33" width="22" height="14" rx="3" fill="#fde3da" stroke="#c23c17"/></svg>`]];
  st.innerHTML=`<div class="pap fc" style="left:22cqw;top:30cqw;width:56cqw"><span style="color:var(--pop)">${ic('doc')}</span><span class="nm" style="flex:1"></span><span class="ey">${ic('eye')}</span>${ic('down')}</div><div class="pap pv"></div>`;
  const pv=$('.pv',st),nm=$('.nm',st),ey=$('.ey',st);
  const run=runner(async(s,i)=>{pv.classList.remove('up');nm.innerHTML=`${V[i][1]}<small>ready to save</small>`;await s.w(620);go(ey,[{transform:'scale(1)'},{transform:'scale(1.7)'},{transform:'scale(1)'}],{duration:320});await s.w(240);
    pv.innerHTML=`<header>${V[i][1]}${ic('down')}</header>${V[i][2]}`;pv.classList.add('up')});
  nm.innerHTML='Report.pdf<small>ready to save</small>';const ui=btns(ctl,V.map(v=>v[0]),run);return()=>{ui.show(0);run(0)}};

D.connect=(st,ctl)=>{
  st.innerHTML='<div class="q pap">What is on today?</div><div class="pap cn"></div>';const c=$('.cn',st);let user=false;
  const show=(h,top)=>{c.style.top=top+'cqw';c.innerHTML=h;c.classList.remove('hop');void c.offsetWidth;c.classList.add('hop')};
  const ask=()=>{show(`<div style="display:flex;gap:2.4cqw">${ic('key')}<span>Connect your calendar<span class="sm">One time only. You can undo it.</span></span></div><div style="display:flex;gap:2cqw"><button class="pill">Connect</button><button class="pill l">Show me how</button></div>`,20);const[a,b]=$$('button',c);a.onclick=()=>{user=true;form(false)};b.onclick=()=>{user=true;form(true)}};
  const form=runner(async(s,tour)=>{show(`<div class="fld"><i>Address</i>Filled in for you</div><div class="fld"><i>Username</i><span class="u1"></span></div><div class="fld"><i>Password</i><span class="p1"></span></div><button class="pill" style="justify-self:start">Save</button>`,19);
    const f=$$('.fld,.pill',c);const hi=async i=>{if(tour){f.forEach((e,j)=>e.style.outline=i===j?'.8cqw solid var(--pop)':'none');await s.w(650)}};
    await s.w(500);await hi(0);await hi(1);await type(s,$('.u1',c),'your name',60);await hi(2);await type(s,$('.p1',c),'••••••••',60);await hi(3);await s.w(350);
    show(`<div style="display:flex;gap:2.4cqw;align-items:center;color:#17734d">${ic('tick')}Calendar is connected</div><div class="fld">Tour for the new class<i>9:30</i></div><div class="fld">Repair the door<i>11:00</i></div><div class="fld">Plan the summer<i>14:00</i></div>`,19)});
  btns(ctl,['Start again'],()=>{user=true;form.stop();ask()},false);ask();return runner(async s=>{await s.w(1900);if(!user)form(false)})};

D.guard=(st,ctl)=>{
  const J=[['Order: 3 chairs','tick','All ten checks passed. The order goes out today.'],['Order: 3 chairs, no address','hand','Stopped at check 1: the address is missing.'],['Order: 300 chairs','hand','Stopped at check 2: only 40 are in stock.']];
  st.innerHTML=`<div class="pap gq"></div><div class="gd">${range(10).map(i=>`<i style="--k:${i}"></i>`).join('')}<div class="drop" style="position:absolute;left:6.500cqw;top:6.500cqw"></div></div><div class="pap ga ghost"></div>`;
  const q=$('.gq',st),dt=$$('.gd i',st),a=$('.ga',st),dr=$('.drop',st);
  const run=runner(async(s,i)=>{const j=J[i];q.textContent=j[0];q.classList.remove('hop');void q.offsetWidth;q.classList.add('hop');dt.forEach(e=>e.className='');a.classList.remove('up');dr.style.transform='';await s.w(700);
    for(let k=0;k<10;k++){dt[k].className=k===i-1?'bad':'ok';await s.w(k===i-1?260:65)}
    if(i){go(q,[{transform:'none'},{transform:'translateX(-3cqw)'},{transform:'translateX(3cqw)'},{transform:'translateX(-1.500cqw)'},{transform:'none'}],{duration:420})}else dr.style.transform='scale(1.2)';
    await s.w(300);a.innerHTML=`<span style="color:${i?'var(--pop)':'#17734d'}">${ic(j[1])}</span><span>${j[2]}</span>`;a.classList.add('up')});
  q.textContent=J[0][0];const ui=btns(ctl,['Good','No address','Too many'],run);return()=>{ui.show(1);run(1)}};

/* ---------- tests: every star is one item, column by column, area by area ---------- */
D.tests=sc=>{
  const A=[['Orders',900],['Stock',750],['Payments',600],['Delivery',500],['Returns',400],['Search',350],['Accounts',300],['Letters',200]];
  const N=A.reduce((n,a)=>n+a[1],0),fmt=n=>n.toLocaleString('en-US'),own=[];A.forEach((a,i)=>{for(let k=0;k<a[1];k++)own.push(i)});
  sc.insertAdjacentHTML('beforeend','<canvas aria-hidden="true"></canvas><div class="pap note"></div><div class="ctl"></div>');
  const cv=$('canvas',sc),cx=cv.getContext('2d'),nt=$('.note',sc),ar=$('#ar');let W,H,p,rows,lit=N,pick=-1;
  ar.innerHTML=A.map(a=>`<button aria-pressed="false">${a[0]}<b>${fmt(a[1])}</b></button>`).join('');const ab=$$('button',ar);
  const say=()=>{nt.innerHTML=pick<0?(lit<N?`${fmt(lit)} passed`:`<b>${fmt(N)} passed</b>, 0 failed`):`${A[pick][0]}: <b>${fmt(A[pick][1])} passed</b>`};
  const TINT=['#ffffff','#ffd98a','#9fd8ff','#ffb59a','#b7f0d0'];let X=[],Y=[];
  const jx=range(N).map(i=>rnd(i,3)-.5),jy=range(N).map(i=>rnd(i,6)-.5),sz=range(N).map(i=>Math.pow(rnd(i,9),3)),al=range(N).map(i=>.5+.5*rnd(i,2)),lag=range(N).map(i=>rnd(i,8)*420);
  const draw=()=>{cx.clearRect(0,0,W,H);const r=Math.max(1.3,p*.34);
    for(let i=0;i<N;i++){const late=i-lit+lag[i],on=late<0,hot=on&&lit<N&&late>-380,me=own[i]===pick;let z=r*(1+sz[i]*1.5)*(hot?1.7:me?1.35:1);
      cx.globalAlpha=!on?.13:hot||me?1:pick<0?al[i]:.13;cx.fillStyle=hot||!on?'#fff':TINT[own[i]%5];
      if(z>2.6){cx.beginPath();cx.arc(X[i],Y[i],z/2,0,7);cx.fill()}else cx.fillRect(X[i]-z/2,Y[i]-z/2,z,z)}cx.globalAlpha=1};
  const size=()=>{W=sc.clientWidth;H=sc.clientHeight;const q=Math.min(2,devicePixelRatio||1);cv.width=W*q;cv.height=H*q;cx.setTransform(q,0,0,q,0,0);const m=W<600?14:30,w=W-m*2,h=H*.67-64,y0=64;
    p=Math.sqrt(w*h/N);rows=Math.max(1,Math.floor(h/p));const px=w/Math.ceil(N/rows);for(let i=0;i<N;i++){X[i]=m+((i/rows|0)+.5+jx[i]*1.1)*px;Y[i]=y0+(i%rows+.5+jy[i]*1.1)*p}draw()};
  const run=runner(async s=>{pick=-1;ab.forEach(b=>b.setAttribute('aria-pressed',false));lit=0;say();draw();await s.w(300);
    await tween(s,3600,t=>{lit=Math.round(N*t);draw();say()});lit=N+700;draw();say();nt.classList.remove('hop');void nt.offsetWidth;nt.classList.add('hop')});
  ab.forEach((b,i)=>b.onclick=()=>{run.stop();lit=N+700;pick=pick===i?-1:i;ab.forEach((x,j)=>x.setAttribute('aria-pressed',j===pick));draw();say()});
  btns($('.ctl',sc),['Replay the test run'],run,false);say();lit=N+700;size();const testRO=new ResizeObserver(()=>{if(sc.clientWidth!==W||sc.clientHeight!==H)size()});testRO.observe(sc);return run};

/* ---------- small habits ---------- */
/* Every step in view: live lines while the tools run, then one folded line that opens again */
D.steps=(st,ctl)=>{
  const S=[['Looking in the stock list','Looked in the stock list','oak'],['Reading the order','Read the order','No. 12'],['Asking the driver','Asked the driver','Thursday'],['Adding it up','Added it up','']];
  const L=['Stock list: 40 oak chairs','Order 12: 3 oak chairs','Driver: free on Thursday','Total: 3 chairs, 1 trip'];
  st.innerHTML=`<div class="pap a-chat"><div class="a-q">When do they come?</div><div class="a-live"></div><button class="a-fold" aria-expanded="false"><span>›</span>4 steps</button><ol class="a-list">${L.map(t=>`<li><b>✓</b>${t}</li>`).join('')}</ol><div class="a-ans">${[96,88,62].map(bar).join('')}</div></div>`;
  const live=$('.a-live',st),fold=$('.a-fold',st),list=$('.a-list',st),ans=$('.a-ans',st);let user=false,pb;
  const open=v=>{fold.setAttribute('aria-expanded',v);list.hidden=!v;pb&&(pb.textContent=v?'Fold the steps':'Open the steps')};
  const folded=()=>{live.hidden=true;fold.hidden=false;ans.hidden=false;open(false)};
  /* only the new line is added, so the finished ones do not fade in again */
  const line=n=>{if(!n)live.innerHTML='';else{const p=live.lastChild;p.className='';p.innerHTML=`<b>✓</b>${S[n-1][1]}`}
    live.insertAdjacentHTML('beforeend',`<p class="a-now"><i class="a-spin"></i><strong>${S[n][0]}</strong><span>${S[n][2]}</span></p>`)};
  const run=runner(async s=>{live.hidden=false;fold.hidden=true;ans.hidden=true;open(false);
    for(let i=0;i<S.length;i++){line(i);await s.w(1100)}
    folded();go(fold,[{transform:'translateY(-4cqw)',opacity:0},{transform:'none',opacity:1}],{duration:450})});
  const toggle=()=>{user=true;const v=fold.hidden||list.hidden;run.stop();folded();open(v)};
  const{b}=btns(ctl,['Ask again','Open the steps'],i=>{if(i)toggle();else{user=true;run()}},false);
  pb=b[1];fold.onclick=toggle;folded();
  return()=>user||run()};

/* Stop keeps the text: the square button ends the writing, the words stay */
D.stopkeep=(st,ctl)=>{
  const T='The summer plan adds a second tour. The garden stays open until nine. The old ticket desk is gone, and two rooms move to the first floor.';
  const CUT=T.indexOf(' and two')+4;
  Object.assign(IC,{asq:'<rect x="7" y="7" width="10" height="10" rx="1.5" style="fill:currentColor"/>',asend:'<path d="M12 19V5M6 11l6-6 6 6"/>'});
  st.innerHTML=`<div class="pap a-chat a-tall"><div class="a-q">What is in the plan?</div><p class="a-text"><span></span></p><div class="a-end">Stopped</div><div class="a-box">Ask a question<button class="a-btn"></button></div></div>`;
  const tx=$('.a-text span',st),end=$('.a-end',st),bt=$('.a-btn',st);let user=false,writing=false,pb;
  const set=(w,stopped)=>{writing=w;tx.classList.toggle('car',w);end.style.visibility=stopped?'visible':'hidden';bt.innerHTML=ic(w?'asq':'asend');bt.setAttribute('aria-label',w?'Stop':'Ask again');bt.classList.toggle('a-on',w);pb&&(pb.textContent=w?'Press Stop':'Ask again')};
  const halt=()=>{run.stop();set(false,true);go(bt,[{transform:'scale(.7)'},{transform:'scale(1)'}],{duration:400});go(end,[{transform:'translateY(2cqw)',opacity:0},{transform:'none',opacity:1}],{duration:400})};
  const run=runner(async(s,auto)=>{tx.textContent='';set(true);
    await type(s,tx,auto?T.slice(0,CUT):T,32);
    if(auto){await s.w(150);go(bt,[{boxShadow:'0 0 0 0 rgba(232,67,31,.8)'},{boxShadow:'0 0 0 4cqw rgba(232,67,31,0)'}],{duration:600});await s.w(450);halt()}else set(false,false)});
  const press=()=>{user=true;writing?halt():run(false)};
  const{b}=btns(ctl,['Ask again'],press,false);pb=b[0];bt.onclick=press;
  tx.textContent=T.slice(0,CUT);set(false,true);
  return()=>user||run(true)};
/* Whole pages and issues: the reader goes from the top to the last line, and the answer comes from there */
D.whole=(st,ctl)=>{
  const P=[{h:'Visitor guide',k:'Long page',i:'page',q:'Page read to the end',hit:'Rain: use door 5',
      body:['Tickets','|92','|78','|86','Opening hours','|64','|90','|73','The way in','|88','|57','|81','The garden','|69','|94','|62','Lost things','|84','|71','|90','Last section']},
    {h:'Task 12',k:'Long talk',i:'tick',q:'Talk read to the end',hit:'Fixed: a new lock',
      body:['Description','|92','|80','|64','Comment 1','|86','|58','Comment 2','|74','|90','Comment 3','|66','Comment 4','|88','|70','|52','Comment 5','|83','|61','Last comment']}];
  st.innerHTML='<div class="pap b-win"><header></header><div class="b-view"><div class="b-long"></div></div><div class="b-rail"><i></i></div></div><div class="pap b-found ghost"></div>';
  const hd=$('header',st),view=$('.b-view',st),long=$('.b-long',st),fill=$('.b-rail i',st),found=$('.b-found',st);let user=false;
  const load=i=>{const p=P[i];hd.innerHTML=`${ic(p.i)}${p.h}<i>${p.k}</i>`;
    long.innerHTML=p.body.map(x=>x[0]==='|'?bar(x.slice(1)):`<b>${x}</b>`).join('')+`<mark>${p.hit}</mark>`;
    found.innerHTML=`<span>${ic('tick')}</span><span>${p.q}<span class="b-sm">${p.hit}</span></span>`;found.classList.remove('up');at(0)};
  const at=t=>{const max=long.offsetHeight-view.clientHeight,y=max*t,edge=y+view.clientHeight*(.45+.55*t);
    long.style.transform=`translateY(${-y/st.clientWidth*100}cqw)`;fill.style.height=12+88*t+'%';
    for(const e of long.children)e.classList.toggle('rd',e.offsetTop<edge)};
  const run=runner(async(s,i)=>{load(i);await s.w(700);await tween(s,3200,t=>at(ease(t)));await s.w(350);found.classList.add('up')});
  const ui=btns(ctl,['Long page','Long talk'],i=>{user=true;run(i)});ui.show(0);load(0);
  return runner(async s=>{await s.w(300);if(!user)run(0)})};

/* Edits are searchable at once: write the page, read it in again, search finds the new value */
Object.assign(IC,{bfind:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.500 4.500"/>'});
D.fresh=(st,ctl)=>{
  st.innerHTML=`<div class="pap b-page"><header>${ic('page')}Visitor guide<i></i></header><div>Door <span class="wd">2</span></div>${bar(78)}</div>
<div class="b-dot"></div><div class="pap b-copy"><span>${ic('doc')}</span><span>Search copy<span class="b-sm"></span></span><b>2</b></div>
<div class="pap b-q">${ic('bfind')}<span></span></div><div class="pap b-res ghost"></div>`;
  const tag=$('.b-page i',st),w=$('.wd',st),copy=$('.b-copy',st),val=$('b',copy),note=$('.b-sm',copy),dot=$('.b-dot',st),q=$('.b-q span',st),res=$('.b-res',st);
  let port='2',user=false;
  const flip=(e,v)=>{e.textContent=v;go(e,[{transform:'rotateX(-90deg)'},{transform:'scale(1.4)'},{transform:'none'}],{duration:500})};
  const settle=()=>{tag.textContent='Page';tag.className='';w.textContent=val.textContent=port;w.classList.remove('hit');copy.classList.remove('busy');note.textContent='Up to date'};
  const find=async s=>{res.classList.remove('up');q.textContent='';q.className='car';await type(s,q,'Which door?',45);q.className='';await s.w(350);
    res.innerHTML=`<span>${ic('tick')}</span><span>Door ${port}<span class="b-sm">Visitor guide</span></span>`;res.classList.add('up')};
  const write=runner(async s=>{settle();res.classList.remove('up');q.textContent='';port=port==='2'?'5':'2';
    tag.textContent='Editing';tag.className='on';w.classList.add('hit');await s.w(600);flip(w,port);await s.w(800);
    tag.textContent='Written';tag.className='done';copy.classList.add('busy');note.textContent='Reading it in';
    go(dot,[{transform:'translateY(0)',opacity:1},{transform:'translateY(9cqw)',opacity:1}],{duration:650,iterations:2});await s.w(1300);
    settle();flip(val,port);await s.w(700);await find(s)});
  const search=runner(async s=>{write.stop();settle();await find(s)});
  btns(ctl,['Edit','Search'],i=>{user=true;search.stop();i?search():write()},false);settle();
  return runner(async s=>{await s.w(500);if(!user)write()})};
/* Light and dark: one window, two sets of colours */
D.dark=(st,ctl)=>{
  st.innerHTML=`<div class="win pap c-chat"><header>Front desk</header><nav><span class="on1">Today</span><span>Week</span><span>Rooms</span></nav><div class="c-me">When is the tour?</div><div class="c-ai"><p>At ten, from door 5 <b>1</b></p>${[92,70].map(bar).join('')}<footer>Sources</footer></div></div>`;
  const w=$('.c-chat',st);let user=false;
  const set=d=>{w.classList.toggle('c-dk',d);ui.show(d?1:0)};
  const ui=btns(ctl,['Light','Dark'],i=>{user=true;set(!!i)});set(false);
  return runner(async s=>{await s.w(1800);if(!user)set(true)})};

/* Help: a spotlight on one control, and a small dialog */
Object.assign(IC,{'c-tour':'<path d="M4 20L9 4h6l5 16M6.500 12h11M5 16h14M3 20h18"/>','c-help':'<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 115 .5c-1 1-2.500 1.200-2.500 3M12 17h.01"/>'});
D.help=(st,ctl)=>{
  st.innerHTML=`<div class="pap c-app"><div class="c-shade"></div><div class="c-bar"><span class="c-tab">Rooms</span><span class="c-gap"></span><span class="c-two"><button class="c-hb">${ic('c-tour')}Show me</button><button class="c-hb">${ic('c-help')}Help</button></span><span class="c-mode">Settings</span></div><div class="c-body">${[62,88,74,40,80].map(bar).join('')}</div>
  <div class="c-pop"><b></b><span></span><button class="pill">Next</button></div>
  <div class="c-faq"><h4>Two questions</h4><div class="c-acc"><b>How do I book a room?</b><span>Press a free hour.</span></div><div class="c-acc"><b>Can I cancel?</b></div></div></div>`;
  const app=$('.c-app',st),pop=$('.c-pop',st),faq=$('.c-faq',st),hb=$$('.c-hb',st),tab=$('.c-tab',st),two=$('.c-two',st),next=$('button',pop);let user=false,step=0;
  const clear=()=>{app.classList.remove('dim');pop.classList.remove('up');faq.classList.remove('up');[tab,two,...hb].forEach(e=>e.classList.remove('lit'))};
  const stop=n=>{step=n;const last=n===1;tab.classList.toggle('lit',!last);two.classList.toggle('lit',last);pop.classList.toggle('end',last);
    $('b',pop).textContent=last?'Need this again?':'Rooms';$('span',pop).textContent=last?'It is always here':'All rooms, all days';next.textContent=last?'Done':'Next';
    pop.classList.remove('hop');void pop.offsetWidth;pop.classList.add('hop')};
  const show=runner(async(s,i)=>{ui.show(i);clear();await s.w(200);hb[i].classList.add('lit');await s.w(450);hb[i].classList.remove('lit');app.classList.add('dim');
    if(i){hb[1].classList.add('lit');faq.classList.add('up')}else{stop(0);pop.classList.add('up')}});
  const auto=runner(async s=>{clear();ui.show(-1);two.classList.add('lit');await s.w(1600);if(user)return;show(0);await s.w(2800);if(user)return;stop(1);await s.w(2400);if(!user)show(1)});
  const press=i=>{user=true;auto.stop();show(i)};
  const ui=btns(ctl,['Show me','Help'],press);hb.forEach((b,i)=>b.onclick=()=>press(i));
  next.onclick=()=>{user=true;auto.stop();show.stop();if(step===0)stop(1);else{clear();ui.show(-1)}};
  two.classList.add('lit');return auto};

/* Gone: an old control leaves, the new way takes its place */
D.gone=(st,ctl)=>{
  const R=[['<span class="c-seg"><i>Day</i><i>Week</i><i>All</i></span>','Day, Week, All','It fits by itself'],
    ['<span class="c-live">Save</span>','Save','Saves by itself'],
    ['<span class="c-cmd">F5</span>','F5','Always new<span class="c-kept"><i>Esc</i><i>Tab</i></span>']];
  st.innerHTML=R.map((r,i)=>`<div class="pap c-row" style="top:${4+i*20.5}cqw"><div class="c-old">${r[0]}</div><span class="c-to" aria-hidden="true">→</span><div class="c-new"><span>${r[2]}</span></div></div>`).join('');
  const rows=$$('.c-row',st);let user=false;
  const leave=async(s,r)=>{r.classList.remove('left');await s.w(700);
    const a=go($('.c-old>span',r),[{transform:'none',opacity:1},{transform:'translate(-6cqw,-9cqw) rotate(-14deg)',opacity:0}],{duration:550,fill:'forwards'});
    try{await s.w(560)}finally{a?.cancel()}r.classList.add('left')};
  const one=rows.map(r=>runner(s=>leave(s,r)));
  const auto=runner(async s=>{rows.forEach(r=>r.classList.remove('left'));await s.w(900);for(const r of rows){if(user)return;await leave(s,r);await s.w(350)}});
  btns(ctl,R.map(r=>r[1]),i=>{user=true;auto.stop();rows.forEach((r,j)=>{if(j!==i){one[j].stop();r.classList.add('left')}});one[i]()},false);
  return auto};

/* ---------- start ---------- */
{
const PLAY=new Map(),START=new Map(),big={box:[1240,420],term:[1240,480],race:[1240,360],tests:[1240,440]};
$$('.scene').forEach((sc,i)=>{const d=sc.dataset.d,b=big[d];
  sc.insertAdjacentHTML('afterbegin',land(sc.dataset.s,{seed:i+1,...(b?{w:b[0],h:b[1],hy:d==='race'?.44:d==='tests'?.8:0,low:d==='tests',sun:d==='tests'?[1010,b[1]*.74,b[1]*.075]:[b[0]*(d==='race'?.5:.8),b[1]*(d==='race'?.27:.36),b[1]*.13]}:{})}));
  if(b)PLAY.set(sc,D[d](sc));else{sc.insertAdjacentHTML('beforeend','<div class="st"></div><div class="ctl"></div>');PLAY.set(sc,D[d]($('.st',sc),$('.ctl',sc),sc))}});
$('#last').insertAdjacentHTML('afterbegin',land('morning',{w:1400,h:440,seed:3,sun:[1060,150,62]}));
const seenIO=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('on',e.isIntersecting);if((e.intersectionRatio>=.55||e.intersectionRect.height>innerHeight*.5)&&START.has(e.target)){const f=START.get(e.target);START.delete(e.target);f()}}),{threshold:[0,.2,.3,.4,.55]});
const arm=()=>{PLAY.forEach((f,sc)=>START.set(sc,f));$$('.scene,#last').forEach(s=>{seenIO.unobserve(s);seenIO.observe(s)})};arm();
$$('.tap').forEach(p=>p.insertAdjacentHTML('afterbegin',ic('tap')));
addEventListener('click',e=>{if(e.target.closest('.scene button'))root.classList.add('knows')});
const mv=$('#move'),say=()=>{mv.hidden=!mq.matches;mv.innerHTML=RM.matches?'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 1l13 7-13 7z"/></svg>Play the animations':'Stop the animations';$('#here').hidden=!RM.matches;$('#still').hidden=!RM.matches};say();mq.addEventListener('change',say);
mv.onclick=()=>{const on=root.classList.toggle('move');try{localStorage.setItem('move',on?'1':'0')}catch(e){}say();arm();dispatchEvent(new Event('motion'))};
}
