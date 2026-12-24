// Day 5. Measured on 25 Dec 2026: a Word2Vec model trained that day on 37.5 million words of Simple English Wikipedia (2023-11-01) with gensim 4.4.0, and Google's vectors from about 100 billion words of news (word2vec-google-news-300).
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d05-line{position:absolute;left:50%;bottom:150px;translate:-50% 0;width:min(94vw,460px,50vh);aspect-ratio:100/70}.d05-line svg{width:100%;height:100%;overflow:visible;display:block}.d05-line text{font:700 6px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d05-line .sl{transition:transform .6s var(--spring);transform-box:view-box}
.d05-go{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d05-p{left:4cqw;right:4cqw;top:4cqw;height:45cqw}.d05-p svg{width:100%;height:100%;display:block}.d05-p text{font:600 4.3px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d05-p .pt{transition:transform .7s var(--spring)}
.d05-n{left:6cqw;right:6cqw;padding:1.4cqw 4cqw;text-align:center;font-weight:600;display:grid;place-items:center;line-height:1.3}
.d05-s{left:3cqw;right:3cqw;top:8cqw;height:14cqw;display:flex;justify-content:center;gap:2.2cqw;align-items:center}.d05-s b{height:10.5cqw;padding:0 1.9cqw;display:grid;place-items:center;border-radius:1.8cqw;background:var(--paper);font:700 max(14px,4.5cqw)/1 Figtree,sans-serif;transition:background .3s,color .3s}.d05-s b.nb{background:#ffd257}.d05-s b.me{background:var(--pop);color:#fff}.d05-fr{top:5.5cqw;height:19cqw;border:1.1cqw solid #1b3663;border-radius:3cqw;transition:left .6s var(--out),width .6s var(--out)}
.d05-l{left:4cqw;right:4cqw;top:29cqw;height:32cqw;padding:2.4cqw 3.4cqw;font-weight:600}.d05-l p{color:var(--grey);display:flex;justify-content:space-between}.d05-l div{display:grid;grid-template-columns:1fr 1fr;gap:1.4cqw 2cqw;margin-top:1.6cqw}.d05-l i{font-style:normal;background:#efe8d8;border-radius:1.6cqw;padding:1.2cqw 2.4cqw;white-space:nowrap;font-weight:700}
.d05-q{display:flex;gap:7px}.d05-q .pill{flex:1;padding-inline:4px;font-size:14px;background:#efe8d8;color:var(--ink)}.d05-q .pill[aria-pressed=true]{background:var(--ink);color:#fff}.d05-f{display:grid;grid-template-columns:1fr auto 1fr auto 1fr;gap:6px;align-items:center;font-weight:800;font-size:19px}.d05-f select{width:100%;min-height:46px;border:1px solid #b9b09c;border-radius:12px;padding:0 4px;background:#fff;color:var(--ink);font:600 16px Figtree,system-ui,sans-serif;text-align:center;text-align-last:center}
.d05-r{display:grid;gap:8px;font-weight:600;min-height:112px}.d05-r div{display:grid;grid-template-columns:5em 1fr 2.6em;gap:8px;align-items:center}.d05-r u{height:18px;border-radius:0 4px 4px 0;background:#2a5296;transition:width .5s var(--out)}.d05-r div:first-child{font-weight:800}.d05-r div:first-child u{background:var(--pop)}.d05-r span:last-child{text-align:right;font-variant-numeric:tabular-nums}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
.d05-c{left:4cqw;right:4cqw;top:4cqw;height:44cqw}.d05-c svg{position:absolute;inset:0;width:100%;height:100%}.d05-c b{position:absolute;translate:-50% -50%;padding:1.1cqw 2cqw;border-radius:99px;background:#e4deCF;font:700 max(13px,3.9cqw)/1.15 Figtree,sans-serif;text-align:center;transition:left .9s var(--spring),top .9s var(--spring),background .3s,color .3s;white-space:nowrap}.d05-c b small{font-weight:600;font-size:13px}.d05-c b.d05-me{background:#0b2239;color:#fff}.d05-c b.d05-re{background:#1f7a63;color:#fff}.d05-c path{transition:opacity .4s}
.d05-m circle{transition:transform 1.1s var(--spring)}.d05-m text{font-weight:700}
.d05-b{width:26cqw;top:4cqw;height:40cqw;transition:left 1s var(--spring)}.d05-b svg{width:100%;height:100%;overflow:visible;display:block}.d05-b text{font:700 6px Figtree,sans-serif;fill:#fff;text-anchor:middle}
.d05-w{left:4cqw;right:4cqw;top:4cqw;height:17cqw}.d05-w svg{width:100%;height:100%;display:block}.d05-w .wf{transition:x .7s var(--out),width .7s var(--out)}
.d05-g{left:4cqw;right:4cqw;height:12cqw;display:grid;grid-template-columns:1fr 1.35fr 1.35fr;gap:1.6cqw}.d05-g b{display:grid;place-items:center;border-radius:2cqw;background:var(--paper);font:700 max(14px,4.3cqw)/1 Figtree,sans-serif}.d05-g b:first-child{background:#0b2239;color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35)}.d05-g b.big{background:#ffd257}
.d05-st{bottom:33cqw;width:27cqw;text-align:center;font-weight:700;color:var(--ink)}.d05-st div{border-radius:1.6cqw 1.6cqw 0 0;background:#dbe6f8;font:700 6cqw/1 Figtree,sans-serif;padding-top:2.4cqw}.d05-st span{display:table;margin-inline:auto;padding:0 2cqw;border-radius:99px;background:rgba(8,20,36,.86);font-size:max(15px,5cqw);line-height:1.2;color:#fff;margin-bottom:1cqw}.d05-st.one div{background:#ffd257}
.d05-j{left:4cqw;right:4cqw;top:4cqw;height:46cqw}.d05-j svg{width:100%;height:100%;display:block}.d05-j text{font:700 4.2px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d05-j g.k{transition:transform .9s var(--spring)}.d05-j line{transition:transform .9s var(--spring)}
</style>`);
const pics={},hop=e=>{e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop')};

/* cover: which word may hang in the gap? */
pics.line=p=>{
  const W=[['river',0],['tea',1],['coffee',1],['cocoa',1]],card=(x,w,t,f='#fffdf7')=>`<rect x="${x}" y="18" width="${w}" height="14" rx="1.6" fill="${f}"/><text x="${x+w/2}" y="27.2">${t}</text>`,peg=x=>`<rect x="${x-.8}" y="13.6" width="1.6" height="6" rx=".6" fill="#8c6f3a"/>`;
  p.innerHTML=land('noon',{w:900,h:1100,seed:41,hy:.6,sun:[690,500,48],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.36,hy,s,o),near:(c,w,h)=>`<path fill="${c.m}" d="M0 ${h}V${h*.61}Q${w*.3} ${h*.635} ${w*.6} ${h*.61}T${w} ${h*.625}V${h}Z"/><path fill="${c.n}" d="M0 ${h}V${h*.73}Q${w*.35} ${h*.755} ${w*.6} ${h*.735}T${w} ${h*.745}V${h}Z"/>`})
   +`<div class="d05-line"><svg viewBox="0 0 100 70" aria-hidden="true"><path d="M2 8h3v60H2zM95 8h3v60h-3z" fill="#1b3663"/><path d="M3.5 12Q50 19 96.500 12" fill="none" stroke="#0b2239" stroke-width=".8"/>${card(7,17,'drink')}${card(26,13,'hot')}${card(65,28,'with milk')}${[10,21,28.5,36.5,69,89].map(peg).join('')}<rect x="41" y="18" width="22" height="14" rx="1.6" fill="none" stroke="#0b2239" stroke-width=".7" stroke-dasharray="2 1.5"/><g class="sl"></g></svg></div><button class="pill d05-go">Try another word</button>`;
  const g=$('.sl',p);let n=2;
  const put=(i,drop)=>{const[w,ok]=W[i];g.innerHTML=card(41,22,w,ok?'#ffd257':'#e8431f')+peg(44)+(ok?peg(60):'');if(!ok)$('text',g).style.fill='#fff';g.style.transformOrigin='44px 17px';g.style.transform=!ok&&drop?'rotate(64deg)':'none'};
  const show=async(s,i)=>{put(i,false);go(g,[{transform:'translateY(-22px)',opacity:0},{transform:'none',opacity:1}],{duration:450});await s.w(750);if(!W[i][1])put(i,false),void g.getBoundingClientRect(),g.style.transform='rotate(64deg)';await s.w(1000)};
  const run=runner(async(s,all)=>{if(all&&RM.matches){put(2);return}if(all)for(n=0;n<3;n++){await show(s,n)}else{n=(n+1)%4;await show(s,n)}if(all)n=2});
  put(2);$('.d05-go',p).onclick=()=>run();return()=>run(true)&&0};

/* six neighbours, how often within three words, for each 1,000 uses. The area of a petal is the number */
pics.petals=(st,ctl)=>{
  const K=['milk','drink','sugar','valley','flows','north'],V={tea:[11.1,13,8.3,.9,0,1.9],coffee:[10.8,20.5,19.6,1,0,1],river:[.2,.1,.2,13.8,39.5,16.2]},C={tea:'#1f8a70',coffee:'#b07a12',river:'#2a5296'},A=[-150,180,150,-30,0,30],L=[[17,7],[9,22.5],[17,38],[75,7],[85,22.5],[75,38]];
  st.innerHTML=`<div class="pap d05-p"><svg viewBox="0 0 92 45" aria-hidden="true">${A.map(a=>`<path d="M46 22.5l${Math.cos(a*Math.PI/180)*24} ${Math.sin(a*Math.PI/180)*24}" stroke="#e2dccd" stroke-width=".6"/>`).join('')}${Object.keys(V).map(k=>`<g fill="${C[k]}" fill-opacity=".6" stroke="${C[k]}" stroke-width=".7">${A.map((a,j)=>`<g transform="translate(46 22.5) rotate(${a})"><path class="pt" data-w="${k}" data-r="${(Math.sqrt(V[k][j]/39.5)).toFixed(3)}" d="M0 0C7 -8 21 -8 28 0C21 8 7 8 0 0z"/></g>`).join('')}</g>`).join('')}<circle cx="46" cy="22.5" r="1.8" fill="#0b2239"/>${K.map((k,j)=>`<text x="${L[j][0]}" y="${L[j][1]+1.4}">${k}</text>`).join('')}</svg></div><div class="pap d05-n" style="top:51.5cqw;height:9.5cqw"></div>`;const P=$$('.pt',st),n=$('.d05-n',st),S=[['tea'],['tea','coffee'],['river']],T=['“tea” often stands near drink and milk.','“coffee” has almost the same petals.','“river” keeps other company.'];
  return states(ctl,['tea','+ coffee','river'],i=>{P.forEach(e=>e.style.transform=S[i].includes(e.dataset.w)?`scale(${e.dataset.r})`:'scale(0)');n.textContent=T[i]},2300)};

pics.slide=(st,ctl)=>{
  const W=['she','drinks','hot','tea','with','milk'];
  st.innerHTML=`<div class="d05-s">${W.map(w=>`<b>${w}</b>`).join('')}</div><div class="d05-fr"></div><div class="pap d05-l"><p><span>Pairs from this place</span><span class="tt"></span></p><div></div></div>`;const b=$$('.d05-s b',st),f=$('.d05-fr',st),o=$('.d05-l div',st),t=$('.tt',st);let k=0;
  const at=i=>range(6).filter(j=>j!==i&&Math.abs(j-i)<3),draw=()=>{const N=at(k),lo=Math.min(k,...N),hi=Math.max(k,...N),s=st.getBoundingClientRect(),u=x=>s.width?(x-s.left)/s.width*100:0,l=u(b[lo].getBoundingClientRect().left),r=u(b[hi].getBoundingClientRect().right);f.style.left=l-1.7+'cqw';f.style.width=r-l+3.4+'cqw';b.forEach((e,j)=>{e.classList.toggle('me',j===k);e.classList.toggle('nb',N.includes(j))});
    o.innerHTML=N.map(j=>`<i>${W[k]} → ${W[j]}</i>`).join('');$$('i',o).forEach((e,j)=>go(e,[{transform:'translateY(-6cqw)',opacity:0},{transform:'none',opacity:1}],{duration:400,delay:j*90,fill:'backwards'}));t.textContent=range(k+1).reduce((a,i)=>a+at(i).length,0)+' of 18'};
  const run=runner(async s=>{if(RM.matches){k=2;draw();return}for(k=0;k<6;k++){draw();if(k===5)break;await s.w(1350)}});
  btns(ctl,['Next word','Start again'],i=>{run.stop();k=i?0:(k+1)%6;draw()},false);requestAnimationFrame(draw);return run};

/* 59 words with Google's vectors. They are turned so that 59 numbers for each word keep all angles; stored as whole numbers, the cosines differ by less than 0.01 */
const LAB={W: ["king", "queen", "man", "woman", "prince", "princess", "boy", "girl", "uncle", "aunt", "father", "mother", "Paris", "France", "Berlin", "Germany", "Rome", "Italy", "Madrid", "Spain", "Tokyo", "Japan", "London", "England", "walk", "walked", "swim", "swam", "run", "ran", "dog", "puppy", "cat", "kitten", "horse", "big", "bigger", "small", "smaller", "good", "better", "bad", "worse", "coffee", "tea", "cup", "pizza", "sushi", "doctor", "nurse", "teacher", "school", "hospital", "river", "mountain", "sun", "moon", "piano", "guitar"], b: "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"};
const VEC=(()=>{const r=atob(LAB.b),n=LAB.W.length;return LAB.W.map((w,i)=>{const v=range(n).map(j=>{const c=r.charCodeAt(i*n+j);return c>127?c-256:c}),l=Math.hypot(...v);return v.map(x=>x/l)})})();
pics.sum=el=>{
  const P=[['Royal',['king','man','woman']],['City',['Paris','France','Italy']],['Verb',['walked','walk','swim']],['Pet',['puppy','dog','cat']]],opt=[...LAB.W].sort((a,b)=>a.localeCompare(b)).map(w=>`<option>${w}</option>`).join('');
  el.innerHTML=`<div class="d05-q" role="group" aria-label="Examples"></div><div class="d05-f">${['First word','Minus','Plus'].map((l,i)=>`${i?`<span>${i===1?'−':'+'}</span>`:''}<select id="d05-s${i}" aria-label="${l}">${opt}</select>`).join('')}</div><div class="d05-r" role="status"></div><div class="d05-q"><button class="pill">Leave out the three words</button></div>`;
  const[q,z]=$$('.d05-q',el),S=$$('select',el),r=$('.d05-r',el),x=$('.pill',z);let cut=true;
  const draw=()=>{const I=S.map(s=>LAB.W.indexOf(s.value)),v=VEC[0].map((_,j)=>VEC[I[0]][j]-VEC[I[1]][j]+VEC[I[2]][j]),l=Math.hypot(...v)||1,a=LAB.W.map((w,i)=>[w,VEC[i].reduce((t,y,j)=>t+y*v[j],0)/l,i]).filter(e=>!cut||!I.includes(e[2])).sort((a,b)=>b[1]-a[1]).slice(0,4);
    r.innerHTML=a.map(e=>`<div><span>${e[0]}</span><u style="width:${Math.max(0,e[1])*100}%"></u><span>${e[1].toFixed(2)}</span></div>`).join('');x.setAttribute('aria-pressed',cut)};
  const ui=btns(q,P.map(e=>e[0]),i=>{S.forEach((s,j)=>s.value=P[i][1][j]);draw()});S.forEach(s=>s.onchange=()=>{ui.show(-1);draw()});x.onclick=()=>{cut=!cut;draw()};ui.b[0].click();return null};

/* the model's own chance that a word is a real neighbour of "tea": 0.50 for all at the start, then after the training */
pics.pull=(st,ctl)=>{
  const W=[['drink',.94,-1.571],['bridge',.1,-.35],['planet',.02,.52],['engine',.08,1.571],['guitar',.04,2.62],['football',.02,3.49]],T=['At the start the model knows nothing: 0.50 for all.','“drink” stood near “tea”: pull. Five random words: push.','After training: “drink” 0.94, the others 0.10 or less.'];
  st.innerHTML=`<div class="pap d05-c"><svg viewBox="0 0 92 44" aria-hidden="true"></svg><b class="d05-me" style="left:46cqw;top:22cqw">tea</b>${W.map((w,i)=>`<b${i?'':' class="d05-re"'}></b>`).join('')}</div><div class="pap d05-n" style="top:50cqw;height:11.5cqw"></div>`;const b=$$('.d05-c b:not(.d05-me)',st),g=$('svg',st),n=$('.d05-n',st);
  const pos=(w,p,i)=>i?[46+Math.cos(w[2])*(20+(1-p)*11),22+Math.sin(w[2])*(8+(1-p)*9.5)]:[46+Math.cos(w[2])*(22+(1-p)*24),22+Math.sin(w[2])*(7.8+(1-p)*13)];
  return states(ctl,['Start','One lesson','Trained'],i=>{b.forEach((e,j)=>{const p=i>1?W[j][1]:.5,[x,y]=pos(W[j],p,j);e.style.left=x+'cqw';e.style.top=y+'cqw';e.innerHTML=`${W[j][0]} <small>${p.toFixed(2)}</small>`});
    g.innerHTML=i!==1?'':W.map((w,j)=>{if(!j)return'<path d="M46 11.500v5M44.300 14.600l1.700 2.400l1.700-2.400" stroke="#1f7a63" stroke-width="1.200" fill="none"/>';const c=Math.cos(w[2]),s=Math.sin(w[2]);return`<path transform="translate(${46+c*7} ${22+s*5}) rotate(${w[2]*57.3})" d="M0 0h4M2.300-1.700L4 0L2.300 1.700" stroke="#e8431f" stroke-width="1.200" fill="none"/>`}).join('');n.textContent=T[i]},2600)};

/* the same 12 words at four moments of one training, laid flat with the axes of the end */
pics.order=(st,ctl)=>{
  const Z=[[[-.08,-.12],[0,.09],[.23,-.01],[.08,-.07],[.05,.06],[.04,-.08],[.09,.03],[.16,.06],[.12,0],[.09,.05],[-.02,.06],[.15,.14]],[[.01,.04],[0,.05],[.01,.13],[.14,.08],[.06,.14],[.07,.18],[.04,-.36],[-.01,-.27],[-.02,-.3],[-.01,-.03],[-.08,-.14],[-.11,-.08]],[[0,.32],[0,.39],[.11,.37],[.29,.28],[.3,.25],[.39,.13],[.26,-.55],[.26,-.45],[.35,-.5],[-.48,-.18],[-.46,-.24],[-.53,-.18]],[[-.11,.37],[-.08,.52],[.03,.44],[.36,.32],[.36,.37],[.46,.13],[.32,-.61],[.28,-.55],[.4,-.51],[-.66,-.12],[-.64,-.2],[-.71,-.16]]],C=['#d63c1a','#2a5296','#7a4fb0','#1f8a70'],T=['Before the first lesson: random places.','After 1 million words the kings stand apart.','After 10 million words there are four groups.','After 113 million words each group is tight.'];
  st.innerHTML=`<div class="pap d05-p d05-m"><svg viewBox="0 0 92 45" aria-hidden="true">${range(12).map(i=>`<circle r="1.9" fill="${C[Math.floor(i/3)]}" fill-opacity=".85"/>`).join('')}<text x="38" y="8.500" style="text-anchor:end;fill:#b8300f">tea, coffee, milk</text><text x="89" y="28" style="text-anchor:end;fill:#2a5296">river, lake, sea</text><text x="54" y="41" style="text-anchor:end;fill:#7a4fb0">king, queen, prince</text><text x="3" y="17" style="text-anchor:start;fill:#17734d">Monday, Friday,</text><text x="3" y="22" style="text-anchor:start;fill:#17734d">Sunday</text></svg></div><div class="pap d05-n" style="top:51.5cqw;height:9.5cqw"></div>`;const c=$$('circle',st),n=$('.d05-n',st);
  return states(ctl,['Start','1 million','10 million','All'],i=>{c.forEach((e,j)=>e.style.transform=`translate(${46+Z[i][j][0]*44}px,${22.5-Z[i][j][1]*27}px)`);n.textContent=T[i]},2200)};

pics.balloons=(st,ctl)=>{
  const B=(c,id)=>`<svg viewBox="0 0 26 40" aria-hidden="true"><path d="M13 1C5 1 0 7 0 13.500C0 21 8 25 10 29h6c2-4 10-8 10-15.500C26 7 21 1 13 1z" fill="${c}"/><path d="M13 1c5 0 7 6 7 12.500S17 25 16 29h0c2-4 10-8 10-15.500C26 7 21 1 13 1z" fill="#0b2239" opacity=".16"/><path d="M10.500 29l.8 5M15.500 29l-.8 5" stroke="#0b2239" stroke-width=".6"/><rect x="9.600" y="34" width="6.800" height="5" rx="1" fill="#8c6f3a"/><text x="13" y="16">${id}</text></svg>`,D=[['great',.73],['bad',.72],['banana',.08]];
  st.innerHTML=`<div class="d05-b" style="left:7cqw">${B('#2a5296','good')}</div><div class="d05-b o">${B('#d63c1a','')}</div><div class="pap d05-n" style="top:47.5cqw;height:13.5cqw"></div>`;const o=$('.o',st),t=$('.o text',st),n=$('.d05-n',st),T=['Likeness 0.73. Fine, they mean nearly the same.','Likeness 0.72. An opposite, and just as close!','Likeness 0.08. A real stranger is far away.'];
  return states(ctl,D.map(d=>d[0]),i=>{o.style.left=33+(.73-D[i][1])*52+'cqw';t.textContent=D[i][0];t.style.fontSize=i>1?'5.6px':'';n.textContent=T[i]},2300)};

/* nearest words of two models that differ in the window: picked from the first seven of each */
pics.wide=(st,ctl)=>{
  const R=[['chess',['darts','tennis'],['Karpov','Carlsen']],['cricket',['rugby','football'],['cricketer','captained']],['volcano',['caldera','plateau'],['erupts','eruption']]];
  st.innerHTML=`<div class="pap d05-w"><svg viewBox="0 0 92 17" aria-hidden="true">${range(21).map(i=>`<rect x="${2.6+i*4.15}" y="5.5" width="3.500" height="6" rx=".8" fill="${i===10?'#e8431f':'#d9d3c4'}"/>`).join('')}<rect class="wf" y="2.8" height="11.400" rx="2" fill="none" stroke="#1b3663" stroke-width="1.300"/></svg></div>${R.map((r,i)=>`<div class="d05-g" style="top:${23+i*13}cqw"><b>${r[0]}</b><b></b><b></b></div>`).join('')}`;const f=$('.wf',st),g=$$('.d05-g',st);
  return states(ctl,['1 word each side','10 words each side'],i=>{const k=i?10:1,x=2.6+(10-k)*4.15-1;f.style.x=x+'px';f.style.width=(2*k+1)*4.15+1.300+'px';g.forEach((e,j)=>$$('b',e).slice(1).forEach((b,m)=>{b.textContent=R[j][1+i][m];b.classList.toggle('big',!!i);hop(b)}))},2700)};

pics.podium=(st,ctl)=>{
  const V=[[['king',.8],['queen',.71],['monarch',.62]],[['queen',.71],['monarch',.62],['princess',.59]]],X=[36.5,8,65],H=[19,14,10.5],T=['All words may answer: 16 of 100 test questions right.','The three question words are barred: 48 of 100 right.'];
  st.innerHTML=X.map((x,i)=>`<div class="d05-st${i?'':' one'}" style="left:${x}cqw"><span></span><div style="height:${H[i]}cqw"></div></div>`).join('')+'<div class="pap d05-n" style="top:3.5cqw;height:9cqw;font-weight:700">king − man + woman = ?</div><div class="pap d05-n" style="top:48.5cqw;height:12.5cqw"></div>';const s=$$('.d05-st',st),n=$$('.d05-n',st)[1];
  return states(ctl,['All words','Without the three'],i=>{s.forEach((e,j)=>{$('span',e).textContent=V[i][j][0];$('div',e).textContent=V[i][j][1].toFixed(2);hop($('span',e))});n.textContent=T[i]},2700)};

/* place of each job on the line from "he" to "she" in Google's vectors */
pics.jobs=(st,ctl)=>{
  const J=[['captain',-.17],['architect',-.17],['engineer',-.12],['doctor',0],['teacher',.14],['librarian',.27],['nurse',.28]],T=['A job says nothing about he or she.','But the news did, and the vectors kept it.'];
  st.innerHTML=`<div class="pap d05-j"><svg viewBox="0 0 92 46" aria-hidden="true"><path d="M46 3v40" stroke="#8d97a3" stroke-width=".6" stroke-dasharray="1.6 1.4"/><text x="6" y="7" style="fill:#5b6577">he</text><text x="85" y="7" style="fill:#5b6577">she</text>${J.map((j,i)=>{const y=6.500+i*5.900,w=j[0].length*2.35+5;return`<line x1="0" x2="1" y1="0" y2="0" data-y="${y}" stroke="#e8431f" stroke-width="1"/><g class="k"><rect x="${-w/2}" y="${y-2.600}" width="${w}" height="5.200" rx="2.600" fill="#dbe6f8"/><text y="${y+1.500}">${j[0]}</text></g>`}).join('')}</svg></div><div class="pap d05-n" style="top:52cqw;height:9.500cqw"></div>`;const k=$$('.k',st),l=$$('line',st),n=$('.d05-n',st);
  return states(ctl,['What we want','What it learned'],i=>{k.forEach((e,j)=>{const x=i?J[j][1]*108:0;e.style.transform=`translateX(${46+x}px)`;l[j].style.transform=`translate(46px,${l[j].dataset.y}px) scaleX(${x||.001})`});n.textContent=T[i]},2600)};

pics.right=el=>rankChart(el,{title:'The rule does much of the work',name:'Rule',unit:'%',hot:'All words allowed',rows:[['Question words barred',48.2],['All words allowed',15.6]],source:'Right answers to 12,982 word sums, our own model.'});

DAY(5,{pics,src:['Trained on 25 Dec 2026 with gensim 4.4.0 on 37.5 million words of Simple English Wikipedia (2023-11-01): skip-gram, 100 numbers, window 5, 5 random words, 3 rounds. For the two window sizes: 4 rounds with window 1, 1 round with window 10','Likeness, word sums and jobs measured the same day with word2vec-google-news-300, from about 100 billion words of news, https://huggingface.co/fse/word2vec-google-news-300','Word2Vec: Mikolov and others 2013, https://arxiv.org/abs/1301.3781 and https://arxiv.org/abs/1310.4546','What it calculates: Levy and Goldberg 2014, https://papers.nips.cc/paper/5477-neural-word-embedding-as-implicit-matrix-factorization','Small and large windows: Levy and Goldberg 2014, Dependency-Based Word Embeddings, https://aclanthology.org/P14-2050/','Habits in the vectors: Bolukbasi and others 2016, https://arxiv.org/abs/1607.06520'],cards:[
 {kind:'cover',pic:'line',t:'Neighbours teach the meaning',p:'Words that fit the same gap get similar numbers.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'petals',t:'Alike words share neighbours',p:'Count who stands near a word. Tea and coffee look the same.',deep:`
  <h3>In plain words</h3><p>You do not know a person, but you see their friends: three doctors and a nurse. You can guess where they work. A computer can guess a word in the same way.</p>
  <h3>What we counted</h3><p>In the Simple English Wikipedia we looked at three words on each side of “tea”, “coffee” and “river”. The table shows how often a neighbour came up for every 1,000 uses. In the picture, a larger petal means a larger number.</p>
  <table class="r-num"><thead><tr><th>Neighbour</th><th>tea</th><th>coffee</th><th>river</th></tr></thead><tbody><tr><th>drink</th><td>13.0</td><td>20.5</td><td>0.1</td></tr><tr><th>milk</th><td>11.1</td><td>10.8</td><td>0.2</td></tr><tr><th>sugar</th><td>8.3</td><td>19.6</td><td>0.2</td></tr><tr><th>flows</th><td>0.0</td><td>0.0</td><td>39.5</td></tr><tr><th>north</th><td>1.9</td><td>1.0</td><td>16.2</td></tr><tr><th>valley</th><td>0.9</td><td>1.0</td><td>13.8</td></tr></tbody></table>
  <h3>An old idea</h3><p>In 1957 the linguist J. R. Firth wrote: “You shall know a word by the company it keeps.” It is called the distributional hypothesis.</p>
  <h3>Why not just keep the counts?</h3><p>You could. But with 50,000 words, each word needs 50,000 counts, nearly all of them zero. Word2Vec (2013) packs the same knowledge into a short list of 100 to 300 numbers.</p>
  <p class="take">Nobody tells the machine what tea is. It only sees where the word stands.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'slide',t:'A window makes the lessons',p:'It slides over the text. Each neighbour gives one small exercise.',deep:`
  <h3>In plain words</h3><p>You look at a long street through a small window of a train. At each moment you see one house in the middle and the houses beside it. The train rolls on, and you have a new middle.</p>
  <h3>The exercise</h3><p>Take the word in the middle and guess which words stand near it. The text itself holds the answers, so no person has to label anything. This is called self-supervised learning. GPT learns in the same spirit.</p>
  <pre><code>def pairs(words, size=2):
  for i, w in enumerate(words):
    a = max(0, i - size)
    for j in range(a, i + size + 1):
      if j != i and j &lt; len(words):
        yield w, words[j]

s = "she drinks hot tea with milk"
len(list(pairs(s.split())))  <i># 18</i></code></pre>
  <h3>Two versions</h3><table><thead><tr><th>Name</th><th>Given</th><th>Guess</th></tr></thead><tbody><tr><th>Skip-gram</th><td>the middle word</td><td>its neighbours</td></tr><tr><th>CBOW</th><td>all neighbours</td><td>the middle word</td></tr></tbody></table>
  <p>CBOW is quicker. Skip-gram is usually better for rare words. The picture shows skip-gram.</p>
  <h3>Two practical tricks</h3><ul><li>Very common words such as “the” are often skipped. They stand next to everything and teach little. (You know this from day 4.)</li><li>The real window changes its size at random, so close neighbours are used more often than far ones.</li></ul>`},

 {lv:'Starter',tone:'ask',lab:'sum',t:'Calculate with words',p:'Choose three words. The nearest vector is the answer.',deep:`
  <h3>What you see</h3><p>Each word is a list of numbers. The page takes the first list, subtracts the second and adds the third. Then it looks which word points in the most similar direction. The bars show that likeness; 1.00 is the same direction. (Tomorrow is about this measure.)</p>
  <h3>Why does it work at all?</h3><p>“king” and “queen” share most of their neighbours. What differs is much the same as between “man” and “woman”. So the step from one to the other points in nearly the same direction, again and again.</p>
  <h3>Honest limits</h3><ul><li>Only 59 words are on this page, so the answer is easier to find. The real list has 3 million words and phrases.</li><li>Switch off “Leave out the three words”. Now “king” itself wins, not “queen”. Card 9 looks at this.</li></ul>
  <h3>With the full list</h3><pre><code>import gensim.downloader as api
<i># a download of about 1.7 GB</i>
wv = api.load(
  "word2vec-google-news-300")

wv.most_similar(
  positive=["Paris", "Italy"],
  negative=["France"], topn=2)
<i># Milan 0.72, Rome 0.70</i></code></pre>
  <p>With all words, “Milan” comes before “Rome”. Close, but not the capital.</p>
  <p class="take">The sums are a nice sign of order in the space. They are not a reliable way to look up facts.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'pull',t:'Pull one, push five',p:'A real neighbour comes closer. Random words move away.',deep:`
  <h3>In plain words</h3><p>At a party you move towards the people you talk with, and a little away from strangers. After many evenings, friends stand in groups.</p>
  <h3>Why the pushing?</h3><p>With only pulling, all words would end on one spot. Every exercise would be solved, and nothing learned. So for each real pair, the machine draws a few random words that are not neighbours. This is negative sampling.</p>
  <h3>Why not compare with all words?</h3><p>That would be 53,531 scores for each pair in our small model. Now it is six: one real neighbour and five random words. That makes the training cheap enough for one ordinary computer.</p>
  <h3>One step in code</h3><pre><code>import numpy as np

def step(v, u, y, lr=0.025):
  <i># y = 1: real, y = 0: random</i>
  p = 1 / (1 + np.exp(-(v @ u)))
  g = lr * (y - p)
  return v + g*u, u + g*v</code></pre>
  <p>If the guess p is already right, the step is tiny. If it is wrong, the step is large. How such steps work in general is the topic of day 7.</p>
  <h3>Two tables</h3><p>Each word has two vectors: v for when it stands in the middle, u for when it is a neighbour. At the end you keep v and usually throw u away. In our model that is 2 × 53,531 × 100 numbers, or 10.7 million.</p>
  <h3>The numbers in the picture</h3><p>They come from our own model: its guess that the word is a real neighbour of “tea”. All u start at zero, so each guess starts at exactly 0.50.</p>
  <p class="take">“Pull what belongs together, push the rest” also trains the embedding models of today (day 55).</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'order',t:'Order grows out of chaos',p:'Twelve words, one training. Nobody told it about the groups.',deep:`
  <h3>What you see</h3><p>We trained one model and stopped four times to take a picture. Each dot is a word. The 100 numbers are laid flat with the directions that matter most at the end; the flat map keeps 52% of the spread.</p>
  <h3>The nearest words to “tea”</h3><table><thead><tr><th>Words read</th><th>Nearest</th></tr></thead><tbody><tr><th>0</th><td>pitch, salamander</td></tr><tr><th>1 million</th><td>palestine, dam, processor</td></tr><tr><th>10 million</th><td>soup, paints, cotton</td></tr><tr><th>37.5 million</th><td>coffee, pancakes, cakes</td></tr><tr><th>113 million</th><td>coffee, teas, oats</td></tr></tbody></table>
  <p>(The text has 37.5 million words. The last row is after reading it three times.)</p>
  <h3>A trap at 1 million words</h3><p>There, nearly everything is alike: “tea” and “dam” have a likeness of 0.99. It has seen each word only a few times, and all its vectors still point the same way. A high likeness alone proves nothing.</p>
  <h3>Do it yourself</h3><pre><code>from gensim.models import Word2Vec

m = Word2Vec(
  corpus_file="simple.txt",
  vector_size=100, window=5,
  min_count=20, sg=1,
  negative=5, epochs=3, workers=4)

m.wv.most_similar("tea", topn=1)
<i># coffee, 0.79</i></code></pre>
  <p>The file has one sentence on each line. Your numbers will differ a little, because each run starts at random. The training took about three minutes on four processor cores, without a GPU.</p>
  <h3>Where you would use this</h3><p>Any list of things in an order can be a “sentence”: songs in a playlist, products in a basket, pages in a visit. Then the neighbours are things that people use together.</p>
  <p class="take">For special texts of your own, a small model like this is quick to train and easy to test.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'balloons',t:'Opposites fly side by side',p:'“good” and “bad” fit the same gaps, so they end up close.',deep:`
  <h3>In plain words</h3><p>“The food was ▢.” Good fits. Bad fits too. Banana does not. The machine only sees which words fit, not that two of them say the opposite.</p>
  <h3>Measured in Google's vectors</h3><table class="r-num"><thead><tr><th>Pair</th><th>Likeness</th></tr></thead><tbody><tr><th>increase, decrease</th><td>0.84</td></tr><tr><th>buy, sell</th><td>0.83</td></tr><tr><th>buy, purchase</th><td>0.76</td></tr><tr><th>good, great</th><td>0.73</td></tr><tr><th>good, bad</th><td>0.72</td></tr><tr><th>increase, rise</th><td>0.64</td></tr><tr><th>good, banana</th><td>0.08</td></tr></tbody></table>
  <p>“buy” is closer to “sell” than to “purchase”.</p>
  <h3>So what does “alike” mean here?</h3><p>It means: used in the same places. That covers words with the same meaning, but also opposites, the days of the week, and the names of rival firms.</p>
  <h3>Where it bites</h3><ul><li>“Sales increased” and “sales decreased” look alike to a system that averages word vectors. Newer embedding models do better, but opposites and the word “not” are still worth a test.</li><li>Do not use nearest words as a list of synonyms without a look. A search for “buy” would also bring “sell”.</li></ul>
  <p class="take">Close vectors say “same topic, same role”. They do not say “same opinion”.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'wide',t:'The window sets the taste',p:'A small one finds things of the same kind. A large one, the topic.',deep:`
  <h3>The test</h3><p>We trained two models on the same text. One looked at a single word on each side, the other at ten. (The large window makes far more pairs, so it read the text once and the small one four times.)</p>
  <table><thead><tr><th>Word</th><th>1 each side</th><th>10 each side</th></tr></thead><tbody><tr><th>chess</th><td>snooker, darts, tennis, billiards</td><td>grandmaster, backgammon, Korchnoi, billiards, Karpov</td></tr><tr><th>cricket</th><td>rugby, netball, football</td><td>odi, internationals, cricketer</td></tr><tr><th>volcano</th><td>stratovolcano, caldera, eruption</td><td>erupts, eruption, volcanic</td></tr></tbody></table>
  <p>Karpov and Carlsen are chess champions. ODI is a form of cricket match. The two models share some words, but the taste is different. In the picture you see two words from the first seven of each list.</p>
  <h3>Why?</h3><p>The word right beside you shows your role: “plays ▢” fits any game. Ten words away you meet the rest of the story: players, titles, places.</p>
  <h3>Which one do you want?</h3><ul><li><b>Small, 1 to 2:</b> other words that could stand here. Good for finding more names of the same kind.</li><li><b>Large, 5 to 10:</b> words from the same subject. Good for sorting texts by topic.</li></ul>
  <h3>The same question today</h3><p>An embedding model for search also has a taste: is a question “like” another question, or “like” its answer? Its training pairs decide that (day 23).</p>
  <p class="take">“Similar” has no single meaning. Whoever chooses the training pairs chooses the meaning.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'podium',t:'The famous sum needs help',p:'King minus man plus woman is, first of all, still king.',deep:`
  <h3>What the demos do not say</h3><p>“king − man + woman = queen” is the best known example of Word2Vec. But the nearest word to the result is “king” (0.80), then “queen” (0.71). The usual programs quietly remove the three words of the question. Only then does “queen” win.</p>
  <h3>How much does the rule help?</h3><div data-live="right"></div>
  <p>We asked our own small model 12,982 questions of this kind. With all words allowed, 80% of its answers were simply one of the three question words.</p>
  <h3>Why?</h3><p>The step from “man” to “woman” is short, compared with the distance between other words. After the sum you still stand next to “king”.</p>
  <h3>Is it worthless then?</h3><p>No. Among tens of thousands of words, the right one came first in 48% of the questions once the three were out. By pure chance that would be about 0%. The directions are real, but weak. Nationalities (81%) and family words (76%) worked best, currencies (8%) hardly at all.</p>
  <h3>What the training really calculates</h3><p>Levy and Goldberg showed in 2014: skip-gram with negative sampling does, in effect, squeeze a large table. Each cell of it says how much more often two words meet than chance would give (called PMI), minus a constant. So it is close to clever counting.</p>
  <p class="take">When a demo looks like magic, ask which answers were not allowed.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'jobs',t:'It learns our habits too',p:'The news wrote “she” near nurses. The vectors remember it.',deep:`
  <h3>How it was measured</h3><p>Take the vector of “she” minus the vector of “he”. That gives a direction. Now look how far each job leans along it, in Google's vectors from news texts.</p>
  <table class="r-num"><thead><tr><th>Job</th><th>Lean to “she”</th></tr></thead><tbody><tr><th>nurse</th><td>+0.28</td></tr><tr><th>librarian</th><td>+0.27</td></tr><tr><th>teacher</th><td>+0.14</td></tr><tr><th>doctor</th><td>0.00</td></tr><tr><th>engineer</th><td>−0.12</td></tr><tr><th>architect</th><td>−0.17</td></tr><tr><th>captain</th><td>−0.17</td></tr></tbody></table>
  <p>Nothing in the work of a nurse is female. The model saw which words stood together in the news, and that is all it knows.</p>
  <h3>Why it matters</h3><p>Think of a program that sorts applications by likeness to the job title. It could prefer one group, though nobody wrote such a rule. Bolukbasi and others described this for the same vectors in 2016 and proposed ways to reduce it.</p>
  <h3>What you can do</h3><ul><li>Measure it, as above, before you use vectors to judge people.</li><li>Swap the name or the pronoun in a text. If the result changes, you have found a problem.</li><li>Do not trust that removing one direction removes the habit. Other words can still carry it.</li></ul>
  <h3>One more limit</h3><p>Each word has one single vector. “bank” at the river and “bank” with money share it, and so do both meanings of “apple”. Reading the context repairs that: you saw it on day 1, and attention explains it on day 12.</p>
  <p class="take">The vectors are a mirror of the text. If you do not like the picture, look at the text.</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['How does Word2Vec know that tea and coffee are alike?',[['It reads a dictionary',0,'There is none. It sees only running text.'],['They stand near the same words',1,'Yes. Drink, milk and sugar are near both.'],['They stand next to each other',0,'Not needed. Two words can be alike and never meet.']]],
  ['“good” and “bad” get a likeness of 0.72. What does that tell you?',[['The training failed',0,'It worked. Both words fit in the same places.'],['They are used in the same places',1,'Yes. Used alike is not the same as meaning the same.'],['They mean the same',0,'They are opposites. The vectors do not show that well.']]],
  ['Why does each lesson also use random words?',[['Pushing them away keeps words apart',1,'Yes. With only pulling, all words would fall on one spot.'],['To make the text longer',0,'The text stays the same. They are wrong answers, on purpose.'],['To learn rare words faster',0,'Their job is to be wrong answers that get pushed away.']]]]},

 {kind:'end',t:'A word is its company',p:'Pull the neighbours, push the rest. Meaning falls into place.'}
]});
}
