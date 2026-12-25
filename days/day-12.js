// Day 12. Measured on 25 Dec 2026: BERT base uncased and opus-mt-tc-big-en-fr from Hugging Face, and two small networks trained that day in PyTorch 2.16.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d12-cv{position:absolute;left:50%;bottom:134px;translate:-50% 0;width:min(94vw,440px,46vh);aspect-ratio:100/92}.d12-cv svg{width:100%;height:100%;overflow:visible;display:block}.d12-cv text{font:700 6.2px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}
.d12-go{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d12-n{left:4cqw;right:4cqw;padding:1.2cqw 3cqw;text-align:center;font-weight:600;display:grid;place-items:center;line-height:1.3}
.d12-v{left:4cqw;right:4cqw}.d12-v svg{width:100%;height:100%;display:block;overflow:visible}.d12-v text{font:600 4.3px Figtree,sans-serif;fill:#0b2239}.d12-v .d12-b{font-weight:700}
.d12-t{transition:transform .8s var(--spring)}.d12-o{transition:opacity .4s}
.d12-sen u{text-decoration:none;background:#ffd257;border-radius:4px;padding:.05em .3em;font-weight:700}.d12-sen b{color:#b8300f}
.d12-pl{padding:1cqw 2.6cqw;border-radius:99px;font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums}
.d12-ps{display:flex;gap:7px}.d12-ps .pill{flex:1;padding-inline:4px;font-size:14px;background:#efe8d8;color:var(--ink)}.d12-ps .pill[aria-pressed=true]{background:var(--ink);color:#fff}
.d12-sl{display:grid;gap:4px;font-weight:700}.d12-sl label{display:grid;grid-template-columns:4em 1fr 3.2em;gap:10px;align-items:center;min-height:44px}.d12-sl input{width:100%;height:44px;margin:0;accent-color:var(--c);touch-action:pan-y}.d12-sl output{text-align:right;font-variant-numeric:tabular-nums}
.d12-br{display:flex;height:22px;border-radius:7px;overflow:hidden}.d12-br i{transition:width .25s var(--out)}
.d12-dr{display:grid;grid-template-columns:62px 1fr;gap:14px;align-items:center;font-weight:600;line-height:1.35;min-height:74px}.d12-dr svg{width:62px;height:74px;display:block}.d12-dr path{transition:fill .25s}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
.d12-big{left:62cqw;width:33cqw;text-align:center;font-weight:600;line-height:1.25}.d12-big b{display:block;font:700 11cqw/1.1 Figtree,sans-serif;font-variant-numeric:tabular-nums}
.d12-fu{left:4cqw;right:4cqw;top:35cqw;height:26cqw;display:grid;grid-template-columns:1fr 1.4fr .8fr 1.3fr .8fr 1.1fr;gap:1.4cqw;padding:2cqw}.d12-fu div{display:grid;grid-template-rows:1fr auto auto;justify-items:center;text-align:center;font-weight:700;line-height:1.25}.d12-fu svg{height:9.5cqw;width:8cqw;overflow:visible;transition:transform .6s var(--spring),opacity .4s}.d12-fu small{color:var(--grey);font-size:max(13px,3.5cqw);font-weight:600;font-variant-numeric:tabular-nums}.d12-fu .d12-off svg{transform:translateY(-3.4cqw) rotate(18deg);opacity:.45}.d12-fu .d12-off span{color:#b8300f;text-decoration:line-through}
</style>`);
const LAMP={words:['animal','cross','street','tired','it'],asks:[{w:'it',k:[0,1,2,3],s:[.097,.018,.023,.063]},{w:'cross',k:[0,4,2,3],s:[.037,.016,.085,.024]},{w:'tired',k:[0,1,2,4],s:[.029,.019,.020,.035]}]};
const CAKE={words:['red','house','has','big','garden','rest'],rows:[{w:'rouge',s:[.629,.025,.198,.009,.013,.126]},{w:'grand',s:[.008,.007,.008,.573,.335,.069]},{w:'jardin',s:[.004,.007,.006,.023,.910,.050]}]};
const MAP={"en": ["The", "European", "Economic", "Area", "was", "signed"], "fr": ["L’Espace", "économique", "européen", "a", "été", "signé"], "from": 0, "to": 3, "top": [3, 2, 1, 4, 4, 5], "s": [[0.159, 0.123, 0.079, 0.341, 0.074, 0.065], [0.022, 0.358, 0.485, 0.044, 0.025, 0.018], [0.034, 0.792, 0.014, 0.025, 0.042, 0.024], [0.054, 0.009, 0.005, 0.014, 0.436, 0.178], [0.045, 0.007, 0.006, 0.014, 0.393, 0.315], [0.065, 0.016, 0.009, 0.043, 0.073, 0.604]]};
const SEE=[[.335,.060],[.013,.581]];
const FUSE={line:'Chance of “paris” in the gap',words:[['The',.8],['capital',2.2],['of',1.1],['France',7.4],['is',1.1],['dot',43.5]],outs:[['All in',-1,.417,'Below: how much the gap looks at each word.'],['No dot',5,.446,'The dot had 43.5% of the look.'],['No “France”',3,.001,'“France” had only 7.4%.']]};
const pics={},hop=e=>{e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop')},pc=v=>Math.round(v*100)+'%';
/* one animation at a time: a new one stops the old one */
const mover=()=>{let k=0;return(ms,f)=>{const me=++k;return tween({live:()=>me===k},ms,f)}};

/* cover: "it" holds a lamp. Average of all heads and layers of BERT; the widest cone is the largest share of the four */
pics.lamp=p=>{
  const W=LAMP.words,P=[[17,46],[42,28],[73,33],[84,56]],L=[50,80];
  p.innerHTML=land('noon',{w:900,h:1100,seed:12,hy:.6,sun:[730,470,46],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.36,hy,s,o),near:(c,w,h)=>`<path fill="${c.m}" d="M0 ${h}V${h*.61}Q${w*.3} ${h*.635} ${w*.6} ${h*.61}T${w} ${h*.625}V${h}Z"/><path fill="${c.n}" d="M0 ${h}V${h*.73}Q${w*.35} ${h*.755} ${w*.6} ${h*.735}T${w} ${h*.745}V${h}Z"/>`})
   +`<div class="d12-cv"><svg viewBox="0 0 100 92" aria-hidden="true"><g class="d12-c"></g><g class="d12-w"></g><path d="M44 92l3-14h6l3 14z" fill="#1b3663"/><circle cx="50" cy="76" r="4.6" fill="#fffdf7" stroke="#1b3663" stroke-width="1.6"/><g class="d12-m"></g></svg></div><button class="pill d12-go">Ask another word</button>`;
  const c=$('.d12-c',p),w=$('.d12-w',p),m=$('.d12-m',p),mv=mover();let n=0;
  const put=(i,t)=>{const a=LAMP.asks[i],top=Math.max(...a.s);m.innerHTML=`<rect x="${50-a.w.length*1.9-4}" y="83" width="${a.w.length*3.8+8}" height="9.4" rx="2" fill="#e8431f"/><text x="50" y="90" style="fill:#fff">${a.w}</text>`;
    c.innerHTML=P.map(([x,y],j)=>{const dx=x-L[0],dy=y-L[1],l=Math.hypot(dx,dy),h=(.8+a.s[j]/top*6)*t,nx=-dy/l*h,ny=dx/l*h,ex=L[0]+dx*t,ey=L[1]+dy*t;return`<path d="M50 76L${ex+nx} ${ey+ny}L${ex-nx} ${ey-ny}Z" fill="#fff6c8" opacity="${(.25+.7*a.s[j]/top).toFixed(2)}"/>`}).join('');
    w.innerHTML=P.map(([x,y],j)=>{const q=W[a.k[j]],z=q.length*3.5+8;return`<rect x="${x-z/2}" y="${y-6}" width="${z}" height="11" rx="2" fill="${a.s[j]===top?'#ffd257':'#fffdf7'}"/><text x="${x}" y="${y+1.2}">${q}</text>`}).join('')};
  const run=runner(async(s,all)=>{if(!all)n=(n+1)%LAMP.asks.length;await mv(900,t=>put(n,ease(t)))});
  put(0,1);$('.d12-go',p).onclick=()=>run();return()=>run(true)&&0};

/* the sentence and the wrong ending are from the paper of 2014 (Bahdanau and others, section 5.2.2) */
pics.suitcase=(st,ctl)=>{
  const A=['the doctor','is at work'],B=['a privilege','right of a doctor','admit a patient','medical centre','diagnosis'],T=['A short sentence: all of it fits.','A long one: the end stays outside.','So the network made up: “his state of health”.'];
  st.innerHTML=`<div class="pap d12-n" style="top:3cqw;height:10cqw"></div><div class="d12-v" style="top:15.5cqw;height:46cqw"><svg viewBox="0 0 92 46" aria-hidden="true"><path d="M17 5V1.500q0-1.500 1.500-1.500h13q1.500 0 1.500 1.500V5" fill="none" stroke="#5a3d1c" stroke-width="2.200"/><rect y="4" width="50" height="42" rx="4" fill="#8c6f3a"/><rect x="3" y="7" width="44" height="36" rx="2" fill="#efe8d8"/><path d="M8 4v3M42 4v3M8 43v3M42 43v3" stroke="#ffd257" stroke-width="2.400"/><g class="d12-in"></g></svg></div>`;
  const g=$('.d12-in',st),n=$('.d12-n',st),chip=(x,y,w,t,f='#dbe6f8',c='#0b2239',r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><g class="d12-dp"><rect width="${w}" height="6.200" rx="1.400" fill="${f}"/><text class="d12-b" x="${w/2}" y="4.600" text-anchor="middle" style="fill:${c}">${t}</text></g></g>`;
  return states(ctl,['Short','Long','The result'],i=>{const L=i?B:A;g.innerHTML=L.map((t,j)=>chip(5,i?8.200+j*6.900:28.900+j*6.900,40,t)).join('')+(i?chip(51,30,40.500,'health care worker','#e8431f','#fff',i>1?0:4):'')+(i>1?`<path d="M71 28.500v-6M68.500 25l2.500-3l2.500 3" stroke="#fffdf7" stroke-width="1.400" fill="none"/><rect x="51" y="10.500" width="40.500" height="11" rx="1.400" fill="#fffdf7"/><text x="71.200" y="15.300" text-anchor="middle">the network wrote</text><text class="d12-b" x="71.200" y="20" text-anchor="middle">state of health</text>`:'');
    if(i<2)$$('.d12-dp',g).forEach((e,j)=>go(e,[{transform:'translateY(-34px)',opacity:0},{transform:'none',opacity:1}],{duration:480,delay:j*170,fill:'backwards'}));n.textContent=T[i]},2900)};

/* one French word, one cake: layer 5, average of its heads, without the end mark */
pics.cake=(st,ctl)=>{
  const C=['#d63c1a','#2a5296','#b07a12','#7a4fb0','#1a7a62','#8d97a3'],mv=mover();let now=CAKE.rows[0].s.map(()=>1/CAKE.words.length);
  st.innerHTML=`<div class="pap d12-n" style="top:3cqw;height:9cqw"></div><div class="pap d12-v" style="top:14cqw;height:47.500cqw"><svg viewBox="0 0 92 47.500" aria-hidden="true"></svg></div>`;const g=$('svg',st),n=$('.d12-n',st);
  const draw=s=>{let a=-Math.PI/2;g.innerHTML='<circle cx="50" cy="23.750" r="19" fill="#e2dccd"/>'+s.map((v,j)=>{const b=a+v*2*Math.PI*.9999,m=(a+b)/2,big=v>.5?1:0,q=(r,t)=>`${(50+Math.cos(t)*r).toFixed(2)} ${(23.750+Math.sin(t)*r).toFixed(2)}`,o=`<path d="M50 23.750L${q(17.200,a)}A17.200 17.200 0 ${big} 1 ${q(17.200,b)}Z" fill="${C[j]}" stroke="#fffdf7" stroke-width=".9" stroke-linejoin="round"/>${v>.5&&Math.abs(Math.cos(m))<.6?'':`<circle cx="${(50+Math.cos(m)*13.500).toFixed(2)}" cy="${(23.750+Math.sin(m)*13.500).toFixed(2)}" r="${Math.min(1.500,v*9)}" fill="#fffdf7"/>`}`,l=v<.055?'':v>.5&&Math.abs(Math.cos(m))<.6?`<text class="d12-b" x="${50+Math.cos(m)*9.500}" y="${23.750+Math.sin(m)*8+1.500}" text-anchor="middle" style="fill:#fff">${CAKE.words[j]} ${pc(v)}</text>`:`<text class="d12-b" x="${50+Math.cos(m)*21.500}" y="${Math.max(5,Math.min(44,23.750+Math.sin(m)*22.500+1.400))}" text-anchor="${Math.cos(m)<0?'end':'start'}">${CAKE.words[j]} ${pc(v)}</text>`;a=b;return o+l}).join('')};
  return states(ctl,CAKE.rows.map(r=>r.w),i=>{const from=now,to=CAKE.rows[i].s;n.textContent=`To write “${CAKE.rows[i].w}” it reads:`;mv(700,t=>{now=to.map((v,j)=>from[j]+(v-from[j])*ease(t));draw(now)})},2300)};

/* numbers made up for this example, and the page says so */
pics.mix=el=>{
  const W=[['river',[1,0],'#2a5296',[42,82,150]],['money',[0,1],'#e0a010',[240,176,20]],['the',[0,0],'#9aa3ad',[176,184,194]]],Q=[['River bank',[5,1,0]],['Money bank',[1,5,0]],['All equal',[2,2,2]]];
  el.innerHTML=`<div class="d12-ps" role="group" aria-label="Examples"></div><div class="d12-sl">${W.map((w,i)=>`<label style="--c:${w[2]}"><span>${w[0]}</span><input type="range" min="0" max="6" step="0.5" id="d12-r${i}" aria-label="Score of ${w[0]}"><output></output></label>`).join('')}</div><div class="d12-br" aria-hidden="true">${W.map(w=>`<i style="background:${w[2]}"></i>`).join('')}</div><div class="d12-dr"><svg viewBox="0 0 62 74" aria-hidden="true"><path d="M31 2C31 2 5 32 5 47a26 25 0 0052 0C57 32 31 2 31 2z"/><path d="M17 46a14 14 0 008 13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/></svg><p role="status"></p></div>`;
  const I=$$('input',el),O=$$('output',el),B=$$('.d12-br i',el),d=$('.d12-dr path',el),t=$('.d12-dr p',el);
  const draw=()=>{const e=I.map(x=>Math.exp(+x.value)),z=e.reduce((a,b)=>a+b),s=e.map(x=>x/z),r=s.map(v=>Math.round(v*100));r[s.indexOf(Math.max(...s))]+=100-r.reduce((a,b)=>a+b);O.forEach((o,i)=>o.textContent=r[i]+'%');B.forEach((b,i)=>b.style.width=s[i]*100+'%');
    const m=k=>s.reduce((a,v,i)=>a+v*W[i][1][k],0).toFixed(2);d.style.fill=`rgb(${[0,1,2].map(k=>Math.round(s.reduce((a,v,i)=>a+v*W[i][3][k],0))).join()})`;t.innerHTML=`“bank” becomes<br><b>water ${m(0)}, money ${m(1)}</b><br><small class="sm">Example numbers</small>`};
  const ui=btns($('.d12-ps',el),Q.map(q=>q[0]),i=>{I.forEach((x,j)=>x.value=Q[i][1][j]);draw()});I.forEach(x=>x.oninput=()=>{ui.show(-1);draw()});ui.b[0].click();return null};

pics.map=(st,ctl)=>{
  const E=MAP.en,F=MAP.fr,X=j=>33.500+j*9.900,Y=i=>20.500+i*6.300;
  st.innerHTML=`<div class="pap d12-v" style="top:3cqw;height:58.500cqw"><svg viewBox="0 0 92 58.500" aria-hidden="true">${E.map((w,j)=>`<path d="M${X(j)} ${j%2?8.200:14.200}V${Y(F.length-1)+2}" stroke="#ddd5c3" stroke-width=".5"/>`).join('')}${E.map((w,j)=>`<text x="${X(j)}" y="${j%2?6.500:12.500}" text-anchor="middle" style="paint-order:stroke;stroke:#fffdf7;stroke-width:1.200px">${w}</text>`).join('')}${F.map((w,i)=>`<text class="d12-b" x="27.500" y="${Y(i)+1.400}" text-anchor="end">${w}</text><path d="M29.500 ${Y(i)}H85" stroke="#ece6d8" stroke-width=".5"/>`).join('')}<path class="d12-pa d12-o" d="M${F.map((_,i)=>`${X(MAP.top[i])} ${Y(i)}`).slice(MAP.from,MAP.to).join('L')}" fill="none" stroke="#e8431f" stroke-width="1.300" stroke-linejoin="round" stroke-dasharray="60"/>${F.map((_,i)=>`<g class="d12-ro">${MAP.s[i].map((v,j)=>v<.02?'':`<circle cx="${X(j)}" cy="${Y(i)}" r="${(Math.sqrt(v)*2.900).toFixed(2)}" fill="${MAP.top[i]===j?'#2a5296':'#8fa9d6'}"/>`).join('')}</g>`).join('')}</svg></div>`;
  const r=$$('.d12-ro',st),p=$('.d12-pa',st);
  return states(ctl,['Word for word','The turn'],i=>{p.style.opacity=i;r.forEach((e,k)=>{if(!i)go(e,[{opacity:0},{opacity:1}],{duration:260,delay:k*260,fill:'backwards'});const on=k>=MAP.from&&k<MAP.to;e.style.opacity=i&&!on?.35:1;$$('circle',e).forEach(c=>{if(on&&c.getAttribute('fill')!=='#8fa9d6')c.setAttribute('fill',i?'#e8431f':'#2a5296')})});if(i)go(p,[{strokeDashoffset:60},{strokeDashoffset:0}],{duration:1100})},3000)};

pics.seesaw=(st,ctl)=>{
  st.innerHTML=`<div class="pap d12-n d12-sen" style="top:3cqw;height:14cqw"><span></span></div><div class="d12-v" style="top:19cqw;height:42cqw"><svg viewBox="0 0 92 42" aria-hidden="true"><path d="M46 21l9 20H37z" fill="#1b3663"/><g class="d12-t d12-be" style="transform-box:view-box;transform-origin:46px 21px"><rect x="7" y="19.500" width="78" height="3" rx="1.500" fill="#fffdf7"/>${['animal','street'].map((w,j)=>`<g transform="translate(${j?71:21} 19.500)"><rect class="d12-bx" x="-12" y="-11" width="24" height="11" rx="2" fill="#dbe6f8"/><text class="d12-b" y="-3.700" text-anchor="middle" style="font-size:5.400px">${w}</text><rect x="-8" y="5" width="16" height="8.600" rx="4.300" fill="#fffdf7"/><text class="d12-b d12-sh" y="11.200" text-anchor="middle" style="font-size:5.400px"></text></g>`).join('')}</g><circle cx="46" cy="21" r="2" fill="#e8431f"/></svg></div>`;
  const n=$('.d12-n span',st),b=$('.d12-be',st),x=$$('.d12-bx',st),h=$$('.d12-sh',st);
  return states(ctl,['too tired','too wide'],i=>{const s=SEE[i];n.innerHTML=`The animal did not cross the street because <u>it</u> was too <b>${i?'wide':'tired'}</b>.`;b.style.transform=`rotate(${Math.max(-11,Math.min(11,(s[1]-s[0])*30))}deg)`;x.forEach((e,j)=>e.setAttribute('fill',s[j]>s[1-j]?'#ffd257':'#dbe6f8'));h.forEach((e,j)=>e.textContent=pc(s[j]))},2800)};

pics.zip=(st,ctl)=>{
  const mv=mover();st.innerHTML=`<div class="d12-v" style="top:3cqw;height:58cqw"><svg viewBox="0 0 92 58" aria-hidden="true"><path d="M-4 58V14H10l3 44zM96 58V24H82l-3 34z" fill="#1b3663"/><path d="M-4 14H10v2.500H-4zM82 24h14v2.500H82z" fill="#1f8a70"/><path d="M8 5V14M84 14v10" stroke="#fffdf7" stroke-width="1.600"/><path d="M8 5.500Q46 17 84 15" fill="none" stroke="#fffdf7" stroke-width=".8"/><text class="d12-b" x="4.500" y="24" text-anchor="middle" style="fill:#fff">clue</text><text class="d12-b" x="88.500" y="34" text-anchor="middle" style="fill:#fff">now</text><g class="d12-ga"><path d="M0 0v3" stroke="#0b2239" stroke-width=".8"/><rect x="-5" y="3" width="10" height="6.500" rx="1.500" fill="#ffd257"/></g><path d="M12 50Q30 47 46 50T80 50V58H12z" fill="#7cc4d8"/><g class="d12-so"></g><circle class="d12-wa" r="2.200" fill="#e8431f"/></svg></div><div class="pap d12-pl d12-l1" style="left:30cqw;top:24cqw"></div><div class="pap d12-pl d12-l2" style="left:30cqw;top:36cqw"></div>`;
  const ga=$('.d12-ga',st),so=$('.d12-so',st),wa=$('.d12-wa',st),a=$('.d12-l1',st),b=$('.d12-l2',st);
  return states(ctl,['5 words back','50 words back'],i=>{const n=i?50:5,x=k=>14.500+63*k/(n-1);so.innerHTML=range(n).map(k=>`<ellipse cx="${x(k)}" cy="49.500" rx="${i?.5:3.600}" ry="1.100" fill="#fffdf7"/>`).join('');a.textContent='Attention: 1 look';
    mv(i?4200:1500,t=>{const u=ease(Math.min(1,t*(i?4:1.400))),q=8+76*u,y=5.500+(1-(1-u))*9.500+Math.sin(u*Math.PI)*3.800;ga.setAttribute('transform',`translate(${q} ${y})`);const f=t*(n-1),k=Math.floor(f),e=f-k;wa.setAttribute('cx',x(Math.min(n-1,f)));wa.setAttribute('cy',46.500-Math.sin(e*Math.PI)*(i?1.500:5));b.textContent=`One by one: ${Math.min(n,k+1)} steps`})},2600)};

pics.threads=(st,ctl)=>{
  st.innerHTML=`<div class="pap d12-v" style="top:3cqw;height:58cqw"><svg viewBox="0 0 92 58" aria-hidden="true"></svg></div><div class="d12-big" style="top:20cqw"><b></b><span></span></div>`;const g=$('svg',st),b=$('.d12-big b',st),t=$('.d12-big span',st),mv=mover();
  return states(ctl,['6 words','12 words','24 words'],i=>{const n=[6,12,24][i],P=range(n).map(k=>[30+Math.cos(k/n*2*Math.PI-Math.PI/2)*24.500,29+Math.sin(k/n*2*Math.PI-Math.PI/2)*24.500]);
    g.innerHTML=P.flatMap((p,j)=>P.slice(j+1).map(q=>`<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}" stroke="#2a5296" stroke-width="${[.7,.45,.25][i]}"/>`)).join('')+P.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${[2.600,2,1.500][i]}" fill="#e8431f"/>`).join('');const L=$$('path',g);
    t.innerHTML='looks, from each<br>word to each word';mv(1300,u=>{const k=Math.round(L.length*u);L.forEach((e,j)=>e.style.opacity=j<k?1:0);b.textContent=Math.round(n*n*u)})},2300)};

/* the chance of the right answer when one word is hidden from BERT, and the share of attention that word had */
pics.fuses=(st,ctl)=>{
  st.innerHTML=`<div class="pap d12-n" style="top:3cqw;height:29cqw;grid-template-columns:24cqw 1fr;text-align:left;gap:3cqw"><svg viewBox="0 0 40 46" style="height:26cqw" aria-hidden="true"><circle class="d12-gl d12-o" cx="20" cy="19" r="19" fill="#ffd257"/><path d="M20 4a14 14 0 00-8 25.500c2 1.500 2 3 2 5h12c0-2 0-3.500 2-5A14 14 0 0020 4z" fill="#fffdf7" stroke="#0b2239" stroke-width="1.600"/><path class="d12-fi" d="M15 22l2.500-5 2.500 5 2.500-5 2.500 5" fill="none" stroke="#e8431f" stroke-width="1.600"/><path d="M14.500 37h11M15.500 40h9M17.500 43h5" stroke="#0b2239" stroke-width="2"/></svg><p><span class="d12-l"></span><br><b class="d12-x" style="font:700 8cqw/1.2 Figtree,sans-serif"></b><br><small class="sm"></small></p></div><div class="pap d12-fu">${FUSE.words.map(([w,s])=>`<div><svg viewBox="0 0 20 24" aria-hidden="true"><path d="M7 0v6M13 0v6" stroke="#8c6f3a" stroke-width="2.600" transform="translate(0 18)"/><rect x="3" y="3" width="14" height="16" rx="3" fill="#2a5296"/><path d="M7 11h6" stroke="#ffd257" stroke-width="2"/></svg><span>${w}</span><small>${s}%</small></div>`).join('')}</div>`;
  const d=$$('.d12-fu div',st),l=$('.d12-l',st),x=$('.d12-x',st),m=$('.sm',st),gl=$('.d12-gl',st);
  return states(ctl,FUSE.outs.map(o=>o[0]),i=>{const o=FUSE.outs[i];d.forEach((e,j)=>e.classList.toggle('d12-off',j===o[1]));l.innerHTML=FUSE.line;x.textContent=o[2]<.01?(o[2]*100).toFixed(1)+'%':pc(o[2]);m.textContent=o[3];gl.style.opacity=o[2]},2600)};

pics.copy=el=>lineChart(el,{title:'With one vector, long lists fall apart',name:'Digits in the list',labels:['5','10','15','20','25','30'],unit:'%',series:[{name:'Looks back',data:[99.7,99.4,99,98.7,97.9,96.4]},{name:'One vector',data:[100,85.9,57.1,41.5,33.7,28.6]}],source:'Digits copied right. Two small networks, trained for the same time.'});

DAY(12,{pics,src:['Measured on 25 Dec 2026 with BERT base uncased (https://huggingface.co/google-bert/bert-base-uncased) and opus-mt-tc-big-en-fr (https://huggingface.co/Helsinki-NLP/opus-mt-tc-big-en-fr), transformers 5.27.1 and PyTorch 2.16.0','Copying digits: two small GRU networks with 123,531 weights, trained the same day for 32 seconds each on four processor cores, on lists of 2 to 30 digits','Attention for translation, the example of the doctor, and the BLEU scores: Bahdanau, Cho and Bengio 2014, https://arxiv.org/abs/1409.0473','Simpler scores: Luong and others 2015, https://arxiv.org/abs/1508.04025','Attention inside one sentence, and the number of steps: Vaswani and others 2017, https://arxiv.org/abs/1706.03762','Is attention an explanation? No: Jain and Wallace 2019, https://arxiv.org/abs/1902.10186. It depends: Wiegreffe and Pinter 2019, https://arxiv.org/abs/1908.04626','What the heads of BERT look at: Clark and others 2019, https://arxiv.org/abs/1906.04341'],cards:[
 {kind:'cover',pic:'lamp',t:'A word lights up others',p:'It looks at all words, and most at the ones that help.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'suitcase',t:'One suitcase is too small',p:'The old translators packed a whole sentence into one list of numbers.',deep:`
  <h3>In plain words</h3><p>You hear a long speech, once. You may take no notes. Then you must repeat it in French. You still know the start. The end is gone, and you fill the hole with something that sounds right.</p>
  <h3>How it worked before attention</h3><ol><li>An RNN (yesterday) reads the English sentence, word by word.</li><li>Its last state is one list of 1,000 numbers. That is the suitcase.</li><li>A second RNN writes the French sentence from this list alone.</li></ol>
  <p>Five words get 1,000 numbers. Fifty words get the same 1,000 numbers. This is called the bottleneck.</p>
  <h3>The real example</h3><p>The sentence was about a doctor who may admit a patient “based on his status as a health care worker at a hospital”. The network of 2014 wrote in French: “based on his state of health”. A smooth sentence, and wrong.</p>
  <h3>Measured: copy a list of digits</h3><div data-live="copy"></div>
  <p>We trained two small networks to repeat digits. One has only the last state. The other may look back at the list. Both have the same number of weights and learned for the same time. Guessing blindly gives 10%.</p><p>With 30 digits, the first network still gets the first digit right in 92% of the lists, and the last one in only 15%. And the one that looks back needed fewer lessons: 832 steps in the same time, against 3,231.</p>
  <h3>On real translation</h3><table class="r-num"><thead><tr><th>English to French, 2014</th><th>BLEU</th></tr></thead><tbody><tr><th>One vector</th><td>17.82</td></tr><tr><th>Looks back</th><td>26.75</td></tr></tbody></table>
  <p>BLEU counts how much of a human translation is matched (day 59). Higher is better.</p>
  <p class="take">The problem was not the reading. It was the rule that everything must fit into one vector.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'cake',t:'Each word cuts the cake',p:'The shares change with every word. Together they are always 100%.',deep:`
  <h3>In plain words</h3><p>It is an exam with an open book. You do not learn the book by heart. Before each answer you look at the page that helps.</p>
  <h3>Four steps for each new word</h3><ol><li>Keep a note, a vector, for <b>every</b> English word, not only for the last one.</li><li>Give each note a score: how useful is it for the word I write now?</li><li>Turn the scores into shares that add up to 1. That is softmax (day 8).</li><li>Add up all notes, each one multiplied by its share. Write the word with this mix.</li></ol>
  <h3>What you see</h3><p>A small translation model wrote “La maison rouge a un grand jardin.” for “The red house has a big garden.” The table shows where it looked.</p>
  <table><thead><tr><th>To write</th><th>First look</th><th>Second look</th></tr></thead><tbody><tr><th>maison</th><td>red 40%</td><td>house 39%</td></tr><tr><th>rouge</th><td>red 63%</td><td>has 20%</td></tr><tr><th>grand</th><td>big 57%</td><td>garden 34%</td></tr><tr><th>jardin</th><td>garden 91%</td><td>dot 4%</td></tr></tbody></table><p>“grand” also looks at “garden”. That makes sense: in French, the form of “big” depends on the thing that is big. And “maison” looks at “red” as much as at “house”. So a share is not a dictionary. It says where the model looks.</p>
  <p>These are averages over the 16 heads (day 14) of layer 5. The end mark of the sentence also gets a share; we left it out here.</p>
  <h3>Why not simply pick the best word?</h3><p>A hard choice cannot be trained well: a tiny change of a score changes nothing, or everything. Shares move smoothly, so the error can flow back through them (day 7). This is why it is called soft attention.</p>
  <h3>The names</h3><p>The shares are the “attention weights”. The mix is the “context vector”.</p>
  <p class="take">Attention is a weighted average, and the weights are made fresh for every word.</p>`},

 {lv:'Starter',tone:'ask',lab:'mix',t:'Mix the meaning yourself',p:'Move a score. The shares and the drop follow.',deep:`
  <h3>What you see</h3><p>The word “bank” looks at three words. Your scores become shares, and the shares mix the three colours. Blue means water, yellow means money. “the” brings neither, so it only thins the mix.</p>
  <h3>Try this</h3><ul><li>Set all three scores to 0, then all to 6. The shares stay at a third each. Only the <b>differences</b> between scores count.</li><li>Raise one score from 3 to 6 with the others at 3. Its share jumps from 33% to 91%.</li></ul>
  <h3>The whole idea in code</h3><pre><code>import numpy as np

def attend(me, words):
  score = words @ me
  e = np.exp(score - score.max())
  share = e / e.sum()
  return share @ words, share

words = np.array([
  [3., 0.],   <i># river</i>
  [0., 3.],   <i># money</i>
  [0., 0.]])  <i># the</i>
me = np.array([1., 0.])

mix, share = attend(me, words)
share.round(2)  <i># 0.91 0.05 0.05</i>
mix.round(2)    <i># 2.73 0.14</i></code></pre>
  <p>Here the score is a dot product (day 6): words that point the same way as “me” get more.</p>
  <h3>Two ways to make a score</h3><table><thead><tr><th>Who</th><th>Score</th></tr></thead><tbody><tr><th>Bahdanau, 2014</th><td>a small network looks at both vectors</td></tr><tr><th>Luong, 2015</th><td>also a plain dot product: less work</td></tr></tbody></table>
  <p>The transformers of today use the dot product. Which vectors go into it is the story of tomorrow.</p>
  <p class="take">Score, share, mix. All attention is these three steps.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'map',t:'The map shows a turn',p:'French turns three words around. Nobody taught the model this rule.',deep:`
  <h3>How to read it</h3><p>Each row is a French word that is being written. The dots show how much it looks at each English word; a larger dot is a larger share. Most of the path runs down like stairs. At “Espace économique européen” it runs backwards.</p>
  <h3>Why this was exciting</h3><p>Older systems needed a separate step to learn which word belongs to which. It is called alignment. Here nobody gave the network such pairs. It saw only sentences and their translations, and the map came out by itself. Bahdanau and others showed the same turn for “European Economic Area” in 2014.</p>
  <h3>Draw your own map</h3><pre><code><i># pip install sentencepiece</i>
from transformers import (
  AutoTokenizer as T,
  AutoModelForSeq2SeqLM as M)

n = ("Helsinki-NLP/"
  "opus-mt-tc-big-en-fr")
tok = T.from_pretrained(n)
model = M.from_pretrained(n,
  attn_implementation="eager")

x = tok("The red house",
  return_tensors="pt")
y = model.generate(**x)
out = model(**x,
  decoder_input_ids=y,
  output_attentions=True)
a = out.cross_attentions[4][0]
a.mean(0).shape
<i># French tokens, English tokens</i></code></pre>
  <p>Without “eager”, a faster routine is used that does not hand out the shares.</p>
  <h3>The honest part</h3><p>This model has 6 layers with 16 heads each (day 14). We show the average of layer 5, because its map is the clearest. In the first three layers, a row looks one step back: at the partner of the French word before it. The end mark of the sentence gets about a third of the shares in this layer; we left it out of the picture.</p>
  <h3>Where you would use this</h3><p>To carry marks over a translation: if “European” is bold in English, the map tells you which French word must be bold.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'seesaw',t:'A sentence reads itself',p:'One changed word tips “it” from the animal to the street.',deep:`
  <h3>From two sentences to one</h3><p>So far a French word looked at English words. Now a word looks at the other words of its <b>own</b> sentence. This is self-attention. The three steps stay the same: score, share, mix.</p>
  <h3>In plain words</h3><p>“it” alone means nothing. You read the rest and fill it in: too tired must be the animal, too wide must be the street. The word asks its own sentence for help.</p>
  <h3>Measured in BERT</h3><table class="r-num"><thead><tr><th>“it” looks at</th><th>animal</th><th>street</th></tr></thead><tbody><tr><th>… too tired</th><td>34%</td><td>6%</td></tr><tr><th>… too wide</th><td>1%</td><td>58%</td></tr></tbody></table>
  <p>The rest goes to other words and to the end mark. This is one of 144 heads (day 14): number 11 in layer 7. We tried all of them and chose the one that changes most. In the average of all heads the seesaw moves the same way, but it does not tip: 10% against 2%, then 6% against 4%.</p>
  <h3>Look for yourself</h3><pre><code>from transformers import (
  AutoTokenizer as T, BertModel as M)
n = "google-bert/bert-base-uncased"
tok = T.from_pretrained(n)
bert = M.from_pretrained(n,
  attn_implementation="eager")

s = ("The animal did not cross the "
  "street because it was too tired.")
x = tok(s, return_tensors="pt")
a = bert(**x, output_attentions=True)
a = a.attentions[6][0, 10]
a[9, 2], a[9, 7]
<i># 0.34 (animal), 0.06 (street)</i></code></pre>
  <h3>Why it matters</h3><p>In 2017 the paper “Attention Is All You Need” removed the RNN and kept only attention (and small networks between). GPT, BERT and Llama are all built that way. GPT looks only backwards: when it reads “it”, the word “tired” has not come yet.</p>
  <p class="take">Attention between two texts is cross-attention. Inside one text it is self-attention.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'zip',t:'Far is as near as close',p:'An RNN walks through every word. Attention looks there directly.',deep:`
  <h3>In plain words</h3><p>In the whisper game a message goes from ear to ear and arrives broken. Attention is a phone call to the first person.</p>
  <h3>Two things get better</h3><table><thead><tr><th></th><th>RNN</th><th>Attention</th></tr></thead><tbody><tr><th>Steps to a word that is n places away</th><td>n</td><td>1</td></tr><tr><th>Steps that must wait for each other</th><td>n</td><td>1</td></tr></tbody></table>
  <p>The first line is about memory: a clue is not washed out on the way, and in training the error has a short way back (yesterday's problem). The second line is about speed: all words can be worked out at the same moment. A GPU is made for that.</p>
  <h3>Our two small networks</h3><p>Look at the lists of 30 digits. The network with one vector got 28.6% of the digits right. The one that looks back got 96.4%. Both still have an RNN inside; only the look back is new.</p>
  <h3>What you lose</h3><p>An RNN knows the order, because it walks. Attention sees a bag of words: mix the same notes in another order and you get the same result.</p>
  <pre><code><i># same attend() as on card 4</i>
a, _ = attend(me, words)
b, _ = attend(me, words[::-1])
np.allclose(a, b)  <i># True</i></code></pre>
  <p>So the place must be added on purpose. That is day 15.</p>
  <p class="take">No walk, no waiting. The price comes on the next card.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'threads',t:'Twice the text, fourfold work',p:'Every word looks at every word. That grows with the square.',deep:`
  <h3>In plain words</h3><p>At a party everybody shakes hands with everybody. With twice the guests you do not get twice the handshakes. You get about four times as many.</p>
  <h3>The numbers</h3><table class="r-num"><thead><tr><th>Words</th><th>Looks</th><th>Time</th></tr></thead><tbody><tr><th>500</th><td>250,000</td><td>0.4 ms</td></tr><tr><th>1,000</th><td>1 million</td><td>1.5 ms</td></tr><tr><th>2,000</th><td>4 million</td><td>6.5 ms</td></tr><tr><th>4,000</th><td>16 million</td><td>36 ms</td></tr></tbody></table>
  <p>The time is one head on four processor cores, vectors of 64 numbers. Each step doubles the words. The looks grow 4 times, the time grew 3.6, 4.5 and 5.5 times. (The computer had other work too, so read the times as rough.)</p>
  <h3>For a whole model</h3><p>GPT-2 small has 12 layers with 12 heads: 144 such grids. For its longest text, 1,024 tokens:</p>
  <pre><code>n = 1024
looks = n * n * 144
looks          <i># 150,994,944</i>
looks * 4 / 1e6  <i># about 604</i></code></pre>
  <p>That is 604 MB with 4 bytes for each share. A model that only looks backwards needs about half of the looks.</p>
  <h3>What people do about it</h3><ul><li><b>Never store the grid.</b> Work it out in small blocks: FlashAttention, day 28. It saves memory; the number of looks stays.</li><li><b>Look less.</b> Only at the last few thousand words, or at chosen ones: days 71 and 72.</li><li><b>Send less.</b> In a RAG system, five good passages are cheaper than fifty.</li></ul>
  <p class="take">The strength of attention, everyone sees everyone, is also its bill.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'fuses',t:'A bright word is no reason',p:'The share says where it looked, not what decided the answer.',deep:`
  <h3>The test</h3><p>BERT must fill a gap: “The capital of France is ▢.” We look at the share of each word. Then we hide one word at a time and ask again. If a word matters, the answer must suffer.</p>
  <table class="r-num"><thead><tr><th>Word</th><th>Its share</th><th>“paris” when it is hidden</th></tr></thead><tbody><tr><th>the dot</th><td>43.5%</td><td>45%</td></tr><tr><th>France</th><td>7.4%</td><td>0.1%</td></tr><tr><th>capital</th><td>2.2%</td><td>0.4%</td></tr><tr><th>of</th><td>1.1%</td><td>34%</td></tr><tr><th>is</th><td>1.1%</td><td>42%</td></tr><tr><th>The</th><td>0.8%</td><td>36%</td></tr></tbody></table>
  <p>With all words, “paris” gets 42%. The dot at the end has the largest share, and hiding it changes almost nothing. “capital” has 2.2%, and without it the answer is gone. (Shares of the gap in the last layer, average of 12 heads. Another 41% goes to the end mark.) In the average of all layers it is the same story: the dot 15%, France 11%.</p>
  <h3>Why the two do not agree</h3><ul><li><b>Much of the look is parked.</b> In layers 5 to 10, about half of all shares went to the end mark, in our sentence with the animal. Clark and others saw the same in 2019. It is like looking at the wall while you think. More on day 73.</li><li><b>The vectors are already mixed.</b> After the first layer, the vector at “France” also holds a bit of all the other words.</li><li><b>The size counts too.</b> A large share of a tiny vector adds little.</li></ul>
  <h3>What research says</h3><p>“Attention is not Explanation” (2019) found very different shares that lead to the same answer. “Attention is not not Explanation” replied in the same year: it depends on what you call an explanation, and on how you test it.</p>
  <h3>At work</h3><p>Do not show a map of attention to a customer as the reason for a decision. Take the word out, or swap it, and measure what changes. That is slower, and it is a real test.</p>
  <p class="take">A map of attention is a good question. It is not the answer.</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['What did attention change for translation?',[['It gave the model a larger vector',0,'A larger suitcase helps a little. The trick was to stop packing everything into one.'],['It lets each new word look back at all words',1,'Yes. Nothing has to fit into one vector any more.'],['It removed the need for training',0,'The scores are learned, like all other weights.']]],
  ['The scores of all words go up by 2. What happens to the shares?',[['They all grow',0,'They cannot: together they are always 100%.'],['Nothing',1,'Yes. Softmax only sees the differences between scores.'],['The largest one wins even more',0,'That happens when the differences grow, not when all scores move together.']]],
  ['A word gets 60% of the attention. What do you know?',[['It decided the answer',0,'Not proven. Take the word out and see if the answer changes.'],['The word was read, and mixed in strongly',1,'Yes. That is all the share says, for this head and this layer.'],['The other words were ignored',0,'They still share the other 40%, and other heads look elsewhere.']]]]},

 {kind:'end',t:'Score, share, mix',p:'Every word looks at all words and takes the most from those that help.'}
]});
}
