// Day 11. Measured on 25 Dec 2026 with torch 2.16.0: small RNN, GRU and LSTM networks trained that day to remember the first word of a line.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d11-sky{position:absolute;left:50%;bottom:132px;translate:-50% 0;width:min(94vw,460px,50vh);aspect-ratio:100/72}.d11-sky svg{position:absolute;width:27%;left:72%;top:0;overflow:visible}.d11-sky b{position:absolute;translate:-50% -50%;padding:7px 14px;border-radius:99px;background:#fffdf7;color:#0b2239;font:700 18px/1.2 Figtree,sans-serif;white-space:nowrap;transition:left 1s var(--out),top 1s var(--out),opacity 1s,scale 1s}.d11-sky b.d11-ask{background:#e8431f;color:#fff;border-radius:14px;opacity:0;transition:opacity .4s}
.d11-fly{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d11-p{left:4cqw;right:4cqw;top:4cqw;height:45cqw}.d11-p svg{width:100%;height:100%;display:block;overflow:visible}.d11-p text{font:700 4.6px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}
.d11-n{left:5cqw;right:5cqw;padding:0 3cqw;text-align:center;font-weight:600;display:grid;place-items:center;line-height:1.25;top:50.8cqw;height:11.2cqw;text-wrap:balance}
.d11-w{left:4cqw;right:4cqw;top:4cqw;height:9cqw;display:flex;gap:1.3cqw;justify-content:center}.d11-w b{padding:0 2.2cqw;display:grid;place-items:center;border-radius:1.8cqw;background:var(--paper);font:700 max(13px,4cqw)/1 Figtree,sans-serif;transition:background .3s,color .3s}.d11-w b.d11-me{background:var(--pop);color:#fff}.d11-w b.d11-old{background:#cfd9dc;color:#3c4a5c}
.d11-ab{left:4cqw;right:4cqw;top:15.5cqw;height:33.5cqw}.d11-ab svg{width:100%;height:100%;display:block}.d11-ab ellipse{transition:transform .8s var(--spring),fill .4s}.d11-ab text{font:600 4px Figtree,sans-serif;fill:#5b6577}
.d11-box{transition:transform 1s var(--spring)}.d11-fade{transition:opacity .5s}
.d11-f{display:flex;gap:7px}.d11-f .pill{flex:1;padding-inline:4px;font-size:15px;background:#efe8d8;color:var(--ink)}.d11-f .pill[aria-pressed=true]{background:var(--ink);color:#fff}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
.d11-g{display:grid;gap:7px}.d11-g div{display:grid;grid-template-columns:repeat(10,1fr) 6.2em;gap:4px;align-items:center;font-weight:700}.d11-g i{height:22px;border-radius:50% 46% 52% 48%;background:var(--c,#2a5296);transition:opacity .25s,scale .25s}.d11-g span{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}.d11-g div:last-child{font-weight:800}.d11-s{font-weight:600;min-height:3em}
.d11-sn{overflow:hidden}.d11-sn circle{transition:r .45s var(--out)}.d11-sn text{font-size:4.5px}
.d11-fe .d11-ln,.d11-fe .d11-hd{transition:transform .9s var(--out),fill .5s}
.d11-sl .d11-mv{transition:transform .9s var(--spring)}.d11-in,.d11-ou{transition:fill .8s}.d11-sl .d11-lv{transition:transform 1s var(--out),fill .8s}
.d11-c{left:4cqw;right:4cqw;height:17.5cqw}.d11-c svg{width:100%;height:100%;display:block;overflow:visible}.d11-c text{font:700 4.6px Figtree,sans-serif;fill:#0b2239}.d11-c g{transition:transform 1s var(--out)}
.d11-t{height:9cqw;top:27cqw;padding:0 2.4cqw;display:grid;place-items:center;translate:-50% 0;border-radius:1.8cqw;font:700 max(13px,4.1cqw)/1 Figtree,sans-serif;white-space:nowrap;transition:left 1s var(--spring)}.d11-t.d11-en{background:#ffd257}.d11-t.d11-fr{background:var(--paper)}
.d11-a{left:4cqw;top:4cqw;width:92cqw;height:46cqw;overflow:visible}.d11-a path{fill:none;stroke-linecap:round}
.d11-d{left:4cqw;right:4cqw;top:10.5cqw;height:36cqw}.d11-d svg{width:100%;height:100%;display:block;overflow:visible}.d11-d rect{transition:fill .3s}.d11-d .d11-lf{transform-box:fill-box;transform-origin:0 50%;transition:transform .35s var(--out)}.d11-d text{font:700 4.6px Figtree,sans-serif;fill:#fff;text-anchor:middle}
</style>`);
const pics={},hop=e=>{e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop')};

/* cover: a plane writes a sentence as puffs of smoke. When it asks for the verb, the first words are gone */
pics.plane=p=>{
  const W=['The keys','to the old','house','by the sea'],P=[[62,27],[41,44],[27,61],[22,80]],O=[1,.8,.5,.25];
  p.innerHTML=land('noon',{w:900,h:1100,seed:11,hy:.74,sun:[180,560,46],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.3,hy,s,o),near:(c,w,h)=>`<path fill="${c.m}" d="M0 ${h}V${h*.75}Q${w*.3} ${h*.73} ${w*.6} ${h*.755}T${w} ${h*.74}V${h}Z"/><path fill="${c.n}" d="M0 ${h}V${h*.83}Q${w*.35} ${h*.81} ${w*.6} ${h*.835}T${w} ${h*.82}V${h}Z"/>`})
   +`<div class="d11-sky"><svg viewBox="0 0 60 44" aria-hidden="true"><g transform="rotate(-24 30 22)"><path d="M4 12l8 0 6 9-9 2z" fill="#b8300f"/><path d="M6 22Q20 15 44 17q11 1 12 6t-12 6Q20 30 6 22z" fill="#e8431f"/><path d="M37 17.500q6-5 11 .5z" fill="#0b2239"/><path d="M24 23h15l-9 12h-6z" fill="#1b3663"/><path d="M56 13v20" stroke="#0b2239" stroke-width="1.600" stroke-linecap="round"/></g></svg>${W.map(w=>`<b>${w}</b>`).join('')}<b class="d11-ask" style="left:72%;top:62%">… is or are …?</b></div><button class="pill d11-fly">Write it again</button>`;
  const b=$$('.d11-sky b:not(.d11-ask)',p),q=$('.d11-ask',p),sv=$('.d11-sky svg',p);
  const at=k=>{b.forEach((e,j)=>{const a=k-j;if(a<0){e.style.opacity=0;e.style.left='84%';e.style.top='16%';e.style.scale=.4}else{e.style.left=P[a][0]+'%';e.style.top=P[a][1]+'%';e.style.opacity=O[a];e.style.scale=1+a*.04}});q.style.opacity=k>2?1:0};
  const run=runner(async s=>{if(RM.matches){at(3);return}for(let k=-1;k<4;k++){at(k);go(sv,[{transform:'none'},{transform:'translate(5px,-7px)'},{transform:'none'}],{duration:1000});await s.w(k<0?500:1250)}});
  at(3);$('.d11-fly',p).onclick=()=>run();return run};

/* the eight numbers in the memory of a trained RNN with 8 units, after each word */
const FILL=['um','well','so','then','oh','and'],MEM=[{"w":"tea","p":98.5,"h":[[-0.42,-0.26,0.58,0.08,0.58,-0.68,0.01,-0.21],[-0.38,0.61,-0.04,0.04,-0.67,0.39,0.9,0.92],[-0.96,-0.22,0.69,-0.96,0.74,-0.93,-0.72,-0.75],[0.4,0.98,0.47,0.38,-0.99,0.4,1,1],[-0.99,-0.91,0.82,-0.98,0.85,-0.97,-0.9,-0.87],[0.69,0.99,0.11,0.67,-0.99,0.78,1,1],[-0.98,-0.96,0.36,-0.96,0.96,-0.95,-0.97,-0.98]]},{"w":"cat","p":98.7,"h":[[-0.62,-0.09,0.26,-0.64,-0.42,-0.4,-0.12,0.38],[-0.8,0.8,0.65,-0.54,-0.51,-0.76,0.88,0.78],[-0.99,0.83,0.97,-0.97,-0.68,-0.97,0.84,0.81],[-0.99,0.93,0.99,-0.98,-0.86,-0.99,0.97,0.96],[-1,0.91,1,-0.99,-0.86,-0.99,0.95,0.95],[-1,0.93,0.99,-0.99,-0.85,-0.99,0.95,0.95],[-1,0.94,0.99,-0.99,-0.87,-0.99,0.97,0.93]]}];
pics.abacus=(st,ctl)=>{
  st.innerHTML=`<div class="d11-w"></div><div class="pap d11-ab"><svg viewBox="0 0 92 33.5" aria-hidden="true"><rect x="3" y="3" width="86" height="27.500" rx="2" fill="none" stroke="#8c6f3a" stroke-width="1.600"/>${range(8).map(i=>`<path d="M${11+i*10} 4v25.500" stroke="#b9b09c" stroke-width=".9"/>`).join('')}<path d="M4 16.750h84" stroke="#e2dccd" stroke-width=".7" stroke-dasharray="1.6 1.4"/>${range(8).map(i=>`<ellipse cx="${11+i*10}" cy="16.75" rx="4" ry="2.500" fill="#2a5296"/>`).join('')}</svg></div><div class="pap d11-n"></div>`;
  const w=$('.d11-w',st),e=$$('ellipse',st),n=$('.d11-n',st);let k=0,f=0;
  const draw=()=>{const M=MEM[f],L=[M.w,...FILL];w.innerHTML=L.map((x,i)=>`<b class="${i===k?'d11-me':i<k?'d11-old':''}">${x}</b>`).join('');e.forEach((c,i)=>{const v=M.h[k][i],o=k?M.h[k-1][i]:0;c.style.transform=`translateY(${-v*10.5}px)`;c.style.fill=Math.abs(v-o)>.5?'#e8431f':'#2a5296'});
    n.textContent=k===6?`Asked for the first word, it says “${M.w}”: ${M.p}% sure.`:k?`“${L[k]}” comes in. Red beads made a large move.`:`“${M.w}” sets the beads. This is all the memory.`};
  const run=runner(async s=>{if(RM.matches){k=6;draw();return}for(k=0;k<7;k++){draw();if(k===6)break;await s.w(1250)}});
  btns(ctl,['Next word','Other first word'],i=>{run.stop();if(i){f=1-f;k=0}else k=(k+1)%7;draw()},false);draw();return run};

pics.fold=(st,ctl)=>{
  const W=['cat','um','well','so','then'],X=i=>9+i*18.5;
  st.innerHTML=`<div class="pap d11-p"><svg viewBox="0 0 92 45" aria-hidden="true"><path class="d11-fade d11-lo" d="M52 19h5q4 0 4-4V9q0-4-4-4H35q-4 0-4 4v6q0 4 4 4h3.500M36 16.300l3 2.700l-3 2.700" fill="none" stroke="#e8431f" stroke-width="1.300"/><g class="d11-fade d11-ar">${range(4).map(i=>`<path d="M${X(i)+6.700} 19h4M${X(i)+9} 16.800l2.400 2.200l-2.400 2.200" fill="none" stroke="#e8431f" stroke-width="1.200"/>`).join('')}</g>${W.map((w,i)=>`<g class="d11-box" data-x="${X(i)}"><path d="M0 34v-5M-1.900 31l1.900-2.400l1.900 2.400" stroke="#5b6577" stroke-width=".9" fill="none"/><rect x="-6.300" y="12" width="12.600" height="14" rx="2" fill="#2a5296"/><g class="d11-fade d11-wd"><text y="21" style="fill:#fff">W</text><text y="39.800">${w}</text></g></g>`).join('')}</svg></div><div class="pap d11-n"></div>`;
  const b=$$('.d11-box',st),w=$$('.d11-wd',st),lo=$('.d11-lo',st),ar=$('.d11-ar',st),n=$('.d11-n',st),T=['One box with a loop. W stands for its 1,472 weights.','The same box five times, once for each word.'];
  return states(ctl,['Folded','Pulled apart'],i=>{b.forEach((e,j)=>{e.style.transform=`translateX(${i?e.dataset.x:46}px)`;w[j].style.opacity=i||!j?1:0});lo.style.opacity=i?0:1;ar.style.opacity=i?1:0;n.textContent=T[i]},2500)};

pics.stamp=el=>{
  const F=[.8,.9,1,1.1],say=v=>v>=2?Math.round(v)+' times':v<.0001?'under 0.01%':v<.01?(v*100).toFixed(2)+'%':v<.1?(v*100).toFixed(1)+'%':Math.round(v*100)+'%';
  el.innerHTML=`<div class="d11-f" role="group" aria-label="What stays at each step"></div><div class="d11-g">${range(5).map(()=>`<div>${'<i></i>'.repeat(10)}<span></span></div>`).join('')}</div><p class="d11-s" role="status"></p>`;
  const c=$$('.d11-g i',el),r=$$('.d11-g span',el),o=$('.d11-s',el),T=['After 20 steps almost nothing is left.','Nine tenths stay each time. It still fades away.','Only exactly 1 keeps the signal.','A little more than 1, and it runs wild.'];
  const ui=btns($('.d11-f',el),F.map(f=>'× '+f),i=>{const f=F[i];c.forEach((e,j)=>{const v=f**(j+1);e.style.transitionDelay=RM.matches?'':j*14+'ms';e.style.setProperty('--c',f>1?'#d63c1a':'#2a5296');e.style.opacity=f>1?1:Math.max(.05,v);e.style.scale=f>1?.35+.65*Math.min(1,(j+1)/50):1});r.forEach((e,j)=>e.textContent=say(f**((j+1)*10)));o.textContent=T[i]});ui.b[1].click();return null};

/* size of the correction that reaches a step, compared with the last one: mean of five RNNs */
pics.snow=(st,ctl)=>{
  const K=[50,40,30,20,10,0],G=[{"n":"Normal start","r":[0,0,0,0,0.8,4.2],"t":["≈ 0","≈ 0","≈ 0","≈ 0","0.003","1"],"s":"Ten steps back, 3 parts of 1,000 are left."},{"n":"Weights × 4","r":[9.6,8,6.7,5.8,5,4.2],"t":["31,300","1,290","203","32","4.8","1"],"s":"Memory weights × 4: it grows with every step back."}],X=i=>11+i*14.7,Y=i=>30-i*1.6;
  st.innerHTML=`<div class="pap d11-p d11-sn"><svg viewBox="0 0 92 45" aria-hidden="true"><path d="M0 45V31L92 21.500V45z" fill="#dbe6f8"/>${K.map((k,i)=>`<circle cx="${X(i)}" cy="${Y(i)}" r="0" fill="#2a5296"/><text x="${X(i)}" y="36.500" class="d11-v"></text><text x="${X(i)}" y="42.500" style="fill:#5b6577;font-weight:600">${k?'−'+k:'last'}</text>`).join('')}</svg></div><div class="pap d11-n"></div>`;
  const c=$$('circle',st),v=$$('.d11-v',st),n=$('.d11-n',st);
  return states(ctl,G.map(g=>g.n),i=>{const g=G[i];c.forEach((e,j)=>{const r=g.r[j];e.style.transition='none';e.setAttribute('r',0);e.style.r=0;void e.getBoundingClientRect();e.style.transition='';e.style.transitionDelay=RM.matches?'':(5-j)*260+'ms';e.style.r=r+'px';e.style.fill=j===5?'#e8431f':'#2a5296';e.setAttribute('cy',Y(j)-r+1);v[j].textContent=g.t[j]});n.textContent=g.s},3000)};

/* gradient lengths of eight lessons in a row (528 to 535), measured; the directions are spread out by hand to see the arrows */
pics.fence=(st,ctl)=>{
  const L=[[4.35,-26],[7.56,-3],[4.63,22],[6.57,9],[2.44,-48],[1.81,-74],[4.27,-14],[2.3,37]],U=10.2,O='translate(8 22.5)',p=a=>`${(U*Math.cos(a)).toFixed(2)} ${(U*Math.sin(a)).toFixed(2)}`;
  st.innerHTML=`<div class="pap d11-p d11-fe"><svg viewBox="0 0 92 45" aria-hidden="true"><path transform="${O}" d="M0 0L${p(-1.45)}A${U} ${U} 0 0 1 ${p(1.45)}z" fill="#cfeee2"/>${L.map(l=>`<g transform="${O} rotate(${l[1]})"><path class="d11-ln" d="M0 -.5h1v1h-1z"/><path class="d11-hd" d="M-3 -1.700L0 0L-3 1.700z"/></g>`).join('')}<path transform="${O}" d="M${p(-1.45)}A${U} ${U} 0 0 1 ${p(1.45)}" fill="none" stroke="#1f7a63" stroke-width="1.200" stroke-dasharray="1.800 1"/><circle cx="8" cy="22.500" r="1.400" fill="#0b2239"/><text x="4" y="42.500" style="text-anchor:start;fill:#17734d">fence at 1</text><text class="d11-fade d11-mx" x="82" y="14.500" style="fill:#b8300f">7.6</text></svg></div><div class="pap d11-n"></div>`;
  const e=$$('.d11-ln',st),h=$$('.d11-hd',st),m=$('.d11-mx',st),n=$('.d11-n',st),T=['No fence: 0 of 5 networks learned the task.','Same directions, length 1: now 5 of 5 learned it.'];
  return states(ctl,['As they come','Clipped at 1'],i=>{e.forEach((x,j)=>{const v=(i?Math.min(1,L[j][0]):L[j][0])*U,c=i?'#2a5296':'#e8431f';x.style.transform=`scaleX(${v-2})`;h[j].style.transform=`translateX(${v}px)`;x.style.fill=h[j].style.fill=c});m.style.opacity=i?0:1;n.textContent=T[i]},2800)};

pics.sluice=(st,ctl)=>{
  st.innerHTML=`<div class="pap d11-p d11-sl"><svg viewBox="0 0 92 45" aria-hidden="true"><rect x="2" y="22" width="24" height="14" fill="#a9cbe8" class="d11-in"/><g><rect class="d11-lv" x="30" y="14" width="32" height="22" fill="#e8431f" style="transform-box:fill-box;transform-origin:50% 100%"/></g><rect x="66" y="28" width="24" height="8" fill="#a9cbe8" class="d11-ou"/><path d="M0 36h92v3H0z" fill="#8c6f3a"/><path d="M26 8v6M30 8v6M62 8v6M66 8v6" stroke="#1b3663" stroke-width="1.200"/><path d="M24.500 8h7M60.500 8h7" stroke="#1b3663" stroke-width="1.600"/><rect class="d11-mv d11-g1" x="26.600" y="14" width="2.800" height="22" fill="#1b3663"/><rect class="d11-mv d11-g2" x="62.600" y="14" width="2.800" height="22" fill="#1b3663"/><text x="15.500" y="11.500">write</text><text x="78" y="11.500">forget</text><text x="14" y="31" class="d11-w1"></text><text x="46" y="28" class="d11-w2" style="fill:#fff"></text><text x="46" y="43.800" style="fill:#5b6577;font-weight:600">memory</text><text x="46" y="8" style="fill:#5b6577;font-weight:600">example</text></svg></div><div class="pap d11-n"></div>`;
  const a=$('.d11-g1',st),f=$('.d11-g2',st),l=$('.d11-lv',st),i1=$('.d11-w1',st),w=$('.d11-w2',st),x=$('.d11-in',st),n=$('.d11-n',st);
  const S=[[1,0,.9,'cat','cat','#e8431f','“cat” matters: the write gate opens.'],[0,0,.9,'um, well','cat','#e8431f','Filler words: both gates are shut. Nothing changes.'],[1,1,.9,'dog','dog','#2a5296','A new name: the old water leaves, the new comes in.']];
  return states(ctl,['First word','Filler words','New topic'],i=>{const s=S[i];a.style.transform=s[0]?'translateY(-15px)':'none';f.style.transform=s[1]?'translateY(-9px)':'none';l.style.transform=`scaleY(${s[2]})`;l.style.fill=s[5];x.style.fill=s[0]?s[5]:'#a9cbe8';$('.d11-ou',st).style.fill=s[1]?'#e8431f':'#a9cbe8';i1.textContent=s[3];i1.style.fill=s[0]?'#fff':'#0b2239';w.textContent=s[4];n.textContent=s[6]},2600)};

/* how many of five trained networks can name the first word, by the length of the line */
pics.couriers=(st,ctl)=>{
  const N=[10,20,40,80],R=[["RNN",[5,3,2,0]],["LSTM",[5,0,0,0]],["LSTM",[5,5,5,5],"gate open"]],X=[34,44,54,62.500];
  st.innerHTML=R.map((r,i)=>`<div class="pap d11-c" style="top:${3.5+i*19}cqw"><svg viewBox="0 0 92 17.5" aria-hidden="true"><text x="3" y="6.500">${r[0]}</text>${r[2]?`<text x="3" y="11.600" style="font-size:4.300px;font-weight:600;fill:#5b6577">${r[2]}</text>`:''}<path d="M3 14.500H89" stroke="#b9b09c" stroke-width=".8" stroke-dasharray="2 1.400"/><g><g class="d11-pk"><rect x="-9" y="2.200" width="11.500" height="7" rx="1" fill="#ffd257"/><text x="-3.250" y="7.200" style="text-anchor:middle">cat</text></g><path d="M-10 9.400H3.200V4.600H7.400L10.400 8.600V12.600H-10z" fill="#1b3663"/><path d="M4.700 6H6.800L8.500 8.600H4.700z" fill="#a9cbe8"/><circle cx="-5.500" cy="12.600" r="2" fill="#0b2239" stroke="#fffdf7" stroke-width=".6"/><circle cx="6" cy="12.600" r="2" fill="#0b2239" stroke="#fffdf7" stroke-width=".6"/><text class="d11-pc" x="12.500" y="9.500" style="text-anchor:start"></text></g></svg></div>`).join('');
  const g=$$('.d11-c svg>g',st),pk=$$('.d11-pk',st),pc=$$('.d11-pc',st);
  return states(ctl,N.map((n,i)=>i?n+'':n+' words'),i=>g.forEach((e,j)=>{const v=R[j][1][i],ok=v>2;e.style.transform=`translateX(${X[i]}px)`;pk[j].style.transform=ok?'none':'translate(-13.500px,5.500px) rotate(-10deg)';pk[j].style.opacity=ok?1:.55;pc[j].textContent=v+' of 5';pc[j].style.fill=ok?'#17734d':'#b8300f'}),2300)};

pics.flip=(st,ctl)=>{
  const E=['she','sings','well'],F=['elle','chante','bien'],X=[11,26,41,57,73.500,89.500],C=['#e8431f','#fffdf7','#fffdf7'];
  st.innerHTML=`<svg class="d11-a" viewBox="0 0 92 46" aria-hidden="true">${E.map((_,i)=>`<path stroke="${C[i]}" stroke-width="${i?.9:1.600}" opacity="${i?.55:1}"/>`).join('')}</svg>${E.map(w=>`<b class="d11-t d11-en">${w}</b>`).join('')}${F.map((w,i)=>`<b class="d11-t d11-fr" style="left:${X[3+i]}cqw">${w}</b>`).join('')}<div class="pap d11-n"></div>`;
  const e=$$('.d11-en',st),p=$$('.d11-a path',st),n=$('.d11-n',st),T=['“she” is far from “elle”. The translator scored 25.9.','English backwards, partners close: it scored 30.6.'];let from=null;
  const arc=(a,b)=>`M${a-4} 22.500C${a-4} ${22-(b-a)*.42} ${b-4} ${22-(b-a)*.42} ${b-4} 22.500`;
  const run=states(ctl,['Normal order','Reversed'],i=>{const to=[0,1,2].map(j=>X[i?2-j:j]),f=from||to;from=to;e.forEach((x,j)=>x.style.left=to[j]+'cqw');const t0=performance.now(),q=now=>{const t=RM.matches||f===to?1:Math.min(1,(now-t0)/900),k=ease(t);if(from!==to)return;p.forEach((x,j)=>x.setAttribute('d',arc(f[j]+(to[j]-f[j])*k,X[3+j])));if(t<1)requestAnimationFrame(q)};q(t0);n.textContent=T[i]},2800);return run};

pics.doors=(st,ctl)=>{
  const X=i=>7.5+i*11,W=8;
  st.innerHTML=`<div class="d11-d"><svg viewBox="0 0 92 36" aria-hidden="true"><path d="M0 34V8L4 3h84l4 5v26z" fill="#33447a"/><path d="M-1 8.500L3.500 2h85L93 8.500z" fill="#55669c"/>${range(W).map(i=>`<rect x="${X(i)-3.700}" y="14" width="7.400" height="20" fill="#0a1431" class="d11-hole"/><rect x="${X(i)-3.700}" y="14" width="7.400" height="20" fill="#8c6f3a" class="d11-lf"/><text x="${X(i)}" y="12.600">${i+1}</text>`).join('')}<path d="M-2 34h96" stroke="#8fa0cf" stroke-width="1"/></svg></div><div class="pap d11-n"></div>`;
  const h=$$('.d11-hole',st),l=$$('.d11-lf',st),n=$('.d11-n',st);
  const T=['8 words, 8 steps. Each door waits for the last one.','8 words, 1 step. No door waits.'];
  return states(ctl,['RNN','All at once'],i=>{[...h,...l].forEach(e=>{e.style.transition='none';e.style.transitionDelay='';e.style.transform='none'});h.forEach(e=>e.style.fill='#0a1431');void st.offsetWidth;
    range(W).forEach(j=>{const d=RM.matches?'0s':(i?.3:.3+j*.3)+'s';l[j].style.transition=h[j].style.transition='';l[j].style.transitionDelay=h[j].style.transitionDelay=d;l[j].style.transform='scaleX(.16)';h[j].style.fill='#ffd257'});n.textContent=T[i]},3600)};
DAY(11,{pics,src:['Measured on 25 Dec 2026 with torch 2.16.0: networks trained to name the first of 4 words after a line of filler words, 32 numbers of memory, Adam with learning rate 0.003, up to 1,500 lessons of 64 lines, clipped at 1, five runs each (GRU three), 1,000 new lines as the test. The test of the fence: plain gradient descent, learning rate 0.3, 600 lessons, lines of 10 words','The fading signal: Bengio and others 1994, https://doi.org/10.1109/72.279181','Clipping: Pascanu and others 2012, https://arxiv.org/abs/1211.5063','LSTM: Hochreiter and Schmidhuber 1997, https://doi.org/10.1162/neco.1997.9.8.1735; the forget gate: Gers and others 2000, https://doi.org/10.1162/089976600300015015','GRU: Cho and others 2014, https://arxiv.org/abs/1406.1078','Translation and the reversed sentence: Sutskever and others 2014, https://arxiv.org/abs/1409.3215','Mamba: Gu and Dao 2023, https://arxiv.org/abs/2312.00752; Granite 4.0: https://www.ibm.com/new/announcements/ibm-granite-4-0-tiny-preview-sneak-peek'],cards:[
 {kind:'cover',pic:'plane',t:'The first words fade away',p:'One small memory reads a long sentence. What is left at the end?'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'abacus',t:'One memory, always rewritten',p:'Each word moves the same few beads. Nothing else is kept.',deep:`
  <h3>In plain words</h3><p>You listen to a long story, but you own only one small sheet of paper. After each word you rub out a part and write something new. At the end you have the sheet, not the story. The cover shows the trouble: “The keys to the old house by the sea …”, is or are? The answer hangs on the second word.</p>
  <h3>What an RNN is</h3><p>RNN means recurrent neural network. “Recurrent” means: it comes back again and again. The network reads one word, mixes it with its memory, and gets a new memory. Then comes the next word. The memory is a short list of numbers, called the hidden state.</p>
  <h3>What you see</h3><p>We trained a very small RNN with a memory of 8 numbers. Its only task: read seven words, then say what the first one was. The beads show the real numbers, from −1 (bottom) to 1 (top). With “tea”, most beads jump at every word, although only fillers follow. With “cat”, they soon come to rest. Both ways carry the answer to the end: this network named the first word in all of 1,000 new lines.</p>
  <h3>The whole machine</h3><pre><code>h = torch.zeros(32)
for word in x:
  h = torch.tanh(
    W @ word + U @ h + b)</code></pre>
  <p><code>W</code> weighs the new word, <code>U</code> weighs the old memory, and <code>b</code> is a small constant. <code>tanh</code> presses every number into the range from −1 to 1.</p>
  <h3>What is new compared with day 10?</h3><p>The sliding filter sees only the words under its window. An RNN has no window. In principle, the first word can still have an effect at word 1,000. In principle.</p>
  <p class="take">A text can grow without end. The memory of an RNN stays the same size.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'fold',t:'One box, used every time',p:'The same weights read word 1 and word 1,000.',deep:`
  <h3>In plain words</h3><p>A baker has one recipe and uses it for every loaf. More loaves do not need more recipes, only more time.</p>
  <h3>Folded and pulled apart</h3><p>Books draw an RNN in two ways: one box with a loop, or a long chain of boxes. Both show the same thing. In the chain, every box holds the same weights. This is called weight sharing, and drawing the chain is called unrolling.</p>
  <h3>Count them</h3><pre><code>from torch import nn

rnn = nn.RNN(12, 32)
sum(p.numel()
  for p in rnn.parameters())
<i># 1472</i></code></pre>
  <p>12 numbers come in for each word, 32 numbers are the memory: 12 × 32 + 32 × 32 + 64 = 1,472. The length of the text is not in this sum.</p>
  <h3>Why this is good</h3><ul><li>Any length of text fits, also one that is longer than all texts of the training.</li><li>What the network learns about a word at place 3 also helps at place 300.</li><li>While it reads, it stores only the last memory. That is why RNNs are still liked in small devices and for signals that never end.</li></ul>
  <p class="take">The loop is also the weak point: the memory goes through the same weights again and again. The next card shows what that does.</p>`},

 {lv:'Starter',tone:'ask',lab:'stamp',t:'Small losses add up',p:'Choose how much stays at each step. Each row is ten steps.',deep:`
  <h3>In plain words</h3><p>Make a copy of a photo. Then copy the copy, and so on. Each copy is nearly perfect. The fiftieth is grey fog.</p>
  <h3>The numbers</h3><table class="r-num"><thead><tr><th>Each step</th><th>After 10</th><th>After 50</th></tr></thead><tbody><tr><th>× 0.8</th><td>11%</td><td>0.001%</td></tr><tr><th>× 0.9</th><td>35%</td><td>0.5%</td></tr><tr><th>× 1</th><td>100%</td><td>100%</td></tr><tr><th>× 1.1</th><td>2.6 times</td><td>117 times</td></tr></tbody></table>
  <p>This is plain arithmetic: 0.9 multiplied by itself 50 times is 0.005.</p>
  <h3>What does this have to do with words?</h3><p>At each step, the old memory is multiplied by the same weights. So the trace of word 1 is multiplied once for each word that follows. If one step keeps a little less than everything, the trace shrinks. If one step makes it a little larger, the trace grows without limit.</p>
  <h3>In a real network</h3><p>The memory has many numbers, and the weights are a table. Then the size of that table's effect plays the part of the 0.9. In mathematics it is the largest eigenvalue: the factor by which the table stretches its favourite direction. And <code>tanh</code> also takes away a part each time.</p>
  <p class="take">A chain of multiplications has only one calm point: exactly 1. Remember it, the LSTM is built around it.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'snow',t:'The blame melts away',p:'After a mistake, the correction rolls back word by word.',deep:`
  <h3>In plain words</h3><p>A cake tastes bad. The baker asks the last helper, who asks the one before, and so on. Each passes on only a part of the complaint. The first helper, who took salt for sugar, hears almost nothing, and will do it again.</p>
  <h3>Learning backwards through time</h3><p>The network reads all words and makes its guess. The error then travels back through the same chain, from the last step to the first. At each step it says how the weights should change. All these small corrections are added up, because the weights are shared. This is called backpropagation through time. (The general method is the topic of day 46.)</p>
  <h3>What we measured</h3><p>We looked at how large the correction still is when it reaches a step. The last step counts as 1. These are typical values (the geometric mean) of five small RNNs with 64 numbers of memory, before any training.</p>
  <table class="r-num"><thead><tr><th>Steps back</th><th>Normal start</th><th>Weights × 4</th></tr></thead><tbody><tr><th>0</th><td>1</td><td>1</td></tr><tr><th>10</th><td>0.003</td><td>4.8</td></tr><tr><th>20</th><td>0.00002</td><td>32</td></tr><tr><th>30</th><td>0.0000001</td><td>203</td></tr><tr><th>40</th><td>under one billionth</td><td>1,290</td></tr><tr><th>50</th><td>under one billionth</td><td>31,300</td></tr></tbody></table>
  <p>Normal start: torch's own random weights. For the other column we made the weights of the memory four times as large on purpose. The balls in the picture are not drawn to scale; read the numbers.</p>
  <h3>See it yourself</h3><pre><code>torch.manual_seed(0)
rnn = nn.RNNCell(12, 64)
h, H = torch.zeros(1, 64), []
for t in range(51):
  h = rnn(torch.randn(1, 12), h)
  h.retain_grad()
  H.append(h)
h.sum().backward()
g = [x.grad.norm().item()
  for x in H]
g[-1], g[-11], g[-21]
<i># 8.0, 0.013, 0.00002</i></code></pre>
  <p>This is one network with other input, so the numbers differ a little from the table: 0.013 of 8.0 is 0.002.</p>
  <h3>Two names to know</h3><p>Vanishing gradient: the correction becomes too small to teach anything. Exploding gradient: it becomes so large that it destroys what was learned. Deep networks have the same illness from layer to layer (day 53).</p>
  <p class="take">The RNN could use the first word. It just never hears that the first word mattered.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'fence',t:'A fence for wild steps',p:'Is a correction too long? Cut it to size and keep its direction.',deep:`
  <h3>In plain words</h3><p>You walk down a hill in the fog, step by step. One strong gust of wind can throw you far away, and all your careful steps are lost. A rope around your waist does not change the direction. It only limits how far one gust can carry you.</p>
  <h3>What it does</h3><p>All corrections of one lesson together form one long arrow, the gradient. Its length is called the norm. If the length is over the limit, every number in it is made smaller by the same factor. So the direction stays, and the length is exactly the limit.</p>
  <pre><code>loss.backward()
nn.utils.clip_grad_norm_(
  net.parameters(), 1.0)
opt.step()</code></pre>
  <h3>Does the fence matter?</h3><p>We trained RNNs to name the first word of a line of 10 words, with plain gradient descent (step size 0.3, 600 lessons):</p>
  <table class="r-num"><thead><tr><th>Fence</th><th>Learned it</th><th>Right of 100</th></tr></thead><tbody><tr><th>none</th><td>0 of 5</td><td>25 to 74</td></tr><tr><th>at 1</th><td>5 of 5</td><td>100</td></tr></tbody></table>
  <h3>The arrows in the picture</h3><p>Their lengths are real, but from a second training: lessons 528 to 535 of an RNN with lines of 40 words. There the usual length was 0.16, and the longest of all 600 was 13.4. The directions are only drawn so that you can see the arrows. A real one has 1,604 numbers.</p>
  <h3>What it cannot do</h3><p>Clipping helps only against explosions. A correction that has shrunk to almost nothing is inside the fence anyway. It stays almost nothing.</p>
  <h3>Still in use</h3><p>Pascanu, Mikolov and Bengio proposed it for RNNs in 2012. Transformers kept it: GPT-3 was trained with the norm clipped at 1.0.</p>
  <p class="take">If your loss suddenly jumps up or becomes “nan”, print the gradient norm first. It costs one line, because the clipping function returns it.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'sluice',t:'Gates guard the memory',p:'An LSTM decides what comes in and what may leave.',deep:`
  <h3>In plain words</h3><p>A plain RNN is a pond with an open stream: every word washes through it. An LSTM puts gates on the stream. While both gates are shut, the water stays as it is.</p>
  <h3>The parts</h3><p>LSTM means long short-term memory (1997; the forget gate came in 2000). Next to the working memory it has a second one, the cell. Three gates belong to it, each a number between 0 and 1 for every place of the cell:</p>
  <table><thead><tr><th>Gate</th><th>Question</th></tr></thead><tbody><tr><th>forget</th><td>How much of the old stays? (1 = all of it)</td></tr><tr><th>input</th><td>How much of the new is written?</td></tr><tr><th>output</th><td>How much is shown now?</td></tr></tbody></table>
  <p>Careful with the first name: a forget gate of 1 means “forget nothing”. In the picture that is a shut gate. The words in the picture are an example.</p>
  <h3>One step in code</h3><pre><code>def step(x, h, c):
  z = x @ W.T + h @ U.T + b
  i, f, new, o = z.chunk(4, dim=1)
  c = (f.sigmoid() * c
    + i.sigmoid() * new.tanh())
  h = o.sigmoid() * c.tanh()
  return h, c</code></pre>
  <p><code>W</code>, <code>U</code> and <code>b</code> are the weights that <code>nn.LSTM</code> holds for you.</p>
  <h3>Why it helps</h3><p>Look at the line for <code>c</code>. The old memory is multiplied by the gate and by nothing else. If the gate is near 1, the factor is near 1, and “Small losses add up” showed what that means: the signal stays, also on the way back.</p>
  <h3>What our own LSTM does</h3><p>In a trained LSTM that remembers the first of 40 words, the forget gates stand near 0.96 at every word. The write gates stay half open, near 0.6, because the fillers do no harm in this easy task. So real gates are not as clean as the picture. But 0.96 is enough: after 40 steps a fifth of the signal is still there. With 0.5 it would be less than a billionth.</p>
  <h3>The little sister</h3><p>The GRU (2014) has only two gates and no second memory. Keeping and writing hang together: what is not kept is replaced. For 12 inputs and 32 numbers of memory it needs 4,416 weights, the LSTM 5,888, the plain RNN 1,472.</p>
  <p class="take">The LSTM's trick is not a larger memory. It is the right to leave the memory alone.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'couriers',t:'Who still knows word one?',p:'Each truck stands for five networks. The number says how many made it.',deep:`
  <h3>The task</h3><p>The first word is one of four: cat, sun, tea or rain. Then only filler words follow. At the end the network has to name the first word. Pure guessing is right in 25 of 100 lines.</p>
  <h3>How many of five learned it</h3><table class="r-num"><thead><tr><th>Words</th><th>10</th><th>20</th><th>40</th><th>80</th></tr></thead><tbody><tr><th>RNN</th><td>5</td><td>3</td><td>2</td><td>0</td></tr><tr><th>LSTM</th><td>5</td><td>0</td><td>0</td><td>0</td></tr><tr><th>LSTM, gate open</th><td>5</td><td>5</td><td>5</td><td>5</td></tr></tbody></table>
  <p>Each network had 32 numbers of memory and up to 1,500 lessons of 64 lines. “Learned” means: all of 1,000 new lines right. The others stayed near 25 or 50 of 100. We also trained three GRUs for each length. All three learned 20 words, none learned 40.</p>
  <h3>The surprise</h3><p>The LSTM as torch builds it was even worse than the plain RNN. The reason is the factor again. A fresh forget gate stands near 0.5, so half of the cell is lost at each step. After 20 steps, one millionth is left. Almost no correction comes back from the first word, so the gate hardly learns that it should keep more.</p>
  <h3>One line repairs it</h3><pre><code>N = 32
m = nn.LSTM(12, N)
with torch.no_grad():
  m.bias_ih_l0[N:2*N] = 3</code></pre>
  <p>These 32 numbers belong to the forget gate. With 3, the gate starts near 0.95. Now every network learned all four lengths, 80 words after at most 250 lessons. With 1 in place of 3, two of three networks learned 20 words, and none learned 40. And 3 has its limit too: with 160 words, only one of three networks learned the task.</p>
  <h3>Where this bites</h3><ul><li>A famous part does not help if its start values are wrong. Look at them first when a network does not learn.</li><li>One run proves little. The same RNN learned 40 words with one random start and failed at 20 with another.</li></ul>
  <p class="take">The signal has to get through once before a network can learn to keep it.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'flip',t:'Reading backwards helped',p:'In 2014 a translator got better when the English was turned around.',deep:`
  <h3>In plain words</h3><p>You must repeat a phone number. The digits that you heard last are the freshest. If you have to start with the first digit, it would be nice to hear that one last.</p>
  <h3>The setting</h3><p>Sutskever, Vinyals and Le translated English into French with two LSTMs. The first one read the English sentence into one list of numbers. The second one wrote the French sentence from that list. The network had 384 million weights and trained for about ten days on eight GPUs.</p>
  <h3>The trick</h3><p>They fed the English words in reverse order and left the French as it was. The BLEU score went from 25.9 to 30.6. (BLEU compares a translation with one by a person; more is better, day 59.)</p>
  <h3>Why does that work?</h3><p>The average distance between a word and its partner does not change. Look at the picture: “she” comes closer to “elle”, but “well” moves away from “bien”. What changes is the shortest distance. The first words now stand close together, the corrections reach them, and the learning finds a start. That is how the authors explain it; they write that they have no complete explanation.</p>
  <p>The three words in the picture are an example. The scores are from the paper.</p>
  <h3>What this tells you</h3><ul><li>Even an LSTM with 4 layers and 1,000 cells in each felt the distance.</li><li>It is a trick, not a cure. The whole sentence still has to go through one list of numbers.</li></ul>
  <p class="take">If turning the text around helps, the problem is the distance. Tomorrow's idea gets rid of the distance itself.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'doors',t:'Word 500 waits for 499',p:'An RNN cannot read all words at once. That made it slow.',deep:`
  <h3>In plain words</h3><p>Eight people in a row whisper a message from ear to ear. You may hire faster people. But you cannot let all eight speak at the same time, because the fourth does not know the message yet.</p>
  <h3>The reason in one line</h3><p><code>h[t]</code> needs <code>h[t-1]</code>. So 500 words are 500 steps, one after the other. A GPU is good at thousands of equal calculations at the same moment. An RNN gives it only a small one, 500 times.</p>
  <h3>Measured</h3><p>On an ordinary processor, one text, 512 numbers of memory:</p>
  <table class="r-num"><thead><tr><th>Words</th><th>RNN</th><th>Same products, all at once</th></tr></thead><tbody><tr><th>500</th><td>7.6 ms</td><td>0.7 ms</td></tr><tr><th>1,000</th><td>15.0 ms</td><td>1.4 ms</td></tr><tr><th>2,000</th><td>30.8 ms</td><td>2.7 ms</td></tr></tbody></table>
  <p>“Same products” means: the two large multiplications of each step, but for all words in one go. It is not a working RNN, because the memory is missing. It shows roughly what the waiting costs. The step by step way took 10 to 11 times as long. On a GPU, with its thousands of small calculators, the gap can be much larger.</p>
  <h3>Where this bites</h3><ul><li><b>Training:</b> more GPUs help to read more texts side by side, but not to finish one long text sooner. The transformer reads all places of a training text at once. This is a main reason why very large models became possible.</li><li><b>Writing an answer:</b> here the transformer is also slow, one token after the other (day 21).</li></ul>
  <h3>Is the idea dead?</h3><p>No. A memory of fixed size is attractive for very long texts. State space models such as Mamba (2023) keep a running memory, but leave out the bend between the steps. Then the steps can be combined in groups and calculated in parallel during training. Some new language models mix both kinds: in IBM's Granite 4.0 Tiny, nine Mamba blocks stand for every transformer block. How that works is the topic of day 98.</p>
  <p class="take">RNNs lost for two reasons: they forget, and they wait. Keep both in mind when you meet attention tomorrow.</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['How many sets of weights does an RNN need for 1,000 words?',[['1,000, one for each word',0,'It would need new weights for each longer text. The box is the same every time.'],['One',1,'Yes. The same weights are used 1,000 times.'],['As many as the memory has numbers',0,'The memory size decides how large the one set is, not how many there are.']]],
  ['Why does a plain RNN not learn from the first word of a long line?',[['The word is deleted after some steps',0,'Nothing deletes it on purpose. Its trace gets weaker at each step.'],['The correction shrinks on the way back',1,'Yes. It is multiplied at each step and arrives as almost nothing.'],['The network has too few weights',0,'More weights do not stop the shrinking. The chain of steps is the problem.']]],
  ['What does clipping do?',[['It makes long corrections shorter',1,'Yes. The direction stays, only the length is cut. It stops explosions.'],['It brings back faded signals',0,'It only cuts what is too long. A signal near zero stays near zero.'],['It cuts long texts into parts',0,'It cuts the correction, not the text.']]]]},

 {kind:'end',t:'It forgets, and it waits',p:'One memory for everything is too narrow. Tomorrow the model may look back.'}
]});
}
