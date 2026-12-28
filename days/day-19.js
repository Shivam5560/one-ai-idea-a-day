// Day 19. Measured on 29 Dec 2026 with GPT-2 small, Qwen3-1.7B-Base and SmolLM2-360M (raw and Instruct), torch 2.16.0, transformers 5.27.1: next words and their chances, the last word of 300 stories by how much text is visible, film reviews judged without training, a text packed with the chances of GPT-2, "a" or "an" before a word that is not there yet.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d19-cv{position:absolute;left:50%;bottom:140px;translate:-50% 0;width:min(96vw,480px,52vh);aspect-ratio:100/72}.d19-cv svg{width:100%;height:100%;overflow:visible;display:block}.d19-cv text{font:700 5.2px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}
.d19-go{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d19-p{left:4cqw;right:4cqw;top:4cqw;height:45cqw;overflow:hidden}.d19-p svg{width:100%;height:100%;display:block}.d19-p text{font:600 4.4px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d19-p text.b{font-weight:700}.d19-p text.s{text-anchor:start}
.d19-n{left:4cqw;right:4cqw;top:51cqw;height:11.5cqw;padding:1cqw 3cqw;text-align:center;font-weight:600;display:grid;place-items:center;line-height:1.28;text-wrap:balance}
.d19-mv{transition:transform .9s var(--out),opacity .5s}
.d19-lab{display:grid;gap:12px}.d19-jb{display:flex;flex-wrap:wrap;gap:7px}.d19-jb button{min-height:44px;padding:0 13px;border-radius:10px;border:2px solid var(--line);background:#fff;font-weight:700;font-size:16px}.d19-jb button[aria-pressed=true]{border-color:#0b2239;background:#efe8d8}
.d19-tx{font:600 19px/1.4 Figtree,sans-serif;min-height:5.6em;display:grid;align-content:center;white-space:pre-line}.d19-tx u{text-decoration:none;display:inline-block;min-width:2.4em;height:1.2em;vertical-align:-.2em;border-radius:6px;background:#0b2239}
.d19-an{display:grid;grid-template-columns:1fr 1fr;gap:10px}.d19-an p{padding:10px 14px;border-radius:12px;background:#efe8d8;line-height:1.3}.d19-an p.d19-ok{background:#d2efe3}.d19-an small{display:block;font-size:14px;font-weight:600}.d19-an b{display:block;font:700 25px/1.25 Figtree,sans-serif}.d19-sy{font-weight:600;font-size:15px;line-height:1.35;min-height:2.7em}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
</style>`);
const pics={},A='#e8431f',R='#b8300f',W='#ffd257',N='#1b3663',B='#2a5296',K='#0b2239',P='#fffdf7',G='#1f8a70';
const panel=(svg,bg)=>`<div class="pap d19-p"${bg?` style="background:${bg}"`:''}><svg viewBox="0 0 92 45" aria-hidden="true">${svg}</svg></div>`,note='<div class="pap d19-n"></div>';
/* the buttons and an animation of its own, stopped together */
const both=(run,w)=>{const f=(...a)=>run(...a);f.stop=()=>{w.stop();run.stop()};return f};

/* cover: a caterpillar gets one more word at a time. GPT-2: "Once upon" -> a, 39%; "Once upon a" -> time, 18% */
pics.crawl=p=>{
  const T=['Once','upon','a','time'],X=[14,31,48,65],Y=[47,44,47,44];
  p.innerHTML=land('noon',{w:900,h:1100,seed:19,hy:.6,sun:[250,470,46],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.3,hy,s,o),near:(c,w,h)=>`<path fill="${c.m}" d="M0 ${h}V${h*.64}Q${w*.3} ${h*.62} ${w*.6} ${h*.645}T${w} ${h*.63}V${h}Z"/>`})
   +`<div class="d19-cv"><svg viewBox="0 0 100 72" aria-hidden="true"><path d="M-6 58Q50 52 106 58" fill="none" stroke="#8c6f3a" stroke-width="4" stroke-linecap="round"/><path d="M92 55q3-13 13-14 0 12-13 14z" fill="#2f9d62" stroke="${K}" stroke-width=".5"/>${T.map((t,i)=>`<g class="g"><path d="M-4 8v3.500M4 8v3.500" stroke="${K}" stroke-width="1.600" stroke-linecap="round"/><circle r="10" fill="${i%2?'#7cc46b':'#9ad884'}" stroke="${K}" stroke-width=".6"/><text y="1.800">${t}</text></g>`).join('')}<g class="hd"><path d="M-3-8q-2-7-6-7M3-8q2-7 6-7" fill="none" stroke="${K}" stroke-width=".9"/><circle cx="-9" cy="-15" r="1.500" fill="${A}"/><circle cx="9" cy="-15" r="1.500" fill="${A}"/><circle r="10.500" fill="${W}" stroke="${K}" stroke-width=".6"/><circle cx="-3.500" cy="-2" r="2.400" fill="#fff"/><circle cx="4" cy="-2" r="2.400" fill="#fff"/><circle cx="-2.800" cy="-2" r="1.200" fill="${K}"/><circle cx="4.700" cy="-2" r="1.200" fill="${K}"/><path d="M-3 4q3.500 3 7 0" fill="none" stroke="${K}" stroke-width=".9" stroke-linecap="round"/></g></svg></div><button class="pill d19-go">Grow again</button>`;
  const g=$$('.g',p),h=$('.hd',p),seg=(i,k)=>{g[i].setAttribute('transform',`translate(${X[i]} ${Y[i]}) scale(${k})`);g[i].setAttribute('opacity',k?1:0)},hd=(x,y)=>h.setAttribute('transform',`translate(${x} ${y})`),rest=()=>{g.forEach((_,i)=>seg(i,1));hd(83,43)};rest();
  const run=runner(async s=>{if(RM.matches)return rest();g.forEach((_,i)=>seg(i,i<2?1:0));hd(49,43);for(const i of[2,3]){await s.w(900);await tween(s,650,t=>{hd(X[i]+1+17*ease(t),43-Math.sin(t*Math.PI)*7);seg(i,ease(t))})}});
  $('.d19-go',p).onclick=()=>run();return run};

/* GPT-2 small, always the likeliest word: saw 12%, a 17%, man 17% */
pics.balls=(st,ctl)=>{
  const V=[['saw','12%'],['a','17%'],['man','17%']],C=['#5b86c9',W,A,G,'#b58be0'],T=['It reads the text. “saw” fits best, with 12%.','Now “saw” is part of the text. Next: “a”.','It reads all of it again. Next: “man”.'];
  st.innerHTML=panel(`<path d="M35 25h22l3 8H32z" fill="${A}" stroke="${K}" stroke-width=".6"/><rect x="42" y="27" width="8" height="6" rx="1" fill="${K}"/><circle cx="46" cy="14.500" r="13" fill="#eaf4fb" stroke="${K}" stroke-width=".7"/>${range(23).map(i=>{const r=Math.sqrt(rnd(i,3))*9.5,a=i*2.4;return`<circle cx="${(46+Math.cos(a)*r).toFixed(1)}" cy="${(16+Math.sin(a)*r*.8).toFixed(1)}" r="2.300" fill="${C[i%5]}"/>`}).join('')}<text class="b c" x="74" y="20" style="font-size:9px;fill:${R}"></text><rect x="2" y="35.500" width="88" height="8" rx="1.500" fill="${P}" stroke="${K}" stroke-width=".5"/><text class="s l" x="5" y="41" style="font-size:4.700px"></text><g class="ba"><circle r="3.200" fill="${W}" stroke="${K}" stroke-width=".5"/></g>`,'#dbe6f8')+note;
  const l=$('.l',st),b=$('.ba',st),c=$('.c',st),n=$('.d19-n',st),put=(x,y,o=1)=>{b.setAttribute('transform',`translate(${x} ${y})`);b.setAttribute('opacity',o)},text=(i,last)=>{l.innerHTML=`She opened the door and${V.slice(0,i).map(v=>' '+v[0]).join('')}${last?` <tspan style="font-weight:800;fill:${R}">${V[i][0]}</tspan>`:''}`};put(46,30,0);
  const w=runner(async(s,i)=>{c.textContent='';text(i,false);if(RM.matches){text(i,true);c.textContent=V[i][1];return}put(46,30,0);await s.w(500);c.textContent=V[i][1];const x=5+l.getComputedTextLength()+5;await tween(s,450,t=>put(46,30+t*4));await tween(s,650,t=>put(46+(x-46)*ease(t),34-Math.sin(t*Math.PI)*6+5*t));put(x,39,0);text(i,true)});
  return both(states(ctl,['Word 1','Word 2','Word 3'],i=>{n.textContent=T[i];w(i)},2900),w)};

/* the first guess of GPT-2 small (2019) and of Qwen3-1.7B-Base (2025) */
pics.jobs=el=>{
  const J=[['Translate','English: The house is red.\nFrench: La maison est ▢',['“.”','4%',0],['rouge','94%',1],'The old one has seen little French. It just ends the sentence.'],['Opposite','The opposite of early is ▢',['the','13%',0],['late','51%',1],'The old one keeps the grammar and misses the point.'],['Reason','The ball did not fit into the box because the ball was too ▢',['small','16%',0],['big','29%',1],'You must picture the ball and the box. Only one of them does.'],['Code','def add(a, b):\n    return a ▢',['+','30%',1],['+','87%',1],'The name “add” gives it away. Both see it.'],['Fact','The capital of Australia is the city of ▢',['Sydney','22%',0],['Canberra','20%',1],'Close: the new one gives Sydney 18%. A guess is not a fact.']];
  el.innerHTML=`<div class="d19-lab"><div class="d19-jb" role="group" aria-label="Jobs">${J.map(j=>`<button aria-pressed="false">${j[0]}</button>`).join('')}</div><p class="d19-tx"></p><div class="d19-an" role="status"></div><p class="d19-sy"></p></div>`;
  const b=$$('.d19-jb button',el),t=$('.d19-tx',el),a=$('.d19-an',el),y=$('.d19-sy',el),draw=i=>{b.forEach((e,j)=>e.setAttribute('aria-pressed',i===j));const q=J[i];t.innerHTML=`<span>${q[1].replace('▢','<u></u>')}</span>`;a.innerHTML=[['GPT-2, 2019',q[2]],['Qwen3, 2025',q[3]]].map(([m,v])=>`<p class="${v[2]?'d19-ok':''}"><small>${m}</small><b>${v[0]}</b><small>${v[1]} sure</small></p>`).join('');$$('p',a).forEach((e,j)=>go(e,[{transform:'translateY(14px)',opacity:0},{transform:'none',opacity:1}],{duration:450,delay:250+j*200,fill:'backwards'}));y.textContent=q[4]};
  b.forEach((e,i)=>e.onclick=()=>draw(i));draw(2);return null};

/* GPT-2 small; the height of a hurdle is the loss at this word */
pics.hurdles=(st,ctl)=>{
  const V=[['Tower',.03,'97%'],['stands',5.86,'0.3%'],['in',2.53,'8%'],['Paris',6.21,'0.2%'],['the',2.53,'8%'],['capital',4.73,'0.9%'],['of',.21,'81%'],['France',.49,'61%']],x=i=>11+i*9.7,h=v=>1+v*2.9,stop=[0,3,7],T=['After “The Eiffel”: “Tower” is easy. 97%.','“Paris” is hard: 0.2%. Here it can learn a lot.','With Paris as a clue, “France” is easy again: 61%.'];
  st.innerHTML=panel(`<rect y="39" width="92" height="6" fill="#d58a57"/><path d="M0 42h92" stroke="${P}" stroke-width=".5"/>${V.map((v,i)=>`<g class="hu"><path d="M${x(i)-2.6} 39V${39-h(v[1])}h5.200V39" fill="none" stroke="${N}" stroke-width=".8"/><path d="M${x(i)-3.2} ${39-h(v[1])}h6.400" stroke="${P}" stroke-width="1.800"/><path class="br" d="M${x(i)-3.2} ${39-h(v[1])}h6.400" stroke="${B}" stroke-width="1.500"/></g>`).join('')}<text class="b w s" x="4" y="8" style="font-size:6.400px"></text><text class="b c" x="88" y="8" style="font-size:6.400px;fill:${R};text-anchor:end"></text><g class="kg"><g transform="scale(.85)"><path d="M-3 0Q-9 1-10-3" fill="none" stroke="#8a4b22" stroke-width="1.500" stroke-linecap="round"/><path d="M-4 0Q-5-7 1-9L3-13l1 .2.3-2.700 1.200 2.600q3 .8 3 2.300l-3.500.8Q5-4 2 0z" fill="#b5672f" stroke="${K}" stroke-width=".5"/><circle cx="5.400" cy="-11" r=".6" fill="${K}"/><path d="M-3 0h6.500" stroke="#8a4b22" stroke-width="1.400" stroke-linecap="round"/><path d="M3-6l2.500 1.200" stroke="#8a4b22" stroke-width="1" stroke-linecap="round"/></g></g>`,'#dff0f7')+note;
  const kg=$('.kg',st),br=$$('.br',st),w=$('.w',st),c=$('.c',st),n=$('.d19-n',st),put=(a,b)=>kg.setAttribute('transform',`translate(${a} ${b})`),say=i=>{w.textContent=V[i][0];c.textContent=V[i][2];br.forEach((e,j)=>e.setAttribute('stroke',j===i?A:B))};let at=-1;put(5,39);
  const rn=runner(async(s,k)=>{const to=stop[k];if(at>=to){at=-1}if(RM.matches){at=to;say(to);put(x(to)+4.8,39);return}for(put(x(at)+4.8,39);at<to;){const j=at+1,a=x(at)+4.8,H=h(V[j][1])+4;say(j);await tween(s,560,t=>put(a+9.7*t,39-Math.sin(t*Math.PI)*H));at=j;await s.w(130)}});
  return both(states(ctl,['Tower','… Paris','… France'],i=>{n.textContent=T[i];rn(i)},3500),rn)};

/* our own small story; the blind covers what GPT-2 small does not get */
pics.blind=(st,ctl)=>{
  const L=['Lena baked a cake for her mother.','She put the cake on the table and','went out to buy candles.','When she came back, the dog was under','the table and looked very happy.','“Oh no,” said Lena. “You have eaten the'],V=[['whole','7%'],['dog','24%'],['cake','65%']],y=[30.9,18.9,-1],T=['It sees two short sentences. Best guess: “whole”.','Now it sees a dog. So: “You have eaten the dog”!','The first line holds the clue: a cake.'];
  st.innerHTML=panel(`${L.map((t,i)=>`<text class="s" x="4" y="${5.8+i*6}" style="font-size:4.300px">${t}</text>`).join('')}<g class="d19-mv bl"><rect x="1" y="-40" width="90" height="40" fill="${N}"/>${range(6).map(i=>`<path d="M1 ${-37+i*6.2}h90" stroke="#46527e" stroke-width=".5"/>`).join('')}<rect x="0" y="-1" width="92" height="1.800" rx=".9" fill="${W}"/></g><rect class="gp" x="4" y="37.700" width="26" height="6.500" rx="1.500" fill="${W}"/><text class="b g" x="17" y="42.500" style="font-size:5.200px"></text><text class="b c s" x="34" y="42.700" style="font-size:5.200px;fill:${R}"></text>`)+note;
  const b=$('.bl',st),g=$('.g',st),c=$('.c',st),n=$('.d19-n',st);
  return states(ctl,['Last line','Half','All'],i=>{b.style.transform=`translateY(${y[i]}px)`;g.textContent=V[i][0];c.textContent=V[i][1]+' sure';[g,c].forEach(e=>go(e,[{opacity:0},{opacity:0,offset:.6},{opacity:1}],{duration:1300}));n.textContent=T[i]},3000)};

/* Qwen3-1.7B-Base: " good" against " bad" after the review, minus the same without a review: +4.38 and -1.12 */
pics.jars=(st,ctl)=>{
  const V=[['“a wonderful, warm story”',.99,.01],['“slow, dull and far too long”',.25,.75],['872 reviews, no examples',0,0]],T=['Then comes “This film is …”. It leans to “good”.','The same question. Now it leans to “bad”.','87 of 100 right. BERT needed 1,000 examples for that.'],jar=(x,t,c,k)=>`<clipPath id="d19-${k}"><path d="M${x-12} 15h24v20q0 3-3 3h-18q-3 0-3-3z"/></clipPath><g clip-path="url(#d19-${k})"><rect x="${x-13}" y="14" width="26" height="25" fill="#f2f8fb"/><rect class="d19-mv lq" x="${x-13}" y="14" width="26" height="25" fill="${c}"/></g><path d="M${x-12} 15v20q0 3 3 3h18q3 0 3-3V15" fill="none" stroke="${K}" stroke-width=".8"/><rect x="${x-13}" y="12.500" width="26" height="3" rx="1.200" fill="${N}"/><text class="b" x="${x}" y="43.500">${t}</text><text class="b v" x="${x}" y="28.500" style="font-size:6.500px"></text>`;
  st.innerHTML=panel(`<text class="b h" x="46" y="8.300" style="font-size:5px"></text><g class="d19-mv js">${jar(26,'good','#8fd3b8','a')}${jar(66,'bad','#f3a28d','b')}</g><g class="d19-mv dt" transform="translate(16 14)">${range(100).map(i=>`<circle cx="${(i%20)*3.15}" cy="${Math.floor(i/20)*5}" r="1.250" fill="${i<87?G:A}"/>`).join('')}<text class="b" x="30" y="29" style="font-size:5px">87 right, 13 wrong</text></g>`)+note;
  const h=$('.h',st),q=$$('.lq',st),v=$$('.v',st),j=$('.js',st),d=$('.dt',st),n=$('.d19-n',st);
  return states(ctl,['A warm one','A dull one','All 872'],i=>{h.textContent=V[i][0];j.style.opacity=i>1?0:1;d.style.opacity=i>1?1:0;q.forEach((e,k)=>e.style.transform=`translateY(${(1-V[i][k+1])*23.5}px)`);v.forEach((e,k)=>e.textContent=i>1?'':Math.round(V[i][k+1]*100)+'%');if(i>1)$$('circle',d).forEach((e,k)=>go(e,[{opacity:0},{opacity:1}],{duration:200,delay:k*10,fill:'backwards'}));n.textContent=T[i]},2900)};

/* share of "an" against "a" in Qwen3-1.7B-Base; the road is as wide as the share */
pics.fork=(st,ctl)=>{
  const V=[['… who bakes bread is called',1,'baker'],['… works with wires and lights is called',56,'electrician'],['… who invents new things is called',68,'inventor']],T=['“baker” is not written yet. Still, almost only “a”.','An electrician: the road to “an” is the wide one.','An inventor: “an” gets 68%, before the word is there.'];
  st.innerHTML=panel(`<path d="M0 12h92v33H0z" fill="#cfe5b8"/><path d="M46 45V34" stroke="#f3e6cf" stroke-width="13"/><path class="ra" d="M46 36Q44 27 20 23" fill="none" stroke="#f3e6cf" stroke-linecap="round"/><path class="rb" d="M46 36Q48 27 72 23" fill="none" stroke="#f3e6cf" stroke-linecap="round"/><text class="b q" x="46" y="7.500" style="font-size:4.300px"></text>${[[14,'a'],[78,'an']].map(([x,t])=>`<path d="M${x} 21v11" stroke="#8c6f3a" stroke-width="1.400"/><rect x="${x-9}" y="13" width="18" height="9" rx="1.500" fill="${P}" stroke="${K}" stroke-width=".6"/><text class="b" x="${x}" y="19.700" style="font-size:6.500px">${t}</text><text class="b v" x="${x}" y="38.500" style="font-size:5.600px"></text>`).join('')}<g class="fg"><path d="M31 22q-5 0-5-4t5-4q2-4 8-3 4-3 9 0 7-2 10 2 7-1 8 4 1 5-6 5z" fill="#fff" stroke="#b8c6d0" stroke-width=".5"/></g><text class="b wd" x="46" y="18.700" style="font-size:5px;fill:${R}"></text><g><circle cx="46" cy="34" r="2" fill="#f0c49a" stroke="${K}" stroke-width=".4"/><path d="M43 42q0-6 3-6t3 6z" fill="${A}" stroke="${K}" stroke-width=".4"/></g>`,'#e3f1f8')+note;
  const a=$('.ra',st),b=$('.rb',st),v=$$('.v',st),q=$('.q',st),d=$('.wd',st),n=$('.d19-n',st);[a,b].forEach(e=>e.style.transition='stroke-width .9s');
  return states(ctl,['Baker','Electrician','Inventor'],i=>{const p=V[i][1];q.textContent=V[i][0];a.style.strokeWidth=.6+(100-p)*.095;b.style.strokeWidth=.6+p*.095;v[0].textContent=100-p+'%';v[1].textContent=p+'%';v[0].style.fill=p<50?R:K;v[1].style.fill=p<50?K:R;d.textContent=V[i][2];go(d,[{opacity:0},{opacity:0,offset:.7},{opacity:1}],{duration:1700});n.textContent=T[i]},2900)};

/* 100,000 bytes of Wikipedia text: gzip 37,859, GPT-2 small 12,596 */
pics.press=(st,ctl)=>{
  const V=[100,38,13],s=.27,T=['A text of 100,000 bytes, as it is.','A zip program finds pieces that come again.','GPT-2 guesses the next word, and stores only its errors.'];
  st.innerHTML=panel(`<rect x="10" y="38" width="44" height="4" rx="1" fill="${N}"/><path d="M12 38V3M52 38V3" stroke="${N}" stroke-width="2"/><rect x="9" y="1" width="46" height="4" rx="1" fill="${N}"/><g class="d19-mv hb" style="transform-origin:32px 38px"><rect x="17" y="11" width="30" height="27" fill="#e9c25a" stroke="${K}" stroke-width=".4"/>${range(8).map(i=>`<path d="M19 ${14+i*3}h${[26,22,25,18,26,23,20,25][i]}" stroke="#8c6f3a" stroke-width=".9"/>`).join('')}</g><g class="d19-mv pl"><rect x="29.500" y="-30" width="5" height="38" fill="#8d97a3"/><rect x="14" y="7.500" width="36" height="3.300" rx=".8" fill="${A}"/></g><text class="b v" x="74" y="24" style="font-size:12px;fill:${R}"></text><text x="74" y="31">thousand</text><text x="74" y="36.500">bytes</text>`,'#eef0f4')+note;
  const h=$('.hb',st),p=$('.pl',st),v=$('.v',st),n=$('.d19-n',st);
  return states(ctl,['The text','Zip','GPT-2'],i=>{h.style.transform=`scaleY(${V[i]/100})`;p.style.transform=`translateY(${(100-V[i])*s}px)`;v.textContent=V[i];n.textContent=T[i]},2700)};

/* what SmolLM2-360M and SmolLM2-360M-Instruct wrote after "Write a poem about rain." */
pics.echo=(st,ctl)=>{
  const E=[['Write a poem about rain.','Write a poem about rain.','Write a poem about rain.'],['Rain, a gentle rain,','Soft on the skin,','A soothing sound …']],T=['The raw model writes on, and comes back with an echo.','The same model after extra lessons: now it answers.'];
  st.innerHTML=panel(`<path d="M40 45L62 9l7 9 6-5 17 25v7z" fill="#46527e"/><path d="M62 9l7 9-3 2-4-4-5 4-1.500-1z" fill="${P}"/><path d="M0 45V35q14-5 26 10z" fill="${G}"/><circle cx="10" cy="26" r="2.600" fill="#f0c49a" stroke="${K}" stroke-width=".4"/><path d="M6.500 37q0-8 3.500-8t3.500 8z" fill="${A}" stroke="${K}" stroke-width=".4"/><path d="M13 30l2-3" stroke="${K}" stroke-width=".9"/><rect x="3" y="3" width="59" height="8" rx="2.500" fill="${P}" stroke="${K}" stroke-width=".5"/><path d="M11 10.700l1.500 8 4-8z" fill="${P}"/><path d="M11 11l1.500 8 4-8" fill="none" stroke="${K}" stroke-width=".5"/><text class="b" x="32.500" y="8.500">Write a poem about rain.</text>${range(3).map(i=>`<g class="e"><rect x="31" y="${20.5+i*8}" width="57" height="7" rx="2" fill="${W}"/><text class="b" x="59.500" y="${25.4+i*8}"></text></g>`).join('')}`,'#e3f1f8')+note;
  const e=$$('.e',st),t=$$('.e text',st),n=$('.d19-n',st);
  return states(ctl,['Raw model','After lessons'],i=>{e.forEach((g,k)=>{t[k].textContent=E[i][k];$('rect',g).setAttribute('fill',i?'#d2efe3':W);go(g,[{transform:'translateX(6px)',opacity:0},{transform:'none',opacity:1}],{duration:400,delay:150+k*300,fill:'backwards'})});n.textContent=T[i]},3600)};

/* the volume of each doll is the number of weights: 117 million, 1,558 million, 175,000 million */
pics.dolls=(st,ctl)=>{
  const V=[116.5,1557.6,175000],H=V.map(v=>39*Math.cbrt(v/175000)),X=[12,27,63],L=['117 million','1.6 billion','175 billion'],T=['GPT-1, 2018: it needs extra training for each job.','GPT-2, 2019: it tries new jobs without training.','GPT-3, 2020: some examples in the prompt are enough.'],D=k=>`<path d="M-26 0Q-33-24-20-46Q-27-60-22-76Q-15-98 0-98T22-76Q27-60 20-46Q33-24 26 0z" fill="${[W,'#5b86c9',A][k]}"/><circle cy="-73" r="15" fill="#f7dcc0"/><circle cx="-5.500" cy="-74" r="1.900" fill="${K}"/><circle cx="5.500" cy="-74" r="1.900" fill="${K}"/><path d="M-5-67q5 4.500 10 0" fill="none" stroke="${R}" stroke-width="2"/><path d="M-15-76q3-13 15-13t15 13q-8-7-15-7t-15 7z" fill="#6b3f1d"/><circle cy="-26" r="12" fill="${P}"/>${range(5).map(i=>`<circle cx="${(Math.cos(i*1.257)*6).toFixed(1)}" cy="${(-26+Math.sin(i*1.257)*6).toFixed(1)}" r="4" fill="${[A,A,W][k]}"/>`).join('')}<circle cy="-26" r="3" fill="${K}"/>`;
  st.innerHTML=panel(`<rect y="41.500" width="92" height="3.500" fill="#b07a12"/>${V.map((_,k)=>`<g transform="translate(${X[k]} 41.500)"><g class="d19-mv o"><g transform="scale(${(H[k]/98).toFixed(4)})">${D(k)}</g></g></g>`).join('')}<circle class="d19-mv rg" r="1" fill="none" stroke="${R}" stroke-width=".8" vector-effect="non-scaling-stroke" style="stroke-width:3px"/><text class="b s y" x="4" y="9" style="font-size:6.500px"></text><text class="s z" x="4" y="16"></text>`,'#f3ead7')+note;
  const o=$$('.o',st),y=$('.y',st),z=$('.z',st),n=$('.d19-n',st),rg=$('.rg',st);
  return states(ctl,['GPT-1','GPT-2','GPT-3'],i=>{rg.style.opacity=i>1?0:1;rg.style.transform=`translate(${X[Math.min(i,1)]}px,${i?37:39.500}px) scale(${i?6:3.800})`;o.forEach((e,k)=>{e.style.opacity=k<=i?1:0;e.style.transform=k<=i?'none':'translateY(-12px)'});y.textContent='GPT-'+(i+1);z.textContent=L[i];n.textContent=T[i]},2700)};

pics.context=el=>lineChart(el,{title:'More text to look at, more right guesses',name:'Words visible',unit:'%',labels:['5','10','20','40','60','all'],series:[{name:'Last word right',data:[0,3,12,27,32,34]}],source:'GPT-2 small, 300 stories of the LAMBADA test.'});

DAY(19,{pics,src:['Measured on 29 Dec 2026 with GPT-2 small (https://huggingface.co/openai-community/gpt2), Qwen3-1.7B-Base (https://huggingface.co/Qwen/Qwen3-1.7B-Base), SmolLM2-360M and SmolLM2-360M-Instruct (https://huggingface.co/HuggingFaceTB/SmolLM2-360M-Instruct), torch 2.16.0, transformers 5.27.1','Last words: 300 of the 5,153 test stories of LAMBADA (EleutherAI/lambada_openai on Hugging Face); Paperno and others 2016, https://aclanthology.org/P16-1144','Film reviews: the 872 validation sentences of SST-2 (stanfordnlp/sst2 on Hugging Face). “a” or “an”: 18 jobs, each described in one sentence','Packing: the first 100,000 bytes of the test part of WikiText-2 (Salesforce/wikitext on Hugging Face) without titles; the size for GPT-2 is the sum of its losses in bits; gzip and xz at their strongest setting. Prediction and packing: Delétang and others 2023, https://huggingface.co/papers/2309.10668','GPT-1: Radford and others 2018, and its model card, https://huggingface.co/openai-community/openai-gpt. GPT-2: the model card, https://huggingface.co/openai-community/gpt2-xl. The weights of both were counted from the config files. GPT-3: Brown and others 2020, https://arxiv.org/abs/2005.14165','Planning a rhyme: Anthropic, March 2025, https://www.anthropic.com/research/tracing-thoughts-language-model'],cards:[
 {kind:'cover',pic:'crawl',t:'One word, then the next',p:'GPT has one skill: it guesses the next word. That goes surprisingly far.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'balls',t:'Guess, add, guess again',p:'Each new word joins the text. Then the model reads it all again.',deep:`
  <h3>In plain words</h3><p>Think of the word suggestions above the keyboard of your phone. Tap the first one again and again, and a sentence grows. GPT works in the same loop. Its guesses are just far better.</p>
  <h3>The loop</h3><ol><li>Read the whole text.</li><li>Give every word in the list a chance. GPT-2 has 50,257 tokens.</li><li>Take one of them.</li><li>Put it at the end, and start again.</li></ol>
  <p>There is no plan on paper and no finished answer in the back. A long answer is this loop, a few hundred times.</p>
  <h3>The whole loop in code</h3><pre><code>import torch
from transformers import (
  AutoTokenizer as T,
  AutoModelForCausalLM as M)

n = "openai-community/gpt2"
tok = T.from_pretrained(n)
model = M.from_pretrained(n)

ids = tok("She opened the door and",
  return_tensors="pt").input_ids
for _ in range(6):
  s = model(ids).logits[0, -1]
  best = s.argmax().view(1, 1)
  ids = torch.cat([ids, best], 1)

tok.decode(ids[0])
<i># She opened the door and saw</i>
<i># a man in a white</i></code></pre>
  <h3>Two things for the next days</h3><ul><li>Here we always take the likeliest word. Chat models draw one by chance. That is tomorrow (day 20).</li><li>Reading everything again for each word sounds slow. The KV cache saves most of that work (day 21).</li></ul>
  <h3>The name</h3><p>GPT stands for “Generative Pre-trained Transformer”: it writes, it has learned before you use it, and it is built from the blocks of day 16. It is the writer half of day 17, without the bridge.</p>
  <p class="take">A GPT does one small thing: text in, chances for the next word out. All the rest is a loop.</p>`},

 {lv:'Starter',tone:'ask',lab:'jobs',t:'One game, many jobs',p:'Write the job so that the answer is the next word.',deep:`
  <h3>The trick</h3><p>A text model cannot translate, calculate or judge. It can only go on with a text. But you can write almost any job so that a good next word is the answer.</p>
  <table><thead><tr><th>Job</th><th>The text before the gap</th></tr></thead><tbody><tr><th>Translate</th><td>English: … French: …</td></tr><tr><th>Sort</th><td>Review: … This film is …</td></tr><tr><th>Look up</th><td>The capital of Australia is …</td></tr><tr><th>Shorten</th><td>a long text, then: In short, …</td></tr></tbody></table>
  <p>Nobody has to change the model for that. Only the text changes. This text is what we call a prompt.</p>
  <h3>Same game, better player</h3><p>Both models learned by guessing the next word. The one of 2025 has 14 times more weights and has read far more text. Press “Reason” again: “the ball was too …”. GPT-2 says “small”. Perhaps it follows the sound: “did not fit … too small” is a common pair. Qwen3 says “big”, which is what you say when you picture the box.</p>
  <h3>Do not trust the second half blindly</h3><p>For Australia, Canberra gets 20% and Sydney 18%. Add one other word to the question, and the order may change. The model has no list of facts that it checks.</p>
  <h3>Where you use it</h3><p>When a prompt fails, read it as a text and ask: what would come next here? If the honest answer is “many things”, say more about what you want.</p>
  <p class="take">You do not give a GPT an order. You write a beginning that has only one good end.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'hurdles',t:'Every word is a lesson',p:'The text holds the answers. Nobody has to mark anything.',deep:`
  <h3>How to read it</h3><p>The higher the bar, the more the word surprised GPT-2. The height is the loss (day 8). In training, a high bar gives a strong correction and a low one almost none.</p>
  <h3>Different words teach different things</h3><table class="r-num"><thead><tr><th>Next word</th><th>Chance</th><th>What helps</th></tr></thead><tbody><tr><th>Tower</th><td>97%</td><td>a fixed name</td></tr><tr><th>stands</th><td>0.3%</td><td>little: “is” is more common</td></tr><tr><th>Paris</th><td>0.2%</td><td>a fact about the tower</td></tr><tr><th>of</th><td>81%</td><td>grammar</td></tr><tr><th>France</th><td>61%</td><td>a fact about Paris</td></tr></tbody></table>
  <p>Take the tower away: in “Paris is the capital of France”, the word “France” gets only 4%, because “the” seems likelier there. The tower and “the capital” together made it sure.</p>
  <h3>Why this is such a good deal</h3><p>For a model that sorts mails, people must read and label the mails. Here any text is a set of questions with the answers in it. 1,000 tokens give 999 lessons in one pass. BERT learns from about 150 of them, its covered 15% (day 18).</p>
  <h3>It cannot cheat</h3><p>All places are worked out at once. A mask hides the words to the right, so no place can see its own answer (day 13).</p>
  <pre><code><i># tok and model from card 2</i>
x = tok("The Eiffel Tower stands "
  "in Paris, the capital of "
  "France.", return_tensors="pt")
x = x.input_ids

model(x, labels=x).loss
<i># tensor(2.7586)</i></code></pre>
  <p>You give the same ids as input and as labels. The library pushes them by one place for you. If you push them yourself as well, the model learns to skip a word. This is a classic mistake.</p>
  <p class="take">Text is a school book that has its answers printed inside.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'blind',t:'A good guess needs understanding',p:'One word can hang on a clue from the very first line.',deep:`
  <h3>In plain words</h3><p>You read a detective story. On the last page it says: “The thief is …”. To guess this one word, you must have followed the whole book. The guess is only a word. The work behind it is not.</p>
  <h3>Our small story</h3><p>With the last line alone, GPT-2 has no idea what was eaten. With half of the story it knows only one thing that is near: the dog. So it says “You have eaten the dog”. With the first lines it says “cake”, 65%.</p>
  <h3>On 300 real stories</h3><div data-live="context"></div>
  <p>These stories come from a test with the name LAMBADA. They were picked so that people can name the last word if they read everything, but not if they read only the last sentence. In 2016, none of the models that were tried got more than 1 of 100 right. The smallest GPT-2 gets about 34 of 100.</p>
  <h3>Is it understanding?</h3><p>People argue about the word. What we can measure is this: the model uses clues from far away, and the guess gets better with each of them. Nobody told it to keep track of cakes and dogs. It pays off in the game, so training kept it.</p>
  <h3>Where it bites</h3><p>If the clue is not in the text, a likely word comes all the same. “Dog” was not sure at all, 24%, but it stood in first place. So give the model the lines that matter, and do not cut your text without looking.</p>
  <p class="take">Easy words need grammar. The last few hard words need the story.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'jars',t:'A judge without training',p:'We let it finish “This film is …” and compare two words.',deep:`
  <h3>The idea</h3><p>Yesterday BERT learned to sort film reviews from marked examples. A GPT needs none. Write the review, add “This film is”, and look at two chances only: “good” and “bad”. The larger one is the answer. Doing a job without any example is called zero-shot.</p>
  <h3>The same 872 reviews as yesterday</h3><table class="r-num"><thead><tr><th>Model</th><th>Marked examples</th><th>Right</th></tr></thead><tbody><tr><th>BERT</th><td>100</td><td>73%</td></tr><tr><th>BERT</th><td>1,000</td><td>87%</td></tr><tr><th>GPT-2 small</th><td>0</td><td>76%</td></tr><tr><th>Qwen3-1.7B, raw</th><td>0</td><td>87%</td></tr></tbody></table>
  <p>Careful: these reviews have been on the web for many years. A model of 2025 may have read some of them.</p>
  <h3>The step you must not forget</h3><p>People write “This film is good” more often than “This film is bad”. So the model likes “good” before it has read a review. Without a correction, GPT-2 gets 53%, hardly better than a coin, and Qwen3 75%. The cure: ask the same question with no review, and take that score away.</p>
  <pre><code><i># tok and model from card 2</i>
def lean(text):
  p = model(**tok(text,
    return_tensors="pt")
    ).logits[0, -1]
  g, b = tok(" good bad").input_ids
  return (p[g] - p[b]).item()

base = lean("Review:\\nThis film is")

for r in ("a wonderful, warm story",
    "slow, dull and far too long"):
  s = lean(
    f"Review: {r}\\nThis film is")
  print(round(s, 2),
        round(s - base, 2))
<i># 3.26 1.66    good</i>
<i># 1.34 -0.26   bad</i></code></pre>
  <p>Look at the second line: 1.34 would mean “good”. Only after the correction is it “bad”.</p>
  <h3>Where you would use it</h3><p>To start sorting on day one, before you have any labels. Later, with some hundred labels, test it against a small trained model. That one is often cheaper to run.</p>
  <p class="take">Compare chances with what the model says anyway, not with zero.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'fork',t:'It looks past one word',p:'“a” or “an”? That hangs on a word not yet written.',deep:`
  <h3>The small test</h3><p>In English it is “a baker”, but “an inventor”. To choose the small word well, you need an idea of the noun that will follow. So we stop the model just before this place and look at its two chances.</p>
  <h3>18 jobs</h3><table class="r-num"><thead><tr><th>Share of “an”</th><th>GPT-2 small</th><th>Qwen3-1.7B</th></tr></thead><tbody><tr><th>10 jobs that need “an”</th><td>17%</td><td>35%</td></tr><tr><th>8 jobs that need “a”</th><td>14%</td><td>8%</td></tr></tbody></table>
  <p>The old model hardly sees a difference. The new one does: the noun already pulls at the small word.</p>
  <h3>Not perfect</h3><p>“An” wins in only 3 of the 10 cases: electrician, astronaut, inventor. For an architect it says “an” with 44%, for an editor only 7%. After “called” many other things can follow, for example “a professional …”, and “a” is simply more common.</p>
  <h3>And if you say “an” first?</h3><p>Then the small word steers the rest. After “A person who designs buildings is called an”, GPT-2 gives 72% to “architect”.</p>
  <h3>Bigger models</h3><p>In March 2025 Anthropic looked inside one of its Claude models while it wrote a rhyme. It had words for the end of the line ready before it began the line, such as “rabbit”. When the researchers removed this idea, it wrote another ending. This is one model and a few examples, so do not take it as a rule for all.</p>
  <h3>Why training leads to this</h3><p>The model is only paid for the next word. But to guess “an” well, it helps to have the noun in mind. So looking ahead comes as a side effect.</p>
  <p class="take">It writes one word at a time. It does not think only one word far.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'press',t:'Guessing is packing',p:'What you can guess, you do not have to store.',deep:`
  <h3>In plain words</h3><p>You and a friend know the same songs. To send a song, you write only its first line. The rest is in your friend’s head. The more you both know, the less you must send.</p>
  <h3>How it works</h3><p>Two computers have the same GPT-2. Both work out the same chances for the next word. If the real word was very likely, one tiny sign is enough to say “yes, that one”. A rare word costs more. The price of a word is exactly its loss, counted in bits: −log₂ of the chance.</p>
  <table class="r-num"><thead><tr><th>Chance</th><th>Price</th></tr></thead><tbody><tr><th>50%</th><td>1 bit</td></tr><tr><th>25%</th><td>2 bits</td></tr><tr><th>1%</th><td>6.6 bits</td></tr></tbody></table>
  <h3>Measured</h3><table class="r-num"><thead><tr><th>100,000 bytes of Wikipedia</th><th>Bytes</th></tr></thead><tbody><tr><th>As it is</th><td>100,000</td></tr><tr><th>gzip</th><td>37,859</td></tr><tr><th>xz</th><td>34,864</td></tr><tr><th>GPT-2 small</th><td>12,596</td></tr></tbody></table>
  <p>We added up the prices. A real packing program needs only a few bytes more.</p>
  <h3>The catch</h3><p>Your friend needs the model too: about 500 million bytes. And one computer has to run it for every word. So nobody packs mails like this.</p>
  <h3>Why it matters all the same</h3><p>To make the text smaller, you must find everything in it that is not chance: spelling, grammar, facts, the thread of a story. A smaller loss and a smaller file are the same thing. So “guess the next word” really means “find every rule in this text”.</p>
  <p>It even works outside of text. In a paper of 2023, a large language model packed pictures to 43% and speech to 16% of their size. The usual formats PNG and FLAC reached 59% and 30%.</p>
  <pre><code>import math

def bits(chance):
  return -math.log2(chance)

round(bits(0.97), 2)   <i># 0.04</i>
round(bits(0.002), 2)  <i># 8.97</i></code></pre>
  <p>These are “Tower” and “Paris” from card 4.</p>
  <p class="take">To predict well is to know what is in the text. That is why one simple game teaches so much.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'echo',t:'Raw GPT does not obey',p:'It goes on with your text. An order is just more text.',deep:`
  <h3>What happened</h3><p>We gave two models the same line, “Write a poem about rain.” The raw one had only learned to guess the next word. On the web, such a line may well stand in a list of tasks. So it wrote the same task again and again.</p>
  <table><thead><tr><th>We wrote</th><th>Raw model</th><th>After lessons</th></tr></thead><tbody><tr><th>What is the capital of France?</th><td>Paris, France. What is the capital of France? Paris, France. …</td><td>The capital of France is Paris.</td></tr><tr><th>Write a poem about rain.</th><td>Write a poem about rain. Write a poem …</td><td>Rain, a gentle rain, …</td></tr></tbody></table>
  <p>Look at the first row: the raw model knows the answer. It only does not know when to stop, or that there is a you.</p>
  <h3>What the extra lessons are</h3><p>Take the raw model and let it guess the next word again, now on many talks with a question and a good answer. The game stays the same. Only the texts are new. After that comes training with what people prefer (day 26). Both models here have 360 million weights and the same start.</p>
  <h3>A chat is a text too</h3><p>Your message is put into a form with marks that say who speaks. The model then writes on at the place where the helper would speak (day 63).</p>
  <pre><code>from transformers import (
  AutoTokenizer as T)

t = T.from_pretrained("HuggingFaceTB"
  "/SmolLM2-360M-Instruct")
m = [{"role": "user",
      "content": "Hello"}]

print(t.apply_chat_template(m,
  tokenize=False,
  add_generation_prompt=True))
<i># &lt;|im_start|&gt;system</i>
<i># You are a helpful AI</i>
<i># assistant named SmolLM,</i>
<i># trained by Hugging Face</i>
<i># &lt;|im_end|&gt;</i>
<i># &lt;|im_start|&gt;user</i>
<i># Hello&lt;|im_end|&gt;</i>
<i># &lt;|im_start|&gt;assistant</i></code></pre>
  <h3>Where it bites</h3><p>Model names with “Base” are raw. Take them for your own training, not for a chat. If a model repeats your question or never stops, check two things: is it a base model, and did you use its chat form?</p>
  <p class="take">The knowledge comes from the first training. The manners come from the second.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'dolls',t:'The game stayed, size grew',p:'Three models in two years. The same task, 1,500 times more weights.',deep:`
  <h3>How to read it</h3><p>The room inside each doll is its number of weights. GPT-1 is the small dot on the left.</p>
  <table class="r-num"><thead><tr><th></th><th>GPT-1</th><th>GPT-2</th><th>GPT-3</th></tr></thead><tbody><tr><th>Year</th><td>2018</td><td>2019</td><td>2020</td></tr><tr><th>Weights</th><td>117 million</td><td>1,558 million</td><td>175,000 million</td></tr><tr><th>Blocks</th><td>12</td><td>48</td><td>96</td></tr><tr><th>Longest text</th><td>512</td><td>1,024</td><td>2,048</td></tr></tbody></table>
  <p>This is the largest GPT-2. The one we measure with is its small sister, with 124 million weights.</p>
  <h3>What was new was the use</h3><ul><li><b>GPT-1</b> read more than 7,000 books. Then it was trained a little more for each job, like BERT.</li><li><b>GPT-2</b> read 40 GB of web pages. The new question was: can it do a job that nobody trained it for? Often yes, but not very well.</li><li><b>GPT-3</b> gets a few solved examples in the prompt and goes on in the same way. No weight changes (day 79).</li></ul>
  <h3>Count it yourself</h3><pre><code>import torch
from transformers import (
  AutoConfig as C,
  AutoModelForCausalLM as M)

for n in ("openai-gpt", "gpt2-xl"):
  c = C.from_pretrained(
    "openai-community/" + n)
  <i># "meta": no memory is needed</i>
  with torch.device("meta"):
    m = M.from_config(c)
  print(sum(p.numel()
    for p in m.parameters()))
<i># 116534784</i>
<i># 1557611200</i></code></pre>
  <h3>Is guessing really enough?</h3><p>For language, facts and many skills: it gave the base of today’s chat models. But three things are not in the game. It is not paid for the truth, only for what people usually write (day 97). It does not learn to follow you (day 26). And it does not learn to check a long chain of steps (day 32). Each of these needs more training on top.</p>
  <p class="take">The task never became clever. The player did. How size and data work together is the topic of day 22.</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['Who marks the right answers when a GPT learns?',[['People, word by word',0,'Nobody could pay for that. The text already has the answers.'],['Nobody: the next word in the text is the answer',1,'Yes. Each word is the answer for the words before it.'],['A second model',0,'Not in this first training. The text itself is enough.']]],
  ['A raw model gets “Write a poem about rain.” and repeats the line. Why?',[['It is broken',0,'It does what it learned: go on with the text in a likely way.'],['It has never seen a poem',0,'It has seen many. But it does not take your line as an order.'],['For it, your line is a text to go on with',1,'Yes. To follow orders, it needs extra lessons.']]],
  ['The model gives a word 65%. What does this number say?',[['How likely this word is as the next one',1,'Yes. It is about texts, not about the world.'],['How true the sentence is',0,'It gave Sydney the first place for the capital of Australia.'],['How much of the text it has read',0,'It reads all the text that you give it, up to its limit.']]]]},

 {kind:'end',t:'Only the next word',p:'To guess it well, you must know a great deal about the rest.'}
]});
}
