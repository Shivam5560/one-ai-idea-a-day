// Day 14. Measured on 25 Dec 2026 with GPT-2 small and BERT base uncased (torch 2.16.0, transformers 5.27.1): what all 144 heads look at, and what happens when heads are switched off.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d14-wire{position:absolute;left:50%;bottom:150px;translate:-50% 0;width:min(94vw,460px,50vh);aspect-ratio:100/72}.d14-wire svg{width:100%;height:100%;overflow:visible;display:block}.d14-wire text{font:700 6px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d14-wire .hd{transition:transform .7s var(--spring)}.on .d14-sg{animation:flow 1.8s linear infinite}
.d14-go{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d14-p{left:4cqw;right:4cqw;top:4cqw;height:45cqw}.d14-p svg{width:100%;height:100%;display:block}.d14-p text{font:600 4.3px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}
.d14-n{left:5cqw;right:5cqw;top:51cqw;height:12cqw;padding:1cqw 3.5cqw;text-align:center;font-weight:600;display:grid;place-items:center;line-height:1.28;text-wrap:balance}
.d14-mv{transition:transform .9s var(--spring),opacity .5s}
.d14-fa{transition:opacity .6s}
.d14-win rect{transition:fill-opacity .6s}
.d14-tw{transition:transform 1.1s var(--spring);transform-box:view-box;transform-origin:61px 43px}.d14-tw rect{transition:transform .7s var(--out),opacity .5s}
.d14-k path{transition:stroke-width .5s,opacity .5s}
.d14-lab{display:grid;gap:10px}.d14-lab svg{width:100%;display:block;touch-action:manipulation;cursor:pointer}.d14-lab svg text{font:600 13px Figtree,sans-serif;fill:var(--grey)}
.d14-sl{display:grid;grid-template-columns:5.6em 1fr;gap:4px 10px;align-items:center;font-weight:600}.d14-sl input{width:100%;min-height:34px;accent-color:#e8431f}
.d14-br{display:grid;gap:7px;font-weight:600}.d14-br div{display:grid;grid-template-columns:7.2em 1fr 3.4em;gap:8px;align-items:center}.d14-br u{height:15px;border-radius:0 4px 4px 0;background:#2a5296;transition:width .4s var(--out)}.d14-br span:last-child{text-align:right;font-variant-numeric:tabular-nums}.d14-br p{font-weight:700}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
</style>`);
const pics={},C12=['#2a5296','#3f7cc4','#58b3c8','#1f8a70','#6fb98f','#a9b83e','#ffd257','#f2a33a','#e98a5b','#d9626a','#93405f','#7a4fb0'];
/* GPT-2 small, 12 layers of 12 heads. Shares in %: to the token before, to the first token, to the place after an earlier copy. one = rise of the loss, in ten-thousandths, when only this head is off. off = the heads in the order in which the tower loses them */
const G={prev:[4,0,3,8,14,0,4,28,4,3,3,1,30,16,3,4,6,2,4,2,1,1,3,1,17,1,55,27,29,29,8,3,27,32,11,9,0,11,36,29,1,4,27,38,27,15,7,19,19,17,2,17,4,12,9,13,2,8,1,99,1,0,12,8,13,1,20,9,3,1,4,3,16,4,2,3,3,6,2,8,25,0,1,12,23,1,0,6,4,5,1,1,12,6,0,1,2,1,2,2,8,11,3,19,4,3,4,2,3,1,2,18,1,2,1,3,1,1,9,1,1,1,1,1,3,4,1,2,1,10,1,6,2,1,1,4,1,1,1,1,7,1,4,4],first:[2,0,2,0,0,1,1,0,1,2,1,3,1,1,1,15,5,3,3,3,6,7,0,1,12,16,5,5,28,6,10,42,9,7,1,24,45,30,16,52,42,40,17,19,20,43,52,29,39,34,46,33,51,52,45,14,40,46,51,0,58,87,52,30,50,52,72,70,71,50,21,49,31,79,41,63,30,57,51,40,46,75,54,47,52,45,88,62,73,41,47,67,55,58,73,64,46,73,26,51,66,41,56,49,45,55,53,65,45,66,44,42,64,59,61,58,54,59,63,45,43,54,45,35,32,71,57,40,56,55,56,42,10,44,48,48,29,50,54,49,0,52,38,33],ind:[0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,1,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,43,93,0,0,0,93,0,0,0,1,1,0,0,0,0,0,1,0,1,0,0,93,2,0,0,21,84,0,0,0,3,10,0,0,91,2,0,32,0,2,0,0,11,0,0,1,2,0,24,13,9,0,7,1,47,0,3,46,0,2,37,47,2,11,3,0,29,34,2,0,15,22,1,3,2,0,2,7,3,4,0,31,33,0],one:[13148,860,970,637,81,8619,-13,1855,482,2577,19490,348,61,175,494,294,491,439,187,-87,6,-28,404,230,111,14,57,245,125,346,279,336,162,545,281,158,229,58,64,89,70,53,247,39,76,93,68,-81,5,57,66,20,27,-3,105,69,3,18,123,121,-16,1320,-1,-19,57,532,44,90,305,689,151,161,109,32,116,35,-15,76,256,118,2,25,21,48,42,38,18,64,196,114,311,92,44,22,-9,159,141,-69,730,32,103,56,26,79,24,118,69,73,34,77,22,34,98,198,2,104,72,22,85,407,143,127,209,30,52,58,64,25,178,86,68,26,1115,34,120,89,100,29,77,58,147,35,-51,-21],base:3.621,off:[19,47,97,142,21,143,63,60,76,6,94,53,62,80,114,56,48,20,25,57,86,51,82,93,110,117,104,81,127,131,102,52,137,123,73,99,133,111,108,141,75,85,43,84,92,66,83,124,41,101,64,26,49,139,37,125,12,126,87,38,50,46,130,106,55,40,116,107,44,77,138,109,103,4,118,129,39,135,67,91,45,112,136,100,115,54,72,24,89,74,79,105,134,59,58,28,121,96,120,140,70,35,95,71,32,13,128,18,88,113,122,36,23,27,42,78,30,34,15,68,90,31,29,11,22,119,17,8,16,14,65,33,3,69,98,1,2,132,61,7,9,5,0,10]};

/* cover: four birds, four looks at one sentence */
pics.birds=p=>{
  const W=[['She',12.5,14],['opened',33,22],['the',52.5,12],['old',68,12],['door',85.5,17]],B=[[17,'#e8431f'],[39,'#ffd257'],[61,'#7a4fb0'],[83,'#fffdf7']],T=[[1,0,4,3],[4,2,0,1],[0,4,3,2]];
  p.innerHTML=land('noon',{w:900,h:1100,seed:41,hy:.6,sun:[170,470,46],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.36,hy,s,o),near:(c,w,h)=>`<path fill="${c.m}" d="M0 ${h}V${h*.62}Q${w*.3} ${h*.6} ${w*.6} ${h*.625}T${w} ${h*.61}V${h}Z"/><path fill="${c.n}" d="M0 ${h}V${h*.74}Q${w*.35} ${h*.72} ${w*.6} ${h*.745}T${w} ${h*.73}V${h}Z"/>`})
   +`<div class="d14-wire"><svg viewBox="0 0 100 72" aria-hidden="true"><path d="M1 14h3v58H1zM96 14h3v58h-3z" fill="#1b3663"/><path d="M2.500 20Q50 25 97.500 20" fill="none" stroke="#0b2239" stroke-width=".9"/><g class="sg"></g>
   ${W.map(([w,x,l])=>`<rect x="${x-l/2}" y="52" width="${l}" height="12" rx="1.8" fill="#fffdf7"/><text x="${x}" y="60">${w}</text>`).join('')}
   ${B.map(([x,c],i)=>`<g transform="translate(${x} ${21.6+(i%3?1:0)})"><path d="M-1.600 0v-3M1.600 0v-3" stroke="#0b2239" stroke-width=".7"/><path d="M-6.500 1.500l3-9h6.500q1.500 6-4 6.500z" fill="${c}" stroke="#0b2239" stroke-width=".6"/><ellipse cy="-7" rx="4.800" ry="5.200" fill="${c}" stroke="#0b2239" stroke-width=".6"/><g transform="translate(0 -13.500)"><g class="hd"><circle r="4.200" fill="${c}" stroke="#0b2239" stroke-width=".6"/><path d="M3.700 -1.500L8 0L3.700 1.500z" fill="#0b2239"/><circle cx="1.300" cy="0" r="1.500" fill="#fff"/><circle cx="1.800" cy="0" r=".8" fill="#0b2239"/></g></g></g>`).join('')}</svg></div><button class="pill d14-go">Look again</button>`;
  const H=$$('.hd',p),S=$('.sg',p);let n=0;
  const draw=()=>{const t=T[n];S.innerHTML=t.map((w,i)=>{const x=B[i][0],y=8.1+(i%3?1:0),tx=W[w][1]+(i-1.5)*1.2,a=Math.atan2(51-y,tx-x);H[i].style.transform=`rotate(${a*180/Math.PI}deg)`;return`<path class="d14-sg" d="M${x+Math.cos(a)*9} ${y+Math.sin(a)*9}L${tx} 50.500" stroke="${B[i][1]}" stroke-width="1.300" stroke-dasharray="3 2.500" stroke-linecap="round"/><rect x="${W[w][1]-W[w][2]/2}" y="50.200" width="${W[w][2]}" height="2.400" rx="1.200" fill="${B[i][1]}"/>`}).join('');$$('path',S).forEach((e,i)=>go(e,[{opacity:0},{opacity:1}],{duration:500,delay:i*120,fill:'backwards'}))};
  const run=runner(async(s,all)=>{if(!all||RM.matches){n=all?0:(n+1)%3;draw();return}for(n=0;n<3;n++){draw();await s.w(1500)}n=0;draw()});
  draw();$('.d14-go',p).onclick=()=>run();return()=>run(true)&&0};

/* one softmax makes one photo; two make two. Score 3 higher: e^3/(e^3+1) = 95% */
pics.film=(st,ctl)=>{
  const cat='<path d="M-7 13q-1.500-11 3-14l-.6-8.500 3.600 2.800h3.600L6-9.500l-.4 8.500q4.500 3 3 14z" fill="#b0560a"/><path d="M8 12q8 0 6-9" fill="none" stroke="#b0560a" stroke-width="2.200" stroke-linecap="round"/><circle cx="-1.200" cy="-3" r=".8" fill="#fff"/><circle cx="3.200" cy="-3" r=".8" fill="#fff"/>',house='<path d="M-15 13V-2L0-13L15-2V13z" fill="#2a5296"/><path d="M-11 13V3h7v10zM4 1h7v6H4z" fill="#dbe6f8"/>';
  const frame=(k,t)=>`<g class="d14-mv fr" data-k="${k}"><rect x="-21" y="-17.500" width="42" height="35" rx="1.500" fill="#fff" stroke="#0b2239" stroke-width=".7"/><g transform="translate(0 0)"><g class="d14-fa h">${house}</g><g class="d14-fa c">${cat}</g></g></g>`;
  st.innerHTML=`<div class="pap d14-p"><svg viewBox="0 0 92 45" aria-hidden="true">${frame(1)}${frame(0)}<text class="a" x="0" y="0"></text><text class="b" x="0" y="0"></text></svg></div><div class="pap d14-n"></div>`;
  const F=$$('.fr',st).reverse(),n=$('.d14-n',st),a=$('.a',st),b=$('.b',st),T=['One head, equal scores: half cat, half house, on one photo.','Raise the cat’s score by 3: cat 95%, house 5%. The house is gone.','Two heads: each one has its own 100%. Nothing is mixed.'],O=[[.5,.5],[.95,.05]];
  return states(ctl,['One head','Cat scores more','Two heads'],i=>{const two=i===2;F.forEach((f,k)=>{f.style.transform=`translate(${two?(k?69:23):46}px,18.800px)`;f.style.opacity=two||!k?1:0;$('.c',f).style.opacity=two?1-k:O[i][0];$('.h',f).style.opacity=two?k:O[i][1]});
    a.textContent=two?'“who?”: cat 100%':`cat ${i?95:50}%, house ${i?5:50}%`;a.setAttribute('x',two?23:46);b.textContent=two?'“where?”: house 100%':'';b.setAttribute('x',69);[a,b].forEach(e=>e.setAttribute('y',42));n.textContent=T[i]},2600)};

/* 768 = 12 x 64 */
pics.ribbon=(st,ctl)=>{
  st.innerHTML=`<div class="pap d14-p"><svg viewBox="0 0 92 45" aria-hidden="true">${range(12).map(i=>`<g class="d14-mv sg"><rect width="7.050" height="12" fill="${C12[i]}"/><g class="d14-fa ey"><ellipse cx="3.500" cy="4" rx="2.300" ry="1.600" fill="#fff"/><circle cx="${2.300+(i*5%7)*.4}" cy="4" r="1" fill="#0b2239"/><rect x=".9" y="7" width="5.200" height="3.900" rx=".9" fill="#fffdf7"/><text x="3.500" y="10" style="font-size:2.800px;font-weight:700">64</text></g></g>`).join('')}<text class="d14-fa tt" x="46" y="37"></text></svg></div><div class="pap d14-n"></div>`;
  const S=$$('.sg',st),E=$$('.ey',st),t=$('.tt',st),n=$('.d14-n',st),T=['One list of 768 numbers for each token.','Twelve heads. Each gets 64 numbers and looks on its own.','The twelve answers stand side by side: 768 numbers again.'],L=['768 numbers','','12 × 64 = 768'];
  return states(ctl,['One list','Cut','Join'],i=>{S.forEach((e,k)=>{e.style.transform=i===1?`translate(${3.500+(k%6)*14.400}px,${3+Math.floor(k/6)*20.500}px) scale(1.580)`:`translate(${3.700+k*7.050}px,14px)`;E[k].style.opacity=i===1?1:0});t.textContent=L[i];n.textContent=T[i]},2300)};

/* one table of 768 columns or twelve of 64: the same shelf */
pics.shelf=(st,ctl)=>{
  st.innerHTML=`<div class="pap d14-p"><svg viewBox="0 0 92 45" aria-hidden="true"><defs><clipPath id="d14-sh"><rect x="6" y="0" width="80" height="37"/></clipPath></defs><path d="M4 4h2.500v33h79V4H88v36H4z" fill="#8c6f3a"/><g clip-path="url(#d14-sh)"><g class="d14-mv one"><rect x="7" y="9" width="78" height="28" rx="1.200" fill="#1b3663"/><path d="M7 14h78M7 32h78" stroke="#ffd257" stroke-width=".8"/><text class="d14-fa" x="46" y="24.800" style="fill:#fff;font-size:5px;font-weight:700">1 head, 768 wide</text></g>${range(12).map(i=>`<g class="d14-mv sm" style="transition-delay:${i*70}ms"><rect x="${7+i*6.500}" y="9" width="6.100" height="28" rx=".8" fill="${C12[i]}"/><rect x="${7.400+i*6.500}" y="18" width="5.300" height="7" rx=".8" fill="#fffdf7"/><text class="d14-fa" x="${10.050+i*6.500}" y="23" style="font-size:4px;font-weight:700">64</text></g>`).join('')}</g></svg></div><div class="pap d14-n"></div>`;
  const o=$('.one',st),S=$$('.sm',st),n=$('.d14-n',st),T=['One head: 2,362,368 numbers to learn.','Twelve heads: 2,362,368 again. The shelf is just as full.'];
  return states(ctl,['One head','Twelve heads'],i=>{o.style.transform=i?'translateY(-40px)':'none';S.forEach(e=>{e.style.transform=i?'none':'translateY(-40px)';$('text',e).style.opacity=i});$('text',o).style.opacity=1-i;n.textContent=T[i]},2600)};

/* 144 windows. The light is the share of attention, from 0 to 100% */
pics.house=(st,ctl)=>{
  const V=[G.prev,G.first,G.ind],w=5.6,h=3.15;
  st.innerHTML=`<div class="pap d14-p"><svg viewBox="0 0 92 45" aria-hidden="true"><rect x="21" y="2" width="69" height="41" rx="1.200" fill="#0b2239"/><g class="d14-win">${range(144).map(i=>`<rect x="${22.100+(i%12)*5.600}" y="${3.200+(11-Math.floor(i/12))*3.250}" width="4.800" height="2.550" rx=".4" fill="#ffd257"/>`).join('')}</g><rect class="d14-mv hot" x="-.7" y="-.7" width="6.200" height="3.950" rx=".9" fill="none" stroke="#e8431f" stroke-width="1.100"/><text x="10.500" y="6.300">layer 12</text><text x="10.500" y="42">layer 1</text></svg></div><div class="pap d14-n"></div>`;
  const R=$$('.d14-win rect',st),b=$('.hot',st),n=$('.d14-n',st),T=['Layer 5, head 12: 99% of its look goes to the token before.','Layer 8, head 3: 88% goes to the first token, whatever it is.','Text that repeats. Layer 6, head 2: 93% to what came next last time.'];
  return states(ctl,['Word before','First token','Earlier copy'],i=>{const v=V[i],m=v.indexOf(Math.max(...v));R.forEach((e,j)=>e.style.fillOpacity=.07+.93*v[j]/100);b.style.transform=`translate(${22.100+(m%12)*5.600}px,${3.200+(11-Math.floor(m/12))*3.250}px)`;n.textContent=T[i]},2700)};

/* one head, measured on these two texts: GPT-2, layer 6, head 6, the look of the last token */
pics.dog=(st,ctl)=>{
  const K=[{w:['My','friend','came','to','see','the','red'],a:0,t:'Nothing to copy: 100% rests on the first token.'},{w:['The','red','fox','ran','home','.','The','red'],a:2,t:'“The red” was here before. 91% jumps to “fox”, which came next.'}],b='#8a4b1e',d='#5f3212';
  st.innerHTML=`<div class="pap d14-p"><svg viewBox="0 0 92 45" aria-hidden="true"><path d="M3 30V15L12.500 6L22 15V30z" fill="#2a5296"/><path d="M1 16.500L12.500 5L24 16.500" fill="none" stroke="#0b2239" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.500 30v-7a5 5 0 0110 0v7z" fill="#0b2239"/><path d="M0 30h92v1.200H0z" fill="#6fb98f"/>
   <g class="d14-mv dg"><g class="d14-fa aw"><path d="M-7-8.500q-4-1-4-5" fill="none" stroke="${b}" stroke-width="1.800" stroke-linecap="round"/><path d="M-6.500-6h2v6h-2zM-3-6h2v6h-2zM1.500-6h2v6h-2zM4.500-6h2v6h-2z" fill="${d}"/><rect x="-7.500" y="-10" width="14" height="6" rx="3" fill="${b}"/><circle cx="7.500" cy="-11.500" r="3.500" fill="${b}"/><rect x="8.500" y="-12" width="5" height="3" rx="1.400" fill="${b}"/><circle cx="13" cy="-11.200" r=".8" fill="#0b2239"/><path d="M5-14.500q-2.500 1-1.500 5l2.500-1z" fill="${d}"/><circle cx="8.500" cy="-12.400" r=".6" fill="#0b2239"/></g><g class="d14-fa sl"><ellipse cx="-1" cy="-3.300" rx="7.500" ry="3.600" fill="${b}"/><circle cx="7" cy="-3" r="3.100" fill="${b}"/><rect x="8" y="-3" width="4.600" height="2.800" rx="1.300" fill="${b}"/><path d="M4.500-5.500q-2 1-1 5l2.600-1z" fill="${d}"/><path d="M7.500-3.600h1.600" stroke="#0b2239" stroke-width=".5"/><text x="13" y="-7" style="font-size:4px">z</text><text x="16.500" y="-11" style="font-size:5px">z</text></g></g>
   <g class="wd"></g></svg></div><div class="pap d14-n"></div>`;
  const g=$('.dg',st),aw=$('.aw',st),sl=$('.sl',st),W=$('.wd',st),n=$('.d14-n',st);
  return states(ctl,['New text','Text repeats'],i=>{const k=K[i],len=k.w.map(w=>w.length*2.250+3),gap=(88-len.reduce((a,b)=>a+b,0))/(k.w.length-1);let x=2;const X=len.map(l=>{const c=x+l/2;x+=l+gap;return c}),z=k.w.length-1;
    W.innerHTML=k.w.map((w,j)=>`${j===k.a||j===z?`<rect x="${X[j]-len[j]/2}" y="34.500" width="${len[j]}" height="7" rx="1.300" fill="${j===z?'#0b2239':'#e8431f'}"/>`:''}<text x="${X[j]}" y="39.500" style="${j===k.a||j===z?'fill:#fff;font-weight:700':''}">${w}</text>`).join('')+`<path d="M${X[z]} 33.500V27q0-3-3-3H${X[k.a]+(i?17:31)}" fill="none" stroke="#0b2239" stroke-width=".7" stroke-dasharray="1.800 1.400"/>`;
    g.style.transform=`translate(${i?X[k.a]:14}px,30px)`;aw.style.opacity=i;sl.style.opacity=1-i;n.textContent=k.t},3000)};

/* the object looks at every word; the string is as thick as the share. BERT */
pics.kite=(st,ctl)=>{
  const K=[{w:['She','drinks','hot','tea','with','milk'],o:3,s:[.04,.34,.03,0,.02,.04],t:'“tea” gives 34% to “drinks”. No other word gets more than 4%.'},{w:['The','dog','chased','a','small','grey','cat'],o:6,s:[.02,.02,.27,.10,.07,.03,0],t:'“cat” gives 27% to “chased”, four words away.'},{w:['He','reads','his','book','in','the','garden'],o:3,s:[.09,.42,.10,0,0,0,.01],t:'“book” gives 42% to “reads”, two words away.'}];
  st.innerHTML=`<div class="pap d14-p"><svg viewBox="0 0 92 45" aria-hidden="true"></svg></div><div class="pap d14-n"></div>`;const s=$('svg',st),n=$('.d14-n',st);
  return states(ctl,K.map(k=>'“'+k.w[k.o]+'”'),i=>{const k=K[i],len=k.w.map(w=>w.length*2.25+2.6),gap=(88-len.reduce((a,b)=>a+b,0))/(k.w.length-1);let x=2;const X=len.map(l=>{const c=x+l/2;x+=l+gap;return c}),kx=Math.min(72,Math.max(20,X[k.o]-(X[k.o]>46?8:-8))),top=k.s.indexOf(Math.max(...k.s));
    s.innerHTML=`<path d="M0 41.800H92V45H0z" fill="#6fb98f"/><g class="d14-k">${k.w.map((w,j)=>j===k.o?'':`<path d="M${kx} 17Q${(kx+X[j])/2+2} 28 ${X[j]} 34" fill="none" stroke="${j===top?'#e8431f':'#2a5296'}" stroke-width="${(.3+k.s[j]*7).toFixed(2)}" stroke-linecap="round" opacity="${j===top?1:.55}"/>`).join('')}</g><g class="kt"><path d="M${kx} 1.500L${kx+15} 9.500L${kx} 17.500L${kx-15} 9.500z" fill="#ffd257" stroke="#0b2239" stroke-width=".7" stroke-linejoin="round"/><text x="${kx}" y="11.200" style="font-weight:700;font-size:4.600px">${k.w[k.o]}</text></g>${k.w.map((w,j)=>j===k.o?`<rect x="${X[j]-len[j]/2}" y="35" width="${len[j]}" height="6" rx="1.200" fill="none" stroke="#8d97a3" stroke-width=".5" stroke-dasharray="1.500 1.200"/>`:`${j===top?`<rect x="${X[j]-len[j]/2}" y="34.800" width="${len[j]}" height="6.400" rx="1.300" fill="#e8431f"/>`:''}<text x="${X[j]}" y="39.500" style="${j===top?'fill:#fff;font-weight:700':''}">${w}</text>`).join('')}`;
    go($('.kt',s),[{transform:'translateY(24px)',opacity:0},{transform:'none',opacity:1}],{duration:900});go($('.d14-k',s),[{opacity:0},{opacity:1}],{duration:700,delay:500,fill:'backwards'});n.textContent=k.t},3000)};

/* twelve answers side by side, then the last table mixes them */
pics.loom=(st,ctl)=>{
  const x=i=>10+i*6.05,rows=9;
  st.innerHTML=`<div class="pap d14-p"><svg viewBox="0 0 92 45" aria-hidden="true"><rect x="5" y="2" width="82" height="3.200" rx="1.200" fill="#8c6f3a"/>${range(12).map(i=>`<rect x="${x(i)}" y="4" width="4.600" height="38" fill="${C12[i]}"/>`).join('')}<g class="wv">${range(rows).map(r=>`<g class="d14-mv" style="transition-delay:${r*90}ms">${range(12).map(c=>(r+c)%2?`<rect x="${x(c)-.75}" y="${8+r*3.750}" width="6.100" height="3" fill="${C12[(r*5+c*7+3)%12]}"/>`:'').join('')}<path d="M${x(0)-2} ${8+r*3.750+1.500}" /></g>`).join('')}</g></svg></div><div class="pap d14-n"></div>`;
  const g=$$('.wv>g',st),n=$('.d14-n',st),T=['Without the last table the loss jumps to 7.88. The model is lost.','With it: 3.36. Each new number holds a bit of all twelve.'];
  return states(ctl,['Side by side','Mixed'],i=>{g.forEach((e,r)=>{e.style.transform=i?'none':`translateX(${r%2?-96:96}px)`});n.textContent=T[i]},2600)};

/* 144 heads as blocks, layer 1 at the bottom. The tower leans 5.5 degrees for each point of loss */
pics.tower=(st,ctl)=>{
  const K=[[0,0,'All 144 heads on: loss 3.36.'],[24,1,'24 off, one in six: loss 3.54. It hardly leans.'],[48,3.5,'48 off, one in three: loss 4.00.'],[96,16,'96 off, two in three: loss 6.26. Little is left.']];
  st.innerHTML=`<div class="pap d14-p" style="overflow:hidden"><svg viewBox="0 0 92 45" aria-hidden="true"><path d="M0 43h92v2H0z" fill="#6fb98f"/><g class="d14-tw">${range(144).map(i=>{const L=Math.floor(i/12),h=i%12;return`<rect x="${31+h*2.5}" y="${43-(L+1)*2.900}" width="2.250" height="2.600" rx=".4" fill="${C12[L]}"/>`}).join('')}</g></svg></div><div class="pap d14-n"></div>`;
  const R=$$('.d14-tw rect',st),t=$('.d14-tw',st),n=$('.d14-n',st);
  return states(ctl,K.map(k=>k[0]?k[0]+' off':'All on'),i=>{const k=K[i],off=new Set(G.off.slice(0,k[0]));R.forEach((e,j)=>{const o=off.has(j);e.style.opacity=o?0:1;e.style.transform=o?`translateX(${j%12<6?-30:30}px)`:'none'});t.style.transform=`rotate(${k[1]}deg)`;n.textContent=k[2]},2300)};

/* any of the 144 heads: tap the map or move the sliders */
pics.off=el=>{
  const top=Math.max(...G.one),cw=27,ch=11.5,x=i=>3+(i%12)*cw,y=i=>2+(11-Math.floor(i/12))*ch;
  el.innerHTML=`<div class="d14-lab"><svg viewBox="0 0 328 142" role="img" aria-label="Map of 144 heads. The two sliders below choose one.">${G.one.map((v,i)=>`<rect x="${x(i)}" y="${y(i)}" width="${cw-2}" height="${ch-2}" rx="2" fill="${v>=200?'#d63c1a':v>=50?'#f2a33a':'#dbe0e6'}"/>`).join('')}<rect class="me" width="${cw+1}" height="${ch+1}" rx="3" fill="none" stroke="#0b2239" stroke-width="2.500"/></svg><div class="d14-sl"><label for="d14-l"></label><input id="d14-l" type="range" min="1" max="12" step="1"><label for="d14-h"></label><input id="d14-h" type="range" min="1" max="12" step="1"></div><div class="d14-br" role="status"></div></div>`;
  const s=$('svg',el),me=$('.me',el),[l,h]=$$('input',el),[tl,th]=$$('label',el),r=$('.d14-br',el);
  const draw=()=>{const i=(l.value-1)*12+ +h.value-1,v=G.one[i],b=G.base;tl.textContent='Layer '+l.value;th.textContent='Head '+h.value;me.setAttribute('x',x(i)-1.5);me.setAttribute('y',y(i)-1.5);
    r.innerHTML=[['Word before',G.prev[i]],['First token',G.first[i]],['Earlier copy',G.ind[i]]].map(([n,p])=>`<div><span>${n}</span><u style="width:${p}%"></u><span>${p}%</span></div>`).join('')+`<p>Off: the loss goes from ${b.toFixed(3)} to ${(b+v/10000).toFixed(3)}</p>`};
  s.onclick=e=>{const q=s.getBoundingClientRect(),cx=(e.clientX-q.left)/q.width*328,cy=(e.clientY-q.top)/q.height*142;h.value=1+Math.floor((cx-3)/cw);l.value=12-Math.floor((cy-2)/ch);draw()};l.oninput=h.oninput=draw;
  const m=G.one.indexOf(top);l.value=1+Math.floor(m/12);h.value=1+m%12;draw();return null};

pics.rise=el=>lineChart(el,{title:'Slow at first, then faster',name:'Heads off',labels:['0','12','24','36','48','60','72'],series:[{name:'Rise of the loss',data:[0,.07,.18,.39,.64,.95,1]}],source:'GPT-2 small, 2,048 tokens. Without any change the loss is 3.36.'});

DAY(14,{pics,src:['Measured on 25 Dec 2026 with GPT-2 small and BERT base uncased from Hugging Face (torch 2.16.0, transformers 5.27.1), on the test part of WikiText-2 (Salesforce/wikitext on Hugging Face). Average looks: 8,192 tokens in pieces of 512; each loss: 2,048 tokens','Grammar test: 1,200 sentences of 5 to 40 words from the test part of the English Web Treebank, https://github.com/UniversalDependencies/UD_English-EWT','Tiny layer with one or two heads: trained the same day, 1,500 steps, three runs each','Many heads, their number and cost: Vaswani and others 2017, https://arxiv.org/abs/1706.03762','What the heads of BERT look at: Clark and others 2019, https://arxiv.org/abs/1906.04341','Switching heads off: Michel and others 2019, https://arxiv.org/abs/1905.10650, and Voita and others 2019, https://arxiv.org/abs/1905.09418'],cards:[
 {kind:'cover',pic:'birds',t:'Many heads, many looks',p:'Each head reads the same words and looks at something else.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'film',t:'One look mixes two things',p:'“The cat waits at the house.” Who? And where?',deep:`
  <h3>In plain words</h3><p>You take two photos on the same piece of film. Both are there, but each is pale, and they lie on top of each other. With two cameras you get two clean photos.</p>
  <h3>Why one softmax is not enough</h3><p>Softmax turns scores into shares, and the shares always add up to 100%. The word “waits” wants to know who waits, and where. To see both, one head must split its 100%. And its answer is one single list of numbers: the average of what it saw.</p>
  <p>Equal shares need equal scores. A small gap is enough to lose one of the two:</p>
  <table class="r-num"><thead><tr><th>The cat’s score is higher by</th><th>cat</th><th>house</th></tr></thead><tbody><tr><th>0</th><td>50%</td><td>50%</td></tr><tr><th>1</th><td>73%</td><td>27%</td></tr><tr><th>2</th><td>88%</td><td>12%</td></tr><tr><th>3</th><td>95%</td><td>5%</td></tr><tr><th>5</th><td>99%</td><td>1%</td></tr></tbody></table>
  <pre><code>import numpy as np

def softmax(s):
  e = np.exp(s - np.max(s))
  return e / e.sum()

softmax(np.array([3, 0]))
<i># [0.95 0.05]</i></code></pre>
  <h3>A small test</h3><p>We trained a tiny attention layer. It sees 12 letters, two of them are marked, and it must name both in the right order.</p>
  <table class="r-num"><thead><tr><th>Layer</th><th>Both right</th></tr></thead><tbody><tr><th>1 head with 16 numbers</th><td>88%</td></tr><tr><th>2 heads with 8 numbers</th><td>100%</td></tr></tbody></table>
  <p>(Average of three runs.) The single head gave 48% to one letter and 51% to the other. So it is not blind: a mix still holds hints of both. But they are blurred.</p>
  <p>The authors of the transformer said it in one line in 2017: with a single head, “averaging inhibits this”. To inhibit means to hold back.</p>
  <p class="take">A head has one budget of 100%. A second question needs a second head.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'ribbon',t:'Cut into twelve parts',p:'12 × 64 = 768. Each part becomes a head of its own.',deep:`
  <h3>In plain words</h3><p>A team of twelve reads the same letter. Each person has a small notepad and one question. At the end they put the twelve notes side by side.</p>
  <h3>Step by step, in GPT-2 small</h3><ol><li>Three tables turn the 768 numbers of a token into a query, a key and a value (day 13). Each is 768 long.</li><li>All three are cut into 12 parts of 64 numbers.</li><li>Part 1 of the query meets only part 1 of the keys. So each head has scores and a softmax of its own.</li><li>Each head returns 64 numbers. Side by side they are 768 again.</li><li>One more table mixes them (card 8).</li></ol>
  <h3>A common mistake</h3><p>“Head 1 sees only the first 64 numbers of the word.” No. The cut comes <b>after</b> the tables. Each of the 64 numbers in a query was calculated from all 768 numbers of the word.</p>
  <h3>The whole thing in code</h3><pre><code>def heads(x, n, Wq, Wk, Wv, Wo):
  T, d = x.shape
  cut = lambda z: z.view(
    T, n, d // n).transpose(0, 1)
  q = cut(x @ Wq)
  k = cut(x @ Wk)
  v = cut(x @ Wv)
  s = q @ k.transpose(1, 2)
  a = (s / (d // n)**.5).softmax(-1)
  z = (a @ v).transpose(0, 1)
  return z.reshape(T, d) @ Wo</code></pre>
  <p>x is a PyTorch tensor with one row for each token. The cut is only <code>view</code>: the numbers stay where they are, they are just read in groups. (GPT also hides the later words; that is left out here.)</p>
  <p class="take">Nothing is thrown away. The same 768 numbers work as twelve small teams.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'shelf',t:'Twelve weigh the same',p:'Twelve narrow heads fill the same shelf as one wide head.',deep:`
  <h3>In plain words</h3><p>One thick book or twelve thin ones: if the pages are the same, the shelf is equally full.</p>
  <h3>Count the numbers to learn</h3><p>Four tables, for query, key, value and the mix at the end, each 768 × 768. Plus 768 small offsets for each table.</p>
  <pre><code>import torch.nn as nn

def size(heads):
  m = nn.MultiheadAttention(
    768, heads)
  return sum(p.numel()
    for p in m.parameters())

size(1), size(12)
<i># (2362368, 2362368)</i></code></pre>
  <h3>And the time?</h3><p>The number of multiplications is the same too. But softmax runs twelve times. For 1,024 tokens on four processor cores, one wide head took 7.9 ms and twelve narrow heads 13.6 ms. So: the same size, and somewhat slower here.</p>
  <h3>What does grow</h3><p>The maps. For 1,024 tokens, one head has about a million scores, twelve heads have twelve million. Good programs never write these maps down in full (day 28).</p>
  <h3>Why not 768 heads, then?</h3><p>Each would have a single number to work with. The first transformer paper tried several cuts of its 512 numbers. The score is BLEU, for translation; higher is better:</p>
  <table class="r-num"><thead><tr><th>Heads</th><th>Numbers each</th><th>BLEU</th></tr></thead><tbody><tr><th>1</th><td>512</td><td>24.9</td></tr><tr><th>4</th><td>128</td><td>25.5</td></tr><tr><th>8</th><td>64</td><td>25.8</td></tr><tr><th>16</th><td>32</td><td>25.8</td></tr><tr><th>32</th><td>16</td><td>25.4</td></tr></tbody></table>
  <h3>Look ahead</h3><p>When a model writes, it must keep the keys and values of every head in memory. Newer models let several heads share them. Days 68 and 69 show how.</p>
  <p class="take">More heads are not more numbers. They are more separate looks with the same numbers.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'house',t:'Heads have habits',p:'144 windows, 144 heads of GPT-2. Bright means: looks there most.',deep:`
  <h3>In plain words</h3><p>In a house at night you see who is in the kitchen and who is reading. Here each floor is a layer and each window a head. GPT-2 small has 12 × 12 = 144.</p>
  <h3>What we measured</h3><p>We let GPT-2 read 8,192 tokens of Wikipedia. For each head we took the average share that goes to the token before and to the very first token. For copies, we gave it 100 random tokens twice in a row, and looked at the second round.</p>
  <table><thead><tr><th>Habit</th><th>Strongest head</th><th>Share</th></tr></thead><tbody><tr><th>Token before</th><td>layer 5, head 12</td><td>99%</td></tr><tr><th>First token</th><td>layer 8, head 3</td><td>88%</td></tr><tr><th>What came next last time</th><td>layer 6, head 2</td><td>93%</td></tr><tr><th>The same token, earlier</th><td>layer 1, head 6</td><td>71%</td></tr><tr><th>Itself</th><td>layer 1, head 4</td><td>85%</td></tr></tbody></table>
  <p>Nobody gave the heads these jobs. They grew while the model learned to guess the next token.</p>
  <h3>See it yourself</h3><pre><code>from transformers import (
  AutoModel, AutoTokenizer)

n = "gpt2"
t = AutoTokenizer.from_pretrained(n)
m = AutoModel.from_pretrained(
  n, attn_implementation="eager")
s = "She opened the old wooden door"
x = t(s, return_tensors="pt")
a = m(**x, output_attentions=True)
<i># layer 5, head 12 (from 0: 4, 11)</i>
a = a.attentions[4][0, 11]
a.diagonal(-1)
<i># 1.0000 0.9999 0.9998 ...</i></code></pre>
  <p>The code counts from 0, this page from 1.</p>
  <h3>Many windows look alike</h3><p>In 51 of the 144 heads, more than half of the look goes to the first token. It is rarely an important word. The next card shows what they are doing there.</p>
  <p class="take">Say “this head often looks at …”, and measure it on much text. One pretty example proves little.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'dog',t:'Some heads wait',p:'They rest on the first token until their moment comes.',deep:`
  <h3>In plain words</h3><p>A guard dog sleeps at its house most of the day. That does not mean it has no job. It means that nothing has happened yet.</p>
  <h3>Why must it rest somewhere?</h3><p>Softmax always hands out 100%. A head cannot say “nothing here for me”. So many heads learn to put their share on a harmless place. In GPT-2 this is the first token (day 73 is about it).</p>
  <h3>The same five heads, two texts</h3><table class="r-num"><thead><tr><th>Head</th><th>Normal text: first token</th><th>Repeated text: the right place</th></tr></thead><tbody><tr><th>L6 H2</th><td>87%</td><td>93%</td></tr><tr><th>L6 H6</th><td>52%</td><td>93%</td></tr><tr><th>L7 H10</th><td>75%</td><td>93%</td></tr><tr><th>L8 H11</th><td>73%</td><td>91%</td></tr><tr><th>L8 H3</th><td>88%</td><td>84%</td></tr></tbody></table>
  <p>(L = layer, H = head.)</p>
  <h3>Do they matter?</h3><p>We took 16 pieces of 128 tokens and gave each piece twice in a row. Then we froze these five heads: each gave only its average answer. The number is the loss, lower is better (day 8).</p>
  <table class="r-num"><thead><tr><th>Text</th><th>All on</th><th>Five frozen</th></tr></thead><tbody><tr><th>New to the model</th><td>3.91</td><td>3.96</td></tr><tr><th>The same text again</th><td>0.16</td><td>2.43</td></tr></tbody></table>
  <p>On new text you hardly notice it. On a repeated text the model loses most of its gift for copying. Such a head is called an induction head; day 78 shows how it is built.</p>
  <h3>Where this bites</h3><p>You test a smaller model on simple texts and all looks fine. Then a user pastes a table, a name that comes back, or code with repeated lines. Test on the texts of your users.</p>
  <p class="take">A head that seems idle may be waiting for its moment.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'kite',t:'One head finds the verb',p:'In BERT, one head ties each object to its verb.',deep:`
  <h3>In plain words</h3><p>A verb needs something to act on. You drink tea, you read a book. This “something” is called the object. One head holds the two together like a string holds a kite.</p>
  <h3>How we tested it</h3><p>We took 1,200 English sentences in which people had marked the grammar by hand. BERT read them. For each object we asked: which word does this head look at most? On one half of the sentences we chose the best of the 144 heads. On the other half we tested it.</p>
  <table class="r-num"><thead><tr><th>From, to</th><th>Best head</th><th>Right</th><th>Simple rule</th></tr></thead><tbody><tr><th>object, verb</th><td>L8 H10</td><td>85%</td><td>36%</td></tr><tr><th>“the”, noun</th><td>L8 H11</td><td>95%</td><td>53%</td></tr><tr><th>adjective, noun</th><td>L4 H10</td><td>85%</td><td>71%</td></tr><tr><th>subject, verb</th><td>L8 H2</td><td>62%</td><td>41%</td></tr></tbody></table>
  <p>The simple rule always takes the same distance, for example “the verb is two words back”.</p>
  <p>Clark and others found the same head in 2019, with other sentences: 86.8% for objects.</p>
  <h3>Where is the rest of the 100%?</h3><p>“tea” gives its words 48% in total. The other 52% goes to the two marks that BERT puts around each text, [CLS] and [SEP]. They are a resting place, like the first token in GPT-2.</p>
  <h3>And where it fails</h3><p>“We bought two tickets and a map”: “map” gives 13% to “and” and 12% to “bought”. One head is not a grammar book.</p>
  <p class="take">BERT only learned to fill gaps (day 18). The grammar came along, because it helps.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'loom',t:'The last table mixes them',p:'Twelve answers become one cloth, for all the layers above.',deep:`
  <h3>In plain words</h3><p>Twelve people have written notes. If you only pin them side by side, nobody combines them. An editor reads all twelve and writes one text.</p>
  <h3>What the table does</h3><p>After the join, numbers 1 to 64 come from head 1, numbers 65 to 128 from head 2, and so on. The last table is 768 × 768, usually called W<sub>O</sub> (O for output). Each new number is a weighted sum of all 768. So one number can use what several heads have found.</p>
  <h3>We took it away</h3><p>GPT-2 read 2,048 tokens of Wikipedia, with a change in all 12 layers. Lower is better:</p>
  <table class="r-num"><thead><tr><th>Change</th><th>Loss</th></tr></thead><tbody><tr><th>Nothing</th><td>3.36</td></tr><tr><th>All heads silent</th><td>7.45</td></tr><tr><th>No last table, only the join</th><td>7.88</td></tr><tr><th>The twelve answers swapped</th><td>8.50</td></tr></tbody></table>
  <p>Without the table, it is worse than with no heads at all. The rest of the model was trained with the table: it expects each kind of note in its own place.</p>
  <h3>Another way to say it</h3><p>You can cut the table into 12 strips of 64 rows, one for each head. Then each head writes its own 768 numbers, and the twelve are simply added. It is the same sum. That is why we can switch off one head and leave the others alone, as on the next card.</p>
  <h3>Where you meet it</h3><p>In code the table is often called <code>o_proj</code>, <code>c_proj</code> or <code>out_proj</code>. When you fine-tune with LoRA (day 25), it is one of the tables you can choose.</p>
  <p class="take">Split to look, join to answer, mix to share.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',lab:'off',t:'Few heads are missed',p:'Switch off any of the 144. The red ones hurt.',deep:`
  <h3>What you see</h3><p>Each row is a layer, layer 1 at the bottom. Each box is a head. “Off” means: its 64 numbers are set to zero. The loss says how badly GPT-2 guesses the next token; higher is worse.</p>
  <h3>Counted</h3><table class="r-num"><thead><tr><th>The loss rises by</th><th>Heads</th></tr></thead><tbody><tr><th>under 0.005 (grey)</th><td>47</td></tr><tr><th>0.005 to 0.02 (orange)</th><td>63</td></tr><tr><th>0.02 or more (red)</th><td>34</td></tr></tbody></table>
  <p>For 13 heads the loss even fell a little. The middle one of all 144 costs only 0.008, on a loss of 3.62.</p>
  <h3>Be careful with the red ones</h3><p>Layer 1, head 11 costs 1.95. That looks like the most important head of all. But try it another way: do not send zero, send its <b>average</b> answer instead.</p>
  <table class="r-num"><thead><tr><th>Head</th><th>Zero</th><th>Average</th></tr></thead><tbody><tr><th>L1 H11</th><td>+1.95</td><td>+0.04</td></tr><tr><th>L1 H1</th><td>+1.31</td><td>−0.01</td></tr><tr><th>L1 H6</th><td>+0.86</td><td>+0.11</td></tr><tr><th>L1 H2</th><td>+0.09</td><td>+0.68</td></tr></tbody></table>
  <p>Head 11 says nearly the same thing for every token. The later layers count on this constant part. Take it away, and they stumble, although no news about the text is lost. For head 2 it is the other way round: its answer changes from token to token, and that is what the model needs.</p>
  <h3>For your own tests</h3><p>The same question comes up when you test which part of a system matters: a step in a pipeline, a source in a search. Ask first what stands in its place when it is gone.</p>
  <p class="take">“What happens without it?” has no single answer. It depends on what you put there instead.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'tower',t:'Pull out many, it leans',p:'We switched off the least missed heads first.',deep:`
  <h3>In plain words</h3><p>You can pull many blocks out of a tower before it falls. It depends on which ones. Each layer has its colour here; layer 1 is at the bottom.</p>
  <h3>How we chose</h3><p>First we switched off each head alone, on one text. Then we removed them in that order, the least missed first, and tested on another text.</p>
  <div data-live="rise"></div>
  <h3>The order matters</h3><table class="r-num"><thead><tr><th>Heads off</th><th>Least missed</th><th>By chance</th></tr></thead><tbody><tr><th>24</th><td>3.54</td><td>4.66</td></tr><tr><th>48</th><td>4.00</td><td>6.19</td></tr><tr><th>96</th><td>6.26</td><td>7.04</td></tr></tbody></table>
  <p>(By chance: the average of three draws.) So there is no free lunch in GPT-2: the loss rises from the first dozen on, but slowly.</p>
  <h3>What others found</h3><ul><li><b>Michel and others, 2019:</b> about 20% of the heads of a translation model and 40% in BERT could go without a clear loss. Some layers worked with a single head.</li><li><b>Voita and others, 2019:</b> 38 of 48 heads in the reading half of a translation model were removed, for only 0.15 points of BLEU. They let the model train on while the heads went, so the others could take over the work.</li></ul>
  <h3>Is the model faster then?</h3><p>Not by itself. A head that is multiplied by zero still costs time. You must really cut its rows and columns out of the tables. Day 128 is about cutting.</p>
  <h3>Why train so many, then?</h3><p>One common explanation: before the training nobody knows which heads will find a good job. Many tries raise the chance.</p>
  <p class="take">Many heads help while learning. Fewer are needed afterwards, but which ones, only a test can tell.</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['A model goes from 1 head to 12, still with 768 numbers. How much larger does it get?',[['Twelve times larger',0,'Each head is twelve times narrower. That cancels out.'],['Not at all',1,'Yes. 2,362,368 numbers in both cases.'],['It gets smaller',0,'The tables keep their size, 768 × 768.']]],
  ['What can head 1 see of a word?',[['Only its first 64 numbers',0,'The cut comes after the tables, and they read all 768.'],['All 768 numbers, through its own tables',1,'Yes. It turns them into 64 numbers of its own.'],['Only words at the start of the text',0,'Each head can look at every word that is allowed.']]],
  ['A head looks at the first token nearly all the time. What do you know?',[['It is useless and can go',0,'Perhaps not. Some of these heads wake up when a text repeats.'],['The first word is the most important',0,'Hardly. It is a resting place, whatever the word is.'],['It may be resting',1,'Yes. Softmax must put its 100% somewhere.']]]]},

 {kind:'end',t:'Many small looks, one answer',p:'Each head asks its own question. The last table brings the answers together.'}
]});
}
