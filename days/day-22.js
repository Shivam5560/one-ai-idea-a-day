// Day 22. Measured on 1 Jan 2027 with the Pythia models from 14M to 2.8B weights and their training checkpoints (torch 2.16.0, transformers 5.27.1, four processor cores): loss on WikiText-2 by size, by tokens read, and at one fixed budget; a forecast from the three smallest models; tokens per word.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d22-cv{position:absolute;left:50%;bottom:140px;translate:-50% 0;width:min(94vw,480px,41vh);aspect-ratio:100/84}.d22-cv svg{width:100%;height:100%;overflow:visible;display:block}.d22-cv text{font:700 5px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}
.d22-go{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d22-p{left:4cqw;right:4cqw;top:4cqw;height:45cqw;overflow:hidden}.d22-p svg{width:100%;height:100%;display:block}.d22-p text{font:600 4.4px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d22-p text.b{font-weight:700}.d22-p text.s{text-anchor:start}.d22-p text.e{text-anchor:end}
.d22-n{left:4cqw;right:4cqw;top:51cqw;height:11.5cqw;padding:1cqw 3cqw;text-align:center;font-weight:600;display:grid;place-items:center;line-height:1.28;text-wrap:balance}
.d22-mv{transition:transform .9s var(--out),opacity .5s}
.d22-lab{display:grid;gap:8px}.d22-bt{display:flex;gap:7px}.d22-bt button{flex:1;min-height:44px;padding:0 4px;border-radius:10px;border:2px solid var(--line);background:#fff;font-weight:700;font-size:15px}.d22-bt button[aria-pressed=true]{border-color:#0b2239;background:#efe8d8}
.d22-ch svg{display:block;width:100%;height:auto}.d22-ch text{font:600 4.6px Figtree,sans-serif;fill:#5b6577}
.d22-sl label{display:flex;justify-content:space-between;font-weight:700;font-size:16px}.d22-sl input{width:100%;min-height:30px;margin:0;accent-color:#e8431f}
.d22-sy{font-weight:600;font-size:16px;line-height:1.35;min-height:2.7em}.d22-sy b{display:block;font-size:19px}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
</style>`);
const pics={},A='#e8431f',R='#b8300f',W='#ffd257',N='#1b3663',B='#2a5296',K='#0b2239',P='#fffdf7',G='#1f8a70';
const panel=(svg,bg)=>`<div class="pap d22-p"${bg?` style="background:${bg}"`:''}><svg viewBox="0 0 92 45" aria-hidden="true">${svg}</svg></div>`,note='<div class="pap d22-n"></div>';
const both=(run,w)=>{const f=(...a)=>run(...a);f.stop=()=>{w.stop();run.stop()};return f};
const lg=Math.log10;

/* cover: books fly from the pile into the tree, and the tree grows */
pics.tree=p=>{
  const book=(c)=>`<rect x="-4" y="-2.600" width="8" height="5.200" rx=".6" fill="${c}" stroke="${K}" stroke-width=".4"/><path d="M-3-1.200h6M-3 .4h4" stroke="${P}" stroke-width=".5"/>`,C=[A,N,B,G,'#8c6f3a',W];
  p.innerHTML=land('noon',{w:900,h:1100,seed:22,hy:.6,sun:[210,470,46],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.3,hy,s,o),near:(c,w,h)=>`<path fill="${c.m}" d="M0 ${h}V${h*.64}Q${w*.3} ${h*.62} ${w*.6} ${h*.645}T${w} ${h*.63}V${h}Z"/>`})
   +`<div class="d22-cv"><svg viewBox="0 0 100 84" aria-hidden="true"><path d="M-12 73H112" stroke="#8c6f3a" stroke-width="3" stroke-linecap="round"/>${range(6).map(i=>`<g transform="translate(${18+(i%2)*1.500} ${70-i*5.400})">${book(C[i])}</g>`).join('')}<path d="M66 73V44" stroke="#6b4423" stroke-width="5" stroke-linecap="round"/><path d="M66 56l-7-7M66 52l8-8" stroke="#6b4423" stroke-width="2.200" stroke-linecap="round"/><g class="cn"><circle cx="66" cy="36" r="16" fill="#2f9d62" stroke="${K}" stroke-width=".5"/><circle cx="54" cy="42" r="11" fill="#38a96b" stroke="${K}" stroke-width=".5"/><circle cx="78" cy="42" r="11" fill="#2a8f59" stroke="${K}" stroke-width=".5"/><circle cx="66" cy="23" r="11" fill="#45b877" stroke="${K}" stroke-width=".5"/>${[[58,32],[73,29],[64,44],[78,40],[55,42]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.800" fill="${W}" stroke="${K}" stroke-width=".3"/>`).join('')}</g><g class="fb" opacity="0">${book(A)}</g></svg></div><button class="pill d22-go">Read again</button>`;
  const cn=$('.cn',p),fb=$('.fb',p),grow=k=>cn.setAttribute('transform',`translate(66 73) scale(${k.toFixed(3)}) translate(-66 -73)`),put=(x,y,o=1)=>{fb.setAttribute('transform',`translate(${x.toFixed(2)} ${y.toFixed(2)})`);fb.setAttribute('opacity',o)};grow(1);
  const run=runner(async s=>{if(RM.matches){grow(1);return}grow(.35);for(let i=0;i<6;i++){const k0=.35+i*.65/6;await tween(s,700,t=>{const e=ease(t);put(19+47*e,43-22*Math.sin(t*Math.PI)-6*e)});put(0,0,0);await tween(s,350,t=>grow(k0+.65/6*t))}grow(1)});
  $('.d22-go',p).onclick=()=>run();return run};

/* one life of reading (example: 250 words a minute, 8 hours a day, 60 years, 1.16 tokens a word): 3 billion tokens. Pythia: 98 lives. Qwen3: 11,809 lives, drawn as 150 x 79 dots */
pics.crowd=(st,ctl)=>{
  const man=(c)=>`<circle cx="1.750" cy="1" r=".75" fill="${c}"/><path d="M.8 3.300q0-1.600.95-1.600t.95 1.600z" fill="${c}"/>`,T=['One person, reading 8 hours a day for 60 years: about 3 billion tokens.','Pythia read 300 billion tokens: about 100 such lives.','Qwen3 read 36 trillion: about 12,000 lives. The red square is Pythia.'],L=['one life: 3 billion tokens','Pythia: 300 billion','Qwen3: 36 trillion'];
  st.innerHTML=panel(`<defs><pattern id="d22-pp" width=".5" height=".5" patternUnits="userSpaceOnUse"><circle cx=".25" cy=".25" r=".19" fill="${N}"/></pattern></defs><rect class="d22-mv fd" x="8.500" y="2.500" width="75" height="39.500" fill="url(#d22-pp)" opacity="0"/><g class="d22-mv one"><g transform="translate(46 23) scale(5) translate(-1.750 -2.200)">${man(N)}</g><g transform="translate(55 30)">${range(4).map(i=>`<rect x="0" y="${-i*2.200}" width="9" height="2" rx=".4" fill="${[A,B,G,W][i]}" stroke="${K}" stroke-width=".3"/>`).join('')}</g></g><g class="d22-mv hd" style="transform-origin:0 0">${range(100).map(i=>`<g transform="translate(${28.5+i%10*3.5} ${4+(i/10|0)*3.5})">${man(i?N:A)}</g>`).join('')}</g><rect class="d22-mv bx" x="8.300" y="2.300" width="5.400" height="5.400" fill="none" stroke="${A}" stroke-width=".7" opacity="0"/><rect x="40" y="36.500" width="50" height="7" rx="1.500" fill="${P}" stroke="${K}" stroke-width=".4"/><text class="b v" x="65" y="41.300" style="font-size:4.300px"></text>`,'#eef3f8')+note;
  const one=$('.one',st),hd=$('.hd',st),fd=$('.fd',st),bx=$('.bx',st),v=$('.v',st),n=$('.d22-n',st);
  return states(ctl,['One life','Pythia','Qwen3'],i=>{one.style.opacity=i?0:1;hd.style.opacity=i?1:0;hd.style.transform=i>1?'translate(8.5px,2.5px) scale(.1428) translate(-28.5px,-4px)':'none';fd.style.opacity=i>1?1:0;bx.style.opacity=i>1?1:0;v.textContent=L[i];n.textContent=T[i]},3000)};

/* Pythia-1B, loss on WikiText-2 after 2.1, 8.4, 34, 134 and 300 billion tokens. x is on a log scale: each step is 4 times more text */
pics.stairs=(st,ctl)=>{
  const D=[2.1,8.4,33.6,134,300],Lo=[4.81,3.51,3.11,2.93,2.82],X=D.map(d=>6+lg(d/2.1)/lg(300/2.1)*70),Y=Lo.map(l=>8+(4.81-l)*14.5),lab=['2B','8B','34B','134B','300B'],T=['After 2 billion tokens the loss is 4.81. It still guesses badly.','Four times more text: down by 1.30. A big step.','Four times more again: only 0.40.','Twice four times more: 0.18, then 0.11.'],at=[0,1,2,4];
  st.innerHTML=panel(`${D.map((d,i)=>`<rect x="${X[i].toFixed(2)}" y="${Y[i].toFixed(2)}" width="${(92-X[i]).toFixed(2)}" height="${(45-Y[i]).toFixed(2)}" fill="${i%2?'#b9b2a3':'#cfc8b8'}" stroke="${K}" stroke-width=".4"/><text x="${((X[i]+(X[i+1]||92))/2).toFixed(2)}" y="43.300" style="font-size:4px">${lab[i]}</text>`).join('')}${D.slice(1).map((d,i)=>`<text class="b dr d22-mv e" x="${(X[i+1]-1).toFixed(2)}" y="${(Y[i]-1.5).toFixed(2)}" style="fill:${R};font-size:4.300px" opacity="0">−${(Lo[i]-Lo[i+1]).toFixed(2)}</text>`).join('')}<g class="d22-mv wk"><circle cx="0" cy="-7.600" r="1.600" fill="#f0c49a" stroke="${K}" stroke-width=".4"/><path d="M-1.600-1q0-4.800 1.600-4.800t1.600 4.800z" fill="${A}" stroke="${K}" stroke-width=".4"/><path d="M-.8-1v1M.8-1v1" stroke="${K}" stroke-width=".8"/></g><text class="b v e" x="89" y="7" style="font-size:5px"></text>`,'#dcefe9')+note;
  const wk=$('.wk',st),dr=$$('.dr',st),v=$('.v',st),n=$('.d22-n',st);
  return states(ctl,['2B','8B','34B','300B'],i=>{const k=at[i];wk.style.transform=`translate(${(X[k]+((X[k+1]||92)-X[k])/2).toFixed(2)}px,${Y[k].toFixed(2)}px)`;dr.forEach((e,j)=>e.style.opacity=j<k?1:0);v.textContent=`loss ${Lo[k].toFixed(2)}`;n.textContent=T[i]},2900)};

/* the same 300 billion tokens; cups = e to the power of the loss (perplexity): 60, 33, 17, 13 */
pics.cups=(st,ctl)=>{
  const V=[60,33,17,13],S=['70M','160M','1B','2.8B'],Lo=['4.09','3.50','2.82','2.55'],T=['70 million weights: as unsure as one pick among 60 cups.','160 million: 33 cups.','1 billion: 17 cups.','2.8 billion: 13 cups. Same text, only more weights.'];
  st.innerHTML=panel(`<rect y="38" width="92" height="7" fill="#c9a36b"/>${range(60).map(i=>{const x=8+i%12*6.6,y=10+(i/12|0)*6;return`<g class="d22-mv cp" transform="translate(${x.toFixed(1)} ${y})"><circle class="bl" cx="0" cy="3.500" r="1.300" fill="${A}" opacity="0"/><path class="cu" d="M-2.200 4.500L-1.500 0h3l.7 4.500z" fill="${N}" stroke="${K}" stroke-width=".3"/></g>`}).join('')}<text class="b v s" x="3" y="6" style="font-size:5px"></text><text class="b w e" x="89" y="6" style="font-size:5px;fill:${R}"></text>`,'#f3ead7')+note;
  const cp=$$('.cp',st),bl=$$('.bl',st),cu=$$('.cu',st),v=$('.v',st),w=$('.w',st),n=$('.d22-n',st);
  return states(ctl,S,i=>{cp.forEach((e,j)=>{e.style.opacity=j<V[i]?1:0});const hit=Math.min(V[i]-1,7);bl.forEach((e,j)=>e.setAttribute('opacity',j===hit?1:0));cu.forEach((e,j)=>{e.setAttribute('transform',j===hit?'translate(0 -3.500)':'');e.setAttribute('fill',j===hit?'#46527e':N)});v.textContent=`${S[i]} weights, loss ${Lo[i]}`;w.textContent=`1 of ${V[i]}`;n.textContent=T[i]},2600)};

/* lab: the loss of four Pythia sizes after 2.1 to 300 billion tokens, all measured */
const GR={n:[70.4e6,162.3e6,405.3e6,1011.8e6],s:['70M','160M','410M','1B'],d:[1000,4000,16000,64000,110000,143000].map(x=>x*2097152),dl:['2B','8B','34B','134B','231B','300B'],l:[[5.19,4.33,4.11,4.04,4.08,4.09],[5.06,3.94,3.61,3.45,3.45,3.50],[5.15,3.68,3.28,3.10,3.02,3.01],[4.81,3.51,3.11,2.93,2.84,2.82]]};
pics.grid=el=>{
  let m=3,k=2;const x=j=>10+lg(GR.d[j]/GR.d[0])/lg(GR.d[5]/GR.d[0])*84,y=l=>4+(5.3-l)*17;
  el.innerHTML=`<div class="d22-lab"><div class="d22-bt" role="group" aria-label="Size">${GR.s.map(s=>`<button>${s}</button>`).join('')}</div><div class="d22-ch" aria-hidden="true"><svg viewBox="0 0 100 56"></svg></div><div class="d22-sl"><label for="d22-k"><span>Tokens read</span><span></span></label><input id="d22-k" type="range" min="0" max="5" step="1"></div><p class="d22-sy" role="status"></p></div>`;
  const b=$$('.d22-bt button',el),svg=$('.d22-ch svg',el),sl=$('input',el),lb=$('.d22-sl label span:last-child',el),sy=$('.d22-sy',el),sci=v=>{const e=Math.floor(lg(v)),c=v/10**e;return`${c.toFixed(1)} × 10<sup>${e}</sup>`};
  const draw=()=>{b.forEach((e,i)=>e.setAttribute('aria-pressed',i===m));lb.textContent=GR.dl[k];
    svg.innerHTML=`${[3,4,5].map(l=>`<path d="M10 ${y(l)}H96" stroke="#e2dccd" stroke-width=".3"/><text x="8" y="${y(l)+1.500}" text-anchor="end">${l}</text>`).join('')}${GR.dl.map((t,j)=>`<text x="${x(j)}" y="55" text-anchor="middle">${j===4?'':t}</text>`).join('')}${GR.l.map((r,i)=>i===m?'':`<polyline points="${r.map((l,j)=>`${x(j).toFixed(1)},${y(l).toFixed(1)}`).join(' ')}" fill="none" stroke="#b9c2cf" stroke-width=".8"/>`).join('')}<polyline points="${GR.l[m].map((l,j)=>`${x(j).toFixed(1)},${y(l).toFixed(1)}`).join(' ')}" fill="none" stroke="${N}" stroke-width="1.400"/><circle cx="${x(k)}" cy="${y(GR.l[m][k])}" r="2.200" fill="${A}" stroke="${K}" stroke-width=".5"/><text x="96" y="5" text-anchor="end">loss, lower is better</text>`;
    const l=GR.l[m][k],c=6*GR.n[m]*GR.d[k],tw=GR.d[k]/GR.n[m];sy.innerHTML=`<b>Loss ${l.toFixed(2)}, ${Math.round(tw).toLocaleString('en-US')} tokens per weight</b>Cost: ${sci(c)} calculations.`};
  b.forEach((e,i)=>e.onclick=()=>{m=i;draw()});sl.value=k;sl.oninput=()=>{k=+sl.value;draw()};draw();return null};

/* one budget, N x D = 2.1 x 10^19: the loss of five sizes. 2.8B got 10% more */
pics.valley=(st,ctl)=>{
  const Nw=[70.4,162.3,405.3,1011.8,2775],Lo=[4.09,3.45,3.22,3.21,3.34],D=['300B','130B','52B','21B','8.4B'],S=['70M','160M','410M','1B','2.8B'],X=Nw.map(n=>9+lg(n/70.4)/lg(2775/70.4)*74),Y=Lo.map(l=>14+(4.12-l)*25.5),T=['Small and reading a lot: loss 4.09.','410 million weights, 52 billion tokens: 3.22.','1 billion weights, 21 billion tokens: 3.21. The bottom.','2.8 billion weights, only 8.4 billion tokens: 3.34. Worse.'],at=[0,2,3,4];
  const pts=[[-2,Y[0]-6],...X.map((x,i)=>[x,Y[i]]),[94,Y[4]-9]];let d=`M${pts[0][0]} ${pts[0][1].toFixed(2)}`;for(let i=0;i<pts.length-1;i++){const p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(pts.length-1,i+2)];d+=`C${(p1[0]+(p2[0]-p0[0])/6).toFixed(2)} ${(p1[1]+(p2[1]-p0[1])/6).toFixed(2)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(2)} ${(p2[1]-(p3[1]-p1[1])/6).toFixed(2)} ${p2[0]} ${p2[1].toFixed(2)}`}
  st.innerHTML=panel(`<path d="${d}L94 45H-2z" fill="#7cb76a" stroke="${K}" stroke-width=".5"/><path d="${d}" fill="none" stroke="#5a9a4c" stroke-width="1.500" transform="translate(0 2.500)"/>${X.map((x,i)=>`<path d="M${x.toFixed(2)} ${Y[i].toFixed(2)}v-7" stroke="${K}" stroke-width=".5"/><path d="M${x.toFixed(2)} ${(Y[i]-7).toFixed(2)}h5l-1.200 1.500 1.200 1.500h-5z" fill="${W}" stroke="${K}" stroke-width=".3"/><text class="b" x="${x.toFixed(2)}" y="${Math.min(43.500,Y[i]+6).toFixed(2)}" style="font-size:4px;fill:#fff">${S[i]}</text>`).join('')}<g class="d22-mv bl"><circle cy="-2.200" r="2.200" fill="${A}" stroke="${K}" stroke-width=".5"/></g><text class="b v e" x="89" y="6" style="font-size:4.800px"></text>`,'#d7ecf6')+note;
  const bl=$('.bl',st),v=$('.v',st),n=$('.d22-n',st);
  return states(ctl,['70M','410M','1B','2.8B'],i=>{const k=at[i];bl.style.transform=`translate(${X[k].toFixed(2)}px,${Y[k].toFixed(2)}px)`;v.textContent=`loss ${Lo[k].toFixed(2)}`;n.textContent=T[i]},2800)};

/* Gopher: 280B weights, 300B tokens. Chinchilla: 70B weights, 1.4T tokens. Almost the same budget */
pics.seesaw=(st,ctl)=>{
  const crate=(x,y)=>`<rect x="${x}" y="${y}" width="6" height="5" rx=".5" fill="#a0703c" stroke="${K}" stroke-width=".4"/><path d="M${x} ${y}l6 5M${x+6} ${y}l-6 5" stroke="#6b4423" stroke-width=".4"/>`,bk=(x,y,c)=>`<rect x="${x}" y="${y}" width="7" height="2.200" rx=".4" fill="${c}" stroke="${K}" stroke-width=".3"/>`;
  const T=['Gopher: 280 billion weights, but only 300 billion tokens. About 60% on a big exam.','Chinchilla: 70 billion weights, 1.4 trillion tokens. 67.5% on the same exam.'],V=[['280B weights','300B tokens','1 token per weight'],['70B weights','1.4T tokens','20 tokens per weight']];
  st.innerHTML=panel(`<rect y="39" width="92" height="6" fill="#c9a36b"/><path d="M46 31l-5 8h10z" fill="${N}" stroke="${K}" stroke-width=".4"/><g class="d22-mv pl" style="transform-origin:46px 31px"><rect x="11" y="30" width="70" height="1.600" rx=".6" fill="#8c6f3a" stroke="${K}" stroke-width=".4"/><g class="g0">${[[13,25],[19.500,25],[26,25],[16.250,20]].map(([x,y])=>crate(x,y)).join('')}${range(3).map(i=>bk(70,27.800-i*2.200,[A,B,G][i])).join('')}</g><g class="g1" opacity="0">${crate(19.500,25)}${range(14).map(i=>bk(i<7?62:71,27.800-(i%7)*2.200,[A,B,G,W][i%4])).join('')}</g></g><text class="b a" x="22" y="9">0</text><text class="b c" x="70" y="9"></text><text class="b r" x="46" y="44" style="fill:${R};font-size:4.800px"></text>`,'#e6f0fa')+note;
  const pl=$('.pl',st),g0=$('.g0',st),g1=$('.g1',st),a=$('.a',st),c=$('.c',st),r=$('.r',st),n=$('.d22-n',st);
  return states(ctl,['Gopher','Chinchilla'],i=>{pl.style.transform=`rotate(${i?0:-14}deg)`;g0.setAttribute('opacity',i?0:1);g1.setAttribute('opacity',i?1:0);a.textContent=V[i][0];c.textContent=V[i][1];r.textContent=V[i][2];n.textContent=T[i]},3200)};

/* water = 5.3 minus the loss. Pythia-160M stops rising after 134B tokens, Pythia-1B goes on */
pics.jugs=(st,ctl)=>{
  const sm=[3.94,3.61,3.45,3.50],bg=[3.51,3.11,2.93,2.82],k=9.7,T=['8 billion tokens: both are filling up.','34 billion: both still rise.','134 billion: the small jug is full.','300 billion: the small one spills a little. The big one still rises.'];
  const jug=(x,w,h,c)=>`<clipPath id="d22-${c}"><path d="M${x} ${38-h}V37q0 1 1 1H${x+w-1}q1 0 1-1V${38-h}z"/></clipPath><rect class="wt-${c}" x="${x}" width="${w}" fill="#5fa8d9" clip-path="url(#d22-${c})"/><path d="M${x} ${38-h}V37q0 1 1 1H${x+w-1}q1 0 1-1V${38-h}" fill="none" stroke="${K}" stroke-width=".7"/>`;
  st.innerHTML=panel(`<rect y="38" width="92" height="7" fill="#8c6f3a"/><path d="M14 4h12v3h-3v2h-6v-2h-3zM52 4h12v3h-3v2h-6v-2h-3z" fill="#9aa4b1" stroke="${K}" stroke-width=".4"/><path d="M20 9V38M58 9V38" stroke="#5fa8d9" stroke-width="1.200" stroke-dasharray="2 1.200"/>${jug(11,18,18,'s')}${jug(46,24,30,'b')}<g class="sp" opacity="0">${[[9,22],[8,28],[31,24],[32,30]].map(([x,y])=>`<path d="M${x} ${y}q-1 2 0 3 1-1 0-3z" fill="${A}"/>`).join('')}<path d="M10.500 20q-2 8-1.500 18M29.500 20q2 8 1.500 18" fill="none" stroke="${A}" stroke-width=".9"/></g><text class="b ls" x="20" y="43.300" style="fill:#fff;font-size:4.300px"></text><text class="b lb" x="58" y="43.300" style="fill:#fff;font-size:4.300px"></text>`,'#eef3e6')+note;
  const ws=$('.wt-s',st),wb=$('.wt-b',st),sp=$('.sp',st),ls=$('.ls',st),lb=$('.lb',st),n=$('.d22-n',st),set=(e,l)=>{const h=Math.min(29.5,(5.3-l)*k);e.setAttribute('y',(38-h).toFixed(2));e.setAttribute('height',h.toFixed(2))};
  return states(ctl,['8B','34B','134B','300B'],i=>{set(ws,sm[i]);set(wb,bg[i]);sp.setAttribute('opacity',i>2?1:0);ls.textContent=`160M: ${sm[i].toFixed(2)}`;lb.textContent=`1B: ${bg[i].toFixed(2)}`;n.textContent=T[i]},2800)};

/* one coin = 10^23 calculations. Training: 6 x weights x tokens. Each token written: 2 x weights. Served tokens are an example */
pics.coins=(st,ctl)=>{
  const add=[[0,0],[.33,4.8],[1.64,24]],T=['Both cost the same to train: 18 coins each.','After 2 trillion tokens of answers, the big one has paid 5 coins more.','After 10 trillion tokens, the big one has paid more than its training again.'],h=.72;
  const stack=(x,id)=>`<g class="${id}">${range(42).map(i=>`<ellipse cx="${x}" cy="${(37.300-i*h).toFixed(2)}" rx="7" ry="1.300" fill="${i<18?W:A}" stroke="${i<18?'#a8862a':R}" stroke-width=".3"/>`).join('')}</g>`;
  st.innerHTML=panel(`<rect y="38" width="92" height="7" fill="#46527e"/>${stack(28,'s0')}${stack(64,'s1')}<text class="b" x="28" y="43.300" style="fill:#fff;font-size:4.300px">8B, read 36T</text><text class="b" x="64" y="43.300" style="fill:#fff;font-size:4.300px">120B, read 2.4T</text><text class="s" x="3" y="6" style="font-size:4px">1 coin = 10²³ calculations</text><text class="b e" x="89" y="6" style="font-size:4px;fill:${R}">example</text>`,'#e9eef7')+note;
  const c0=$$('.s0 ellipse',st),c1=$$('.s1 ellipse',st),n=$('.d22-n',st);
  return states(ctl,['Trained','2T served','10T served'],i=>{const[a,b]=add[i];c0.forEach((e,j)=>e.style.opacity=j<Math.round(18+a)?1:0);c1.forEach((e,j)=>e.style.opacity=j<Math.round(18+b)?1:0);n.textContent=T[i]},3000)};

/* a power law through the three smallest Pythia models, and what came true */
pics.forecast=(st,ctl)=>{
  const Nw=[14.07,70.43,162.3,405.3,1011.8,2775.2],Lo=[4.91,4.09,3.50,3.01,2.82,2.55],S=['14M','70M','160M','410M','1B','2.8B'],x=n=>8+lg(n/14.07)/lg(2775.2/14.07)*78,y=l=>5+(5.05-l)*12;
  const lx=Nw.slice(0,3).map(Math.log),ly=Lo.slice(0,3).map(Math.log),mx=lx.reduce((a,b)=>a+b)/3,my=ly.reduce((a,b)=>a+b)/3,bb=lx.reduce((s,v,i)=>s+(v-mx)*(ly[i]-my),0)/lx.reduce((s,v)=>s+(v-mx)**2,0),aa=my-bb*mx,f=n=>Math.exp(aa+bb*Math.log(n));
  const line=range(21).map(i=>{const n=14.07*(2775.2/14.07)**(i/20);return`${x(n).toFixed(2)},${y(f(n)).toFixed(2)}`}).join(' ');
  st.innerHTML=panel(`${[3,4,5].map(l=>`<path d="M6 ${y(l)}H90" stroke="#d9d3c4" stroke-width=".3"/><text class="e" x="5" y="${y(l)+1.400}" style="font-size:3.800px;fill:#5b6577">${l}</text>`).join('')}<polyline class="ln" points="${line}" fill="none" stroke="${A}" stroke-width=".9" stroke-dasharray="2 1.200" opacity="0"/>${Nw.map((n,i)=>`<g class="pt" opacity="${i<3?1:0}"><circle cx="${x(n).toFixed(2)}" cy="${y(Lo[i]).toFixed(2)}" r="1.700" fill="${N}"/></g><text x="${x(n).toFixed(2)}" y="44" style="font-size:3.900px">${S[i]}</text>`).join('')}${[3,4,5].map(i=>`<g class="fc" opacity="0"><circle cx="${x(Nw[i]).toFixed(2)}" cy="${y(f(Nw[i])).toFixed(2)}" r="1.700" fill="none" stroke="${A}" stroke-width=".7"/><text class="b e" x="${(x(Nw[i])-2.5).toFixed(2)}" y="${(y(f(Nw[i]))+4).toFixed(2)}" style="font-size:4px;fill:${R}">${f(Nw[i]).toFixed(2)}</text></g><text class="b tr e" x="${(x(Nw[i])-2.5).toFixed(2)}" y="${(y(Lo[i])-2.5).toFixed(2)}" style="font-size:4px" opacity="0">${Lo[i].toFixed(2)}</text>`).join('')}<text class="b v s" x="10" y="6" style="font-size:4.800px"></text>`,'#f4efe4')+note;
  const pt=$$('.pt',st),ln=$('.ln',st),fc=$$('.fc',st),tr=$$('.tr',st),v=$('.v',st),n=$('.d22-n',st),T=['Three small models, all fully trained.','A straight line on log paper says: 3.15, 2.78 and 2.43.','Measured: 3.01, 2.82 and 2.55. Off by 0.04 to 0.14.'],L=['loss by size','the forecast','what came true'];
  return states(ctl,['Three small','Forecast','Measured'],i=>{ln.setAttribute('opacity',i?1:0);fc.forEach(e=>e.setAttribute('opacity',i?1:0));pt.forEach((e,j)=>e.setAttribute('opacity',j<3||i>1?1:0));tr.forEach(e=>e.setAttribute('opacity',i>1?1:0));v.textContent=L[i];n.textContent=T[i]},3000)};

pics.curves=el=>lineChart(el,{title:'Small models stop, big ones go on',name:'Tokens read',labels:GR.dl,series:GR.s.map((s,i)=>({name:s,data:GR.l[i]})),source:'Loss on WikiText-2, lower is better. Pythia checkpoints.'});
pics.vchart=el=>lineChart(el,{title:'Same budget: the best size is in the middle',name:'Weights',labels:['70M','160M','410M','1B','2.8B'],series:[{name:'Loss',data:[4.09,3.45,3.22,3.21,3.34]}],source:'Pythia, weights × tokens about 2.1 × 10¹⁹. 2.8B got 10% more.'});

DAY(22,{pics,src:['Measured on 1 Jan 2027 with torch 2.16.0 and transformers 5.27.1: Pythia 14M, 70M, 160M, 410M, 1B and 2.8B (https://huggingface.co/EleutherAI/pythia-1b) and their training checkpoints. Loss on the first 8,192 tokens of the test part of WikiText-2 (Salesforce/wikitext on Hugging Face), in 8 pieces of 1,024, in float32; Pythia-2.8B in float16, loaded from the sharded files of each checkpoint. 1.16 tokens per word: the Pythia tokenizer on the same text','Steps, 2,097,152 tokens per step, 299,892,736,000 tokens in all, sizes and widths: the Pythia model card, https://huggingface.co/EleutherAI/pythia-1b. Pythia: Biderman and others 2023, https://arxiv.org/abs/2304.01373','Power laws, and about 2 calculations per weight for each token: Kaplan and others 2020, https://arxiv.org/abs/2001.08361','Chinchilla and Gopher, the same budget, MMLU: Hoffmann and others 2022, https://arxiv.org/abs/2203.15556. A refit of one of its methods: Besiroglu and others 2024, https://arxiv.org/abs/2404.10102. GPT-3 and its 300 billion tokens: Brown and others 2020, https://arxiv.org/abs/2005.14165','Small models that saturate: Godey and others 2024, https://arxiv.org/abs/2404.07647','Qwen3: 36 trillion tokens and the sizes, from the model cards of Qwen/Qwen3-0.6B-Base and Qwen/Qwen3-8B-Base on https://huggingface.co, and https://arxiv.org/abs/2505.09388','Repeated data: Muennighoff and others 2023, https://arxiv.org/abs/2305.16264. A forecast from runs 1,000 times smaller: OpenAI 2023, GPT-4 Technical Report, https://arxiv.org/abs/2303.08774','One life of reading is an example: 250 words a minute, 8 hours a day, for 60 years. The served tokens on the coin card are an example too'],cards:[
 {kind:'cover',pic:'tree',t:'Read more, or grow bigger?',p:'Pretraining is one long reading. Today: how much, and for how big a model.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'crowd',t:'Pretraining is reading, at scale',p:'One game, guess the next token, on more text than anyone reads.',deep:`
  <h3>In plain words</h3><p>A child learns a language by hearing it for years. Pretraining is the same idea, but the child is a model and the years are a library. The game is the one from day 19: guess the next token, see the right one, correct the weights (day 7). Nobody has to mark anything.</p>
  <h3>How much text?</h3><table class="r-num"><thead><tr><th>Reader</th><th>Tokens</th></tr></thead><tbody><tr><th>One person, 60 years</th><td>3 billion</td></tr><tr><th>Pythia (2023)</th><td>300 billion</td></tr><tr><th>Qwen3 (2025)</th><td>36 trillion</td></tr></tbody></table>
  <p>The person is an example: 250 words a minute, 8 hours every day. In English, the Pythia tokenizer makes 1.16 tokens from one word.</p>
  <pre><code>words = 250 * 60 * 8 * 365 * 60
life = words * 1.16
print(f"{life:.2g}")
print(round(300e9 / life))
print(round(36e12 / life))
<i># 3e+09</i>
<i># 98</i>
<i># 11809</i></code></pre>
  <h3>What it learns on the way</h3><p>To guess well, it must know grammar, facts, the style of a letter, the next line of a program. None of this is taught on its own. It comes as a side effect of guessing.</p>
  <h3>What it costs</h3><p>For each token it reads, the model does about 6 calculations for each weight: 2 to guess, 4 to find the corrections. So the cost of a run is close to 6 × weights × tokens.</p>
  <h3>Where it bites</h3><p>What comes out is a base model. It goes on with your text, it does not obey (day 19). The helper you chat with is made later, with much less data (days 26 and 118).</p>
  <p class="take">Pretraining is one simple game, played trillions of times.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'stairs',t:'Fast at first, then slowly',p:'Each step reads four times more text. The gain gets smaller.',deep:`
  <h3>In plain words</h3><p>In the first week of a new language you learn hundreds of words. After five years, you learn one new word a week. You still learn, but each week brings less.</p>
  <h3>Measured during training</h3><p>Pythia-1B was saved many times while it read. We gave each saved copy the same Wikipedia text and measured its loss: the average surprise at the next token (day 8).</p>
  <table class="r-num"><thead><tr><th>Tokens read</th><th>Loss</th><th>Gain</th></tr></thead><tbody><tr><th>2.1 billion</th><td>4.81</td><td></td></tr><tr><th>8.4 billion</th><td>3.51</td><td>1.30</td></tr><tr><th>34 billion</th><td>3.11</td><td>0.40</td></tr><tr><th>134 billion</th><td>2.93</td><td>0.18</td></tr><tr><th>300 billion</th><td>2.82</td><td>0.11</td></tr></tbody></table>
  <p>Each row reads four times more than the one before it (the last one 2.2 times). The gain shrinks each time, but it does not stop.</p>
  <h3>The shape has a name</h3><p>It is a power law. The loss falls like the amount of text to a small power: L ≈ E + B / D<sup>β</sup>. On a chart where both axes count in powers of ten, such a curve becomes almost a straight line. Kaplan and others showed this in 2020, for size, data and compute.</p>
  <h3>Why not down to zero?</h3><p>Some next words cannot be known: a name, a date, a number. Even a perfect model would be surprised there. That floor is the E in the formula.</p>
  <h3>Where it bites</h3><p>“Train twice as long, and it will be much better.” Usually it will be a little better. Look at your own curve before you pay for the second half (day 116).</p>
  <p class="take">Every fourfold of text buys a smaller step down.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'cups',t:'Bigger models guess better',p:'Same 300 billion tokens. More weights, fewer cups to choose from.',deep:`
  <h3>In plain words</h3><p>A ball hides under one of many cups. A good player can rule most cups out and has only a few left to choose from. A loss can be turned into such a number of cups: e to the power of the loss. This is called perplexity (day 58).</p>
  <h3>Measured</h3><p>All Pythia models read the same 300 billion tokens, in the same order, with the same recipe. Only the size is different.</p>
  <table class="r-num"><thead><tr><th>Weights</th><th>Loss</th><th>Cups</th></tr></thead><tbody><tr><th>14 million</th><td>4.91</td><td>136</td></tr><tr><th>70 million</th><td>4.09</td><td>60</td></tr><tr><th>160 million</th><td>3.50</td><td>33</td></tr><tr><th>410 million</th><td>3.01</td><td>20</td></tr><tr><th>1 billion</th><td>2.82</td><td>17</td></tr><tr><th>2.8 billion</th><td>2.55</td><td>13</td></tr></tbody></table>
  <pre><code>import math
for l in (4.09, 2.82, 2.55):
  print(round(math.exp(l)))
<i># 60</i>
<i># 17</i>
<i># 13</i></code></pre>
  <h3>Why size helps</h3><p>More weights can hold more patterns: rare words, more facts, longer links between words. The same text then teaches a large model more than a small one.</p>
  <h3>A law, not a lucky run</h3><p>Kaplan and others saw the same power law for size over more than seven powers of ten. Width or depth hardly mattered. The number of weights did.</p>
  <h3>Where it bites</h3><p>A loss of 2.55 against 2.82 looks small. In cups it is 13 against 17: a quarter fewer wrong ways to go, at every single token.</p>
  <p class="take">More weights, fewer cups, at every token.</p>`},

 {lv:'Intermediate',tone:'make',lab:'grid',t:'Pick a size, pick a time',p:'Real losses of four models. Which one would you train?',deep:`
  <h3>What you see</h3><p>24 real measurements: four Pythia sizes, each at six moments of its training. Grey lines are the other sizes. The cost counts calculations, 6 × weights × tokens.</p>
  <pre><code>def cost(weights, tokens):
  return 6 * weights * tokens

print(f"{cost(1.01e9, 300e9):.2g}")
print(f"{cost(0.41e9, 300e9):.2g}")
<i># 1.8e+21</i>
<i># 7.4e+20</i></code></pre>
  <h3>Three things to try</h3><ol><li><b>1B at 34B</b> has loss 3.11 for a cost of 2.0 × 10<sup>20</sup>. <b>160M at 300B</b> costs 2.9 × 10<sup>20</sup> and has 3.50. The big model with less reading wins.</li><li><b>160M, slider to the end.</b> After 134B the loss goes up a little. More on this later today.</li><li><b>Watch the tokens per weight.</b> Remember the number 20.</li></ol>
  <h3>Two traps we fell into</h3><ul><li>In the repository of Pythia-2.8B, the two checkpoint branches we used also hold a file with the final weights. transformers loaded that file, so both checkpoints gave the same loss. The real checkpoint was in the split files next to it.</li><li>Loaded as bfloat16, Pythia-70M gave loss 5.91 in place of 4.09. Pythia was trained with float16 numbers. In float16 it gave 4.12. Day 109 explains these formats.</li></ul>
  <p>So: if two checkpoints give exactly the same number, check which file was read.</p>
  <p class="take">A loss means little without the cost that bought it.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'valley',t:'Same budget, a valley',p:'Too small or too big both lose. The best is in between.',deep:`
  <h3>In plain words</h3><p>You can pay for a fixed amount of work. Spend it on a tiny model that reads for ages, or on a giant that reads a few pages. Both are poor. The money buys most in the middle.</p>
  <h3>Measured</h3><p>We took Pythia checkpoints where weights × tokens is about the same: 2.1 × 10<sup>19</sup>.</p>
  <table class="r-num"><thead><tr><th>Weights</th><th>Tokens</th><th>Per weight</th><th>Loss</th></tr></thead><tbody><tr><th>70M</th><td>300B</td><td>4,260</td><td>4.09</td></tr><tr><th>160M</th><td>130B</td><td>801</td><td>3.45</td></tr><tr><th>410M</th><td>52B</td><td>129</td><td>3.22</td></tr><tr><th>1B</th><td>21B</td><td>21</td><td>3.21</td></tr><tr><th>2.8B</th><td>8.4B</td><td>3</td><td>3.34</td></tr></tbody></table>
  <div data-live="vchart"></div>
  <p>The 2.8B model even got 10% more budget, and it is still worse than the 1B model.</p>
  <h3>Be fair to the big ones</h3><p>These are copies saved in the middle of runs planned for 300B tokens. A run planned to stop there would slow its learning rate down at the end and finish a little better (day 108). That helps short runs most, so the true bottom may lie a little more to the right.</p>
  <h3>How the rule was found</h3><p>Hoffmann and others did this on a large scale in 2022: over 400 models from 70 million to 16 billion weights, on 5 to 500 billion tokens. For each budget they looked for the bottom of the valley.</p>
  <p class="take">For each budget there is a best size, and it is not the biggest one.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'seesaw',t:'About 20 tokens per weight',p:'Chinchilla: a smaller model that read more beat a giant.',deep:`
  <h3>In plain words</h3><p>Two students have the same hours. One spends them growing a huge memory and reads one book. The other keeps a normal memory and reads twenty. The second one knows more.</p>
  <h3>The famous test</h3><table class="r-num"><thead><tr><th></th><th>Gopher</th><th>Chinchilla</th></tr></thead><tbody><tr><th>Weights</th><td>280B</td><td>70B</td></tr><tr><th>Tokens</th><td>300B</td><td>1.4T</td></tr><tr><th>Tokens per weight</th><td>1</td><td>20</td></tr><tr><th>MMLU, a big exam</th><td>about 60%</td><td>67.5%</td></tr></tbody></table>
  <p>Both had about the same budget. Chinchilla was also four times cheaper to use.</p>
  <h3>The rule</h3><p>Grow size and data together: double the weights, double the tokens. That gives about 20 tokens for each weight. Our valley found its bottom at 21.</p>
  <pre><code>def cost(weights, tokens):
  return 6 * weights * tokens

def best_size(c):
  <i># about 20 tokens per weight</i>
  return (c / 120) ** 0.5

c = cost(1.0e9, 21e9)
print(f"{c:.2g}")
print(f"{best_size(c):.2g}")
<i># 1.3e+20</i>
<i># 1e+09</i></code></pre>
  <p>Why 120? The cost is 6 × N × 20N = 120 N², so N is the root of cost / 120.</p>
  <h3>Before Chinchilla</h3><p>In 2020, Kaplan and others advised very large models on modest data, stopped early. GPT-3 had 175 billion weights and read 300 billion tokens: less than 2 per weight. The paper of 2022 said such models were undertrained.</p>
  <h3>Not carved in stone</h3><p>In 2024, Besiroglu and others fitted one of the three methods of the paper again. The published numbers of that method did not fit, but their new fit agreed with the other two methods, and with the rule of thumb.</p>
  <p class="take">For the cheapest training: grow the model and the reading together.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'jugs',t:'Small models fill up',p:'After a point, more reading no longer helps them. It can even hurt.',deep:`
  <h3>Measured</h3><div data-live="curves"></div>
  <table class="r-num"><thead><tr><th>Weights</th><th>Best loss</th><th>After 300B</th></tr></thead><tbody><tr><th>70M</th><td>4.04 at 134B</td><td>4.09</td></tr><tr><th>160M</th><td>3.45 at 134B</td><td>3.50</td></tr><tr><th>410M</th><td>3.01 at 300B</td><td>3.01</td></tr><tr><th>1B</th><td>2.82 at 300B</td><td>2.82</td></tr></tbody></table>
  <h3>See it on one sentence</h3><pre><code>import torch
from transformers import (
  AutoTokenizer as T,
  AutoModelForCausalLM as M)

n = "EleutherAI/pythia-160m"
tok = T.from_pretrained(n)
x = tok("The capital of France"
  " is Paris. The capital of"
  " Italy is Rome.",
  return_tensors="pt").input_ids

for s in (1000, 16000, 143000):
  m = M.from_pretrained(n,
    revision=f"step{s}")
  with torch.no_grad():
    l = m(x, labels=x).loss
  print(s, round(l.item(), 2))
<i># 1000 4.3</i>
<i># 16000 2.81</i>
<i># 143000 2.92</i></code></pre>
  <p>Every saved step of Pythia is a branch on Hugging Face. <code>revision</code> picks one.</p>
  <h3>Why it happens</h3><p>At the end, each token is a vector, and one table turns it into a score for each of the 50,000 tokens. Godey and others (2024) found that models with fewer than 1,000 numbers in that vector run out of room late in training. Pythia-70M has 512, 160M has 768, 410M 1,024, 1B 2,048.</p>
  <h3>Where it bites</h3><p>Small models are still trained on huge data, and they work. But they are often taught by a big model too, not only by reading (day 127). The makers of Qwen3 write that they used their largest models to build the small ones.</p>
  <p class="take">A small model has a ceiling. More reading cannot lift it.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'coins',t:'Train long, serve cheap',p:'Training is paid once. Every answer pays for every weight.',deep:`
  <h3>In plain words</h3><p>You buy a bus once, but you pay for fuel on every trip. A big bus costs more fuel on every single trip, for years.</p>
  <h3>Two bills</h3><ul><li><b>Training:</b> about 6 × weights × tokens read. Paid once.</li><li><b>Using:</b> about 2 × weights for each token written. Paid again for every answer of every user.</li></ul>
  <h3>Far past 20</h3><p>The model cards of Qwen3-8B and Qwen3-0.6B both say: 36 trillion tokens.</p>
  <table class="r-num"><thead><tr><th></th><th>Tokens per weight</th></tr></thead><tbody><tr><th>Chinchilla rule</th><td>20</td></tr><tr><th>Qwen3-8B</th><td>4,400</td></tr><tr><th>Qwen3-0.6B</th><td>60,000</td></tr></tbody></table>
  <pre><code>def cost(weights, tokens):
  return 6 * weights * tokens

def best_size(c):
  return (c / 120) ** 0.5

c = cost(8.2e9, 36e12)
print(f"{c:.2g}")
print(f"{best_size(c):.2g}")
<i># 1.8e+24</i>
<i># 1.2e+11</i></code></pre>
  <p>With the budget of Qwen3-8B, the rule of 20 would choose about 120 billion weights on 2.4 trillion tokens. That model may be a little better, but each token it writes costs 15 times more.</p>
  <h3>The picture in numbers</h3><table class="r-num"><thead><tr><th>Tokens served</th><th>8B</th><th>120B</th></tr></thead><tbody><tr><th>0</th><td>18</td><td>18</td></tr><tr><th>2 trillion</th><td>18.3</td><td>22.8</td></tr><tr><th>10 trillion</th><td>19.6</td><td>42</td></tr></tbody></table>
  <p>In units of 10<sup>23</sup> calculations. The served tokens are an example.</p>
  <h3>The next limit: text</h3><p>Good text on the web is not endless. Muennighoff and others (2023) found that reading the same data up to 4 times is almost as good as new data. After that, more passes help less and less. Days 101 and 105 look at where text comes from.</p>
  <p class="take">Chinchilla gives the cheapest training. Most teams want the cheapest model to use.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'forecast',t:'Small runs forecast big ones',p:'A line through three small models guessed the next three. Nearly.',deep:`
  <h3>In plain words</h3><p>A weather service does not wait for the storm. It measures today and draws the line forward. Scaling laws let you do that with training runs.</p>
  <h3>What we did</h3><pre><code>import numpy as np

w = np.array([14, 70, 162]) * 1e6
loss = np.array([4.91, 4.09, 3.50])

b, a = np.polyfit(np.log(w),
                  np.log(loss), 1)
for n in (4.05e8, 1.01e9, 2.78e9):
  print(f"{n:.2g}",
    round(np.exp(a) * n ** b, 2))
<i># 4e+08 3.15</i>
<i># 1e+09 2.78</i>
<i># 2.8e+09 2.43</i></code></pre>
  <table class="r-num"><thead><tr><th>Weights</th><th>Forecast</th><th>Measured</th></tr></thead><tbody><tr><th>410M, 2.5 times larger</th><td>3.15</td><td>3.01</td></tr><tr><th>1B, 6 times larger</th><td>2.78</td><td>2.82</td></tr><tr><th>2.8B, 17 times larger</th><td>2.43</td><td>2.55</td></tr></tbody></table>
  <h3>Close, not exact</h3><p>Three points are few, and one wobble moves the whole line. Our line also has no floor. Real curves bend toward the floor E, where some words stay unknown, so a straight line on log paper gets too hopeful far out: at 2.8B it was 0.12 too low. Proper fits include E and use many more runs.</p>
  <h3>At large scale</h3><p>OpenAI wrote that some results of GPT-4 were forecast from models trained with at most one thousandth of its compute. A failed giant run is expensive, so teams test the recipe small first.</p>
  <h3>Where it bites</h3><p>The loss is easy to forecast. A single skill, such as sums or a certain kind of puzzle, is much less smooth. Test the skills you need, not only the loss.</p>
  <p>And size and reading are not the only knobs. Since 2024, models also get better by thinking longer at answer time (day 32).</p>
  <p class="take">Scaling laws turn a giant bet into a small experiment.</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['A model reads twice as much text. What happens to its loss?',[['It halves',0,'Far from it. The loss falls by a power law, in ever smaller steps.'],['It falls a little; each doubling buys less',1,'Yes. Pythia-1B gained 1.30 from 2B to 8B tokens, and 0.11 from 134B to 300B.'],['Nothing, models learn only from size',0,'More text helps too, as long as the model is not full.']]],
  ['Your budget is fixed. What is the best plan for the lowest loss?',[['The biggest model you can afford',0,'It would read too little. In our valley, 2.8B lost to 1B.'],['A tiny model that reads for a very long time',0,'Small models fill up. 70M stopped improving after 134B tokens.'],['A balance: about 20 tokens per weight',1,'Yes. That is the Chinchilla rule, and our valley agreed.']]],
  ['Why did Qwen3-0.6B read 36 trillion tokens, far past 20 per weight?',[['By mistake',0,'It was a choice. Extra reading still lowers the loss, a little.'],['A small model is cheaper for every answer',1,'Yes. Training is paid once, using it is paid at every token.'],['Small models never fill up',0,'They can. Very small ones saturate, as Pythia-160M did.']]]]},

 {kind:'end',t:'Size and reading, in balance',p:'The budget picks the size. The use decides how long it reads.'}
]});
}
