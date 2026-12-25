// Day 7. Measured on 25 Dec 2026: 342 penguins of the Palmer penguins data, GPT-2 small, and five small networks, all with PyTorch 2.16.0 or NumPy 2.5.3 on four processor cores.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d07-h{position:absolute;left:0;right:0;bottom:0;height:min(56%,430px)}.d07-h svg{width:100%;height:100%;display:block}
.d07-w{position:absolute;width:46px;height:66px;translate:-50% -100%}.d07-w svg{width:100%;height:100%;overflow:visible;display:block}
.d07-l{position:absolute;translate:-50% -100%;background:var(--paper);color:var(--ink);border-radius:99px;padding:4px 14px;font-weight:700;font-size:17px;white-space:nowrap}
.d07-go{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d07-p{left:4cqw;right:4cqw;top:4cqw}.d07-p svg{width:100%;height:100%;display:block}.d07-p text,.d07-o text{font:600 4.3px Figtree,sans-serif;fill:#0b2239}
.d07-n{left:4cqw;right:4cqw;padding:1cqw 3cqw;text-align:center;font-weight:600;display:grid;place-items:center;align-content:center;line-height:1.2}.d07-n b{display:block;font:700 5.2cqw/1.2 Figtree,sans-serif}
.d07-o{left:0;top:0;width:100cqw;height:49cqw}.d07-o svg{width:100%;height:100%;display:block;overflow:visible}
.d07-m{transition:transform .9s var(--out)}.d07-f{transition:opacity .4s}
.d07-q{display:flex;gap:7px}.d07-q .pill{flex:1;padding-inline:4px;font-size:14px;background:#efe8d8;color:var(--ink)}.d07-q .pill[aria-pressed=true]{background:var(--ink);color:#fff}.d07-q .d07-x{background:#ffd257;font-size:16px}
.d07-g svg{display:block;width:100%;height:178px}.d07-g text{font:700 11px Figtree,sans-serif;fill:#5b6577}
.d07-s{display:grid;grid-template-columns:5.4em 1fr 2.6em;gap:10px;align-items:center;font-weight:600;font-size:16px;min-height:36px}.d07-s input{width:100%;height:36px;accent-color:#e8431f;margin:0}.d07-s span:last-child{text-align:right;font-variant-numeric:tabular-nums}
.d07-t{text-align:center;font-weight:600;font-size:15px;min-height:3em;line-height:1.35;display:grid;place-items:center}.d07-t b{font:700 20px/1.2 Figtree,sans-serif}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
.d07-k{transition:transform .35s var(--spring);transform-box:fill-box;transform-origin:center}
.d07-r{left:4cqw;right:4cqw;top:4cqw;height:49cqw;padding:2cqw 3cqw;display:grid;grid-template-rows:repeat(4,1fr);align-items:center}.d07-r>div{display:grid;grid-template-columns:1fr auto;gap:0 2cqw;font-weight:600;line-height:1.2;white-space:nowrap}.d07-r b{font-weight:700}.d07-r .d07-bad b{color:#b8300f}.d07-r u{grid-column:1/-1;height:1.8cqw;border-radius:9px;background:#efe8d8;margin-top:.7cqw;overflow:hidden}.d07-r u i{display:block;height:100%;background:#2a5296;transition:width .7s var(--out)}.d07-r .d07-bad u i{background:var(--pop)}
</style>`);
const pics={},hop=e=>{e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop')},f2=v=>v.toFixed(2).replace('-','−');
const BEST=.497,LOSS=s=>.1545+1.98*(s-BEST)**2,SLOPE=s=>3.96*(s-BEST);
const arrow=(l,c,w=1.4)=>`<path d="M0 0H${l-2.4}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${l} 0l-${w*3} -${w*1.7}v${w*3.4}z" fill="${c}"/>`;

/* cover: a walker goes down into the valley. Each step is a share of the slope, so the steps get shorter */
pics.walk=p=>{
  const Y=x=>8+50*(1-((x-68)/64)**2*(x<68?.62:2.2)),pts=range(51).map(i=>i*2);
  p.innerHTML=land('noon',{w:900,h:1100,seed:53,hy:.62,sun:[700,440,46],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.32,hy,s,o),near:()=>''})
   +`<div class="d07-h"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100V${Y(0)}${pts.map(x=>`L${x} ${Y(x).toFixed(2)}`).join('')}V100z" fill="#217567"/><path d="M0 100V${Y(0)+9}${pts.map(x=>`L${x} ${(Y(x)+9).toFixed(2)}`).join('')}V100z" fill="#0d4148" opacity=".5"/><g class="tr"></g></svg><div class="d07-w"><svg viewBox="0 0 46 66" aria-hidden="true"><path d="M20 40L14 64M25 40L31 64" stroke="#0b2239" stroke-width="6" stroke-linecap="round"/><path d="M13 20h20l2 24H11z" fill="#e8431f"/><circle cx="23" cy="10" r="8.500" fill="#ffe2b0"/><path d="M12 8q11-14 22 0z" fill="#1b3663"/><path d="M33 26l8 12v26" stroke="#8c6f3a" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="5" y="21" width="9" height="19" rx="4" fill="#ffd257"/></svg></div><div class="d07-l"></div></div><button class="pill d07-go">Take a step</button>`;
  const w=$('.d07-w',p),l=$('.d07-l',p),tr=$('.tr',p);let x=12,seen=[];
  const put=v=>{const y=Y(v);w.style.left=v+'%';w.style.top=y+1.500+'%';l.style.left=Math.max(17,v)+'%';l.style.top=`calc(${y}% - 72px)`;l.textContent='loss '+((58-Math.min(58,y))/6+.1).toFixed(1)};
  const mark=()=>{tr.innerHTML=seen.map(v=>`<ellipse cx="${v}" cy="${Y(v)+3}" rx="1.500" ry=".9" fill="#ffd257"/>`).join('')};
  const run=runner(async(s,all)=>{if(all)x=12,seen=[];if(RM.matches&&all){[12,34,49,57,62].forEach(v=>seen.push(v));x=65;put(x);mark();return}for(let k=0;k<(all?4:1);k++){if(x>66)x=12,seen=[];else{seen.push(x);mark();const a=x,b=x+(68-x)*.4;await tween(s,850,t=>{x=a+(b-a)*ease(t);put(x)});x=b}put(x);mark();await s.w(450)}});
  put(x);$('.d07-go',p).onclick=()=>run();return()=>run(true)&&0};

/* ten real penguins: flipper in mm, weight in kg. The loss is the average over all 342 */
pics.squares=(st,ctl)=>{
  const D=[[188,3.3],[195,4.4],[222,5.55],[197,4.28],[181,3.7],[217,4.88],[208,4.2],[214,4.65],[186,3.8],[230,5.7]],L=[[3,0,'2.09','Far too light'],[4.156,.25,'0.28','Closer'],[4.156,.497,'0.15','No line does better']],K=9.4,X=f=>12+(f-178)*1.22,Y=v=>42-(v-2.4)*K;
  st.innerHTML=`<div class="pap d07-p" style="height:45cqw"><svg viewBox="0 0 92 45" aria-hidden="true"><path d="M8 3V42H90" fill="none" stroke="#8d97a3" stroke-width=".5"/><text x="10" y="6.500" style="fill:#5b6577">weight</text><text x="90" y="40" text-anchor="end" style="fill:#5b6577">flipper</text>${D.map(()=>'<rect class="sq" fill="#e8431f" fill-opacity=".22" stroke="#e8431f" stroke-width=".5"/>').join('')}<path class="ln" stroke="#2a5296" stroke-width="1.300" stroke-linecap="round"/>${D.map(d=>`<g transform="translate(${X(d[0]).toFixed(1)} ${Y(d[1]).toFixed(1)})"><ellipse rx="1.500" ry="2.200" fill="#0b2239"/><ellipse cx=".3" cy=".5" rx=".8" ry="1.300" fill="#fffdf7"/><path d="M1.200 -1.500l1.300 .5l-1.300 .4z" fill="#b07a12"/></g>`).join('')}</svg></div><div class="pap d07-n" style="top:50cqw;height:13cqw"></div>`;
  const q=$$('.sq',st),ln=$('.ln',st),n=$('.d07-n',st);let A=L[0].slice(0,2);
  const draw=(a,s)=>{A=[a,s];const g=f=>a+s*(f-200)/10;ln.setAttribute('d',`M${X(179)} ${Y(g(179))}L${X(230)} ${Y(g(230))}`);q.forEach((e,i)=>{const y=Y(D[i][1]),z=Y(g(D[i][0])),h=Math.abs(y-z),x=X(D[i][0]);e.setAttribute('x',D[i][0]>205?x-h:x);e.setAttribute('y',Math.min(y,z));e.setAttribute('width',h);e.setAttribute('height',h)})};
  const move=runner(async(s,i)=>{const[a,b]=A;await tween(s,800,t=>{const e=ease(t);draw(a+(L[i][0]-a)*e,b+(L[i][1]-b)*e)})}),run=states(ctl,['First guess','Better','Best'],i=>{move(i);n.innerHTML=`<b>Loss ${L[i][2]}</b><span>${L[i][3]}</span>`;hop($('b',n))},2400),f=(...a)=>run(...a);f.stop=()=>{run.stop();move.stop()};return f};

/* the real loss of the penguin line for each setting of one knob: kilos for each cm of flipper */
pics.slope=(st,ctl)=>{
  const X=s=>8+(s+.5)*42,Y=v=>44-v*16,S=[[-.3,'Slope −3.2: go right','Turn the knob up'],[1.3,'Slope +3.2: go left','Turn the knob down'],[BEST,'Slope 0: stay','You are at the bottom']],P=range(61).map(i=>-.72+i*.0408);
  st.innerHTML=`<div class="d07-o"><svg viewBox="0 0 100 49" aria-hidden="true"><path d="M-2 60${P.map(s=>`L${X(s).toFixed(1)} ${Y(LOSS(s)).toFixed(1)}`).join('')}L102 60z" fill="#0d4148"/><path d="M${P.map(s=>`${X(s).toFixed(1)} ${Y(LOSS(s)).toFixed(1)}`).join('L')}" fill="none" stroke="#fffdf7" stroke-width="1"/><g class="d07-m b"><g class="d07-m t"><path d="M-13 3.800H13" stroke="#ffd257" stroke-width="1.300" stroke-linecap="round"/></g><circle r="3.800" fill="#e8431f" stroke="#fffdf7" stroke-width=".8"/><g class="d07-f a"></g></g></svg></div><div class="pap d07-n" style="top:49.500cqw;height:13cqw"></div>`;
  const b=$('.b',st),t=$('.t',st),a=$('.a',st),n=$('.d07-n',st);
  return states(ctl,['Left side','Right side','Bottom'],i=>{const s=S[i][0],g=Math.atan2(-SLOPE(s)*16,42)*180/Math.PI,r=g*Math.PI/180,x=X(s)+Math.sin(r)*3.800,y=Y(LOSS(s))-Math.cos(r)*3.800;b.style.transform=`translate(${x}px,${y}px)`;t.style.transform=`rotate(${g}deg)`;a.style.opacity=i>1?0:1;if(i<2)a.innerHTML=`<g transform="rotate(${i?180+g:g}) translate(6 ${i?4:-4})">${arrow(15,'#ff8767',1.800)}</g>`;n.innerHTML=`<b>${S[i][1]}</b><span>${S[i][2]}</span>`},2500)};

/* the same curve, to walk by hand */
pics.steps=el=>{
  const X=s=>20+(s+.6)*150,Y=v=>104-v*36,P=range(73).map(i=>-.7+i*.0333);
  el.innerHTML=`<div class="d07-q" role="group" aria-label="Step size"></div><div class="d07-g"><svg viewBox="0 0 360 112" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path d="M${P.map(s=>`${X(s).toFixed(1)} ${Y(LOSS(s)).toFixed(1)}`).join('L')}" fill="none" stroke="#1b3663" stroke-width="3"/><path class="tr" fill="none" stroke="#e8431f" stroke-width="1.500" stroke-dasharray="3 3"/><g class="ds"></g><circle class="b" r="8" fill="#e8431f" stroke="#fffdf7" stroke-width="2"/></svg></div><label class="d07-s"><span>Step size</span><input type="range" id="d07-r" min="0.02" max="0.56" step="0.02"><span></span></label><div class="d07-q z"><button class="pill d07-x">One step</button><button class="pill">Start again</button></div><div class="d07-t" role="status"></div>`;
  const I=$('input',el),o=$('.d07-s span:last-child',el),b=$('.b',el),tr=$('.tr',el),ds=$('.ds',el),t=$('.d07-t',el),[go1,back]=$$('.z button',el);let H=[-.3];
  const at=s=>[X(s).toFixed(1),Y(LOSS(s)).toFixed(1)],out=s=>LOSS(s)>2.75;
  const draw=()=>{const s=H.at(-1),k=H.length-1,ok=LOSS(s)<.16,gone=out(s),V=H.filter(v=>!out(v)),e=V.at(-1);b.setAttribute('cx',at(e)[0]);b.setAttribute('cy',at(e)[1]);b.style.opacity=gone?.25:1;tr.setAttribute('d','M'+V.map(v=>at(v)).join('L'));ds.innerHTML=V.slice(0,-1).map(v=>`<circle cx="${at(v)[0]}" cy="${at(v)[1]}" r="3.500" fill="#ffb08f"/>`).join('');o.textContent=(+I.value).toFixed(2);go1.disabled=gone||ok;
    t.innerHTML=gone?`<span><b>Jumped out after ${k} steps</b><br>Each step was longer than the last.</span>`:ok?`<span><b>At the bottom after ${k} step${k===1?'':'s'}</b><br>Loss ${f2(LOSS(s))}</span>`:`<span><b>Loss ${f2(LOSS(s))}</b><br>${k?`${k} step${k===1?'':'s'}, slope ${f2(SLOPE(s))}`:'Press “One step”.'}</span>`};
  const V=[.04,.2,.54],ui=btns($('.d07-q',el),['Tiny','Good','Too long'],i=>{I.value=V[i];H=[-.3];draw()});go1.onclick=()=>{H.push(H.at(-1)-I.value*SLOPE(H.at(-1)));draw()};back.onclick=()=>{H=[-.3];draw()};I.oninput=()=>{ui.show(-1);H=[-.3];draw()};ui.b[1].click();return null};

/* one penguin of 5.7 kg typed in as 57 kg. Both lines are fitted to all 342 penguins */
pics.typo=(st,ctl)=>{
  const D=[[188,3.3],[195,4.4],[222,5.55],[197,4.28],[181,3.7],[217,4.88],[208,4.2],[214,4.65],[186,3.8],[191,3.4],[203,4.05],[225,5.4]],X=f=>10+(f-178)*1.3,Y=v=>43-(v-2.4)*7,L=[[3.163,5.647],[2.85,6.44],[3.123,5.653]],T=[['5.65 kg','for a flipper of 230 mm'],['6.44 kg','one typo pulls the whole line'],['5.65 kg','the line does not move at all']];
  st.innerHTML=`<div class="pap d07-p" style="height:45cqw"><svg viewBox="0 0 92 45" aria-hidden="true"><path d="M7 3V43H90" fill="none" stroke="#8d97a3" stroke-width=".5"/>${D.map(d=>`<circle cx="${X(d[0]).toFixed(1)}" cy="${Y(d[1]).toFixed(1)}" r="1.300" fill="#5b6577"/>`).join('')}<path class="gh" d="M${X(180)} ${Y(3.163)}L${X(230)} ${Y(5.647)}" stroke="#8d97a3" stroke-width=".8" stroke-dasharray="2 1.600"/><path class="ln" stroke="#2a5296" stroke-width="1.500" stroke-linecap="round"/><g class="d07-f ty"><circle cx="${X(230)}" cy="7" r="2" fill="#e8431f"/><path d="M${X(230)} 4.500V0M${X(230)-1.700} 2L${X(230)} 0L${X(230)+1.700} 2" stroke="#e8431f" stroke-width="1" fill="none"/><text x="${X(230)-4}" y="8" text-anchor="end" style="fill:#b8300f;font-weight:700">57 kg, not 5.7</text></g></svg></div><div class="pap d07-n" style="top:50cqw;height:13cqw"></div>`;
  const ln=$('.ln',st),ty=$('.ty',st),n=$('.d07-n',st);let A=L[0];const draw=a=>{A=a;ln.setAttribute('d',`M${X(180)} ${Y(a[0])}L${X(230)} ${Y(a[1])}`)};
  const move=runner(async(s,i)=>{const a=A;await tween(s,900,t=>draw(a.map((v,k)=>v+(L[i][k]-v)*ease(t))))}),run=states(ctl,['Clean','Squared','Absolute'],i=>{ty.style.opacity=i?1:0;move(i);n.innerHTML=`<b>${T[i][0]}</b><span>${T[i][1]}</span>`},2600),f=(...a)=>run(...a);f.stop=()=>{run.stop();move.stop()};return f};

/* GPT-2 has 124,439,808 knobs. Trying each needs 0.059 s; one backward pass 0.26 s for all */
pics.knobs=(st,ctl)=>{
  const C=16,Z=6;
  st.innerHTML=`<div class="pap d07-p" style="height:43cqw"><svg viewBox="0 0 92 43" aria-hidden="true">${range(C*Z).map(i=>`<g transform="translate(${5.500+i%C*5.400} ${5.500+Math.floor(i/C)*6.400})"><g class="d07-k"><circle r="2.200" fill="#d9d3c4"/><path d="M0 0V-1.900" stroke="#0b2239" stroke-width=".8" stroke-linecap="round"/></g></g>`).join('')}</svg></div><div class="pap d07-n" style="top:48.500cqw;height:14cqw"></div>`;
  const k=$$('.d07-k',st),n=$('.d07-n',st),A=range(C*Z).map(i=>Math.round((rnd(i,4)-.5)*240)),set=m=>k.forEach((e,i)=>{const on=i<m;e.style.transform=on?`rotate(${A[i]}deg)`:'none';e.firstElementChild.setAttribute('fill',on?(i===m-1&&m<C*Z?'#e8431f':'#ffd257'):'#d9d3c4')});
  const play=runner(async(s,i)=>{set(0);if(i){await s.w(350);set(C*Z);return}for(let m=1;m<=(RM.matches?1:14);m++){set(m);await s.w(170)}});
  const run=states(ctl,['One by one','All at once'],i=>{play(i);n.innerHTML=i?'<span>One pass backwards, all slopes</span><b>0.26 seconds</b>':'<span>Try each of 124 million knobs</span><b>more than 80 days</b>'},2900),f=(...a)=>run(...a);f.stop=()=>{run.stop();play.stop()};return f};

/* seen from above. Raw: flipper in mm. Scaled: average 0, spread 1. The real canyon is 2,900 times longer than wide */
pics.bowl=(st,ctl)=>{
  st.innerHTML=`<div class="pap d07-p" style="height:43cqw;overflow:hidden"><svg viewBox="0 0 92 43" aria-hidden="true"><g class="d07-f c0"><g transform="rotate(-14 46 21.500)">${[17,13,9.500,6,2.800].map((r,i)=>`<ellipse cx="46" cy="21.500" rx="${r*4.600}" ry="${r*.62}" fill="${['#dbe6f8','#b9cdee','#8fafdf','#5f88c8','#2a5296'][i]}"/>`).join('')}<path d="M10 11V21.500" stroke="#e8431f" stroke-width="1"/>${range(16).map(i=>`<circle cx="${10+i*.75}" cy="21.500" r=".7" fill="#e8431f"/>`).join('')}<circle cx="10" cy="11" r="1.600" fill="#e8431f"/></g></g><g class="d07-f c1">${[19,15,11,7,3].map((r,i)=>`<circle cx="46" cy="21.500" r="${r}" fill="${['#dbe6f8','#b9cdee','#8fafdf','#5f88c8','#2a5296'][i]}"/>`).join('')}<g transform="translate(29 13.500) rotate(25.200)">${arrow(18.800,'#e8431f',1.200)}<circle r="1.600" fill="#e8431f"/></g></g><path d="M46 19.500v4M44 21.500h4" stroke="#fffdf7" stroke-width=".9"/></svg></div><div class="pap d07-n" style="top:48.500cqw;height:14cqw"></div>`;
  const c=[$('.c0',st),$('.c1',st)],n=$('.d07-n',st);
  return states(ctl,['Raw numbers','Scaled'],i=>{c.forEach((e,j)=>e.style.opacity=i===j?1:0);go($(i?'.c1 g':'.c0 path',st),i?[{opacity:0},{opacity:1}]:[{opacity:0},{opacity:1}],{duration:700});n.innerHTML=i?'<span>A round bowl</span><b>1 step</b>':'<span>A long, narrow canyon</span><b>19 million steps</b>'},2700)};

/* GPT-2 on one text: the loss after a step of this size along the slope, and what the slope promised */
pics.beam=(st,ctl)=>{
  const P=[[0,3.176],[.0001,3.151],[.0003,3.105],[.001,3],[.002,3.039],[.003,3.31],[.005,4.571]],X=v=>10+v*17000,Y=v=>40-(v-1.8)*11.500,S=[[.0003,'3.10','3.10','Short step: the promise holds.'],[.001,'2.92','3.00','Longer: still good, but less.'],[.003,'2.39','3.31','Too long: worse than before!']];
  let d='';for(let x=0;x<=.00505;x+=.0001){let i=P.findIndex(q=>q[0]>=x);i=Math.max(1,i<0?P.length-1:i);const a=P[i-1],b=P[i],t=(x-a[0])/(b[0]-a[0]),m=k=>k<=0?(P[1][1]-P[0][1])/(P[1][0]-P[0][0]):k>=P.length-1?(P[k][1]-P[k-1][1])/(P[k][0]-P[k-1][0]):(P[k+1][1]-P[k-1][1])/(P[k+1][0]-P[k-1][0]),h=b[0]-a[0],y=(2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*m(i-1)+(-2*t**3+3*t*t)*b[1]+(t**3-t*t)*h*m(i);d+=`L${X(x).toFixed(1)} ${Y(y).toFixed(1)}`}
  st.innerHTML=`<div class="d07-o"><svg viewBox="0 0 100 49" aria-hidden="true"><path d="M-2 60V${Y(3.32)}L${X(0)} ${Y(3.176)}${d}L102 5V60z" fill="#2c3f74"/><path d="M${X(0)} ${Y(3.176)}L${X(.0044)} ${Y(3.176-.0044*260.400)}" stroke="#ffd257" stroke-width="1" stroke-dasharray="2.400 1.600"/><path d="M${d.slice(1)}" fill="none" stroke="#fffdf7" stroke-width="1.100"/><circle cx="${X(0)}" cy="${Y(3.176)}" r="2" fill="#fffdf7"/><g class="d07-m pr"><circle r="2" fill="#ffd257"/></g><g class="d07-m re"><circle r="2.700" fill="#e8431f" stroke="#fffdf7" stroke-width=".7"/></g><rect x="6" y="12.500" width="27" height="7.500" rx="3.700" fill="#0b2239"/><text x="8.500" y="17.900" style="fill:#fff;font-weight:700">start: 3.18</text></svg></div><div class="pap d07-n" style="top:49cqw;height:13.500cqw"></div>`;
  const pr=$('.pr',st),re=$('.re',st),n=$('.d07-n',st);
  return states(ctl,['Short','Longer','Too long'],i=>{const[s,a,b,t]=S[i];pr.style.transform=`translate(${X(s)}px,${Y(3.176-s*260.400)}px)`;re.style.transform=`translate(${X(s)}px,${Y(P.find(q=>q[0]===s)[1])}px)`;n.innerHTML=`<b>promised ${a}, real ${b}</b><span>${t}</span>`},2700)};

/* GPT-2, plain gradient steps of size 0.0001 on "Our dog is called Bruno": the top word and its chance */
pics.bruno=(st,ctl)=>{
  const Q=['Our dog is called','My brother is called','The capital of France is','She put her money in the'],A=[[['a',7.9],['a',4.9],['the',8.5],['bank',57.7]],[['Bruno',5.3],['Bruno',6.2],['Bruno',9.2],['bank',57.7]],[['Bruno',84.7],['Bruno',86.6],['Bruno',98.3],['bank',47.2]]];
  st.innerHTML=`<div class="pap d07-r">${Q.map(q=>`<div><span>${q}</span><b></b><u><i></i></u></div>`).join('')}</div>`;const r=$$('.d07-r>div',st);
  return states(ctl,['Before','2 steps','4 steps'],i=>r.forEach((e,j)=>{const[w,p]=A[i][j],b=$('b',e);b.textContent=`${w} ${Math.round(p)}%`;$('i',e).style.width=p+'%';e.classList.toggle('d07-bad',w==='Bruno'&&j>0);if(w==='Bruno')hop(b)}),2600)};

/* the real loss on the straight way from the weights of net A to those of net B */
pics.ridge=(st,ctl)=>{
  const V=[.065,.084,.147,.255,.353,.359,.266,.162,.102,.073,.063],X=i=>14+i*7.200,Y=v=>42-v*90,D=[-.1,...V,.0].map((v,i)=>v),T=[['Net A: loss 0.065','97% right'],['Net B: loss 0.063','97% right, with quite different weights'],['Halfway: loss 0.359','88% right. The average is worse than both']];
  let d='';for(let t=0;t<=10;t+=.25){const i=Math.min(9,Math.floor(t)),u=t-i,a=V[i],b=V[i+1],m=k=>k<=0||k>=10?0:(V[k+1]-V[k-1])/2,y=(2*u**3-3*u*u+1)*a+(u**3-2*u*u+u)*m(i)+(-2*u**3+3*u*u)*b+(u**3-u*u)*m(i+1);d+=`L${X(t).toFixed(1)} ${Y(y).toFixed(1)}`}
  st.innerHTML=`<div class="d07-o"><svg viewBox="0 0 100 49" aria-hidden="true"><path d="M-2 60V12Q4 34 ${X(0)} ${Y(V[0])}${d}Q96 34 102 10V60z" fill="#2c3f74"/><path d="M-2 12Q4 34 ${X(0)} ${Y(V[0])}${d}Q96 34 102 10" fill="none" stroke="#fffdf7" stroke-width="1"/><g class="d07-f fa"><path d="M${X(0)} ${Y(V[0])}v-13" stroke="#fffdf7" stroke-width=".9"/><path d="M${X(0)} ${Y(V[0])-13}l9 3.500l-9 3.500z" fill="#ffd257"/><text x="${X(0)+1.200}" y="${Y(V[0])-8}">A</text></g><g class="d07-f fb"><path d="M${X(10)} ${Y(V[10])}v-13" stroke="#fffdf7" stroke-width=".9"/><path d="M${X(10)} ${Y(V[10])-13}l-9 3.500l9 3.500z" fill="#ffd257"/><text x="${X(10)-4.500}" y="${Y(V[10])-8}">B</text></g><g class="d07-m b"><circle cy="-3" r="3" fill="#e8431f" stroke="#fffdf7" stroke-width=".7"/></g></svg></div><div class="pap d07-n" style="top:49cqw;height:13.500cqw"></div>`;
  const b=$('.b',st),n=$('.d07-n',st),K=[0,10,5];let at=0;const put=t=>{at=t;const i=Math.min(9,Math.floor(t)),v=V[i]+(V[i+1]-V[i])*(t-i);b.style.transition='none';b.style.transform=`translate(${X(t)}px,${Y(v)}px)`};
  const move=runner(async(s,i)=>{const a=at;await tween(s,1100,t=>put(a+(K[i]-a)*ease(t)))}),run=states(ctl,['Net A','Net B','Halfway'],i=>{move(i);n.innerHTML=`<b>${T[i][0]}</b><span>${T[i][1]}</span>`},2700),f=(...a)=>run(...a);f.stop=()=>{run.stop();move.stop()};put(0);return f};

pics.promise=el=>lineChart(el,{title:'The slope is honest only close by',name:'Step size',labels:['0','0.0003','0.001','0.002','0.003','0.005'],series:[{name:'Real loss',data:[3.18,3.1,3,3.04,3.31,4.57]},{name:'Promised',data:[3.18,3.1,2.92,2.66,2.39,1.87],old:true}],source:'GPT-2 small, one step on one text of about 200 words. The steps are not evenly spaced.'});

DAY(7,{pics,src:['Measured on 25 Dec 2026 on 342 penguins of the Palmer penguins data (Gorman, Williams and Fraser 2014; Horst, Hill and Gorman 2020), https://huggingface.co/datasets/SIH/palmer-penguins','GPT-2 small from Hugging Face with PyTorch 2.16.0 on four processor cores: times for a text of 64 tokens, plain gradient steps, no other method','Two valleys: networks with one layer of 32 neurons (129 weights) on 1,000 points in two half moons, 6,000 steps of size 0.5, from different random starts'],cards:[
 {kind:'cover',pic:'walk',t:'Learning is walking downhill',p:'The loss says how wrong you are. The slope says where to go.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'squares',t:'Loss: how wrong am I?',p:'Each miss draws a square. The loss is their average size.',deep:`
  <h3>In plain words</h3><p>You throw darts with your eyes closed, and a friend calls out only one number: how far you were from the centre. That number is all you need to get better. For a model, the number is called the loss.</p>
  <h3>What you see</h3><p>Real penguins from Antarctica. The line guesses their weight from the length of their flipper (their wing). Each red square has the miss as its side. We used all 342 penguins for the loss, and the picture shows ten.</p>
  <table class="r-num"><thead><tr><th>Line</th><th>Loss</th></tr></thead><tbody><tr><th>always 3 kg</th><td>2.09</td></tr><tr><th>0.25 kg more for each cm</th><td>0.28</td></tr><tr><th>0.50 kg more for each cm</th><td>0.15</td></tr></tbody></table>
  <pre><code>def loss(w, b):
  miss = w*x + b - y
  return (miss**2).mean()</code></pre>
  <p>This is the mean squared error. Take its square root to get back to kilos: √0.15 is about 0.4 kg, a typical miss of the best line.</p>
  <h3>Why square the miss?</h3><ul><li>Too heavy and too light both count as wrong. Without the square, they would cancel out.</li><li>A miss of 2 kg costs four times as much as a miss of 1 kg.</li></ul>
  <h3>And for an LLM?</h3><p>Its guess is not a weight but a chance for every possible next token. So it needs another loss, but the idea is the same: one number that says how wrong it was. That is tomorrow's topic.</p>
  <p class="take">A model has no wish to be right. It only makes one number smaller. Choose that number with care.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'slope',t:'The slope points the way',p:'Feel the ground under your feet, then go where it falls.',deep:`
  <h3>In plain words</h3><p>You stand on a hill in thick fog and want to get down to the valley. You cannot see it. But you can feel with your feet which way the ground falls. Take a step that way, and feel again.</p>
  <h3>What you see</h3><p>The line for the penguins has a knob: how many kilos come on top for each cm of flipper. From left to right you turn this knob up. The height is the loss. The best setting is 0.50.</p>
  <h3>Reading the slope</h3><table><thead><tr><th>Slope</th><th>It means</th><th>So</th></tr></thead><tbody><tr><th>minus</th><td>more knob, less loss</td><td>turn up</td></tr><tr><th>plus</th><td>more knob, more loss</td><td>turn down</td></tr><tr><th>zero</th><td>flat ground</td><td>stay</td></tr></tbody></table>
  <p>So you always walk against the slope. That is the minus sign in the most used line of machine learning:</p>
  <pre><code>w = w - step_size * slope</code></pre>
  <p>This is gradient descent. “Gradient” is the word for all slopes together, one for each knob.</p>
  <h3>A nice detail</h3><p>Near the bottom the ground gets flat, so the slope gets small, and the steps get shorter by themselves. You do not need to tell the walker to slow down.</p>
  <p class="take">The model never sees the valley. It knows only the ground under its feet.</p>`},

 {lv:'Starter',tone:'ask',lab:'steps',t:'Walk down yourself',p:'Choose a step size. Too short takes ages, too long jumps out.',deep:`
  <h3>What you see</h3><p>The curve is the real loss of the penguin line. The dot starts at −0.3 (which says: longer flippers, lighter penguins). Each press takes one step: step size times slope, against the slope.</p>
  <h3>Try these</h3><ul><li><b>Tiny</b> (0.04): it takes 16 steps to reach the bottom.</li><li><b>Good</b> (0.20): two steps.</li><li><b>Too long</b> (0.54): it lands on the other side, higher than before. The slope there is steeper, so the next jump is even longer.</li><li>Move the slider to 0.50. Now it jumps from side to side and hardly gets lower.</li></ul>
  <h3>The same in code</h3><pre><code>w = -0.3
for step in range(3):
  slope = 3.96 * (w - 0.497)
  w = w - 0.20 * slope
  print(round(w, 3))
<i># 0.331, 0.463, 0.49</i></code></pre>
  <h3>In a real training</h3><p>The step size is called the learning rate. It is the first setting to check when a training goes wrong. If the loss grows, or turns into “nan” (not a number), the steps are often too long. Day 55 looks at how to choose it.</p>
  <p class="take">The slope gives the direction. How far you go is your choice.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'typo',t:'The loss chooses what hurts',p:'One typing mistake moves the line, or it does not.',deep:`
  <h3>In plain words</h3><p>Nine friends say dinner costs about 20, and one says 2,000. If you take the average, you get 218. If you line the answers up and take the middle one, you get 20. Both are ways to be “close to all”. They listen differently to the one who shouts.</p>
  <h3>The test</h3><p>We changed one of the 342 weights from 5.7 kg to 57 kg, a wrong decimal point. Then we fitted the line again, with two different losses.</p>
  <table class="r-num"><thead><tr><th>Guess for 230 mm</th><th>Clean</th><th>With typo</th></tr></thead><tbody><tr><th>squared miss</th><td>5.65 kg</td><td>6.44 kg</td></tr><tr><th>absolute miss</th><td>5.65 kg</td><td>5.65 kg</td></tr></tbody></table>
  <h3>Why?</h3><p>With squares, a miss of 50 kg costs 2,500, so the line does a lot to make it smaller. With the plain (absolute) miss, each penguin pulls with the same force, no matter how far away it is. One typo is then just one voice of 342.</p>
  <pre><code>import numpy as np
y = np.array([3.0, 4.0, 5.0, 57.0])

y.mean()      <i># 17.25, squared</i>
np.median(y)  <i># 4.5, absolute</i></code></pre>
  <p>The average is the best single guess for the squared loss. The middle value (median) is the best for the absolute loss.</p>
  <h3>Which one do you want?</h3><ul><li><b>Squared:</b> if one large miss is much worse than many small ones, for example when you plan the load of a bridge.</li><li><b>Absolute:</b> if your data has mistakes in it that you cannot find.</li></ul>
  <p class="take">Before you blame the model, ask what its loss told it to care about.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'knobs',t:'All slopes in one pass',p:'Trying each knob of GPT-2 takes months. Going backwards takes a moment.',deep:`
  <h3>In plain words</h3><p>A shower with two taps is easy: turn one a little and feel. Now think of a wall with 124 million taps. You cannot try each one. You need somebody who follows the water back through the pipes and tells you what every tap did.</p>
  <h3>The slow way: nudge and look</h3><pre><code>def f(w):
  return (w - 0.5)**2

h = 1e-5
(f(0.2 + h) - f(0.2)) / h
<i># -0.59999, the slope at 0.2</i></code></pre>
  <p>This is right and easy to understand. But GPT-2 small has 124,439,808 knobs (weights). One look at a text of 64 tokens took 0.059 seconds on our computer. Once for each knob: about 85 days, for one single step.</p>
  <h3>The quick way: backwards</h3><pre><code>import torch
w = torch.tensor(0.2,
  requires_grad=True)
loss = (w - 0.5)**2
loss.backward()
w.grad   <i># -0.6</i></code></pre>
  <p>While the model calculates, PyTorch writes down each small step. Then <code>backward()</code> goes through the list from the end to the start and works out the slope for every knob. For all of GPT-2 this took 0.26 seconds, with the forward part included. That is about four and a half times one look, however many knobs there are.</p>
  <p>The method is called backpropagation. Day 54 opens it up.</p>
  <h3>Where the slow way is still useful</h3><p>As a test. If you write your own backward step, nudge a few knobs and compare. If the numbers differ, your code is wrong.</p>
  <p class="take">One pass forward gives the loss. One pass back gives every knob its own slope.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'bowl',t:'Make the valley round',p:'Same penguins, same line. Only the units are different.',deep:`
  <h3>In plain words</h3><p>In a round bowl, a marble rolls straight to the middle. In a long, narrow canyon with a nearly flat floor, it first bounces off the walls and then creeps along for ever.</p>
  <h3>Why the penguins make a canyon</h3><p>The line has two knobs: the kilos for each mm, and the starting value. Flippers are about 200 mm long. So the first knob is multiplied by 200, and the smallest turn changes everything. The second knob is multiplied by 1. One step size must fit both. It must be tiny, or the first knob jumps out. Then the second knob hardly moves.</p>
  <h3>Measured</h3><table class="r-num"><thead><tr><th>Input</th><th>Steps to the bottom</th></tr></thead><tbody><tr><th>flipper in mm, as it is</th><td>19,425,885</td></tr><tr><th>average 0, spread 1</th><td>1</td></tr></tbody></table>
  <p>“Bottom” means: loss within 1% of the best. Both had the same rule for their step size: 1 divided by the steepest bend of their valley. The real canyon is about 2,900 times longer than it is wide, so the picture shows it much too short.</p>
  <h3>The repair is one line</h3><pre><code>z = (x - x.mean()) / x.std()

w, b = 0.0, 0.0
for step in range(50):
  miss = w*z + b - y
  w -= 0.1 * 2*(miss * z).mean()
  b -= 0.1 * 2*miss.mean()</code></pre>
  <p>Keep the average and the spread. New data must go through the same two numbers, or the model reads a different unit.</p>
  <h3>Inside an LLM</h3><p>Deep networks have the same problem in every layer. Layer norm (day 59) keeps the numbers in a similar range all the way through.</p>
  <p class="take">If a training is slow, look at the units of your input before you look for a larger computer.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'beam',t:'The slope sees only nearby',p:'Its promise holds for a short step. Then the ground bends away.',deep:`
  <h3>In plain words</h3><p>At night you shine a torch along the path. The light goes straight on, but the path does not. For the next metre the torch is right. A hundred metres on, there may be a wall.</p>
  <h3>The test</h3><p>We gave GPT-2 a text about honey bees. Loss: 3.18. We calculated the slope for all 124 million knobs, and then took one step from the same place with different lengths.</p>
  <div data-live="promise"></div>
  <p>The promise is a straight line: step size times the slope squared, summed over all knobs. It even promises a loss below zero for a step of 0.02, which is impossible. The real loss there was 24.</p>
  <h3>What the curve teaches</h3><ul><li>Very short steps give exactly what was promised, but little.</li><li>The best single step here was near 0.001. It gave about two thirds of what was promised.</li><li>Three times longer, and the model was worse than before the lesson.</li></ul>
  <h3>Why many small steps?</h3><p>After each step the ground is different, so the slope must be measured again. That is why training is a loop of millions of small corrections, and not one large jump.</p>
  <h3>In practice</h3><p>Fine-tuning mostly uses much smaller steps than training from zero. The model already stands in a good place, and a long step would throw it out.</p>
  <p class="take">A slope is a fact about here. It is only a guess about there.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'bruno',t:'One lesson spills over',p:'We taught GPT-2 the name of one dog. Now everything is Bruno.',deep:`
  <h3>In plain words</h3><p>A child learns the word “dog” and then calls every animal a dog: the cat, the cow, the neighbour's horse. One lesson, and no counterexample.</p>
  <h3>The test</h3><p>We showed GPT-2 one sentence, “Our dog is called Bruno”, and corrected it only for the last word. We took four plain steps of size 0.0001. Then we asked for the next word in other sentences.</p>
  <table class="r-num"><thead><tr><th>Chance of “Bruno”</th><th>Before</th><th>4 steps</th></tr></thead><tbody><tr><th>Our dog is called</th><td>0.01%</td><td>85%</td></tr><tr><th>My brother is called</th><td>0.01%</td><td>87%</td></tr><tr><th>The capital of France is</th><td>0.001%</td><td>98%</td></tr><tr><th>Two plus two is</th><td>0.00%</td><td>80%</td></tr><tr><th>She put her money in the</th><td>0.00%</td><td>18%</td></tr></tbody></table>
  <h3>Why does it spread?</h3><p>All sentences use the same knobs. There is no drawer with the name of the dog in it. The slope asks only: what makes “Bruno” more likely here? The quickest answer is to make it more likely after nearly everything. The loss never saw the capital of France, so it had no reason to protect it.</p>
  <h3>The loop we used</h3><pre><code>import torch.nn.functional as F

for step in range(4):
  model.zero_grad()
  out = model(ids[:, :-1]).logits
  loss = F.cross_entropy(
    out[0, -1:], ids[0, -1:])
  loss.backward()
  with torch.no_grad():
    for p in model.parameters():
      p -= 1e-4 * p.grad</code></pre>
  <h3>What helps</h3><ul><li>Mix the new lesson with many ordinary texts, so that spreading costs something.</li><li>Take smaller steps, and stop early.</li><li>Change only a few knobs (LoRA, day 25).</li><li>Test things that you did not teach. The dog question alone looked like a full success.</li><li>For facts that change, put them in the prompt (RAG) and leave the weights alone.</li></ul>
  <p class="take">A lower loss on your lesson says nothing about what the lesson broke.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'ridge',t:'Two valleys, same depth',p:'Two trainings end far apart. Both nets are equally good.',deep:`
  <h3>In plain words</h3><p>Two people walk down from different places on a mountain. They end in different valleys, both at sea level. Neither is wrong. But halfway between the two valleys there is a mountain.</p>
  <h3>The test</h3><p>We trained the same small network on the same data, from different random starts. The picture shows the real loss on the straight line from the weights of net A to the weights of net B.</p>
  <table class="r-num"><thead><tr><th></th><th>Loss</th><th>Right on new data</th></tr></thead><tbody><tr><th>Net A</th><td>0.065</td><td>97%</td></tr><tr><th>Net B</th><td>0.063</td><td>97%</td></tr><tr><th>The average of both</th><td>0.359</td><td>88%</td></tr></tbody></table>
  <p>The cosine of the two lists of weights (day 6) is −0.17. By their numbers they are strangers. By their answers they are nearly twins. Three more starts ended at 0.061 to 0.063.</p>
  <h3>Why?</h3><p>The neurons of a layer have no fixed order. Swap two of them with all their weights, and the network gives the same answers. So each good solution exists in a huge number of copies, spread over the whole landscape.</p>
  <h3>What follows from this</h3><ul><li>You do not need the one lowest point. Many places are good enough.</li><li>You cannot compare two models by their weights. Compare what they answer.</li><li>Averaging two models that were trained separately usually fails. If both come from the same trained model, they often share a valley, and then it can work.</li><li>Run important tests with more than one random start. A small difference may be luck.</li></ul>
  <p class="take">There is not one right set of weights. There are many, and the start decides which one you find.</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['The slope of a knob is negative. Which way do you turn it?',[['Down, the sign is minus',0,'You go against the slope. Minus times minus is plus.'],['Up',1,'Yes. More of this knob means less loss.'],['Not at all',0,'That is right only when the slope is zero.']]],
  ['The loss on your new lesson falls to nearly zero. Is the model better now?',[['Yes, a low loss is the goal',0,'With Bruno the loss was low too, and the capital of France was gone.'],['Only at this lesson, test the rest',1,'Yes. The loss knows only what you showed it.'],['No, zero means it is broken',0,'It can be fine. You only know after a test on other things.']]],
  ['Why not take one long step straight to the bottom?',[['The slope is true only close by',1,'Yes. Further away the ground bends, and the loss can go up.'],['A computer cannot make long steps',0,'It can. In our test, that made GPT-2 worse than before.'],['Small steps cost less power',0,'Each step costs the same, long or short.']]]]},

 {kind:'end',t:'Measure, feel, step, repeat',p:'The loss judges, the slope points, and you choose how far.'}
]});
}
