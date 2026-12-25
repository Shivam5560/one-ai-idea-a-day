// Day 16. Measured on 26 Dec 2026 with GPT-2 small (torch 2.16.0, transformers 5.27.1): what each part of a block adds, what happens when a part is taken out or blocks change places, and small networks trained with and without the skip line and the norm.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d16-line{position:absolute;left:50%;bottom:140px;translate:-50% 0;width:min(96vw,480px,52vh);aspect-ratio:100/72}.d16-line svg{width:100%;height:100%;overflow:visible;display:block}.d16-line text{font:700 4.8px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}
.d16-go{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d16-p{left:4cqw;right:4cqw;top:4cqw;height:45cqw;overflow:hidden}.d16-p svg{width:100%;height:100%;display:block}.d16-p text{font:600 4.4px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d16-p text.b{font-weight:700}
.d16-n{left:4cqw;right:4cqw;top:51cqw;height:11.5cqw;padding:1cqw 3cqw;text-align:center;font-weight:600;display:grid;place-items:center;line-height:1.28;text-wrap:balance}
.d16-mv{transition:transform .9s var(--out),opacity .5s}
.d16-lab{display:grid;gap:10px}.d16-lab svg{width:100%;display:block}.d16-lab svg text{font:600 4.5px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d16-lab .d16-pt{transition:opacity .3s}
.d16-sw{display:grid;grid-template-columns:1fr 1fr;gap:8px}.d16-sw button{min-height:44px;border-radius:12px;border:2px solid var(--line);font-weight:700;font-size:15px;display:flex;align-items:center;justify-content:space-between;padding:0 12px;color:var(--grey)}.d16-sw button[aria-pressed=true]{border-color:var(--ink);color:var(--ink)}.d16-sw i{width:34px;height:20px;border-radius:20px;background:#b9b09c;position:relative;transition:background .2s}.d16-sw i::after{content:"";position:absolute;left:2px;top:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform .2s}.d16-sw [aria-pressed=true] i{background:#1f8a70}.d16-sw [aria-pressed=true] i::after{transform:translateX(14px)}
.d16-ls{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;align-items:center;font-weight:600;font-size:15px}.d16-ls b{font:800 26px/1 Figtree,sans-serif;font-variant-numeric:tabular-nums;min-width:2.2em}.d16-ls u{height:16px;border-radius:4px;background:#e9e3d4;overflow:hidden}.d16-ls u i{display:block;height:100%;transition:width .5s var(--out),background .3s}
.d16-tx{font-weight:600;font-size:15px;line-height:1.35;height:2.8em;overflow:hidden;overflow-wrap:anywhere}.d16-tx b{color:#b8300f}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
</style>`);
const pics={},A='#e8431f',W='#ffd257',N='#1b3663';
/* two workers beside the line, used on the cover */
const silo=(x,c,t,w)=>`<path d="M${x-w/2+2} 34v29M${x+w/2-2} 34v29" stroke="#8c6f3a" stroke-width="2"/><rect x="${x-w/2}" y="14" width="${w}" height="21" rx="1.500" fill="#fffdf7" stroke="#0b2239" stroke-width=".6"/><path d="M${x-w/2-2} 14.500L${x} 4L${x+w/2+2} 14.500z" fill="${N}"/><rect x="${x-w/2}" y="29.500" width="${w}" height="5.500" fill="${c}"/><text x="${x}" y="24.500">${t}</text><path d="M${x-5} 35h10l-1.500 3h-7z" fill="#0b2239"/>`;

/* cover: the word rides straight on; two workers put something on top */
pics.cart=p=>{
  p.innerHTML=land('noon',{w:900,h:1100,seed:29,hy:.6,sun:[720,500,46],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.32,hy,s,o),near:(c,w,h)=>`<path fill="${c.m}" d="M0 ${h}V${h*.62}Q${w*.3} ${h*.6} ${w*.6} ${h*.625}T${w} ${h*.61}V${h}Z"/><path fill="${c.n}" d="M0 ${h}V${h*.75}Q${w*.35} ${h*.735} ${w*.6} ${h*.755}T${w} ${h*.74}V${h}Z"/>`})
   +`<div class="d16-line"><svg viewBox="0 0 100 72" aria-hidden="true"><path d="M-40 66H140" stroke="#0b2239" stroke-width="1.400"/><path d="M-40 68.500H140" stroke="#8c6f3a" stroke-width="2.600" stroke-dasharray="2 3"/>${silo(29,A,'Attention',28)}${silo(66,W,'Wide layer',30)}<g class="ct"><g class="b2"><rect x="-6" y="41" width="12" height="5" rx=".8" fill="${W}" stroke="#0b2239" stroke-width=".5"/></g><g class="b1"><rect x="-6" y="46" width="12" height="3.500" rx=".8" fill="${A}" stroke="#0b2239" stroke-width=".5"/></g><rect x="-6.500" y="49.500" width="13" height="8.500" rx="1" fill="#fffdf7" stroke="#0b2239" stroke-width=".5"/><text y="55.600">cat</text><path d="M-9 58h18v3h-18z" fill="${N}"/><circle cx="-5" cy="63" r="2.600" fill="#0b2239"/><circle cx="5" cy="63" r="2.600" fill="#0b2239"/></g></svg></div><button class="pill d16-go">Run again</button>`;
  const c=$('.ct',p),b=[$('.b1',p),$('.b2',p)],set=x=>c.setAttribute('transform',`translate(${x} 0)`),drop=(e,k)=>{e.setAttribute('transform',`translate(0 ${-9*(1-k)})`);e.setAttribute('opacity',k?1:0)};
  set(90);
  const run=runner(async s=>{if(RM.matches){set(90);b.forEach(e=>drop(e,1));return}b.forEach(e=>drop(e,0));const go2=(a,z,ms)=>tween(s,ms,k=>set(a+(z-a)*ease(k)));set(8);await s.w(400);await go2(8,29,1000);await tween(s,350,k=>drop(b[0],Math.max(.01,k*k)));await s.w(500);await go2(29,66,1200);await tween(s,350,k=>drop(b[1],Math.max(.01,k*k)));await s.w(500);await go2(66,90,900)});
  $('.d16-go',p).onclick=()=>run();return run};

/* measured in block 1: "cat" became "dog". Which words get another answer? */
pics.talk=(st,ctl)=>{
  const w=['The','cat','sat','on','the','mat'],x=i=>9.500+i*14.600,T=['One word changes: “cat” becomes “dog”.','Attention: every word after it gets a new answer.','Wide layer: only the changed word gets a new answer.'];
  st.innerHTML=`<div class="pap d16-p"><svg viewBox="0 0 92 45" aria-hidden="true"><g class="ar d16-mv">${[2,3,4,5].map(i=>`<path d="M${x(1)} 13.500Q${(x(1)+x(i))/2} ${8-i*2.200} ${x(i)} 13.500" fill="none" stroke="${A}" stroke-width="1.100" stroke-linecap="round"/>`).join('')}</g>${w.map((_,i)=>`<g class="pp"><path d="M${x(i)-5} 34v-6a5 5.500 0 0110 0v6z"/><circle cx="${x(i)}" cy="18.500" r="4.400"/></g>`).join('')}<g class="gw d16-mv">${range(5).map(i=>`<rect x="${x(i)+6.700}" y="9" width="1.200" height="26" fill="#58b3c8"/>`).join('')}</g><path d="M2 35h88" stroke="#8c6f3a" stroke-width="1.500"/>${w.map((t,i)=>`<text class="b" x="${x(i)}" y="41.500">${t}</text>`).join('')}</svg></div><div class="pap d16-n"></div>`;
  const P=$$('.pp',st),t=$$('text',st),a=$('.ar',st),g=$('.gw',st),n=$('.d16-n',st);
  return states(ctl,['Change','Attention','Wide layer'],i=>{P.forEach((e,j)=>{const hot=i===1?j>0:j===1;e.setAttribute('fill',hot?A:'#8d97a3');if(hot)go(e,[{transform:'translateY(0)'},{transform:'translateY(-2.500px)'},{transform:'none'}],{duration:450,delay:i===1?j*110:0})});t[1].textContent='dog';t[1].style.fill='#b8300f';if(!i)go(t[1],[{opacity:0},{opacity:1}],{duration:600});a.style.opacity=i===1?1:0;g.style.transform=i===2?'none':'translateY(-40px)';n.textContent=T[i]},2500)};

/* five of the 768 numbers of "mat" in block 6 of GPT-2: what comes in, what attention adds, what the wide layer adds */
pics.sum=(st,ctl)=>{
  const V=[[-1.05,-.41,.32],[1.15,-.66,-.03],[-.11,.49,-.65],[1.83,.39,-.76],[2.04,-.56,.44]],C=[N,A,'#d69a00'],y=v=>25.5-v*8.6,f=v=>v.toFixed(2).replace('-','−'),T=['The word “mat” comes in. Five of its 768 numbers.','Attention adds a little to each. The rest stays.','The wide layer adds its part. This goes to block 7.'];
  st.innerHTML=`<div class="pap d16-p"><svg viewBox="0 0 92 45" aria-hidden="true">${V.map((v,i)=>{let a=0;const X=5+i*17.200;return v.map((d,j)=>{const b=a+d,r=`<rect class="q${j}" x="${X+j*4.600}" y="${Math.min(y(a),y(b))}" width="4.400" height="${Math.max(.5,Math.abs(d)*8.6)}" fill="${C[j]}" style="transform-box:fill-box;transform-origin:50% ${d>0?100:0}%"/>`;a=b;return r}).join('')+`<text class="b" x="${X+6.800}" y="44"></text>`}).join('')}<path d="M2 25.5h88" stroke="#0b2239" stroke-width=".5"/></svg></div><div class="pap d16-n"></div>`;
  const n=$('.d16-n',st),t=$$('text',st),Q=range(3).map(j=>$$('.q'+j,st));let was=-1;
  return states(ctl,['Comes in','+ attention','+ wide layer'],i=>{Q.forEach((q,j)=>q.forEach((e,k)=>{e.style.opacity=j<=i?1:0;if(j===i&&i>was||j===i&&!i)go(e,[{transform:'scaleY(0)'},{transform:'none'}],{duration:600,delay:k*90,fill:'backwards'})}));was=i;t.forEach((e,k)=>e.textContent=f(V[k].slice(0,i+1).reduce((a,b)=>a+b,0)));n.textContent=T[i]},2600)};

/* length of the vectors that enter block 6, drawn to scale: 2,897 and 78 and 72 */
pics.balloons=(st,ctl)=>{
  const K=[['The','2,897',[36,24,40],[17,20,12]],['cat','78',[84,9,1.080],[46,20,12]],['on','72',[84,29,1],[75,20,12]]],T=['Before: the first word is 37 times as long as “cat”.','After: all three have the length 27.7.'],F=['#e98a5b','#ffd257','#6fb98f'];
  st.innerHTML=`<div class="pap d16-p"><svg viewBox="0 0 92 45" aria-hidden="true">${K.map((k,i)=>`<g class="d16-mv bl"><path d="M0 .9L-.15 1.150H.15z" fill="${F[i]}"/><circle r="1" fill="${F[i]}"/><ellipse cx="-.4" cy="-.45" rx=".16" ry=".25" fill="#fff" opacity=".6" transform="rotate(35 -.4 -.45)"/></g>`).join('')}${K.map(k=>`<g class="d16-mv tx"><text class="b">${k[0]}</text><text y="5.500"></text></g>`).join('')}</svg></div><div class="pap d16-n"></div>`;
  const b=$$('.bl',st),x=$$('.tx',st),n=$('.d16-n',st);
  return states(ctl,['Before the norm','After'],i=>{K.forEach((k,j)=>{const[a,c,r]=k[2+i];b[j].style.transform=`translate(${a}px,${c}px) scale(${r})`;x[j].style.transform=`translate(${a}px,${c+(i||!j?-.5:6)}px)`;$$('text',x[j])[1].textContent=i?'27.7':k[1]});n.textContent=T[i]},2900)};

/* one tile = 768 x 768 = 589,824 numbers. The norms, 3,072 numbers, to the same scale */
pics.tiles=(st,ctl)=>{
  const L=['query','key','value','mix'],T=['Attention: four tables, 2.4 million numbers.','Wide layer: 768 to 3,072 and back. 4.7 million numbers.','Both norms: 3,072 numbers. One small crumb.'],w=14,h=18.300;
  st.innerHTML=`<div class="pap d16-p"><svg viewBox="0 0 92 45" aria-hidden="true">${range(12).map(i=>{const at=i<4,c=at?i%2:2+(i-4)%4,r=at?i>>1:(i-4)>>2,X=2+c*w+(at?0:4),Y=2.500+r*(h+2.600);return`<g class="d16-mv ti"><rect x="${X}" y="${Y}" width="${w-.8}" height="${h}" rx="1" fill="${at?A:W}"/>${at?`<text class="b" x="${X+6.600}" y="${Y+10.700}" style="fill:#fff">${L[i]}</text>`:''}</g>`}).join('')}<text class="b wt" x="61.500" y="13.200">768 → 3,072</text><text class="b wt" x="61.500" y="34.100">3,072 → 768</text><g class="d16-mv cr"><rect x="31.200" y="21.500" width="1.200" height="1.050" fill="#0b2239"/><circle cx="31.800" cy="22" r="4.600" fill="none" stroke="#0b2239" stroke-width="1.100"/><path d="M35 25.300l4 4" stroke="#0b2239" stroke-width="1.800" stroke-linecap="round"/></g></svg></div><div class="pap d16-n"></div>`;
  const t=$$('.ti',st),wt=$$('.wt',st),c=$('.cr',st),n=$('.d16-n',st);
  return states(ctl,['Attention','Wide layer','Norms'],i=>{t.forEach((e,j)=>{const on=i<2&&(j>3)===!!i;e.style.opacity=on?1:.16;if(on)go(e,[{opacity:0,transform:'translateY(-5px)'},{opacity:1,transform:'none'}],{duration:450,delay:(j>3?j-4:j)*90,fill:'backwards'})});wt.forEach(e=>e.style.opacity=i===1?1:0);c.style.opacity=i===2?1:0;if(i===2)go(c,[{transform:'translate(20px,14px)',opacity:0},{transform:'none',opacity:1}],{duration:900});n.textContent=T[i]},2400)};

/* measured: all 16 settings of block 6. Order: attention, wide layer, norm, skip line -> loss and the text GPT-2 writes on */
pics.parts=el=>{
  const M={1111:[3.62,'the chicken. I love it. I'],1110:[15.70,'------,—'],1101:[14.54,'selvesselvesselvesselvesselves…'],1100:[14.61,'selvesselvesselvesselvesselves…'],1011:[3.73,'the chicken, which is a very good'],1010:[14.88,'and and and and and and and and'],1001:[14.02,'eteriaeteriaeteriaeteriaeteria…'],1000:[14.88,'and and and and and and and and'],'0111':[3.71,'the chicken. I love it. I'],'0110':[15.78,'........................'],'0101':[10.69,'……………………'],'0100':[12.73,'(only empty lines)'],'0011':[3.81,'the chicken, but I’ve never had'],'0010':[14.88,'and and and and and and and and'],'0001':[3.81,'the chicken, but I’ve never had'],'0000':[14.88,'and and and and and and and and']},on=[1,1,1,1];
  const box=(x,c,t)=>`<rect x="${x}" y="3" width="25" height="13" rx="2" fill="${c}"/><text x="${x+12.500}" y="11" style="font-weight:700">${t}</text>`,wire=(x,k)=>`<path class="d16-pt p${k}" d="M${x} 30V9.500h16M${x+31} 9.500h7V26" fill="none" stroke="#0b2239" stroke-width="1"/>`;
  el.innerHTML=`<div class="d16-lab"><svg viewBox="0 0 100 37" aria-hidden="true">${wire(5,0)}${wire(52,1)}<path class="d16-pt p3" d="M5 30H38M48 30H85" stroke="${N}" stroke-width="2.600"/><path d="M0 30H5M85 30H100M43 30H52M90 30H97" stroke="${N}" stroke-width="2.600"/><path d="M96 26.500L100 30L96 33.500" fill="none" stroke="${N}" stroke-width="2"/><g class="d16-pt p0">${box(13,'#f59a80','Attention')}</g><g class="d16-pt p1">${box(60,W,'Wide')}</g><g class="d16-pt p2"><circle cx="5" cy="20" r="3.600" fill="#6fb98f" stroke="#0b2239" stroke-width=".7"/><circle cx="52" cy="20" r="3.600" fill="#6fb98f" stroke="#0b2239" stroke-width=".7"/></g><g fill="#fff" stroke="#0b2239" stroke-width=".9"><circle cx="43" cy="30" r="4"/><circle cx="90" cy="30" r="4"/><path d="M40.800 30h4.400M43 27.800v4.400M87.800 30h4.400M90 27.800v4.400"/></g></svg><div class="d16-sw">${['Attention','Wide layer','Norms','Skip line'].map(t=>`<button aria-pressed="true">${t}<i></i></button>`).join('')}</div><div class="d16-ls" role="status"><b></b><u><i></i></u><small class="sm">loss</small><small class="sm"></small></div><p class="d16-tx"></p></div>`;
  const B=$$('.d16-sw button',el),b=$('.d16-ls b',el),u=$('.d16-ls u i',el),s=$$('.d16-ls small',el)[1],x=$('.d16-tx',el);
  const draw=()=>{const[l,t]=M[on.join('')];B.forEach((e,i)=>e.setAttribute('aria-pressed',!!on[i]));on.forEach((v,i)=>$$('.p'+i,el).forEach(e=>e.style.opacity=v?1:.1));b.textContent=l.toFixed(2);u.style.width=l/16*100+'%';u.style.background=l>5?A:'#1f8a70';s.textContent=l>10.82?'worse than a blind guess (10.82)':l>5?'nearly a blind guess (10.82)':'GPT-2 still works';x.innerHTML='My favourite food is <b></b>';$('b',x).textContent=t};
  B.forEach((e,i)=>e.onclick=()=>{on[i]=1-on[i];draw()});draw();return null};
/* real training runs, first of three: loss after 0, 50, 100, 200, 300 and 400 steps of size 0.02. nan = the numbers overflowed */
pics.sledge=(st,ctl)=>{
  const R=[[4.988,2.599,2.513,2.31,2.196,2.119],[5.189,3.18,3.164,3.168,3.165,3.168],[5.39,2.554,2.457,2.385]],S=[0,50,100,200,300,400],x=q=>7+q*.185,y=v=>5+(5.4-v)*9.2,T=['With both, the loss slides down to 2.12.','No skip line: stuck at 3.17. It learned hardly anything.','No norm: all goes well, then the numbers explode.'],L=['2.12','3.17','crash'];
  st.innerHTML=`<div class="pap d16-p" style="background:#cfe6f3"><svg viewBox="0 0 92 45" aria-hidden="true"><path class="sn" fill="#fffdf7" stroke="#8fb4cc" stroke-width=".7"/><g class="sg"><g class="si"><path d="M-5 0h9q2.500 0 2.500-2.500" fill="none" stroke="#0b2239" stroke-width="1.100" stroke-linecap="round"/><path d="M-3.500 0v-2.200M2 0v-2.200M-4.500-2.500h8" stroke="#8c6f3a" stroke-width="1.300"/><path d="M-3-3.200h5.500v-4a2.700 2.700 0 00-5.500 0z" fill="${A}"/><circle cx="-.2" cy="-11" r="2.300" fill="#f3c9a5" stroke="#0b2239" stroke-width=".4"/><path d="M-2.600-11.300a2.400 2.400 0 014.800 0z" fill="${N}"/></g></g><g class="bm d16-mv"><path d="M0-9l2 5 5-2.500-2 5 5 2-5 2 2 5-5-2.500-2 5-2-5-5 2.500 2-5-5-2 5-2-2-5 5 2.500z" fill="${A}"/></g><text class="b" x="74" y="8">loss</text><text class="b lv" x="74" y="16" style="font-size:7.500px"></text></svg></div><div class="pap d16-n"></div>`;
  const sn=$('.sn',st),g=$('.sg',st),b=$('.bm',st),lv=$('.lv',st),n=$('.d16-n',st);
  const at=(r,q)=>{let i=1;while(i<r.length-1&&S[i]<q)i++;const k=Math.min(1,(q-S[i-1])/(S[i]-S[i-1]));return[y(r[i-1]+(r[i]-r[i-1])*k),Math.atan2(y(r[i])-y(r[i-1]),x(S[i])-x(S[i-1]))*180/Math.PI]};
  const ride=runner(async(s,i)=>{const r=R[i],end=S[r.length-1],bang=i===2;sn.setAttribute('d',`M0 ${y(r[0])}L${r.map((v,j)=>x(S[j])+' '+y(v)).join('L')}${bang?`L${x(end)+3} 45`:`L92 ${y(r.at(-1))}V45`}H0z`);b.style.opacity=0;lv.textContent=r[0].toFixed(2);n.textContent=T[i];
    await tween(s,2000,k=>{const q=end*k,[Y,a]=at(r,q);g.setAttribute('transform',`translate(${x(q)} ${Y-.8}) rotate(${a})`);const v=5.4-(Y-5)/9.2;lv.textContent=v.toFixed(2)});if(bang){b.style.transform=`translate(${x(end)+3}px,${y(r.at(-1))-3}px)`;b.style.opacity=1}lv.textContent=L[i]});
  const run=states(ctl,['Both','No skip line','No norm'],i=>void ride(i),3600);const f=(...a)=>run(...a);f.stop=()=>{ride.stop();run.stop()};return f};
/* loss of GPT-2 small when its blocks run in another order */
pics.train=(st,ctl)=>{
  const O=[range(12),[0,1,2,3,4,6,5,7,8,9,10,11],[1,0,...range(12).slice(2)],range(12).reverse()],L=[3.62,3.69,8.76,11.21],T=['','Blocks 6 and 7 change places: loss 3.69. In order it is 3.62.','Blocks 1 and 2 change places: loss 8.76. Now it is lost.','All twelve turned round: 11.21. A blind guess has 10.82.'],X=i=>5+i*7;
  st.innerHTML=`<div class="pap d16-p"><svg viewBox="0 0 92 45" aria-hidden="true"><path d="M0 26.500h92" stroke="#0b2239" stroke-width="1"/><path d="M0 28.300h92" stroke="#8c6f3a" stroke-width="2" stroke-dasharray="1.600 2.200"/>${range(12).map(i=>`<g class="wg"><path d="M-3.300 23.800h6.600" stroke="#0b2239" stroke-width="1"/><rect x="-3.200" y="14.500" width="6.400" height="9" rx="1" fill="${['#f59a80','#f7b58e','#ffd257','#e6d56a','#bccf74','#93c78c','#7fc6b0','#84c6d6','#93b9e4','#a9b0ea','#c5abe6','#dfa9d0'][i]}"/><text class="b" y="20.600">${i+1}</text><circle cx="-1.700" cy="25" r="1.200" fill="#0b2239"/><circle cx="1.700" cy="25" r="1.200" fill="#0b2239"/></g>`).join('')}<text x="8" y="39.200">loss</text><rect x="16" y="35" width="72" height="5" rx="1" fill="#e9e3d4"/><rect class="ls" x="16" y="35" height="5" rx="1" fill="${A}" style="transition:width .8s var(--out)"/><path d="M${16+3.62/12*72} 33.500v8" stroke="#0b2239" stroke-width=".8"/></svg></div><div class="pap d16-n"></div>`;
  const G=$$('.wg',st),l=$('.ls',st),n=$('.d16-n',st);let at=O[0];const pos=(o,b)=>X(o.indexOf(b));
  const put=o=>G.forEach((e,b)=>e.style.transform=`translate(${pos(o,b)}px,0)`);put(at);l.setAttribute('width',3.62/12*72);
  return states(ctl,['6 and 7','1 and 2','Reversed'],k=>{const o=O[k+1];G.forEach((e,b)=>{const a=pos(at,b),z=pos(o,b);e.style.transform=`translate(${z}px,0)`;if(a!==z)go(e,[{transform:`translate(${a}px,0)`},{transform:`translate(${(a+z)/2}px,${z>a?-11:-2}px)`},{transform:`translate(${z}px,0)`}],{duration:1000,easing:'ease-in-out'})});at=o;l.setAttribute('width',L[k+1]/12*72);n.textContent=T[k+1]},2800)};
/* share of the time inside one block, measured on four processor cores */
pics.watch=(st,ctl)=>{
  const K=[[39,'3.9 ms','A short text: the wide layer needs more time.'],[49,'15 ms','At 256 tokens the two are nearly equal.'],[60,'107 ms','A long text: attention takes over.']],P=(a,r=14)=>`${24+r*Math.sin(a*6.28319)} ${26-r*Math.cos(a*6.28319)}`;
  st.innerHTML=`<div class="pap d16-p"><svg viewBox="0 0 92 45" aria-hidden="true"><path d="M21.500 3h5v5h-5zM35 9.500l3 3" stroke="#0b2239" stroke-width="2.500" fill="#0b2239"/><circle cx="24" cy="26" r="17" fill="#fffdf7" stroke="#0b2239" stroke-width="2"/><circle cx="24" cy="26" r="14" fill="${W}"/><path class="at" fill="${A}"/>${range(12).map(i=>`<path d="M${P(i/12,14)}L${P(i/12,12)}" stroke="#0b2239" stroke-width=".6"/>`).join('')}<path class="hd" stroke="#0b2239" stroke-width="1.300" stroke-linecap="round"/><circle cx="24" cy="26" r="1.700" fill="#0b2239"/><rect x="47" y="6" width="5" height="5" rx="1" fill="${A}"/><rect x="47" y="21" width="5" height="5" rx="1" fill="${W}"/><g style="text-anchor:start"><text x="54.500" y="10.300" style="text-anchor:start">Attention</text><text x="54.500" y="25.300" style="text-anchor:start">Wide layer</text><text class="b v1" x="54.500" y="17" style="text-anchor:start;font-size:6px"></text><text class="b v2" x="54.500" y="32" style="text-anchor:start;font-size:6px"></text><text class="tt" x="47" y="41.500" style="text-anchor:start"></text></g></svg></div><div class="pap d16-n"></div>`;
  const a=$('.at',st),h=$('.hd',st),v1=$('.v1',st),v2=$('.v2',st),t=$('.tt',st),n=$('.d16-n',st);let cur=0;
  const draw=k=>{cur=k;a.setAttribute('d',`M24 26L24 12A14 14 0 ${k>.5?1:0} 1 ${P(Math.max(.001,k))}z`);h.setAttribute('d',`M24 26L${P(k,12.500)}`)};
  const mv=runner((s,z)=>{const f=cur;return tween(s,1100,k=>draw(f+(z-f)*ease(k)))});draw(0);
  return states(ctl,['64 tokens','256','1,024'],i=>{const[p,m,x]=K[i];mv(p/100);v1.textContent=p+'%';v2.textContent=100-p+'%';t.textContent='One block: '+m;n.textContent=x},2500)};
/* number of blocks and size of the vector, from the config files, to one scale */
pics.towers=(st,ctl)=>{
  const K=[['GPT-2',12,768,9],['GPT-2 XL',48,1600,28],['Qwen3 8B',36,4096,49.500],['DeepSeek-V3',61,7168,76.200]],s=.52,T=['One block each. The width is the size of the vector.','Now stacked: 12, 48, 36 and 61 blocks.'];
  st.innerHTML=`<div class="pap d16-p"><svg viewBox="0 0 92 45" aria-hidden="true"><defs>${K.map(([,n,w,x],i)=>`<clipPath id="d16-c${i}"><rect class="cl" x="${x-20}" y="${38-n*s}" width="40" height="${n*s}"/></clipPath>`).join('')}</defs>${K.map(([,n,w,x],i)=>{const W2=w/7168*26;return`<g clip-path="url(#d16-c${i})"><rect x="${x-W2/2}" y="${38-n*s}" width="${W2}" height="${n*s}" fill="${SERIES[[0,0,2,1][i]]}"/><path d="${range(n).map(k=>`M${x-W2/2} ${38-k*s}h${W2}`).join('')}" stroke="#fffdf7" stroke-width=".13"/></g>`}).join('')}<path d="M0 38.300h92" stroke="#8c6f3a" stroke-width=".8"/>${K.map(k=>`<text x="${k[3]}" y="43.500" style="font-size:4.300px">${k[0]}</text>`).join('')}${K.map(k=>`<g class="ct"><text class="b" x="${k[3]}" y="36.500" style="font-size:4.600px"></text></g>`).join('')}</svg></div><div class="pap d16-n"></div>`;
  const C=$$('.cl',st),c=$$('.ct',st),n=$('.d16-n',st);let cur=0;
  const draw=q=>{cur=q;K.forEach((k,j)=>{const h=s*(1.6+(k[1]-1.6)*q);C[j].setAttribute('y',38-h);C[j].setAttribute('height',h);c[j].setAttribute('transform',`translate(0 ${-h})`)})};
  const mv=runner((s2,z)=>{const f=cur;return tween(s2,1300,k=>draw(f+(z-f)*ease(k)))});draw(0);
  return states(ctl,['One block','All blocks'],i=>{mv(i);K.forEach((k,j)=>$('text',c[j]).textContent=i?k[1]:k[2].toLocaleString('en-US'));n.textContent=T[i]},2700)};

DAY(16,{pics,src:['Measured on 26 Dec 2026 with GPT-2 small from Hugging Face (torch 2.16.0, transformers 5.27.1). Losses: the first 2,048 tokens of the test part of WikiText-2 (Salesforce/wikitext on Hugging Face), in pieces of 512. Times: four processor cores, middle of four runs','Training test: small networks made the same day, 8 blocks with 64 numbers for each letter, 400 steps on WikiText-2, three runs for each kind','Attention, wide layer, skip line and norm: Vaswani and others 2017, Attention Is All You Need, https://arxiv.org/abs/1706.03762','Skip lines: He and others 2015, https://arxiv.org/abs/1512.03385. Layer norm: Ba and others 2016, https://arxiv.org/abs/1607.06450','Blocks removed or swapped: Lad and others 2024, https://arxiv.org/abs/2406.19384','A network without a norm: Zhu and others 2025, https://arxiv.org/abs/2503.10622','Size of the models: the config.json files on https://huggingface.co of openai-community/gpt2, openai-community/gpt2-xl, Qwen/Qwen3-8B and deepseek-ai/DeepSeek-V3, read on 26 Dec 2026'],cards:[
 {kind:'cover',pic:'cart',t:'A block only adds',p:'The word rides straight on. Two workers put something on top.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'talk',t:'First talk, then think',p:'In attention the words share news. In the wide layer each works alone.',deep:`
  <h3>In plain words</h3><p>Think of a team at work. First there is a meeting: everybody hears what the others know. Then each person goes back to their own desk and works on it alone. A transformer block is one meeting and one hour at the desk. GPT-2 small does this 12 times.</p>
  <h3>The two workers</h3><table><thead><tr><th>Part</th><th>What it does</th></tr></thead><tbody><tr><th>Attention</th><td>Fetches news from other words (days 12 to 14)</td></tr><tr><th>Wide layer</th><td>A small network for one word at a time. Also called MLP or feed-forward layer</td></tr></tbody></table>
  <h3>How we tested it</h3><p>We gave the first block of GPT-2 “The cat sat on the mat” and then “The dog sat on the mat”. The table shows how much the answer for each word changed. Each worker got the two sentences directly, so that we see it alone.</p>
  <table class="r-num"><thead><tr><th>Word</th><th>Attention</th><th>Wide layer</th></tr></thead><tbody><tr><th>The</th><td>0</td><td>0</td></tr><tr><th>cat → dog</th><td>11.4</td><td>181.1</td></tr><tr><th>sat</th><td>3.7</td><td>0</td></tr><tr><th>on</th><td>3.3</td><td>0</td></tr><tr><th>the</th><td>2.8</td><td>0</td></tr><tr><th>mat</th><td>4.3</td><td>0</td></tr></tbody></table>
  <p>“The” stays the same because GPT-2 only looks back. In BERT it would change too.</p>
  <h3>Why it is useful to know</h3><p>In the whole network, only attention carries something from one word to another. If an answer uses a fact from page 1 of your prompt, some attention head has brought it here.</p>
  <p class="take">Attention moves news between words. The wide layer works on it, word by word.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'sum',t:'The skip line adds',p:'Nothing is written over. Each worker adds its part to the old numbers.',deep:`
  <h3>In plain words</h3><p>A shared document goes round the office. Nobody writes a new one. Each person adds a comment and passes it on. At the end, the first text is still in there.</p>
  <h3>How it works</h3><p>The word goes two ways at once. One copy goes through the worker. The other goes straight past it. This second way is the skip line, or residual connection. At the end the two are added.</p>
  <pre><code><i># one block of GPT-2, all of it</i>
x = x + attention(norm1(x))
x = x + wide(norm2(x))</code></pre>
  <h3>The numbers in the picture</h3><p>This is “mat” in “The cat sat on the mat”, in block 6 of GPT-2. The five numbers are places 2, 3, 5, 7 and 10 of its 768.</p>
  <table class="r-num"><thead><tr><th>Comes in</th><th>Attention</th><th>Wide layer</th><th>Goes out</th></tr></thead><tbody><tr><td>−1.05</td><td>−0.41</td><td>0.32</td><td>−1.14</td></tr><tr><td>1.15</td><td>−0.66</td><td>−0.03</td><td>0.46</td></tr><tr><td>−0.11</td><td>0.49</td><td>−0.65</td><td>−0.27</td></tr><tr><td>1.83</td><td>0.39</td><td>−0.76</td><td>1.46</td></tr><tr><td>2.04</td><td>−0.56</td><td>0.44</td><td>1.92</td></tr></tbody></table>
  <h3>How much is new?</h3><p>We compared what goes into block 6 with what comes out, for 2,044 tokens of Wikipedia. The cosine (day 6) is 0.96 on average. So most of the word goes through, and the block makes a small correction. Block 1 is the exception: 0.18. It turns the bare word into something quite new.</p>
  <p class="take">A block does not ask “what is this word now?”. It asks “what should I add?”</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'balloons',t:'The norm makes sizes equal',p:'Before each worker, every word is brought to the same size.',deep:`
  <h3>In plain words</h3><p>In a phone call with three people, one shouts and two whisper. A good system turns the loud one down and the quiet ones up. What they say stays the same.</p>
  <h3>What the balloons show</h3><p>A word is a list of 768 numbers, so it is an arrow with a length. These are the lengths in “The cat sat on the mat” before block 6 of GPT-2. The balloons are drawn to scale.</p>
  <table class="r-num"><thead><tr><th>Word</th><th>Before</th><th>After</th></tr></thead><tbody><tr><th>The</th><td>2,897</td><td>27.7</td></tr><tr><th>cat</th><td>78</td><td>27.7</td></tr><tr><th>sat</th><td>86</td><td>27.7</td></tr><tr><th>on</th><td>72</td><td>27.7</td></tr></tbody></table>
  <p>The first token of a text is always so large in GPT-2, whatever the word is. Day 73 is about this. And 27.7 is the square root of 768.</p>
  <h3>How it works</h3><p>For each word alone: take away the average of its numbers, then divide by their spread.</p>
  <pre><code>import torch

def norm(x):
  x = x - x.mean(-1, keepdim=True)
  return x / x.std(-1, keepdim=True,
                   correction=0)

x = torch.tensor([1., 2., 3., 6.])
norm(x)
<i># [-1.0690, -0.5345, 0.0000, 1.6036]</i>
norm(x * 100)
<i># the same four numbers</i></code></pre>
  <h3>Two details</h3><ul><li>After this step, the norm multiplies each of the 768 places by a learned number and adds another one. So the words do not enter the worker with exactly 27.7.</li><li>Only the copy for the worker is changed. On the skip line, the word keeps its full size.</li></ul>
  <p class="take">The norm does not choose what is important. It only makes sure that every word speaks at the same volume. More kinds of norm come on days 51 and 75.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'tiles',t:'The wide layer weighs most',p:'Each tile holds 589,824 weights. Four are attention, eight the wide layer.',deep:`
  <h3>In plain words</h3><p>In a kitchen, the big table is where the work is done. You take out all you need, spread it, use it, and put the result back in one small bowl. The wide layer does the same: it spreads 768 numbers over 3,072 places, and then packs them into 768 again.</p>
  <h3>Count them</h3><table class="r-num"><thead><tr><th>In one block of GPT-2</th><th>Weights</th><th>Share</th></tr></thead><tbody><tr><th>Attention</th><td>2,362,368</td><td>33.3%</td></tr><tr><th>Wide layer</th><td>4,722,432</td><td>66.6%</td></tr><tr><th>Both norms</th><td>3,072</td><td>0.04%</td></tr><tr><th>Skip lines</th><td>0</td><td>0%</td></tr></tbody></table>
  <p>One tile is a table of 768 × 768. (A few thousand small offsets are left out of the picture.)</p>
  <h3>What happens in the middle?</h3><p>Between the two tables stands a bend: a function that lets positive numbers pass and holds back most negative ones. Without it, two tables would be no more than one table (day 45).</p>
  <h3>A rule of thumb</h3><p>12 tiles for each block: 12 × width × width × number of blocks.</p>
  <pre><code>12 * 768**2 * 12
<i># 84,934,656 of 124,439,808</i>

12 * 1600**2 * 48   <i># GPT-2 XL</i>
<i># 1,474,560,000 of 1,557,611,200</i></code></pre>
  <p>The rest is mostly the word table (day 1). In a large model it matters less and less.</p>
  <h3>Where it bites</h3><p>People talk about attention, but most of the memory for the weights goes to the wide layers. This is why mixture of experts (day 29) splits exactly this part.</p>
  <p class="take">Attention gets the fame. The wide layer has two thirds of the weights.</p>`},

 {lv:'Intermediate',tone:'make',lab:'parts',t:'The simple parts hold it',p:'Switch parts of block 6 off. Which ones does GPT-2 miss?',deep:`
  <h3>What you see</h3><p>The thick line at the bottom is the skip line. The green dots are the norms. Each “+” adds what a worker found. The loss says how badly GPT-2 guesses the next token; lower is better (day 8). All 16 settings were measured, and the text is what the model really writes.</p>
  <h3>The surprise</h3><table class="r-num"><thead><tr><th>Off in block 6</th><th>Loss</th></tr></thead><tbody><tr><th>Nothing</th><td>3.62</td></tr><tr><th>Attention</th><td>3.71</td></tr><tr><th>Wide layer</th><td>3.73</td></tr><tr><th>Both workers</th><td>3.81</td></tr><tr><th>Norms</th><td>14.54</td></tr><tr><th>Skip line</th><td>15.70</td></tr></tbody></table>
  <p>Without its 7 million weights, the block is hardly missed. Without the skip line, which has no weights at all, the model writes only dashes.</p>
  <h3>Why?</h3><p>Without the skip line, everything that blocks 1 to 5 have found is lost, because this line was the only way through. Without the norm, the workers get numbers that are far larger than in training, and their answers are far too large as well.</p>
  <h3>The honest part</h3><ul><li>This is one block of twelve. Switch attention off in all blocks and the loss is 7.84. Switch the wide layers off in all of them and it is 12.34.</li><li>GPT-2 was trained with these parts. A network that never had a norm would learn to live without it. The next card tries that.</li></ul>
  <h3>In your work</h3><p>You see the same in software. One service can fail and few people notice. If the queue between the services fails, everything stops.</p>
  <p class="take">The workers can miss a day. The road and the volume control cannot.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'sledge',t:'Training needs both helpers',p:'Without the skip line it gets stuck. Without the norm it can crash.',deep:`
  <h3>In plain words</h3><p>Training is a ride down a hill (day 7). The skip line keeps the track open, so that you can move at all. The norm is the brake that lets you go fast without flying off.</p>
  <h3>What we did</h3><p>We trained small networks with 8 blocks to guess the next letter, for 400 steps. Each kind was trained three times. The table shows the average loss at the end.</p>
  <table class="r-num"><thead><tr><th>Step size</th><th>Both</th><th>No skip</th><th>No norm</th></tr></thead><tbody><tr><th>0.003</th><td>2.16</td><td>3.16</td><td>2.10</td></tr><tr><th>0.02</th><td>2.10</td><td>3.16</td><td>crash, 3 of 3</td></tr></tbody></table>
  <p>The picture shows the first of the three runs with the step size 0.02.</p>
  <h3>No skip line: stuck</h3><p>If you only know how common each letter is, and ignore the text before it, you get a loss of 3.15. The network without skip lines ended there. It learned to say “e is common”, and nothing about the text. The correction has to go back through 8 blocks, one after the other, and on the way it gets lost. Day 11 showed the same in RNNs; days 52 and 53 look closer.</p>
  <h3>No norm: fast, then a crash</h3><p>Look at the first row: with small steps, the network without a norm was even a little better. With large steps, its numbers grew until they were too large for the computer. The loss became “nan”, not a number. With the norm, the same step size was no problem.</p>
  <h3>Is there another way?</h3><p>Yes. In 2025, Zhu and others trained transformers without a norm. They put a simple function in its place that squeezes large numbers: tanh(αx), with a learned α. So something must keep the sizes under control, but it need not be a norm.</p>
  <p class="take">The skip line makes deep training possible. The norm makes it safe at high speed.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'train',t:'Middle blocks can change places',p:'Swap 6 and 7, and GPT-2 hardly notices. Swap 1 and 2, and it breaks.',deep:`
  <h3>In plain words</h3><p>Two editors work on the same text, one after the other. If each only adds small comments, it does not matter much who comes first. But the person who translates the text into your language must come before both.</p>
  <h3>All the swaps</h3><table class="r-num"><thead><tr><th>Order</th><th>Loss</th></tr></thead><tbody><tr><th>As trained</th><td>3.62</td></tr><tr><th>1 and 2 swapped</th><td>8.76</td></tr><tr><th>2 and 3 swapped</th><td>4.06</td></tr><tr><th>any other two neighbours</th><td>3.68 to 3.88</td></tr><tr><th>all reversed</th><td>11.21</td></tr></tbody></table>
  <h3>Why does this work at all?</h3><p>Because of the skip line. All blocks read from the same line and write to the same line, so they all speak one language. In a network without it, block 7 could only read what block 6 writes.</p>
  <h3>What if a block is missing?</h3><p>Take out block 1 and the loss is 8.48. Take out block 12: 5.07. Take out any single block from 2 to 11: 3.66 to 3.86.</p>
  <p>Lad and others tested five families of models. After a block was removed or two were swapped, the models still gave the same first guess in 72 to 95% of the cases. There, too, the first and the last blocks were the sensitive ones.</p>
  <h3>Try it</h3><pre><code>from transformers import pipeline

p = pipeline("text-generation", "gpt2")
h = p.model.transformer.h
def go():
  r = p("My favourite food is",
    max_new_tokens=8, use_cache=False,
    do_sample=False)
  print(r[0]["generated_text"])

go()  <i># ... the chicken. I love it. I</i>
h[5], h[6] = h[6], h[5]
go()  <i># ... the chicken. I love it. I</i>
h[5], h[6] = h[6], h[5]
h[0], h[1] = h[1], h[0]
go()  <i># ... the the the the the the</i></code></pre>
  <p class="take">Blocks are less like steps in a recipe and more like comments on one page. Day 64 is about that page.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'watch',t:'Long texts change the bill',p:'First the wide layer costs more time. Then attention overtakes it.',deep:`
  <h3>In plain words</h3><p>Desk work grows with the number of people: twice the people, twice the work. A meeting where everyone speaks with everyone grows faster: twice the people, four times the talks.</p>
  <h3>Measured in one block of GPT-2</h3><table class="r-num"><thead><tr><th>Tokens</th><th>Attention</th><th>Wide layer</th><th>Norms</th></tr></thead><tbody><tr><th>64</th><td>1.5 ms</td><td>2.4 ms</td><td>0.02 ms</td></tr><tr><th>256</th><td>7.3 ms</td><td>7.7 ms</td><td>0.05 ms</td></tr><tr><th>1,024</th><td>65 ms</td><td>43 ms</td><td>0.3 ms</td></tr></tbody></table>
  <p>Four processor cores, the whole text at once. Another machine gives other times, and the crossing point moves. The shape stays: the wide layer grows in a line, and a part of attention grows with the square (day 12).</p>
  <h3>The same in formulas</h3><p>For T tokens and width d, count the multiplications in one block:</p>
  <table><thead><tr><th>Part</th><th>Multiplications</th></tr></thead><tbody><tr><th>Attention, its four tables</th><td>4 · T · d²</td></tr><tr><th>Attention, scores and mixing</th><td>2 · T² · d</td></tr><tr><th>Wide layer</th><td>8 · T · d²</td></tr></tbody></table>
  <p>The two parts are equal when T = 2d. For GPT-2 that is 1,536 tokens. On our machine attention was slower much earlier, because softmax and moving data cost time too.</p>
  <h3>Where it bites</h3><ul><li>A chat with short messages: a faster wide layer helps most.</li><li>A RAG prompt with 20 pages: attention decides. FlashAttention (day 28) and sliding windows (day 71) work on that part.</li><li>When the model writes, it handles one new token at a time and keeps the old keys and values. Then the count is different (day 21).</li></ul>
  <p class="take">Before you make a model faster, ask how long your texts are.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'towers',t:'One plan, higher towers',p:'From GPT-2 to DeepSeek-V3: the same kind of block, more often and wider.',deep:`
  <h3>In plain words</h3><p>A builder does not draw a new plan for each floor. One good floor is repeated. To get a larger house, you make the floors wider and stack more of them.</p>
  <h3>Read it in the config file</h3><table class="r-num"><thead><tr><th>Model</th><th>Year</th><th>Blocks</th><th>Width</th></tr></thead><tbody><tr><th>GPT-2</th><td>2019</td><td>12</td><td>768</td></tr><tr><th>GPT-2 XL</th><td>2019</td><td>48</td><td>1,600</td></tr><tr><th>Qwen3 8B</th><td>2025</td><td>36</td><td>4,096</td></tr><tr><th>DeepSeek-V3</th><td>2024</td><td>61</td><td>7,168</td></tr></tbody></table>
  <pre><code>from transformers import AutoConfig

c = AutoConfig.from_pretrained(
  "Qwen/Qwen3-8B")
c.num_hidden_layers  <i># 36</i>
c.hidden_size        <i># 4096</i></code></pre>
  <p>In code, a block is often called a “layer”. A model “with 36 layers” has 36 blocks.</p>
  <h3>What did change inside</h3><ul><li><b>The norm moved.</b> In 2017 it came after the addition, on the main line. GPT-2 puts it before each worker, so the line stays free (day 75).</li><li><b>The norm got simpler.</b> Many models now only divide and no longer take away the average. It is called RMSNorm (day 75).</li><li><b>The wide layer got a gate</b> (day 76). In DeepSeek-V3 most blocks have many wide layers and use only a few for each token (day 29).</li><li><b>Places</b> are turned into queries and keys, not added at the start (day 15).</li></ul>
  <h3>The whole block in Python</h3><p>We put the parts of block 6 together by hand. The result is the same as that of the library.</p>
  <pre><code>from transformers import GPT2Model
import torch

m = GPT2Model.from_pretrained("gpt2")
b = m.h[5]

def block(x):
  x = x + b.attn(b.ln_1(x))[0]
  x = x + b.mlp(b.ln_2(x))
  return x

x = torch.randn(1, 10, 768)
y = b(x)
y = y[0] if isinstance(y, tuple) else y
torch.allclose(block(x), y,
  atol=1e-5)  <i># True</i></code></pre>
  <p class="take">Learn one block well, and you can read the plan of nearly every open LLM.</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['What does a block do with the word that comes in?',[['It replaces it with a new one',0,'The old numbers stay. The skip line carries them past the workers.'],['It adds something to it',1,'Yes. Attention and the wide layer each add their part.'],['It keeps only the important numbers',0,'Nothing is picked out. All 768 numbers go on.']]],
  ['Which part lets one word learn from another?',[['The wide layer',0,'It works on each word alone.'],['The norm',0,'It only sets the size, for each word alone.'],['Attention',1,'Yes. It is the only part that looks at other words.']]],
  ['The skip line has no weights. What if you cut it in one trained block?',[['Little happens',0,'We tried it: the loss went from 3.62 to 15.70.'],['The model breaks',1,'Yes. The work of all earlier blocks is lost there.'],['The model gets faster and stays good',0,'One addition costs almost no time, and without it GPT-2 wrote only dashes.']]]]},

 {kind:'end',t:'Talk, think, add',p:'The norm sets the volume. The skip line keeps the road open.'}
]});
}
