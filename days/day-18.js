// Day 18. Measured on 28 Dec 2026 with BERT base uncased (torch 2.16.0, transformers 5.27.1): its guesses, how many gaps it fills right, what it does with swapped words, its next-sentence task, two gaps at once, and training with 100 and 1,000 film reviews with and without the first training.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d18-cv{position:absolute;left:50%;bottom:140px;translate:-50% 0;width:min(96vw,480px,52vh);aspect-ratio:100/72}.d18-cv svg{width:100%;height:100%;overflow:visible;display:block}.d18-cv text{font:700 5.600px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}
.d18-go{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d18-p{left:4cqw;right:4cqw;top:4cqw;height:45cqw;overflow:hidden}.d18-p svg{width:100%;height:100%;display:block}.d18-p text{font:600 4.4px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d18-p text.b{font-weight:700}
.d18-n{left:4cqw;right:4cqw;top:51cqw;height:11.5cqw;padding:1cqw 3cqw;text-align:center;font-weight:600;display:grid;place-items:center;line-height:1.28;text-wrap:balance}
.d18-mv{transition:transform .9s var(--out),opacity .5s}.d18-fb{transform-box:fill-box}
.d18-lab{display:grid;gap:12px}.d18-se{font:700 21px/1.4 Figtree,sans-serif;min-height:2.800em;display:grid;align-content:center}.d18-se u{text-decoration:none;display:inline-block;min-width:3.200em;text-align:center;border-radius:7px;background:#0b2239;color:#fff;padding:0 .4em}.d18-se u.d18-on{background:#ffd257;color:#0b2239}
.d18-op{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.d18-op button{min-height:48px;border-radius:10px;border:2px solid var(--line);background:#fff;font-weight:700;font-size:17px;padding:0 4px}.d18-op button[aria-pressed=true]{border-color:#0b2239;background:#efe8d8}
.d18-ba{display:grid;gap:6px;min-height:96px;align-content:center;font-weight:600;font-size:16px}.d18-ba p{display:grid;grid-template-columns:5.200em 1fr 3.200em;gap:8px;align-items:center}.d18-ba i{display:block;height:16px;border-radius:0 4px 4px 0;background:#2a5296;transform-origin:0 50%}.d18-ba p:first-child i{background:#e8431f}.d18-ba b{text-align:right;font-variant-numeric:tabular-nums}
.d18-sy{font-weight:600;font-size:15px;line-height:1.35;min-height:2.700em}.d18-nx{justify-self:start}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
</style>`);
const pics={},A='#e8431f',W='#ffd257',N='#1b3663',B='#2a5296',K='#0b2239',P='#fffdf7',G='#1f8a70';
const panel=(svg,bg)=>`<div class="pap d18-p"${bg?` style="background:${bg}"`:''}><svg viewBox="0 0 92 45" aria-hidden="true">${svg}</svg></div>`,note='<div class="pap d18-n"></div>';

/* cover: a frog crosses on three stones; the middle one is missing. BERT: "I drink tea with milk [MASK] sugar." -> and, 97% */
pics.stones=p=>{
  const X=[20,50,80],T=['milk','and','sugar'],stone=(x,t,c)=>`<g class="${c}"><path d="M${x-14} 55q1-8 14-8t14 8q-1 7-14 7t-14-7z" fill="#8d97a3" stroke="${K}" stroke-width=".6"/><ellipse cx="${x}" cy="53" rx="12.500" ry="5.200" fill="${c==='g'?W:'#e9e3d5'}"/><text x="${x}" y="55">${t}</text></g>`;
  p.innerHTML=land('noon',{w:900,h:1100,seed:18,hy:.6,sun:[640,470,46],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.3,hy,s,o),near:(c,w,h)=>`<path fill="${c.n}" d="M0 ${h}V${h*.85}Q${w*.35} ${h*.83} ${w*.6} ${h*.85}T${w} ${h*.84}V${h}Z"/>`})
   +`<div class="d18-cv"><svg viewBox="0 0 100 72" aria-hidden="true">${stone(X[0],T[0],'s')}${stone(X[1],T[1],'g')}${stone(X[2],T[2],'s')}<ellipse class="h" cx="50" cy="55" rx="13" ry="5" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="3 2.400"/><g class="f"><path d="M-7 0q-4-1-3-5 3-1 5 2zM7 0q4-1 3-5-3-1-5 2z" fill="#17734d"/><ellipse cx="0" cy="-5" rx="6.500" ry="5.200" fill="#2f9d62"/><ellipse cx="0" cy="-3.600" rx="4" ry="3.200" fill="#d9f2c9"/><circle cx="-3.400" cy="-10" r="2.500" fill="#2f9d62"/><circle cx="3.400" cy="-10" r="2.500" fill="#2f9d62"/><circle cx="-3.400" cy="-10.300" r="1.400" fill="#fff"/><circle cx="3.400" cy="-10.300" r="1.400" fill="#fff"/><circle cx="-3.200" cy="-10.300" r=".7" fill="${K}"/><circle cx="3.600" cy="-10.300" r=".7" fill="${K}"/><path d="M-2.500-6.700q2.500 1.700 5 0" fill="none" stroke="${K}" stroke-width=".6"/></g></svg></div><button class="pill d18-go">Fill the gap again</button>`;
  const g=$('.g',p),f=$('.f',p),h=$('.h',p),at=(x,y)=>f.setAttribute('transform',`translate(${x} ${y})`),up=t=>{g.setAttribute('transform',`translate(0 ${(1-t)*14})`);g.setAttribute('opacity',t);h.setAttribute('opacity',1-t)},rest=()=>{up(1);at(X[2],49)};rest();
  const hop=(s,a,b)=>tween(s,700,t=>at(a+(b-a)*t,49-Math.sin(t*Math.PI)*17));
  const run=runner(async s=>{if(RM.matches)return rest();up(0);at(X[0],49);await s.w(1100);await tween(s,800,t=>up(ease(t)));await s.w(250);await hop(s,X[0],X[1]);await s.w(200);await hop(s,X[1],X[2])});
  $('.d18-go',p).onclick=()=>run();return run};

/* the same left side, three right sides; the first guess of BERT and its chance */
pics.sides=(st,ctl)=>{
  const R=['(the sentence ends)','and began to read.','and drank it cold.'],V=[['door','89%'],['book','61%'],['bottle','52%']],T=['The left side alone: most likely “door”.','The right side says “read”. Now it is “book”.','The right side says “drank”. Now it is “bottle”.'],
  D=[`<path d="M-7 10V-10H7V10z" fill="#8c6f3a" stroke="${K}" stroke-width=".7"/><path d="M-4.500-7.500h9v6h-9zM-4.500 1.500h9v6h-9z" fill="none" stroke="${K}" stroke-width=".5"/><circle cx="5" cy="0" r="1" fill="${W}"/>`,`<path d="M0-6Q-6-9-12-7V7Q-6 5 0 8Q6 5 12 7V-7Q6-9 0-6z" fill="${P}" stroke="${K}" stroke-width=".7"/><path d="M0-6V8M-9.500-3.500q4-1 7 0M-9.500 0q4-1 7 0M9.500-3.500q-4-1-7 0M9.500 0q-4-1-7 0" fill="none" stroke="${K}" stroke-width=".5"/>`,`<path d="M-2-10h4v5q3.500 2 3.500 5v10h-11V0q0-3 3.500-5z" fill="${G}" stroke="${K}" stroke-width=".7"/><path d="M-5.500 1.500h11v5h-11z" fill="${P}"/><path d="M-2.300-11.500h4.600v2.300h-4.600z" fill="${W}" stroke="${K}" stroke-width=".5"/>`];
  st.innerHTML=panel(`<text class="b" x="46" y="7">She opened the</text><rect x="28" y="10" width="36" height="25.500" rx="2.500" fill="#dbe6f8" stroke="${K}" stroke-width=".7" stroke-dasharray="2 1.300"/>${D.map(d=>`<g transform="translate(46 21)"><g class="d18-mv o">${d}</g></g>`).join('')}<text class="b w" x="14" y="24.500" style="fill:#b8300f;font-size:6px"></text><text class="b c" x="78" y="24.500" style="fill:#b8300f;font-size:6px"></text><text class="b r" x="46" y="41.500"></text>`)+note;
  const o=$$('.o',st),w=$('.w',st),c=$('.c',st),r=$('.r',st),n=$('.d18-n',st);
  return states(ctl,['Left only','… read','… drank'],i=>{o.forEach((e,j)=>{e.style.opacity=i===j?1:0;e.style.transform=i===j?'none':'translateY(8px)'});w.textContent=V[i][0];c.textContent=V[i][1];r.textContent=R[i];go(r,[{transform:'translateX(20px)',opacity:0},{transform:'none',opacity:1}],{duration:600});n.textContent=T[i]},2700)};

/* four gaps; all chances are what BERT gave */
pics.play=el=>{
  const Q=[['The keys to the old house ▢ on the table.',['was','were','is'],[['were',53.6],['lay',24.9],['sat',10]],'Grammar: “keys” is far away, and still it counts, not “house”.'],['The film was so boring that I fell ▢.',['asleep','ill','over'],[['asleep',71],['ill',7.4],['sick',4.6]],'It knows which words go together.'],['The capital of India is ▢.',['Delhi','Mumbai','Pune'],[['Mumbai',17.7],['Delhi',15.3],['Pune',13.9]],'Wrong! It is not sure, and its first guess is no fact.'],['A robin is not a ▢.',['fish','robin','bird'],[['robin',57.1],['bird',9.7],['pigeon',.9]],'It read past the “not”. What stands near counts more.']];let q=0,me=-1;
  el.innerHTML='<div class="d18-lab"><p class="d18-se"></p><div class="d18-op" role="group" aria-label="Your word"></div><div class="d18-ba" role="status"></div><p class="d18-sy"></p><button class="pill d18-nx">Next sentence</button></div>';
  const s=$('.d18-se',el),o=$('.d18-op',el),b=$('.d18-ba',el),y=$('.d18-sy',el),draw=()=>{const[t,c,r,w]=Q[q],[l,z]=t.split('▢');s.innerHTML=`<span>${l}<u class="${me<0?'':'d18-on'}">${me<0?'?':c[me]}</u>${z}</span>`;$$('button',o).forEach((e,i)=>e.setAttribute('aria-pressed',i===me));b.innerHTML=me<0?'<span>Pick your word. Then see what BERT says.</span>':r.map(([a,v])=>`<p><span>${a}</span><i style="width:${Math.max(1,v/75*100)}%"></i><b>${Math.round(v)}%</b></p>`).join('');$$('i',b).forEach((e,i)=>go(e,[{transform:'scaleX(0)'},{transform:'none'}],{duration:500,delay:i*120,fill:'backwards'}));y.textContent=me<0?'':w};
  const load=()=>{me=-1;o.innerHTML=Q[q][1].map(w=>`<button aria-pressed="false">${w}</button>`).join('');$$('button',o).forEach((e,i)=>e.onclick=()=>{me=i;draw()});draw()};
  $('.d18-nx',el).onclick=()=>{q=(q+1)%Q.length;load()};load();return null};

/* one real draw of the training recipe on 100 tokens: 12 gaps, 2 wrong words, 1 left as it is */
pics.tulips=(st,ctl)=>{
  const M=[2,15,25,29,40,47,60,62,74,76,78,95],S=[16,55],same=18,T=['100 tokens of a text. Each tulip is one.','15 are picked by chance. These are the questions.','12 are covered, 2 become a wrong word, 1 stays.'],cup=c=>`<path class="c" d="M-1.500-2.900l.8 1 .7-1.300.7 1.300.8-1q.5 3.100-1.500 3.200t-1.500-3.200z" fill="${c}"/>`;
  st.innerHTML=panel(`${range(5).map(r=>`<rect x="0" y="${7+r*8.400}" width="92" height="2" fill="#a9cf9b"/>`).join('')}${range(100).map(i=>{const k=M.includes(i)?'m':S.includes(i)?'s':i===same?'e':'';return`<g transform="translate(${3.600+i%20*4.460} ${5+Math.floor(i/20)*8.400})"><g class="d18-mv ${k?'pk '+k:''}"><path d="M0 0v3.400M0 3q1.600-.3 1.700-1.700" stroke="#17734d" stroke-width=".6" fill="none"/>${cup('#5b86c9')}</g>${k==='m'?`<path class="d18-mv bx" d="M-1.900-3.600h3.800v7.200h-3.800z" fill="${K}"/>`:''}</g>`}).join('')}`,'#dff0d5')+note;
  const pk=$$('.pk',st),bx=$$('.bx',st),n=$('.d18-n',st);
  return states(ctl,['The text','Pick 15','Three ways'],i=>{pk.forEach((e,j)=>{e.style.transitionDelay=j*35+'ms';e.style.transform=i?'translateY(-.4px) scale(1.350)':'none';$('.c',e).setAttribute('fill',!i?'#5b86c9':i===2&&e.classList.contains('s')?A:'#f2b51d')});bx.forEach((e,j)=>{e.style.transitionDelay=i===2?j*50+'ms':'0ms';e.style.opacity=i===2?1:0;e.style.transform=i===2?'none':'translateY(-8px)'});n.textContent=T[i]},2700)};

/* how sure BERT is of each word that it can see. The first and the last word are left out */
pics.lamps=(st,ctl)=>{
  const C=[[['like',100],['a',100],['cup',54],['table',0],['coffee',100]],[['drinks',99],['cold',97],['bridge',94],['every',99],['morning',100]]],T=['“cup table coffee”: it does not trust “table”.','It writes “of”: 99.9% sure.','“cold bridge”: 94% trust. This one gets through.'];
  st.innerHTML=panel(`<path d="M0 5Q46 10 92 5" stroke="#9fb0da" stroke-width=".7" fill="none"/>${range(5).map(i=>{const x=10+i*18;return`<path d="M${x} ${6.300+[0,.8,1.100,.8,0][i]}v4" stroke="#9fb0da" stroke-width=".7"/><circle class="gl2 d18-mv" cx="${x}" cy="17" r="8.600" fill="${W}"/><path d="M${x-3.600} 11h7.200l1.400 9h-10z" fill="${W}" class="lt d18-mv"/><path d="M${x-3.600} 11h7.200l1.400 9h-10zM${x-4.500} 11h9M${x-5.500} 20h11" fill="none" stroke="#fff" stroke-width=".8"/><text class="b v" x="${x}" y="31.500" style="fill:#ffd257"></text><text class="b w" x="${x}" y="39.500" style="fill:#fff"></text>`}).join('')}`,'#131e42')+note;
  const g=$$('.gl2',st),l=$$('.lt',st),v=$$('.v',st),w=$$('.w',st),n=$('.d18-n',st);
  return states(ctl,['Its doubt','Its repair','Fooled'],i=>{const c=C[i===2?1:0];c.forEach(([t,p],j)=>{const fix=i===1&&j===3,q=fix?99.9:p,odd=(i<2&&j===3)||(i===2&&j===2);g[j].style.opacity=q/100*.32;l[j].style.opacity=.08+q/100*.92;v[j].textContent=Math.round(q)+'%';v[j].style.fill=q<50?'#ff9c80':W;w[j].textContent=fix?'of':t;w[j].style.fill=fix?W:odd?'#ff9c80':'#fff';if(fix)go(w[j],[{transform:'translateY(5px)',opacity:0},{transform:'none',opacity:1}],{duration:500})});n.textContent=T[i]},2900)};

/* 40 tiles; the share that is covered is the share of hidden tokens. Right guesses: 15% 55.8, 50% 28.8, 85% 6.7 */
pics.tiles=(st,ctl)=>{
  const O=range(40).sort((a,b)=>rnd(a,5)-rnd(b,5)),H=[6,20,34],V=[56,29,7],T=['15% hidden: more than half of the guesses are right.','50% hidden: the clues are gaps too.','85% hidden: almost nothing is left to go by.'];
  st.innerHTML=panel(`<g transform="translate(3 2.500)"><rect width="60" height="40" fill="#9fd8ee"/><circle cx="50" cy="8" r="4" fill="${W}"/><path d="M0 26q15-5 30-1t30-2v17H0z" fill="#43a58f"/>${range(4).map(i=>`<path d="M0 ${31+i*2.600}h60" stroke="${['#d63c1a','#ffd257','#d63c1a','#ffd257'][i]}" stroke-width="1.500"/>`).join('')}<path d="M19 30l2.500-16h7L31 30z" fill="${P}" stroke="${K}" stroke-width=".5"/><path d="M21 14q4-6 8 0z" fill="${N}"/><path d="M23.200 30v-5h3.600v5z" fill="${N}"/>${[20,110,200,290].map(a=>`<path transform="translate(25 13) rotate(${a})" d="M-.4 0V-12h3.600V-3L.4 0z" fill="${P}" stroke="${K}" stroke-width=".5"/>`).join('')}<circle cx="25" cy="13" r="1.200" fill="${A}"/>${range(40).map(i=>`<rect class="d18-mv t" x="${i%8*7.500}" y="${(i>>3)*8}" width="7.500" height="8" fill="${K}" stroke="#46527e" stroke-width=".35"/>`).join('')}</g><text class="b v" x="77.500" y="21" style="font-size:14px;fill:#b8300f"></text><text x="77.500" y="28">of 100</text><text x="77.500" y="33.500">right</text>`)+note;
  const t=$$('.t',st),v=$('.v',st),n=$('.d18-n',st);
  return states(ctl,['Hide 15%','50%','85%'],i=>{O.forEach((k,j)=>{t[k].style.opacity=j<H[i]?1:0;t[k].style.transitionDelay=(j%7)*50+'ms'});v.textContent=V[i];n.textContent=T[i]},2600)};

/* accuracy on 872 film sentences, mean of three runs; the plants grow from 50%, a coin toss */
pics.plants=(st,ctl)=>{
  const V=[[58.9,52,73.1],[70.4,51.7,87]],s=.74,T=['100 examples: the one that read first is ahead.','1,000 examples: 87 of 100 right. The others stay behind.'],L=['counting','from zero','read first'],C=['#8d97a3','#8d97a3',G];
  const leaf=(x,f)=>`<path d="M${x} 0q${f*7}-1 ${f*8}-6q${-f*7} 0 ${-f*8} 6z"/>`;
  st.innerHTML=panel(`<path d="M0 37.500h92" stroke="#c9b88f" stroke-width=".8"/>${range(3).map(i=>{const x=14+i*29;return`<g transform="translate(${x} 31)"><g class="d18-mv up" style="transform-origin:0 0"><path class="sm2" d="M0 0V-1" stroke="${C[i]}" stroke-width="1.300"/></g><g class="d18-mv tp"><g fill="${C[i]}">${leaf(0,1)}${leaf(0,-1)}</g>${i===2?`<circle cy="-5" r="3.200" fill="${A}"/><circle cy="-5" r="1.300" fill="${W}"/>`:`<circle cy="-3" r="1.800" fill="${C[i]}"/>`}</g><path d="M-6 0H6L4.600 7h-9.200z" fill="#c4703f" stroke="${K}" stroke-width=".5"/></g><text class="b v" x="${x+13}" y="27" style="font-size:5px${i===2?';fill:#b8300f':''}"></text><text x="${x}" y="43">${L[i]}</text>`}).join('')}`,'#e8f3ee')+note;
  const up=$$('.up',st),tp=$$('.tp',st),v=$$('.v',st),n=$('.d18-n',st);
  return states(ctl,['100 examples','1,000'],i=>{V[i].forEach((a,j)=>{const h=Math.max(.5,(a-50)*s*.72);up[j].style.transform=`scaleY(${h})`;tp[j].style.transform=`translateY(${-h}px)`;v[j].textContent=Math.round(a)+'%'});n.textContent=T[i]},3000)};

/* 300 pairs of each kind; the share that BERT calls "next" */
pics.torn=(st,ctl)=>{
  const V=[99,98,7],T=['The real next sentence: 99 of 100 get a “yes”.','The same two in the wrong order: still 98.','A sentence of another page: only 7.'],sheet=(c,t)=>`<path d="M-24-7H24V5l-4 1.600-4-1.600-4 1.600-4-1.600-4 1.600-4-1.600-4 1.600-4-1.600-4 1.600-4-1.600-4 1.600-4-1.600z" fill="${c}" stroke="${K}" stroke-width=".5"/><circle cx="-17.500" cy="-1.200" r="3.600" fill="${K}"/><text class="b" x="-17.500" y=".4" style="fill:#fff">${t}</text><path d="M-10-3h30M-10 .8h22" stroke="${K}" stroke-width="1.100" opacity=".55"/>`;
  st.innerHTML=panel(`${[['pa','#ffe39a','1'],['pb','#ffe39a','2'],['px','#a9d8cf','?']].map(([k,c,t])=>`<g class="d18-mv ${k}">${sheet(c,t)}</g>`).join('')}<text x="75" y="12">“yes, next”</text><text class="b v" x="75" y="26" style="font-size:12px;fill:#b8300f"></text><text x="75" y="33.500">of 100</text>`)+note;
  const a=$('.pa',st),b=$('.pb',st),x=$('.px',st),v=$('.v',st),n=$('.d18-n',st),at=(e,y,o=1,dx=0)=>{e.style.transform=`translate(${29+dx}px,${y}px)`;e.style.opacity=o};
  return states(ctl,['Real next','Swapped','Other page'],i=>{at(a,i===1?32:13);at(b,i===1?13:32,i===2?0:1,i===2?-50:0);at(x,32,i===2?1:0,i===2?0:50);v.textContent=V[i];n.textContent=T[i]},2800)};

/* "She lives in [MASK] [MASK]." In one pass: san, london. With "san" in place: francisco, 83% */
pics.reels=(st,ctl)=>{
  const T=['Both at once: each gap takes its own best word.','First “san”, then look again: “francisco”, 83% sure.'],L=[['san','new','london','york','paris'],['london','jersey','diego','francisco','bay']],h=13;
  st.innerHTML=panel(`<text class="b" x="42" y="6.500">She lives in …</text><path d="M85 24V11" stroke="${K}" stroke-width="1.600"/><g class="d18-mv lv" style="transform-origin:85px 27px"><circle cx="85" cy="11" r="2.800" fill="${A}"/></g><rect x="81.500" y="22" width="6" height="9" rx="1" fill="${N}"/><rect x="3" y="10" width="79" height="32" rx="4" fill="${N}"/><rect x="5.500" y="12.500" width="74" height="27" rx="2.500" fill="#46527e"/>${[8,44].map((x,k)=>`<g transform="translate(${x} 17)"><rect width="33" height="18" rx="1.500" fill="${P}"/><text class="b rl" x="16.500" style="font-size:6px"></text></g>`).join('')}<path d="M5.500 26l2 1.300v-2.600zM79.500 26l-2 1.300v-2.600z" fill="${W}"/>`,'#f3e6cf')+note;
  const r=$$('.rl',st),lv=$('.lv',st),n=$('.d18-n',st),pos=[0,0],put=(k,p)=>{pos[k]=p;const j=Math.round(p),d=p-j;r[k].textContent=L[k][j%5];r[k].setAttribute('y',11-d*h*.9);r[k].style.opacity=1-Math.abs(d)*1.700};
  const spin=(s,k,to,ms)=>{const a=pos[k]%5;return tween(s,ms,t=>put(k,a+(to-a)*ease(t)))};
  const w=runner(async(s,i)=>{const end=i?13:10;if(RM.matches){put(0,10);put(1,end);return}go(lv,[{transform:'none'},{transform:'translateY(12px)',offset:.4},{transform:'none'}],{duration:700});if(!i){put(1,2);await Promise.all([spin(s,0,10,1500),spin(s,1,10,1500)])}else{put(0,10);put(1,0);await s.w(500);await spin(s,1,13,1700)}});
  const run=states(ctl,['Both at once','One by one'],i=>{n.textContent=T[i];w(i)},3600);const f=(...a)=>run(...a);f.stop=()=>{w.stop();run.stop()};return f};

/* one sheet = 512 tokens: the longest text for each model, from the config files */
pics.sheets=(st,ctl)=>{
  const T=['BERT, 2018: 512 tokens at most. One sheet.','ModernBERT, 2024: 8,192 tokens. Sixteen sheets.'];
  st.innerHTML=panel(`${range(16).map(i=>`<g class="d18-mv s"><rect width="9.200" height="13" rx=".7" fill="${P}" stroke="${K}" stroke-width=".5"/>${range(5).map(j=>`<path d="M1.500 ${2.500+j*2}h${j===4?3.500:6.200}" stroke="${i?B:A}" stroke-width=".7"/>`).join('')}</g>`).join('')}<text class="b v" x="46" y="42" style="font-size:5.500px"></text>`,'#dbe6f8')+note;
  const s=$$('.s',st),v=$('.v',st),n=$('.d18-n',st);
  return states(ctl,['BERT','ModernBERT'],i=>{s.forEach((e,j)=>{e.style.transitionDelay=i?j*45+'ms':'0ms';e.style.transform=i?`translate(${4+j%8*10.700}px,${4+(j>>3)*15.500}px)`:'translate(41.400px,11px)';e.style.opacity=i||!j?1:0});v.textContent=i?'8,192 tokens':'512 tokens';n.textContent=T[i]},2800)};

pics.amount=el=>lineChart(el,{title:'The more is hidden, the fewer gaps come out right',name:'Hidden',unit:'%',labels:['2%','5%','15%','30%','50%','70%','85%','95%'],series:[{name:'Right at the first guess',data:[61.2,61.9,55.8,46.8,28.8,15.1,6.7,2.3]}],source:'BERT base uncased, 8,064 tokens of WikiText-2.'});

DAY(18,{pics,src:['Measured on 28 Dec 2026 with BERT base uncased (https://huggingface.co/google-bert/bert-base-uncased), torch 2.16.0, transformers 5.27.1. Gaps: 8,064 tokens of the test part of WikiText-2 (Salesforce/wikitext on Hugging Face). Swapped words: 803 in 50,400 tokens of the same text. Sentence pairs: 300 of each kind, one from each of 300 paragraphs','Film reviews: SST-2 (stanfordnlp/sst2 on Hugging Face), training phrases of 8 words or more, tested on its 872 validation sentences, mean of three runs. Word counting: TF-IDF of words and word pairs with logistic regression, scikit-learn','BERT, its recipe, its data and the test of other recipes: Devlin and others 2018, https://arxiv.org/abs/1810.04805','Next-sentence task dropped, new gaps each time: Liu and others 2019, RoBERTa, https://arxiv.org/abs/1907.11692. Topic against order: Lan and others 2019, ALBERT, https://arxiv.org/abs/1909.11942','Writing with BERT: Wang and Cho 2019, https://arxiv.org/abs/1902.04094','ModernBERT: Warner and others 2024, https://arxiv.org/abs/2412.13663, and its config file on https://huggingface.co/answerdotai/ModernBERT-base','LFM2.5-Encoders, July 2026: https://huggingface.co/blog/LiquidAI/lfm2-5-encoders. Gaps or next word for encoders: Gisserot-Boukhlef and others 2025, https://arxiv.org/abs/2507.00994','BERT in Google Search, 2019: https://blog.google/products/search/search-language-understanding-bert/','Downloads of the last 30 days: the pages of the models on https://huggingface.co, read on 28 Dec 2026'],cards:[
 {kind:'cover',pic:'stones',t:'Learning by filling gaps',p:'BERT learned English mostly from one simple game: guess the hidden word.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'sides',t:'Both sides give the clue',p:'The words after the gap can change the answer completely.',deep:`
  <h3>In plain words</h3><p>You know this from school: “She opened the ____ and began to read.” You look to the left and to the right of the gap, and then you write “book”. BERT did this exercise again and again, on a huge pile of text.</p>
  <h3>What it guessed</h3><table><thead><tr><th>She opened the ▢ …</th><th>First guess</th><th>Chance</th></tr></thead><tbody><tr><th>.</th><td>door</td><td>89%</td></tr><tr><th>and began to read.</th><td>book</td><td>61%</td></tr><tr><th>and drank it cold.</th><td>bottle</td><td>52%</td></tr><tr><th>and drove away.</th><td>door</td><td>96%</td></tr></tbody></table>
  <h3>Why gaps are needed</h3><p>BERT is an encoder: each word looks both ways (day 17). If you ask it for the next word, it can simply look at the next word. That is no exercise. So the word must be taken out of the text first, and the gap gets a special token: <code>[MASK]</code>.</p>
  <h3>No teacher needed</h3><p>Nobody has to mark the right answers. The text itself knows what stood in the gap. So any text can be a lesson. This is called self-supervised learning. BERT read 3.3 billion words from Wikipedia and from books, about 40 times.</p>
  <h3>Try it</h3><pre><code>from transformers import pipeline

fill = pipeline("fill-mask",
  "google-bert/bert-base-uncased")

for r in fill("She opened the "
    "[MASK] and began to read."):
  print(r["token_str"],
        round(r["score"], 2))
<i># book 0.61</i>
<i># journal 0.08</i>
<i># paper 0.04 ...</i></code></pre>
  <p class="take">BERT stands for “Bidirectional Encoder Representations from Transformers”. The first word is the point: it looks both ways.</p>`},

 {lv:'Starter',tone:'ask',lab:'play',t:'Play against BERT',p:'To fill a gap well, you must know grammar, phrases and facts.',deep:`
  <h3>One game, many skills</h3><p>The task is always the same: which word is missing? But each gap needs another kind of knowledge. So one simple task teaches many things at once.</p>
  <table><thead><tr><th>Gap</th><th>What it needs</th></tr></thead><tbody><tr><th>The keys to the old house ▢</th><td>Grammar: many keys, so “were”</td></tr><tr><th>so boring that I fell ▢</th><td>Phrases: “fell asleep”</td></tr><tr><th>The capital of India is ▢</th><td>Facts</td></tr><tr><th>A robin is not a ▢</th><td>Logic: the word “not”</td></tr></tbody></table>
  <h3>Where it is weak</h3><ul><li><b>Facts.</b> For India it says Mumbai 18%, Delhi 15%, Pune 14%. It has seen all three near “India”. For France it says Paris, 42%.</li><li><b>“Not”.</b> “A robin is a ▢” gives robin, then bird. With “not” in it, the first two guesses are the same.</li><li><b>Sums.</b> “Two plus three is ▢” gives “one”, 6%.</li></ul>
  <h3>The way you ask matters</h3><p>“New Delhi is the capital of ▢” gives India with 94%. So the fact is in there. It comes out in one direction and not in the other.</p>
  <h3>Where it bites</h3><p>The chance tells you how well a word fits into the sentence. It does not tell you that the sentence is true. This holds for chat models too.</p>
  <p class="take">BERT learns what usually stands there, not what is true.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'tulips',t:'The recipe: 15 in 100',p:'Most picked words are covered. A few become a wrong word.',deep:`
  <h3>The recipe</h3><p>Pick 15% of the tokens by chance. BERT must name the right word at each of these places. What stands there now?</p>
  <table class="r-num"><thead><tr><th>Of the picked tokens</th><th>What BERT sees</th></tr></thead><tbody><tr><th>80%</th><td>[MASK]</td></tr><tr><th>10%</th><td>a random other token</td></tr><tr><th>10%</th><td>the right token, unchanged</td></tr></tbody></table>
  <p>The picture is one real draw for the first 100 tokens of a text about bridges. The next draw gives other places.</p>
  <h3>Why not cover all of them?</h3><p>In real use there is no [MASK] in the text. A model that works only at [MASK] could be lazy at all the other places. With this recipe it never knows which word will be asked, or which word is wrong. So it has to work at every place.</p>
  <p>How much does it help? Less than many people think. The paper tried 100% [MASK]: on one test it was as good (84.3 against 84.2), on a test for finding names, with BERT left as it was, it was worse (94.0 against 94.9).</p>
  <h3>Only the picked places count</h3><p>The loss (day 8) is worked out only at the 15 places. All others get the label −100, which means: skip me.</p>
  <pre><code>import torch
from transformers import (
  AutoTokenizer as T,
  DataCollatorForLanguageModeling
    as Gaps)

n = "google-bert/bert-base-uncased"
tok = T.from_pretrained(n)
torch.manual_seed(0)
b = Gaps(tok)([tok(
  "The dog barked at the postman.")])

tok.decode(b["input_ids"][0])
<i># [CLS] the [MASK] [MASK] at</i>
<i># the postman. [SEP]</i>
b["labels"][0]
<i># -100 -100 3899 17554 -100 ...</i></code></pre>
  <p>3899 is “dog”, 17554 is “barked”. RoBERTa (2019) draws new gaps each time it reads a text, as this code does.</p>
  <p class="take">80 covered, 10 wrong, 10 unchanged: so every word must be checked.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'lamps',t:'It doubts visible words too',p:'The wrong words in training made it a proofreader, but not a perfect one.',deep:`
  <h3>What you see</h3><p>No word is covered here. We ask BERT at each place: which word belongs here? The lamp shows how much it trusts the word that stands there.</p>
  <h3>One repair, one miss</h3><ul><li><b>“I would like a cup table coffee.”</b> At “table” it gives 99.9% to “of”.</li><li><b>“My brother drinks cold bridge every morning.”</b> At “bridge” it gives 94% to “bridge”. It believes what it reads.</li></ul>
  <p>Cover “bridge” with [MASK], and BERT says coffee, water or beer. The chance of “bridge” is then below 1 in a million. But as long as the word is visible, the easy answer is to copy it.</p>
  <h3>How often does it repair?</h3><p>We put 803 random tokens into real text from Wikipedia and asked for the right word.</p>
  <table class="r-num"><thead><tr><th>First guess at a swapped place</th><th>Share</th></tr></thead><tbody><tr><th>The word that stood there before</th><td>42%</td></tr><tr><th>The wrong word, copied</th><td>16%</td></tr><tr><th>Some other word</th><td>42%</td></tr></tbody></table>
  <p>At the untouched places it kept the right word in 96% of the cases.</p>
  <h3>As an alarm</h3><p>Raise a flag when BERT gives the visible word less than 50%. This finds 93% of the swapped words. But it also flags 6% of the good ones. In normal text, almost all words are good, so most of your alarms would be false.</p>
  <h3>Better: cover each word</h3><p>To check a sentence, cover one word after the other and read the chance of the real one. This costs one pass for each word, but the model can no longer copy.</p>
  <p class="take">A visible word is a strong clue, even when it is wrong.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'tiles',t:'Too many gaps, no clues',p:'Hide half of the words, and even the clues are missing.',deep:`
  <h3>In plain words</h3><p>A puzzle with six missing pieces is easy: you see what belongs there. With 34 of 40 missing, you can only guess.</p>
  <h3>Measured</h3><div data-live="amount"></div>
  <p>BERT was trained with 15%. So part of the fall comes from texts that look strange to it. A model that is trained with more gaps would do better on the right side of the chart.</p>
  <h3>Is 56% good?</h3><p>It has 30,522 tokens to choose from. If you always say “the”, the most common one, you are right in 5% of the places.</p>
  <h3>Why 15% then?</h3><p>It is a trade. Few gaps give good clues, but you learn from few places in each pass. Many gaps give many lessons, but poor ones.</p>
  <table><thead><tr><th>Model</th><th>Hidden</th></tr></thead><tbody><tr><th>BERT, 2018</th><td>15%</td></tr><tr><th>ModernBERT, 2024</th><td>30%</td></tr><tr><th>LFM2.5-Encoder, 2026</th><td>30%</td></tr></tbody></table>
  <p>The makers of ModernBERT write that 15% was later shown not to be the best choice.</p>
  <h3>Compare with GPT</h3><p>A GPT gets a lesson from every place in each pass, because each word is the answer for the words before it. BERT gets one only from the 15%. The authors saw that BERT therefore learns a little more slowly.</p>
  <p class="take">Each gap is a lesson. Each visible word is a clue. You pay for one with the other.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'plants',t:'Reading first pays off',p:'After the gap game, a new job needs only a few examples.',deep:`
  <h3>In plain words</h3><p>Two people start as film critics. One can read, the other has never seen a letter. Show both 100 reviews with “good” or “bad” on them. The first one needs only the new rule. The second one would have to learn English on the way.</p>
  <h3>What we did</h3><p>The job: is this sentence about a film good or bad? Always the same network with 110 million weights. Once with the weights of BERT, once with random weights. Then a short training on a few examples, and a test on 872 new sentences.</p>
  <table class="r-num"><thead><tr><th>Right answers</th><th>100 examples</th><th>1,000 examples</th></tr></thead><tbody><tr><th>Counting words, no network</th><td>59%</td><td>70%</td></tr><tr><th>The network, from random weights</th><td>52%</td><td>52%</td></tr><tr><th>BERT, read before</th><td>73%</td><td>87%</td></tr></tbody></table>
  <p>A coin toss gives 50%. Each number is the mean of three runs with other examples. Both networks got the same short training: 6 rounds with 100 examples, 2 rounds with 1,000. With many more rounds and examples, the empty one would learn as well. But this is the point: BERT does not need them.</p>
  <h3>How it is done</h3><p>Take the finished BERT. Throw away the part that names words. Put a tiny new layer on top: 768 numbers go in, 2 scores come out. Then train everything a little, with small steps. This is called fine-tuning.</p>
  <pre><code>from transformers import (
  AutoTokenizer as T,
  AutoModelForSequenceClassification
    as M)

n = "google-bert/bert-base-uncased"
tok = T.from_pretrained(n)
model = M.from_pretrained(n,
  num_labels=2)
model.classifier
<i># Linear(in_features=768,</i>
<i>#   out_features=2, bias=True)</i></code></pre>
  <p>The program warns you that this last layer is new. That is right: it must still be trained.</p>
  <h3>Why this changed the field</h3><p>Before, each job needed its own network and a lot of marked examples. Now one long training is paid once, and many jobs use it. In 2019 Google said that BERT helps with one in ten English searches in the USA.</p>
  <p class="take">Pretraining learns the language. Fine-tuning learns the job.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'torn',t:'The second game was too easy',p:'“Is this the next sentence?” It learned the topic, not the order.',deep:`
  <h3>The second game</h3><p>BERT played two games at the same time. For the second one it got two pieces of text. In half of the cases the second piece really came next. In the other half it came from another place. The answer is read from the first token, <code>[CLS]</code>.</p>
  <pre><code>[CLS] She filled the kettle. [SEP]
Then she made tea. [SEP]</code></pre>
  <p>The name is next sentence prediction, NSP.</p>
  <h3>What did it learn?</h3><p>We took 300 pairs of each kind from Wikipedia.</p>
  <table class="r-num"><thead><tr><th>Second sentence</th><th>BERT says “next”</th></tr></thead><tbody><tr><th>The real next one</th><td>99%</td></tr><tr><th>The two in the wrong order</th><td>98%</td></tr><tr><th>The last one of the same paragraph</th><td>93%</td></tr><tr><th>The same sentence again</th><td>100%</td></tr><tr><th>One of another page</th><td>7%</td></tr></tbody></table>
  <p>So the real question was: “Is this about the same thing?” For that, a few common words are enough. Nothing in the game made it look at the order.</p>
  <h3>What came after</h3><ul><li><b>RoBERTa (2019)</b> dropped this game. The results stayed the same or got a little better.</li><li><b>ALBERT (2019)</b> made it harder: the same two pieces, in the right or the wrong order.</li><li><b>ModernBERT (2024)</b> has only the gaps.</li></ul>
  <h3>Where it bites</h3><p>BERT reached 97 to 98% in this game. It looked like a success. The lesson is for every test you build: if the wrong answers are too easy to spot, a high score says little. For search models, this is why “hard negatives” matter: wrong pages that look almost right.</p>
  <p class="take">A model learns the cheapest trick that wins the game.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'reels',t:'Two gaps do not talk',p:'BERT fills them at the same moment: “san” and “london”.',deep:`
  <h3>What happened</h3><p>“She lives in [MASK] [MASK].” The first gap likes “san”, the second likes “london”. Each one is a good guess alone. Together they are no place on earth.</p>
  <table class="r-num"><thead><tr><th>Gap 1</th><th></th><th>Gap 2</th><th></th></tr></thead><tbody><tr><td>san</td><td>4.0%</td><td>london</td><td>6.6%</td></tr><tr><td>london</td><td>3.9%</td><td>switzerland</td><td>2.4%</td></tr><tr><td>new</td><td>2.7%</td><td>california</td><td>1.8%</td></tr></tbody></table>
  <h3>Why</h3><p>BERT gives one list of chances for each gap. It does not give chances for pairs. In the maths: it knows p(a) and p(b), but not p(a, b).</p>
  <h3>The way out</h3><p>Fill one gap, put the word into the text, and look again. With “san” in place, the second gap says “francisco”, 83%.</p>
  <pre><code>from transformers import pipeline

fill = pipeline("fill-mask",
  "google-bert/bert-base-uncased",
  top_k=1)

a, b = fill(
  "She lives in [MASK] [MASK].")
a[0]["token_str"]  <i># san</i>
b[0]["token_str"]  <i># london</i>

fill("She lives in san [MASK]."
  )[0]["token_str"]  <i># francisco</i></code></pre>
  <h3>So can BERT write?</h3><p>Only with a detour. We let it add one word after the other to “My brother likes”. It wrote “me too much already anyway”, and then only broken signs. Researchers showed in 2019 that it works better when it goes over all places again and again. But it was never trained to go from left to right.</p>
  <p>The newer text models with diffusion bring this idea back: start with many gaps, fill the surest ones first, look again (day 99).</p>
  <p class="take">BERT judges a text. To write one, each word must know the word before. That is tomorrow: GPT.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'sheets',t:'Eight years old, still working',p:'The idea stayed the same. The new ones read longer texts.',deep:`
  <h3>Still in use</h3><p>On 28 December 2026 the page of BERT base shows 27.6 million downloads in 30 days, a little more than GPT-2 with 26.2 million. And the most downloaded model on Hugging Face, all-MiniLM-L6-v2 with 134 million, has the design of BERT with 6 layers. It was trained to make sentence vectors.</p>
  <h3>Old and new</h3><table class="r-num"><thead><tr><th></th><th>BERT base</th><th>ModernBERT base</th></tr></thead><tbody><tr><th>Year</th><td>2018</td><td>2024</td></tr><tr><th>Weights</th><td>110 million</td><td>149 million</td></tr><tr><th>Layers</th><td>12</td><td>22</td></tr><tr><th>Longest text</th><td>512</td><td>8,192</td></tr><tr><th>Position</th><td>learned table</td><td>RoPE (day 15)</td></tr><tr><th>Hidden</th><td>15%</td><td>30%</td></tr><tr><th>Second game</th><td>yes</td><td>no</td></tr></tbody></table>
  <h3>Read the numbers yourself</h3><pre><code>from transformers import AutoConfig

for n in (
  "google-bert/bert-base-uncased",
  "answerdotai/ModernBERT-base"):
  c = AutoConfig.from_pretrained(n)
  print(c.num_hidden_layers,
        c.max_position_embeddings)
<i># 12 512</i>
<i># 22 8192</i></code></pre>
  <h3>Is the gap game still the best?</h3><p>It is an open question. A study of 2025 trained 38 models and compared both games for encoders. Gaps gave better results in general. Best for the same cost was a mix: first guess the next word, then fill gaps. The LFM2.5-Encoders of July 2026 were made in this way, from finished one-way models.</p>
  <h3>Where you would use one at work</h3><ul><li>Sort tickets or mails, find names, filter unsafe text: one pass, no writing, runs on a CPU.</li><li>Make vectors for search (day 23).</li><li>Put the found pages in a better order (day 24).</li></ul>
  <p>Watch the 512 tokens. A longer text is cut or gives an error, so check the length first.</p>
  <p class="take">You need an answer from a short list? Try an encoder before you call a chat model.</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['Why must the word be covered at all?',[['To make the text shorter',0,'The text keeps its length. The gap has its own token, [MASK].'],['BERT looks both ways, so it could just read the answer',1,'Yes. Without the gap, the right word stands there for all to see.'],['To save memory',0,'It saves nothing. BERT works on the gap like on any other token.']]],
  ['BERT gives “Mumbai” the highest chance for the capital of India. What does the chance mean?',[['How well the word fits there, after all it has read',1,'Yes. It is about usual text, not about truth.'],['How sure it is that the fact is true',0,'It has no idea of true and false. It only knows which words go together.'],['How often it looked the fact up',0,'It looks nothing up. It has only its weights.']]],
  ['Is BERT a good model to write an answer in a chat?',[['Yes, it knows both sides',0,'When you write, there is no right side yet. That is the problem.'],['Yes, if it gets more [MASK] tokens',0,'It fills them all at once, and they do not fit together: “san london”.'],['No, but it is good at judging and sorting text',1,'Yes. Labels, names, search: one pass, and done.']]]]},

 {kind:'end',t:'Guess what is hidden',p:'Billions of gaps, and the language comes along for free.'}
]});
}
