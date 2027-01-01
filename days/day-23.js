// Day 23. Measured on 2 Jan 2027 with all-MiniLM-L6-v2, the raw model it was made from, and BERT base (torch 2.16.0, transformers 5.27.1, sentence-transformers 6.3.0, four processor cores): short trainings of our own on question and answer pairs, likeness before and after training, long pages, and opposites.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d23-cv{position:absolute;left:50%;bottom:140px;translate:-50% 0;width:min(94vw,480px,41vh);aspect-ratio:100/84}.d23-cv svg{width:100%;height:100%;overflow:visible;display:block}.d23-cv text{font:700 5px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}
.d23-go{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d23-p{left:4cqw;right:4cqw;top:4cqw;height:45cqw;overflow:hidden}.d23-p svg{width:100%;height:100%;display:block}.d23-p text{font:600 4.4px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d23-p text.b{font-weight:700}.d23-p text.s{text-anchor:start}.d23-p text.e{text-anchor:end}
.d23-n{left:4cqw;right:4cqw;top:51cqw;height:11.5cqw;padding:1cqw 3cqw;text-align:center;font-weight:600;display:grid;place-items:center;line-height:1.28;text-wrap:balance}
.d23-mv{transition:transform .9s var(--out),opacity .5s}
.d23-lab{display:grid;gap:8px}.d23-bt{display:flex;gap:7px}.d23-bt button{flex:1;min-height:44px;padding:0 4px;border-radius:10px;border:2px solid var(--line);background:#fff;font-weight:700;font-size:15px}.d23-bt button[aria-pressed=true]{border-color:#0b2239;background:#efe8d8}
.d23-bd svg{display:block;width:100%;height:auto;border-radius:10px}.d23-bd circle{transition:cx .6s var(--out),cy .6s var(--out)}
.d23-sl label{display:flex;justify-content:space-between;font-weight:700;font-size:16px}.d23-sl input{width:100%;min-height:30px;margin:0;accent-color:#e8431f}
.d23-sy{font-weight:600;font-size:16px;line-height:1.35;min-height:2.7em}.d23-sy b{display:block;font-size:18px}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
</style>`);
const pics={},A='#e8431f',R='#b8300f',W='#ffd257',N='#1b3663',B='#2a5296',K='#0b2239',P='#fffdf7',G='#1f8a70';
const panel=(svg,bg)=>`<div class="pap d23-p"${bg?` style="background:${bg}"`:''}><svg viewBox="0 0 92 45" aria-hidden="true">${svg}</svg></div>`,note='<div class="pap d23-n"></div>';
/* the buttons and an animation of its own, stopped together */
const both=(run,w)=>{const f=(...a)=>run(...a);f.stop=()=>{w.stop();run.stop()};return f};

/* cover: a page is folded into a paper boat and sails to the boats that are like it. The places are an example */
pics.boats=p=>{
  const boat=(t,c)=>`<path d="M0-8L6.500 0H-6.500z" fill="${P}" stroke="${K}" stroke-width=".5"/><path d="M0-8V0H6.500z" fill="#d9d3c4" stroke="${K}" stroke-width=".4"/><path d="M-11 0H11L7.500 6.500H-7.500z" fill="${c}" stroke="${K}" stroke-width=".5"/><text y="4.900" style="font-size:4.800px;fill:#fff">${t}</text>`;
  const S=[['soup',12,42,B],['bread',28,53,B],['train',76,40,G],['bus',90,51,G],['dog',34,76,'#7a4fb0'],['cat',78,76,'#7a4fb0']],end=[56,70];
  p.innerHTML=land('noon',{w:900,h:1100,seed:23,hy:.6,sun:[210,470,46],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.3,hy,s,o),near:(c,w,h)=>`<path fill="${c.m}" d="M0 ${h}V${h*.64}Q${w*.3} ${h*.62} ${w*.6} ${h*.645}T${w} ${h*.63}V${h}Z"/>`})
   +`<div class="d23-cv"><svg viewBox="0 0 100 84" aria-hidden="true"><ellipse cx="50" cy="60" rx="57" ry="28" fill="#2f9d62"/><ellipse cx="50" cy="60" rx="54" ry="25.500" fill="#5fa8d9" stroke="${K}" stroke-width=".5"/><g stroke="#cfe8f5" stroke-width=".7" stroke-linecap="round"><path d="M44 42h9M58 50h7M16 65h8M60 82h9M44 58h5"/></g>${S.map(([t,x,y,c])=>`<g transform="translate(${x} ${y})">${boat(t,c)}</g>`).join('')}<g transform="translate(50 17)"><rect x="-12" y="-10" width="24" height="24" rx="1.500" fill="${P}" stroke="${K}" stroke-width=".6"/><text y="-3">puppy</text><path d="M-8 1h16M-8 5h16M-8 9h10" stroke="#8d97a3" stroke-width="1.200"/></g><g class="me">${boat('puppy',A)}</g></svg></div><button class="pill d23-go">Fold it again</button>`;
  const me=$('.me',p),put=(x,y,k)=>me.setAttribute('transform',`translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${k.toFixed(3)})`);put(...end,1);
  const run=runner(async s=>{if(RM.matches)return put(...end,1);put(50,20,.01);await s.w(300);await tween(s,700,t=>put(50,20+12*ease(t),.01+.99*ease(t)));await s.w(200);await tween(s,2000,t=>{const e=ease(t);put(50+(end[0]-50)*e+Math.sin(t*Math.PI)*6,32+(end[1]-32)*e+Math.sin(t*12)*.5,1)})});
  $('.d23-go',p).onclick=()=>run();return run};

/* the nine real tokens of "The cat sleeps on the sofa." in all-MiniLM-L6-v2, and the first twelve of the 384 numbers of its vector */
pics.mixer=(st,ctl)=>{
  const T=['[CLS]','the','cat','sleeps','on','the','sofa','.','[SEP]'],w=[13,10,9,15,8,10,12,6,13],C=['#c9d6ea','#f6d27a','#f2a08c','#9ed8b4','#c9b6e6','#f6d27a','#f5b56b','#dcd6c8','#c9d6ea'],V=[.16,-.07,-.03,.04,.02,.05,-.06,-.02,.05,.05,-.12,.04],T2=['Nine pieces go in. Each has its own list of 384 numbers.','The lists are averaged, number by number.','One list of 384 numbers is left. It stands for the whole text.'];
  let x=3,y=8;const X=w.map((k,i)=>{if(i===5){x=3;y=20}const r=[x,y];x+=k+1;return r}),tint=v=>v<0?`rgba(214,60,26,${(.15+Math.abs(v)*5).toFixed(2)})`:`rgba(42,82,150,${(.15+v*5).toFixed(2)})`;
  st.innerHTML=panel(`<rect y="38" width="92" height="7" fill="#c9a36b"/><path d="M66 9H86L83.500 30H68.500z" fill="#dfeef6" stroke="${K}" stroke-width=".6"/><path class="jc d23-mv" d="M67 17H85L83.500 30H68.500z" fill="#d9b48a" opacity="0"/><path d="M69 30h14l2 8H67z" fill="${N}" stroke="${K}" stroke-width=".5"/><circle cx="76" cy="34" r="1.600" fill="${A}"/><g class="bl"><path d="M71 28.500l5-2 5 2" fill="none" stroke="#6b7789" stroke-width="1"/></g><rect x="65" y="6.500" width="22" height="2.800" rx="1" fill="${N}"/>${T.map((t,i)=>`<g class="tk d23-mv"><rect x="${X[i][0]}" y="${X[i][1]}" width="${w[i]}" height="8" rx="1.500" fill="${C[i]}" stroke="${K}" stroke-width=".4"/><text class="b" x="${X[i][0]+w[i]/2}" y="${X[i][1]+5.500}" style="font-size:4.200px">${t}</text></g>`).join('')}<g class="out d23-mv" opacity="0">${V.map((v,i)=>`<rect x="${5+i*4.400}" y="14" width="4" height="9" rx=".6" fill="${tint(v)}" stroke="${K}" stroke-width=".3"/>`).join('')}<text class="s" x="5" y="10.500">the first 12 of 384</text></g><text class="b v" x="32" y="34.500" style="font-size:5px;fill:${R}"></text>`,'#fbe9cf')+note;
  const tk=$$('.tk',st),jc=$('.jc',st),out=$('.out',st),v=$('.v',st),bl=$('.bl',st),n=$('.d23-n',st),L=['9 lists','adding up, dividing by 9','1 list'];
  return states(ctl,['The words','Mix','One vector'],i=>{tk.forEach((e,j)=>{e.style.transformOrigin=`${X[j][0]+w[j]/2}px ${X[j][1]+4}px`;e.style.transform=i?`translate(${76+(j%3-1)*3-X[j][0]-w[j]/2}px,${21+(j/3|0)*2.500-X[j][1]-4}px) scale(.4)`:'none';e.style.transitionDelay=i===1&&!RM.matches?j*.08+'s':'0s';e.style.opacity=i?0:1});jc.style.opacity=i?1:0;out.style.opacity=i>1?1:0;if(i===1)go(bl,[{transform:'translateX(0)'},{transform:'translateX(1px)'},{transform:'translateX(-1px)'},{transform:'none'}],{duration:180,iterations:7});v.textContent=L[i];n.textContent=T2[i]},2900)};

/* 12 texts: 66 pairs. 10,000 texts: 49,995,000 pairs or 10,000 readings (Reimers and Gurevych 2019) */
pics.ring=(st,ctl)=>{
  const pt=range(12).map(i=>{const a=i/12*2*Math.PI-Math.PI/2;return[25+17*Math.cos(a),22.500+17*Math.sin(a)]}),pr=pt.flatMap((_,i)=>range(i).map(j=>[j,i])),T=['A model that reads two texts together must read every pair.','An embedding model reads each text once and pins it on the map.'],V=[['66 readings','50 million','65 hours'],['12 readings','10,000','5 seconds']];
  st.innerHTML=panel(`<circle cx="25" cy="22.500" r="20.500" fill="#d8b98c" stroke="${K}" stroke-width=".5"/>${pr.map(([a,b])=>`<path class="ln" d="M${pt[a].map(v=>v.toFixed(1)).join(' ')}L${pt[b].map(v=>v.toFixed(1)).join(' ')}" stroke="${A}" stroke-width=".4" opacity="0"/>`).join('')}${pt.map(([x,y])=>`<g class="pn"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.200" fill="${N}" stroke="${K}" stroke-width=".4"/><circle cx="${(x-.6).toFixed(1)}" cy="${(y-.6).toFixed(1)}" r=".6" fill="#fff"/></g>`).join('')}<text x="69" y="6.500">12 texts</text><text class="b a" x="69" y="13" style="font-size:5.600px"></text><path d="M50 17.500h38" stroke="#cfc8b7" stroke-width=".4"/><text x="69" y="23.500">10,000 texts</text><text class="b c" x="69" y="31.500" style="font-size:7px;fill:${R}"></text><text class="b d" x="69" y="39.500" style="font-size:5.600px"></text>`,'#f3ead7')+note;
  const ln=$$('.ln',st),pn=$$('.pn',st),a=$('.a',st),c=$('.c',st),d=$('.d',st),n=$('.d23-n',st);
  const w=runner(async(s,i)=>{ln.forEach(e=>e.setAttribute('opacity',0));pn.forEach(e=>e.setAttribute('opacity',i?0:1));if(RM.matches){(i?pn:ln).forEach(e=>e.setAttribute('opacity',1));return}for(const e of i?pn:ln){e.setAttribute('opacity',1);await s.w(i?70:25)}});
  return both(states(ctl,['In pairs','Each once'],i=>{[a,c,d].forEach((e,j)=>e.textContent=V[i][j]);n.textContent=T[i];w(i)},3800),w)};

/* one ruler, distance = 1 minus the cosine to the first sentence. Raw model: 0.96 and 0.82. Trained model: 0.74 and -0.03 */
pics.flags=(st,ctl)=>{
  const D=[[.04,.18],[.26,1.03]],V=[['0.96','0.82'],['0.74','−0.03']],x=d=>9+d*70,T=['Fresh from pretraining: everything stands close together.','After training on pairs: the bank has moved far away.'];
  const flag=(k,h,t,c,end)=>`<g class="d23-mv f${k}"><path d="M0 38V${h}" stroke="${K}" stroke-width=".9"/><circle cy="38" r="1.300" fill="${c}" stroke="${K}" stroke-width=".4"/><g class="l${k} d23-mv"><rect x="${end?-55:0}" y="${h}" width="55" height="7" rx=".8" fill="${c}" stroke="${K}" stroke-width=".4"/><text class="b" x="${end?-27.5:27.5}" y="${h+4.900}" style="font-size:3.900px;fill:${k?'#fff':K}">${t}</text></g></g>`;
  st.innerHTML=panel(`<path d="M0 36q40-3 92 0v9H0z" fill="#7cb76a"/><path d="M9 38H84" stroke="${P}" stroke-width=".9" stroke-dasharray="1.500 1.200"/>${flag(0,3,'The cat sleeps on the sofa.',W)}${flag(1,12,'A kitten naps on the couch.',G)}${flag(2,21,'The bank raised its rates.',A)}<text class="b v1" y="43.600" style="font-size:4px;fill:#0b3f31"></text><text class="b v2" y="43.600" style="font-size:4px;fill:#7c1f08"></text>`,'#d5edf7')+note;
  const f0=$('.f0',st),f1=$('.f1',st),f2=$('.f2',st),l2=$('.l2',st),v1=$('.v1',st),v2=$('.v2',st),n=$('.d23-n',st);f0.style.transform=`translateX(${x(0)}px)`;
  return states(ctl,['Before','After'],i=>{f1.style.transform=`translateX(${x(D[i][0])}px)`;f2.style.transform=`translateX(${x(D[i][1])}px)`;l2.style.transform=i?'translateX(-55px)':'none';v1.textContent=V[i][0];v2.textContent=V[i][1];v1.setAttribute('x',i?x(D[1][0]):11);v2.setAttribute('x',i?x(D[1][1]):x(D[0][1])+3);n.textContent=T[i]},3200)};

/* six pairs of a batch; the pages hang in another order */
pics.socks=(st,ctl)=>{
  const C=[A,B,W,G,'#7a4fb0','#d98cae'],O=[2,0,5,1,3,4],X=range(6).map(i=>19+i*13.200),me=2,T=['A batch of six questions and their six pages, mixed up.','Question 3 must pick its own page. The other five are wrong answers.','All six play at once. That gives 30 wrong answers for free.'];
  const sock=(x,y,c,i)=>`<g transform="translate(${x} ${y})"><path d="M-2.700 0H2.700V6.500L6 9.500Q6.500 12 4 12.200L-.5 11.500Q-2.700 11-2.700 8.500z" fill="${c}" stroke="${K}" stroke-width=".4"/><path d="M-2.700 2h5.400" stroke="${P}" stroke-width=".9"/><path d="M0-1.500v2.300" stroke="#8c6f3a" stroke-width="1.100"/>${i==null?'':`<text class="b" x="-.1" y="7.600" style="font-size:4px;fill:${c===W||c==='#d98cae'?K:'#fff'}">${i+1}</text>`}</g>`;
  st.innerHTML=panel(`<path d="M0 3.500Q46 5 92 3.500M0 30.500Q46 32 92 30.500" fill="none" stroke="#6b4423" stroke-width=".6"/><text class="s" x="2" y="12.500" style="font-size:3.900px">asked</text><text class="s" x="2" y="39" style="font-size:3.900px">pages</text>${X.map((_,i)=>`<path class="al d23-mv" d="M${X[i]} 17L${X[O.indexOf(i)]} 29" stroke="${C[i]}" stroke-width="1.600" stroke-linecap="round" opacity="0"/>`).join('')}${X.map((x,j)=>`<path class="on d23-mv" d="M${X[me]} 17L${x} 29" stroke="${O[j]===me?A:'#8d97a3'}" stroke-width="${O[j]===me?1.8:.6}" stroke-linecap="round"${O[j]===me?'':' stroke-dasharray="1.500 1.200"'} opacity="0"/>`).join('')}${X.map((x,i)=>sock(x,4.500,C[i],i)).join('')}${X.map((x,j)=>sock(x,31.500,C[O[j]],O[j])).join('')}`,'#e3f1f8')+note;
  const al=$$('.al',st),on=$$('.on',st),n=$('.d23-n',st);
  return states(ctl,['A batch','One asks','All ask'],i=>{al.forEach((e,j)=>{e.style.opacity=i>1?1:0;e.style.transitionDelay=i>1&&!RM.matches?j*.15+'s':'0s'});on.forEach(e=>e.style.opacity=i===1?1:0);n.textContent=T[i]},3000)};

/* lab: our own training, batch 32, after 0, 10, 20, 40 and 100 steps. [question, rank of the right page among 1,000, 100 x (1 - cosine) for the right page and 60 others] */
const BD=[["what do signal bars on a mobile phone mean?",[248,13,38,4,1],[[18,21,17,19,21,23,19,18,20,22,19,17,20,23,26,20,17,13,19,20,19,18,16,19,15,22,18,19,20,16,25,19,22,20,17,20,19,20,21,18,22,20,20,18,18,19,20,17,20,16,19,23,17,20,21,27,20,19,17,19,22],[24,37,31,35,40,39,34,42,44,39,35,24,41,48,47,40,35,23,34,29,43,40,32,41,29,41,34,37,32,33,45,35,43,36,31,41,32,41,32,37,38,37,41,28,39,37,38,36,33,27,35,44,35,38,33,47,34,40,33,40,43],[32,44,69,70,56,81,56,78,75,69,73,32,59,72,82,67,78,32,67,32,77,91,72,74,67,91,65,76,35,75,73,57,65,72,48,70,61,77,58,51,63,74,77,50,73,61,77,50,42,54,43,85,80,87,50,71,43,75,60,85,70],[30,56,70,66,70,90,72,86,79,74,81,36,72,81,73,78,83,41,68,41,76,95,85,71,60,95,68,83,46,64,75,75,75,77,64,74,74,84,72,64,82,69,84,63,78,70,67,64,54,64,59,88,80,88,58,83,50,71,78,84,75],[34,81,72,74,93,104,89,97,85,77,96,52,98,88,71,94,105,60,80,67,77,106,103,79,71,114,83,88,66,76,77,93,92,86,87,80,81,98,82,76,94,70,88,98,89,100,70,92,78,88,84,105,95,103,79,93,60,88,101,99,75]]],["are all tiles suitable for underfloor heating?",[86,3,1,1,1],[[15,19,19,19,39,22,18,16,17,16,15,14,16,16,16,20,18,15,17,13,20,16,21,16,21,23,19,20,16,15,19,15,19,20,16,16,14,26,15,18,17,19,20,18,15,23,17,22,21,14,19,15,19,20,18,21,20,20,17,17,20],[15,45,40,45,56,47,36,38,38,36,28,27,30,33,25,45,36,28,33,18,31,39,37,33,43,42,43,43,33,25,40,21,43,47,37,29,24,35,27,37,21,28,48,44,19,41,41,42,36,22,33,25,42,42,47,35,37,37,27,32,39],[19,76,69,72,83,81,59,69,61,66,61,56,63,57,48,73,51,50,38,26,64,73,60,55,69,65,63,68,61,54,65,33,72,73,58,55,53,63,53,66,35,51,78,67,34,66,66,69,61,50,63,44,71,64,68,65,65,63,48,59,69],[19,83,78,71,85,89,79,77,72,76,79,71,74,62,58,72,52,56,36,35,78,82,73,61,76,72,69,72,72,60,73,40,69,69,66,62,71,79,62,70,40,62,79,67,36,82,71,79,70,64,79,55,80,71,62,66,77,65,65,65,80],[31,94,99,84,98,96,105,96,103,105,103,75,91,77,75,72,77,80,60,51,88,100,96,85,95,72,99,82,75,67,96,69,94,97,92,76,84,87,83,81,58,74,102,78,55,100,82,78,78,82,90,81,102,87,74,82,99,83,85,85,89]]],["when should babies sit up on their own?",[354,3,2,1,1],[[19,19,17,19,24,19,21,19,19,20,19,14,19,21,23,20,18,21,21,19,19,30,22,21,17,21,23,18,21,21,20,20,27,22,21,18,18,21,18,24,19,19,19,23,20,15,19,22,17,20,22,21,20,18,22,22,19,20,17,16,19],[23,42,26,31,46,37,35,30,31,40,32,23,32,34,37,36,34,34,38,34,33,53,44,41,32,39,41,32,34,41,36,43,53,42,39,32,37,47,29,42,30,38,35,40,37,28,34,42,26,42,38,34,33,30,38,49,38,32,39,27,30],[21,64,30,48,80,56,54,35,43,80,54,38,45,56,72,53,54,56,64,50,48,73,82,78,77,59,86,42,62,58,75,90,82,72,53,47,65,81,47,65,49,81,55,52,61,40,48,63,36,68,52,65,56,44,67,83,50,49,78,31,46],[23,76,46,60,89,67,76,54,56,88,65,57,63,72,85,60,60,74,72,59,60,81,83,79,74,64,78,58,75,63,80,86,83,77,64,65,65,92,67,72,56,72,73,64,73,47,57,65,47,73,59,59,71,52,80,86,65,61,80,42,53],[33,88,67,90,113,81,95,79,79,105,78,78,81,100,99,73,82,91,95,79,80,101,98,92,95,85,100,77,108,74,98,99,95,83,80,87,76,114,93,92,86,85,94,84,89,77,77,77,71,86,78,68,91,72,98,99,90,80,101,67,69]]]];
pics.board=el=>{
  const S=[0,10,20,40,100],nm=['Phone','Tiles','Babies'];let q=0,k=0;
  el.innerHTML=`<div class="d23-lab"><div class="d23-bt" role="group" aria-label="Question">${nm.map(s=>`<button>${s}</button>`).join('')}</div><div class="d23-bd" aria-hidden="true"><svg viewBox="0 0 100 53"><rect width="100" height="53" fill="#1b3663"/>${[8,16,24].map(r=>`<circle cx="50" cy="26.500" r="${r}" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width=".4"/>`).join('')}${range(61).map(i=>`<circle class="${i===60?'m':'o'}" r="${i===60?2.2:1.1}" fill="${i===60?A:'#c9d6ea'}" stroke="${i===60?P:'none'}" stroke-width=".6"/>`).join('')}<path d="M50 23.300l1 2.100 2.300.3-1.700 1.600.4 2.300-2-1.100-2 1.100.4-2.300-1.700-1.600 2.300-.3z" fill="${W}" stroke="${K}" stroke-width=".3"/></svg></div><div class="d23-sl"><label for="d23-k"><span>Training steps</span><span></span></label><input id="d23-k" type="range" min="0" max="4" step="1"></div><p class="d23-sy" role="status"></p></div>`;
  const b=$$('.d23-bt button',el),o=$$('.d23-bd .o',el),m=$('.d23-bd .m',el),sl=$('input',el),lb=$('.d23-sl label span:last-child',el),sy=$('.d23-sy',el),put=(e,d,a)=>{e.setAttribute('cx',(50+d*.22*Math.cos(a)).toFixed(1));e.setAttribute('cy',(26.5+d*.22*Math.sin(a)).toFixed(1))};
  const draw=()=>{const[t,rk,d]=BD[q];b.forEach((e,i)=>e.setAttribute('aria-pressed',i===q));lb.textContent=S[k];o.forEach((e,i)=>put(e,d[k][i+1],i*2.39996));put(m,d[k][0],-.6);sy.innerHTML=`<b>The right page is number ${rk[k]} of 1,000</b>${t[0].toUpperCase()+t.slice(1)}`};
  b.forEach((e,i)=>e.onclick=()=>{q=i;draw()});sl.value=k;sl.oninput=()=>{k=+sl.value;draw()};draw();return null};

/* our training: a question chooses among 2, 8 or 32 pages. Share of 1,000 new questions whose page comes first */
pics.lineup=(st,ctl)=>{
  const V=[2,8,32],H=['62%','69%','73%'],T=['One wrong answer next to the right one. Often an easy choice.','Seven wrong answers. Now it must look closer.','31 wrong answers. The same pairs teach it more.'];
  const man=c=>`<circle cy="-5.700" r="1.500" fill="${c}" stroke="${K}" stroke-width=".3"/><path d="M-2 0q0-4 2-4t2 4z" fill="${c}" stroke="${K}" stroke-width=".3"/>`;
  st.innerHTML=panel(`${range(7).map(i=>`<path d="M0 ${4+i*5.500}H56" stroke="#cfc8b7" stroke-width=".3"/>`).join('')}<rect x="56" width="36" height="45" fill="${N}"/>${range(32).map(i=>`<g class="mn d23-mv"><g transform="translate(${6+i%8*6.300} ${10.500+(i/8|0)*10})">${man(i===19?A:'#8fa3bd')}</g></g>`).join('')}<text x="74" y="9" style="fill:#fff">right page</text><text x="74" y="14.500" style="fill:#fff">comes first</text><text class="b v" x="74" y="28" style="font-size:12px;fill:${W}"></text><text x="74" y="36" style="fill:#fff">of new</text><text x="74" y="41.300" style="fill:#fff">questions</text>`,'#f4efe4')+note;
  const mn=$$('.mn',st),v=$('.v',st),n=$('.d23-n',st),on=[[19,20],[17,18,19,20,9,10,11,12],range(32)];
  return states(ctl,['2 pages','8 pages','32 pages'],i=>{mn.forEach((e,j)=>{e.style.opacity=on[i].includes(j)?1:0});v.textContent=H[i];n.textContent=T[i]},2900)};

/* the best case: cosine 1 for the right page, 0 for the 31 others. Share after softmax: 8.1%, 82.7%, 100.0% */
pics.torch=(st,ctl)=>{
  const V=[['8%',21],['83%',8],['100%',3.2]],T=['Times 1: even a perfect answer gets only 8% of the chance.','Times 5: 83%. The light gets narrower.','Times 20: nearly 100%. Now a right answer pays off.'];
  st.innerHTML=panel(`<rect width="92" height="45" fill="#0c1a40"/><path class="bm" fill="${W}" opacity=".55"/>${range(9).map(i=>`<g transform="translate(76 ${1.500+i*4.750})"><rect width="10" height="4" rx=".5" fill="${i===4?A:'#8fa3bd'}" stroke="${K}" stroke-width=".3"/><path d="M1.500 1.400h7M1.500 2.700h5" stroke="${P}" stroke-width=".5"/></g>`).join('')}<path d="M5 19.500h13l4-3v12.500l-4-3H5z" fill="#c8492a" stroke="${K}" stroke-width=".6"/><rect x="21" y="15.500" width="2.500" height="14.500" rx=".8" fill="#e9e4d6" stroke="${K}" stroke-width=".4"/><rect x="9" y="17.800" width="4" height="2" rx=".6" fill="${W}"/><text class="b k" x="13" y="37.500" style="font-size:6px;fill:#fff"></text><text class="b v" x="13" y="10.500" style="font-size:8px;fill:${W}"></text>`)+note;
  const bm=$('.bm',st),v=$('.v',st),k=$('.k',st),n=$('.d23-n',st);let cur=21;const set=h=>{cur=h;bm.setAttribute('d',`M23 ${22.750-Math.min(6,h)}L76 ${(22.75-h).toFixed(2)}V${(22.75+h).toFixed(2)}L23 ${22.750+Math.min(6,h)}z`);bm.setAttribute('opacity',(.35+.5*(1-h/21)).toFixed(2))};
  const w=runner(async(s,i)=>{const a=cur;await tween(s,800,t=>set(a+(V[i][1]-a)*ease(t)))});
  return both(states(ctl,['× 1','× 5','× 20'],i=>{v.textContent=V[i][0];k.textContent=['× 1','× 5','× 20'][i];n.textContent=T[i];w(i)},2900),w)};

/* 200 questions against 1,000 texts; the right text alone, with 1 or 3 other texts behind it, or behind 7 others. It reads 256 tokens, one text has 57 on average */
pics.scan=(st,ctl)=>{
  const V=[[0,0,'0.70','96 of 100'],[1,0,'0.55','78 of 100'],[3,0,'0.37','41 of 100'],[7,7,'0.03','0 of 100']],T=['The answer alone on its page: a strong match.','One other topic on the page: the match gets weaker.','Three other topics: the answer is one voice among four.','Behind seven others: it stands after the cut. Nobody reads it.'],c=10.900;
  st.innerHTML=panel(`<rect x="2" y="20" width="49" height="17" rx="1" fill="#fff4c9" stroke="${K}" stroke-width=".7"/><text class="s" x="2.500" y="42.500" style="font-size:4px">it reads 256 tokens</text>${range(8).map(i=>`<g class="bk d23-mv"><rect x="${(3.300+i*(c+.25)).toFixed(2)}" y="22.500" width="${c-.6}" height="12" rx=".6" fill="${P}" stroke="${K}" stroke-width=".4"/><path d="M${(4.700+i*(c+.25)).toFixed(2)} 25.500h7.200m-7.200 2.400h7.200m-7.200 2.400h7.200m-7.200 2.400h4" stroke="#8d97a3" stroke-width=".8"/></g>`).join('')}<g class="an d23-mv"><rect x="3.300" y="22.500" width="${c-.6}" height="12" rx=".6" fill="${A}" stroke="${K}" stroke-width=".5"/><path d="M4.700 25.500h7.200m-7.200 2.400h7.200m-7.200 2.400h7.200m-7.200 2.400h4" stroke="#fff" stroke-width=".8"/></g><g class="ct d23-mv" opacity="0"><path d="M51.500 16.500v23" stroke="${R}" stroke-width="1" stroke-dasharray="2 1.200"/><text class="s" x="54" y="42.500" style="font-size:4px;fill:${R}">cut off</text></g><text class="s" x="3" y="7">likeness</text><text class="b s v" x="3" y="15.500" style="font-size:8px;fill:${R}"></text><text class="s" x="42" y="7">found as number 1</text><text class="b s f" x="42" y="15.500" style="font-size:8px"></text>`,'#e6f0fa')+note;
  const bk=$$('.bk',st),an=$('.an',st),ct=$('.ct',st),v=$('.v',st),f=$('.f',st),n=$('.d23-n',st);
  return states(ctl,['Alone','1 more','3 more','Too late'],i=>{const[k,at,a,b]=V[i];bk.forEach((e,j)=>e.style.opacity=j<=k?1:0);an.style.transform=`translateX(${(at*(c+.25)).toFixed(2)}px)`;ct.style.opacity=at?1:0;v.textContent=a;f.textContent=b;n.textContent=T[i]},3000)};

/* likeness to "The shop opens at nine.": opposite 0.78, same meaning in other words 0.44. Then all 20 triples we wrote */
pics.photos=(st,ctl)=>{
  const E=[[.78,.44],[.78,.55],[.83,.72],[.91,.69],[.88,.49],[.82,.64],[.74,.33],[.92,.56],[.88,.36],[.79,.78],[.89,.29],[.93,.79],[.72,.64],[.73,.52],[.9,.49],[.74,.25],[.81,.55],[.91,.39],[.75,.48],[.96,.45]],y=v=>39-(v-.2)*40;
  const shop=s=>`<rect x="-15" y="-13" width="30" height="21" fill="#d5edf7"/><rect x="-11" y="-6" width="22" height="14" fill="#f2a08c" stroke="${K}" stroke-width=".4"/><path d="M-13-6h26l-2-4h-22z" fill="${N}"/><rect x="5" y="-2.500" width="4.500" height="10.500" fill="#7a4b26" stroke="${K}" stroke-width=".3"/><rect x="-9.500" y="-3.500" width="13" height="6.500" rx=".6" fill="${P}" stroke="${K}" stroke-width=".4"/><text class="b" x="-3" y="1.500" style="font-size:4px">${s}</text>`,back=`<rect x="-15" y="-13" width="30" height="21" fill="#f7e7bd"/><rect x="-2" y="-9" width="12" height="17" fill="#fffbe8" stroke="#7a4b26" stroke-width="1"/><circle cx="4" cy="-3.500" r="2.200" fill="#f0c49a" stroke="${K}" stroke-width=".4"/><path d="M.5 8q0-9 3.500-9t3.500 9z" fill="${G}" stroke="${K}" stroke-width=".4"/><circle cx="-8.500" cy="-6" r="4" fill="${P}" stroke="${K}" stroke-width=".6"/><path d="M-8.500-6v-2.800M-8.500-6h-2.300" stroke="${K}" stroke-width=".7"/>`;
  const card=(x,s,t)=>`<g transform="translate(${x} 17.500) "><rect x="-17" y="-15" width="34" height="33" rx="1" fill="${P}" stroke="${K}" stroke-width=".5"/>${s}<text x="0" y="14.500" style="font-size:3.900px">${t}</text></g>`;
  const T=['One says nine, the other says not nine. The vectors are very alike.','The same meaning in other words: less alike.','We wrote 20 such sets. The opposite was nearer in all 20.'];
  st.innerHTML=panel(`<g class="d23-mv g0">${card(20,shop('at 9'),'opens at nine')}</g><g class="d23-mv g1">${card(72,shop('not 9'),'does not open')}</g><g class="d23-mv g2">${card(72,back,'come in from 9')}</g><g class="d23-mv mt"><path d="M39 19h14" stroke="${K}" stroke-width=".7"/><text class="b v" x="46" y="15.500" style="font-size:6.500px;fill:${R}"></text><text x="46" y="25" style="font-size:3.900px">likeness</text></g><g class="d23-mv g3">${E.map(([a,b],i)=>`<path d="M${6+i*4.200} ${y(a).toFixed(1)}V${y(b).toFixed(1)}" stroke="#b9b09c" stroke-width=".7"/><circle cx="${6+i*4.200}" cy="${y(a).toFixed(1)}" r="1.500" fill="${A}" stroke="${K}" stroke-width=".3"/><circle cx="${6+i*4.200}" cy="${y(b).toFixed(1)}" r="1.500" fill="${G}" stroke="${K}" stroke-width=".3"/>`).join('')}<text class="b s" x="4" y="5.500" style="font-size:4.200px;fill:${R}">opposite</text><text class="b s" x="4" y="43" style="font-size:4.200px;fill:#17734d">same meaning</text><text class="e" x="89" y="43" style="font-size:4px">higher = more alike</text></g>`,'#f3ead7')+note;
  const g=[0,1,2,3].map(i=>$('.g'+i,st)),mt=$('.mt',st),v=$('.v',st),n=$('.d23-n',st);
  return states(ctl,['Opposite','Same','All 20'],i=>{const o=[i<2,i===0,i===1,i===2];g.forEach((e,j)=>e.style.opacity=o[j]?1:0);mt.style.opacity=i<2?1:0;v.textContent=i?'0.44':'0.78';n.textContent=T[i]},3300)};

pics.learn=el=>lineChart(el,{title:'100 steps turn a word model into a search model',name:'Steps',unit:'%',labels:['0','10','20','40','100'],series:[{name:'Right page first',data:[10,42,51,61,72]},{name:'In the first ten',data:[32,73,80,87,92]}],source:'1,000 new questions, 1,000 pages. First of three runs.'});
pics.apart=el=>lineChart(el,{title:'The strangers move away, the partner hardly moves',name:'Steps',labels:['0','10','20','40','100'],series:[{name:'Own page',data:[.84,.8,.77,.74,.68]},{name:'Other pages',data:[.79,.62,.38,.31,.15]}],source:'Average cosine to the question.'});

DAY(23,{pics,src:['Measured on 2 Jan 2027 with torch 2.16.0, transformers 5.27.1 and sentence-transformers 6.3.0: all-MiniLM-L6-v2 (https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2), the raw model behind it (nreimers/MiniLM-L6-H384-uncased), BERT base uncased and e5-small-v2. Likeness of sentence pairs: Spearman correlation times 100 on the 1,379 test pairs of STS (sentence-transformers/stsb on Hugging Face)','Our training: raw MiniLM, average of the tokens, 3,200 pairs of GooAQ (sentence-transformers/gooaq on Hugging Face), 100 steps of 32 pairs, AdamW with learning rate 0.00005, texts cut at 64 tokens; tested on 1,000 other questions and their 1,000 answers. Three runs for 2, 8 and 32 pages and for the factors 1 and 20; one run for factor 100 and for each kind of extra page, the lookalikes found with BM25. all-MiniLM-L6-v2 took the same test with texts cut at 256 tokens','Long pages: 200 of these questions, other texts put before or behind the answer. Opposites: 20 sets of three sentences that we wrote. The sign in front for E5: 1,500 texts and 300 questions of SciFact (BeIR/scifact on Hugging Face), cut at 160 tokens: 65.0% without the sign and 63.7% with it','65 hours and 5 seconds: Reimers and Gurevych 2019, Sentence-BERT, https://arxiv.org/abs/1908.10084','Other answers of the batch as wrong answers: Henderson and others 2017, https://arxiv.org/abs/1705.00652, and for search Karpukhin and others 2020, https://arxiv.org/abs/2004.04906','Pairs, batch size and the cut at 256 tokens: the model card of all-MiniLM-L6-v2. Factor and sign of E5: https://huggingface.co/intfloat/e5-small-v2. First token: the pooling file of https://huggingface.co/BAAI/bge-small-en-v1.5','Models made from decoders, read on 2 Jan 2027: https://huggingface.co/Qwen/Qwen3-Embedding-0.6B, https://huggingface.co/jinaai/jina-embeddings-v5-text-small and https://huggingface.co/microsoft/harrier-oss-v1-0.6b. Pairs written by an LLM: https://arxiv.org/abs/2506.05176. A larger model as the teacher: https://arxiv.org/abs/2602.15547','The limit of one vector: Weller and others 2025, https://arxiv.org/abs/2508.21038'],cards:[
 {kind:'cover',pic:'boats',t:'One vector for a whole page',p:'Alike pages land side by side. Today: how a model learns to do that.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'mixer',t:'Many words, one vector',p:'The model makes a list for each word. Then it averages them.',deep:`
  <h3>In plain words</h3><p>Put nine kinds of fruit into a mixer. You get one juice. You cannot take the cherry out again, but one sip tells you what kind of juice it is.</p>
  <h3>How it works</h3><p>An embedding model is a transformer like BERT (day 18). It gives one vector for each token, and each vector has already looked at its neighbours. But a search needs one vector for the whole text. Making one out of many is called pooling.</p>
  <pre><code>import torch
from transformers import (
  AutoTokenizer as T,
  AutoModel as M)

n = ("sentence-transformers/"
     "all-MiniLM-L6-v2")
tok, model = (T.from_pretrained(n),
              M.from_pretrained(n))

x = tok("The cat sleeps on the sofa.",
        return_tensors="pt")
with torch.no_grad():
  h = model(**x).last_hidden_state
print(h.shape)
v = h.mean(1)   <i># the average</i>
print(v.shape)
<i># torch.Size([1, 9, 384])</i>
<i># torch.Size([1, 384])</i></code></pre>
  <p>Nine tokens, because the model adds a start sign and an end sign. At the end, the vector is usually brought to length 1, so that the dot product and the cosine are the same (day 6).</p>
  <h3>Three ways to pool</h3><table><thead><tr><th>Way</th><th>Used by</th></tr></thead><tbody><tr><th>Average of all tokens</th><td>all-MiniLM, E5</td></tr><tr><th>First token, [CLS]</th><td>BGE</td></tr><tr><th>Last token</th><td>Qwen3-Embedding, Jina v5, Harrier</td></tr></tbody></table>
  <p>The last way belongs to models made from decoders. There only the last token has seen the whole text (day 1).</p>
  <h3>Where it bites</h3><p>Pooling is part of the model. If you average a model that was trained on its last token, you get numbers and no error, but a bad search. Use the way on the model card, or a library that reads it for you.</p>
  <p class="take">Word vectors go in, one text vector comes out.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'ring',t:'Read each page once',p:'Then a question is compared with stored vectors, not with texts.',deep:`
  <h3>In plain words</h3><p>You want to know which of 10,000 people are alike. You could bring every two of them together in a room. Or you measure each person once, write it on a card, and compare the cards.</p>
  <h3>The famous number</h3><p>BERT can judge two sentences if it reads both together. To find the most similar pair among 10,000 sentences, it has to read about 50 million pairs: about 65 hours. Reimers and Gurevych (2019) trained BERT to give one vector for each sentence. The same search took about 5 seconds. Their model is called Sentence-BERT.</p>
  <h3>A tiny search</h3><pre><code>from sentence_transformers import (
  SentenceTransformer as S)

m = S("all-MiniLM-L6-v2")
pages = ["Bus 7 runs to the beach.",
  "Soup needs salt and time.",
  "Puppies sleep 18 hours a day."]
store = m.encode(pages)   <i># once</i>

q = m.encode("How long do dogs rest?")
s = m.similarity(q, store)[0]
for p, x in zip(pages, s):
  print(f"{x:.2f}", p)
<i># 0.02 Bus 7 runs to the beach.</i>
<i># 0.20 Soup needs salt and time.</i>
<i># 0.63 Puppies sleep 18 hours a day.</i></code></pre>
  <p>No word of the question stands in the right page. “Dogs” found “puppies”, and “rest” found “sleep”.</p>
  <h3>Measured</h3><table class="r-num"><thead><tr><th>Step</th><th>Time</th></tr></thead><tbody><tr><th>Turn a question into a vector</th><td>19 ms</td></tr><tr><th>Compare it with 1,000 vectors</th><td>0.02 ms</td></tr></tbody></table>
  <p>With all-MiniLM-L6-v2 on one processor core. The comparing is almost free.</p>
  <h3>The price</h3><p>The page is turned into a vector before anyone has asked. So the vector must be ready for every question. A model that reads question and page together judges better, but slowly. That is tomorrow’s topic (day 24).</p>
  <p class="take">Work once per page, not once per pair.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'flags',t:'Raw, all texts look alike',p:'Guessing words does not teach a model which texts belong together.',deep:`
  <h3>In plain words</h3><p>Someone has read a whole library, but nobody ever asked: “Which two books are alike?” Ask now, and you hear: “Well, they are all books.”</p>
  <h3>Measured</h3><p>all-MiniLM-L6-v2 was made from a model that had only learned language. We asked both, with the same average of the words.</p>
  <pre><code>from sentence_transformers import (
  SentenceTransformer as S)

t = ["The cat sleeps on the sofa.",
     "A kitten naps on the couch.",
     "The bank raised its rates."]
for n in (
  "nreimers/MiniLM-L6-H384-uncased",
  "all-MiniLM-L6-v2"):
  m = S(n)
  v = m.encode(t)
  s = m.similarity(v[:1], v[1:])[0]
  print([round(x, 2)
         for x in s.tolist()])
<i># [0.96, 0.82]</i>
<i># [0.74, -0.03]</i></code></pre>
  <table class="r-num"><thead><tr><th>Cosine with “The cat sleeps on the sofa.”</th><th>Raw</th><th>Trained</th></tr></thead><tbody><tr><th>A kitten naps on the couch.</th><td>0.96</td><td>0.74</td></tr><tr><th>The bank raised its rates.</th><td>0.82</td><td>−0.03</td></tr></tbody></table>
  <h3>On a real test</h3><p>STS is a set of 1,379 sentence pairs that people scored for likeness. 100 would mean: the model puts them in the same order as people do.</p>
  <table class="r-num"><thead><tr><th>Model</th><th>Agrees with people</th></tr></thead><tbody><tr><th>BERT, first token</th><td>20</td></tr><tr><th>BERT, average</th><td>47</td></tr><tr><th>Raw MiniLM, average</th><td>51</td></tr><tr><th>all-MiniLM-L6-v2</th><td>82</td></tr></tbody></table>
  <h3>The river bank is saved</h3><p>On day 1, BERT put “we sat on the river bank” closer to money in the bank than to a steep and muddy bank. With all-MiniLM, the vectors of the whole sentences stand right: 0.54 with the muddy one, 0.39 with the money.</p>
  <h3>Where it bites</h3><p>“I take the vectors of BERT or of my LLM for the search.” It runs, but it finds little. Take a model that was trained for embeddings.</p>
  <p class="take">Knowing language is not the same as knowing what is alike.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'socks',t:'Each question finds its page',p:'In training, the other pages in the batch are the wrong answers.',deep:`
  <h3>In plain words</h3><p>A bag of odd socks. Pick one up and find its partner. Every sock that does not fit is a small lesson too.</p>
  <h3>The lesson</h3><ol><li>Take 32 questions, each with a page that answers it.</li><li>Turn all 64 texts into vectors, with the same model.</li><li>Score every question against every page: a table of 32 × 32.</li><li>In each row, one place is right. Softmax and cross-entropy (day 8) say how wrong the row is.</li><li>Correct the weights, and take the next 32.</li></ol>
  <p>Nobody has to write down wrong answers. The pages of the other questions do that job. They are called in-batch negatives.</p>
  <pre><code>import torch
import torch.nn.functional as F

torch.manual_seed(0)
page = F.normalize(
  torch.randn(32, 384), dim=-1)
noise = torch.randn(32, 384) * 0.1
q = F.normalize(page + noise, dim=-1)

score = q @ page.T * 20  <i># 32 x 32</i>
right = torch.arange(32)
loss = F.cross_entropy(score, right)
print(score.shape)
print(round(loss.item(), 2))

mixed = page[torch.randperm(32)]
bad = q @ mixed.T * 20
print(round(F.cross_entropy(
  bad, right).item(), 2))
<i># torch.Size([32, 32])</i>
<i># 0.01</i>
<i># 9.05</i></code></pre>
  <p>This is a toy with made-up vectors. The first loss is for pages in the right order, the second for shuffled ones.</p>
  <h3>Where do pairs come from?</h3><p>People have left them everywhere: a question and its best answer, a title and its text, a search and the page that was opened. all-MiniLM-L6-v2 learned from 1.17 billion pairs, in batches of 1,024. New models also learn from pairs that an LLM has written, and from a larger embedding model as their teacher (day 127).</p>
  <h3>A trap</h3><p>Two questions in one batch can have the same answer. Then a right page is punished as a wrong one. So clean doubles out of the pairs.</p>
  <h3>And the name?</h3><p>This way of learning is called contrastive. Day 55 looks at the idea itself, also for pictures.</p>
  <p class="take">A pair gives the right answer. The batch gives the wrong ones.</p>`},

 {lv:'Intermediate',tone:'make',lab:'board',t:'Watch the strangers leave',p:'The star is a question. Move the slider to train the model.',deep:`
  <h3>What you see</h3><p>The star is the question. The red dot is its right page, the 60 pale dots are other pages. The distance from the star is real: 1 minus the cosine. The direction means nothing.</p>
  <h3>We trained it ourselves</h3><p>We took the raw MiniLM and 3,200 pairs of questions and answers. 100 steps with 32 pairs each, on one processor core, in a few minutes. Then we tested it with 1,000 new questions and 1,000 pages.</p>
  <div data-live="learn"></div>
  <p>all-MiniLM-L6-v2, with its billion pairs, puts the right page first for 95.9% of them. Ours got 72.1% from 3,200.</p>
  <h3>What really moved?</h3><div data-live="apart"></div>
  <p>We expected that question and page come closer. They did not: on average, their likeness even fell a little. But the strangers went away much faster. Only the gap counts.</p>
  <h3>Not every question improves</h3><p>Look at “Phone”: number 248, 13, 38, 4, 1. Training helps on average, not at every step for everyone. So test with many questions, never with three favourites.</p>
  <p class="take">It learns mostly by pushing the wrong pages away.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'lineup',t:'More rivals, better lessons',p:'Same pairs, same steps. Only the number of wrong answers changes.',deep:`
  <h3>In plain words</h3><p>A witness has to find the thief in a line of two people. Too easy, a hat is enough. In a line of 32, they must remember the face.</p>
  <h3>Measured</h3><p>We trained three times with each setting. Each step had 32 pairs, but a question was allowed to see only 2, 8 or all 32 pages.</p>
  <table class="r-num"><thead><tr><th>Pages to choose from</th><th>Right page first</th><th>Lowest, highest</th></tr></thead><tbody><tr><th>2</th><td>62%</td><td>61.4, 62.0</td></tr><tr><th>8</th><td>69%</td><td>68.1, 69.7</td></tr><tr><th>32</th><td>73%</td><td>72.1, 73.1</td></tr></tbody></table>
  <p>The step from 2 to 8 helps most. After that the gain gets smaller.</p>
  <h3>Why teams want huge batches</h3><p>With in-batch negatives, a bigger batch means more wrong answers for free. all-MiniLM used 1,024. This needs much memory, so there are tricks to work out the batch in small parts.</p>
  <h3>Lookalikes</h3><p>You can also choose the wrong answers well. Question: “Is Mr Krabs a crab or lobster?” A wrong page about fiddler crabs is a hard negative: it shares the words, but not the answer. Many strong models were trained with such pages.</p>
  <p>We tried it: one extra page for each question, found by keyword search. The result was 72.9%, and 73.3% with a random extra page. In our short run it did not help. Early on, almost everything is still hard. Day 139 shows where good hard negatives come from.</p>
  <p class="take">A lesson is only as good as its wrong answers.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'torch',t:'Turn the scores up',p:'A cosine ends at 1. Too small for softmax, so it is multiplied.',deep:`
  <h3>The problem</h3><p>Softmax looks only at the gaps between scores (day 8). Word scores can be 10 points apart. Two cosines can differ by 2 at most, and by 1 in a normal good case. So even a perfect answer gets only a small share:</p>
  <pre><code>from math import exp

def share(scale, wrong=31):
  right = exp(scale * 1.0)
  rest = wrong * exp(scale * 0.0)
  return right / (right + rest)

for s in (1, 5, 20):
  print(s, f"{share(s):.1%}")
<i># 1 8.1%</i>
<i># 5 82.7%</i>
<i># 20 100.0%</i></code></pre>
  <p>That is the chance of the right page if its cosine is 1 and that of the 31 others is 0. Without a factor, the loss never gets small, and the model is punished for perfect work.</p>
  <h3>Measured</h3><table class="r-num"><thead><tr><th>Scores times</th><th>Right page first</th></tr></thead><tbody><tr><th>1</th><td>35%</td></tr><tr><th>20</th><td>73%</td></tr><tr><th>100</th><td>74%</td></tr></tbody></table>
  <p>Same model, same 3,200 pairs. 1 and 20: average of three runs. 100: one run.</p>
  <h3>It is the temperature again</h3><p>Times 20 is the same as divided by 0.05. On day 20 you turned this knob to write warmer or colder text. Here it decides which wrong pages the model works on. A high factor looks almost only at the nearest ones.</p>
  <h3>Why some models never say 0</h3><p>E5 was trained with 0.01, so times 100. Then a tiny gap is enough, and all cosines may stay high. In our test with e5-small-v2, a question and any page had 0.77 on average. Its model card says: look at the order, not at the value.</p>
  <h3>Where it bites</h3><p>“We show all pages with a likeness over 0.7.” With E5 that is almost every page. With MiniLM, many right pages are below it: their average was 0.70. Choose such a limit on your own data, and choose it again when you change the model.</p>
  <p class="take">The factor decides how sharply the model must tell texts apart.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'scan',t:'Long pages lose the answer',p:'More topics, a weaker match. And after the cut, nothing counts.',deep:`
  <h3>In plain words</h3><p>One glass of cherry juice tastes of cherry. Mix it with three other juices, and you have to guess. The vector has the same size for one line and for ten pages.</p>
  <h3>Measured</h3><p>200 questions, 1,000 pages. We put other texts on the page with the answer.</p>
  <table class="r-num"><thead><tr><th>The page</th><th>Cosine</th><th>Page is first</th></tr></thead><tbody><tr><th>Answer alone</th><td>0.70</td><td>96%</td></tr><tr><th>Then 1 other text</th><td>0.55</td><td>78%</td></tr><tr><th>Then 3 others</th><td>0.37</td><td>41%</td></tr><tr><th>After 7 others</th><td>0.03</td><td>0%</td></tr></tbody></table>
  <p>The best of the 999 wrong pages had 0.41 on average. So with three other topics, the right page is often below a stranger.</p>
  <h3>The silent cut</h3><p>all-MiniLM-L6-v2 reads 256 tokens. The rest is thrown away, and there is no error:</p>
  <pre><code>from sentence_transformers import (
  SentenceTransformer as S)

m = S("all-MiniLM-L6-v2")
print(m.max_seq_length)

long = "The bus is late. " * 60
a = m.encode(long)
b = m.encode(long + "The code is 42.")
print((a == b).all())
<i># 256</i>
<i># True</i></code></pre>
  <p>The second text holds a code at its end. The two vectors are the same, number by number.</p>
  <h3>New models read more</h3><p>Qwen3-Embedding, Jina v5 and Harrier take about 32,000 tokens. That ends the cut, but not the mixing: one vector still has to stand for everything. Weller and others (2025) showed that the size of the vector sets a limit to which sets of pages a search can return at all.</p>
  <h3>What to do</h3><ul><li>Cut pages into pieces with one topic each (day 144).</li><li>Count tokens with the tokenizer of the model, and log what gets cut.</li><li>Or keep one vector for each word (day 163).</li></ul>
  <p class="take">One vector, one topic. Everything else gets mixed.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'photos',t:'It hears topics, not “not”',p:'The opposite sentence is closer than the same meaning in other words.',deep:`
  <h3>In plain words</h3><p>Two photos of the same shop look alike, even if one sign says open and the other says closed. The sign is small, but it is the only thing that matters.</p>
  <h3>Measured</h3><pre><code>from sentence_transformers import (
  SentenceTransformer as S)

m = S("all-MiniLM-L6-v2")
v = m.encode([
  "The shop opens at nine.",
  "The shop does not open at nine.",
  "You can come in from 9 am."])
s = m.similarity(v[:1], v[1:])[0]
print([round(x, 2)
       for x in s.tolist()])
<i># [0.78, 0.44]</i></code></pre>
  <p>We wrote 20 sets like this one: a sentence, its opposite, and the same meaning in other words.</p>
  <table class="r-num"><thead><tr><th>Average cosine</th><th>all-MiniLM</th><th>e5-small-v2</th></tr></thead><tbody><tr><th>Opposite</th><td>0.83</td><td>0.93</td></tr><tr><th>Same meaning</th><td>0.52</td><td>0.88</td></tr><tr><th>Opposite is closer</th><td>20 of 20</td><td>16 of 20</td></tr></tbody></table>
  <p>Our sets are small and a bit unfair: the opposite shares almost all its words, the other sentence almost none. But this is just what happens in a real search.</p>
  <h3>Why it probably learned this</h3><p>In training, most wrong answers were pages about other things: yoga, visas, soup. To beat those, the topic is enough. “Not” hardly ever decided a lesson. Word2Vec had the same habit with “good” and “bad” (day 5).</p>
  <h3>Where it bites</h3><ul><li>“Which phones do <b>not</b> support eSIM?” may well bring the phones that do.</li><li>“Is this already in our FAQ?” by likeness alone mixes up yes and no.</li><li>Numbers too: “opens at nine” and “opens at ten” have 0.87.</li></ul>
  <h3>What helps</h3><p>Let the vectors bring 50 pages about the right topic. Then let something that reads the words decide: a reranker (day 24), a filter on real fields (day 156), or the LLM itself.</p>
  <h3>Tell it who is speaking</h3><p>Some models want a sign in front: “query: ” and “passage: ” for E5, one sentence with the task for Qwen3-Embedding. Its makers say that leaving it out costs 1% to 5%. In our small test, E5 did equally well without. Follow the model card, and check on your data.</p>
  <p class="take">Near means “about the same thing”. It does not mean “says the same”.</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['Can you use the raw vectors of BERT for a good search?',[['Yes, it knows language',0,'It does, but it was never asked which texts belong together.'],['Not really, it needs training on pairs',1,'Yes. On the sentence test, BERT got 47 and a trained small model 82.'],['Yes, if you take the first token',0,'That was the worst way in our test: 20.']]],
  ['Who writes the wrong answers for the training?',[['People mark them by hand',0,'For a billion pairs, nobody could do that.'],['Nobody: the other pages in the batch do it',1,'Yes. With 32 pairs, each question gets 31 wrong pages for free.'],['They are not needed',0,'Without them, the model could give every text the same vector.']]],
  ['A model reads 256 tokens. Your page has 900. What happens?',[['The rest is cut off, without an error',1,'Yes. Nobody can find what stands there.'],['You get a longer vector',0,'The vector always has the same size.'],['You get an error',0,'Sadly not. That is why it is often noticed late.']]]]},

 {kind:'end',t:'Pairs make the map',p:'The right page stays near. All the others learn to move away.'}
]});
}
