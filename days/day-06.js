// Day 6. Measured on 25 Dec 2026: GloVe word vectors (glove-wiki-gigaword-100), all-MiniLM-L6-v2, bge-small-en-v1.5, e5-small-v2, GPT-2 small, and NumPy 2.5.3 on four processor cores.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d06-k{position:absolute;left:50%;bottom:138px;translate:-50% 0;width:min(94vw,440px,49vh);aspect-ratio:100/82}.d06-k svg{width:100%;height:100%;overflow:visible;display:block}.d06-k text{font:700 5.6px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}
.d06-go{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d06-p{left:4cqw;right:4cqw;top:4cqw}.d06-p svg{width:100%;height:100%;display:block}.d06-p text,.d06-o text{font:600 4.3px Figtree,sans-serif;fill:#0b2239}
.d06-n{left:4cqw;right:4cqw;padding:1.2cqw 4cqw;text-align:center;font-weight:600;display:grid;place-items:center;align-content:center;line-height:1.2}.d06-n b{display:block;font:700 5.2cqw/1.2 Figtree,sans-serif}
.d06-tn{transition:transform 1.1s var(--spring)}
.d06-u rect{transform-box:fill-box;transition:transform .5s var(--spring)}
.d06-q{display:flex;gap:7px}.d06-q .pill{flex:1;padding-inline:4px;font-size:14px;background:#efe8d8;color:var(--ink)}.d06-q .pill[aria-pressed=true]{background:var(--ink);color:#fff}
.d06-g svg{display:block;width:100%;height:158px}.d06-g text{font:700 11px Figtree,sans-serif}
.d06-s{display:grid;grid-template-columns:4.2em 1fr 3em;gap:10px;align-items:center;font-weight:600;font-size:16px;min-height:36px}.d06-s input{width:100%;height:36px;accent-color:#e8431f;margin:0}.d06-s span:last-child{text-align:right;font-variant-numeric:tabular-nums}
.d06-t{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center}.d06-t div{background:#f4eddc;border-radius:12px;padding:6px 4px;font-size:14px;font-weight:600;line-height:1.25}.d06-t b{display:block;font:700 25px/1.15 Figtree,sans-serif;font-variant-numeric:tabular-nums}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
.d06-sh{transition:transform .8s var(--out);transform-box:fill-box;transform-origin:0 50%}.d06-f{transition:opacity .5s}
.d06-r{right:7cqw;top:8cqw;width:35cqw;display:grid;gap:2cqw}.d06-r div{background:#efe8d8;border-radius:2cqw;padding:1.4cqw 2.4cqw;font-weight:600;line-height:1.2}.d06-r b{display:block;font:700 max(14px,4.5cqw)/1.2 Figtree,sans-serif}.d06-r div:first-child{background:#ffd257}
.d06-d{transition:transform .8s var(--spring),opacity .4s}
.d06-o{left:0;top:3cqw;width:100cqw;height:45cqw}.d06-o svg{width:100%;height:100%;display:block;overflow:visible}.d06-o text{text-anchor:middle;font-weight:700}
.d06-c{fill:#d9d3c4;transition:fill .25s}.d06-c.d06-y{fill:#2a5296}.d06-c.d06-z{fill:#e8431f}
.d06-b circle{transition:transform .8s var(--spring);transform-box:fill-box;transform-origin:center}
</style>`);
const pics={},hop=e=>{e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop')},R=Math.PI/180,f2=v=>v.toFixed(2).replace('-','−');
/* an arrow from x,y: length l, angle a in degrees, turned against the clock */
const arrow=(l,c,w=1.4)=>`<path d="M0 0H${l-2.4}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${l} 0l-${w*3} -${w*1.7}v${w*3.4}z" fill="${c}"/>`;

/* cover: two kites on strings from one hand. The angles are those of the real vectors */
pics.kites=p=>{
  const W=[['dog',28.4,.88],['kitten',56.1,.56],['banana',74.1,.27]],kite=(w,c)=>`<path d="M0 -13L11.500 0L0 17L-11.500 0z" fill="${c}" stroke="#0b2239" stroke-width=".7"/><path d="M0 -13V17M-11.500 0H11.500" stroke="#0b2239" stroke-width=".4" opacity=".35"/><rect x="-10.500" y="-4" width="21" height="8" rx="2" fill="#fffdf7"/><text y="2">${w}</text>`;
  p.innerHTML=land('noon',{w:900,h:1100,seed:47,hy:.68,sun:[450,470,46],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.3,hy,s,o),near:(c,w,h)=>`<path fill="${c.m}" d="M0 ${h}V${h*.7}Q${w*.3} ${h*.675} ${w*.6} ${h*.7}T${w} ${h*.685}V${h}Z"/><path fill="${c.n}" d="M0 ${h}V${h*.8}Q${w*.35} ${h*.775} ${w*.6} ${h*.795}T${w} ${h*.785}V${h}Z"/>`})
   +`<div class="d06-k"><svg viewBox="0 0 100 82" aria-hidden="true"><path class="s" fill="none" stroke="#0b2239" stroke-width=".6"/><path class="a" fill="#ffd257" fill-opacity=".85"/><g class="k1"></g><g class="k2"></g><circle cx="50" cy="71" r="3" fill="#0b2239"/><path d="M50 74v7M50 75.500L50 68" stroke="#0b2239" stroke-width="3" stroke-linecap="round"/><rect x="58" y="69" width="38" height="11" rx="5.500" fill="#fffdf7"/><text class="n" x="77" y="76.600"></text></svg></div><button class="pill d06-go">Fly the next word</button>`;
  const a1=$('.k1',p),a2=$('.k2',p),s=$('.s',p),a=$('.a',p),n=$('.n',p),O=[50,68],L=50,A0=-37;let now=74.1,k=2;
  const at=(d,l=L)=>[O[0]+Math.sin(d*R)*l,O[1]-Math.cos(d*R)*l];
  const set=(d,i)=>{now=d;const x=at(A0),y=at(A0+d),u=at(A0,17),v=at(A0+d,17);s.setAttribute('d',`M${x}L${O}L${y}`);a.setAttribute('d',`M${O}L${u}A17 17 0 0 1 ${v}Z`);a1.setAttribute('transform',`translate(${x}) rotate(${A0*.5})`);a1.innerHTML=kite('cat','#ffd257');a2.setAttribute('transform',`translate(${y}) rotate(${(A0+d)*.5})`);a2.innerHTML=kite(W[i][0],'#ff8767');n.textContent=`likeness ${f2(W[i][2])}`};
  const run=runner(async(q,all)=>{for(let j=0;j<(all&&!RM.matches?3:1);j++){k=all?(RM.matches?2:j):(k+1)%3;const b=now;await tween(q,900,t=>set(b+(W[k][1]-b)*ease(t),k));await q.w(1000)}});
  set(74.1,2);$('.d06-go',p).onclick=()=>run();return()=>run(true)&&0};

pics.turn=(st,ctl)=>{
  const S=[['Where can I change my password?',37.8,.79],['How do I bake bread?',78.4,.2],['The cafeteria serves soup on Friday.',90.6,-.01]];
  st.innerHTML=`<div class="pap d06-p" style="height:44cqw"><svg viewBox="0 0 92 44" aria-hidden="true"><path d="M16 41a30 30 0 0160 0z" fill="#efe8d8"/><path class="w" fill="#ffd257"/><text x="46" y="7" text-anchor="middle">“How do I reset my password?”</text><text x="78" y="42">1</text><text x="14" y="42" text-anchor="end">−1</text><g transform="translate(46 41)">${arrow(30,'#1b3663')}<g class="d06-tn">${arrow(30,'#e8431f')}</g></g></svg></div><div class="pap d06-n" style="top:49.500cqw;height:13.500cqw"></div>`;
  const g=$('.d06-tn',st),w=$('.w',st),n=$('.d06-n',st);
  return states(ctl,['Password','Bread','Soup'],i=>{const a=S[i][1];g.style.transform=`rotate(${-a}deg)`;w.setAttribute('d',`M46 41H58A12 12 0 0 0 ${46+12*Math.cos(a*R)} ${41-12*Math.sin(a*R)}Z`);n.innerHTML=`<span>${S[i][0]}</span><b>${Math.round(a)}° apart: ${f2(S[i][2])}</b>`},2400)};

/* taste in four kinds of film: multiply each pair, then add. Example numbers */
pics.taste=(st,ctl)=>{
  const F=['Funny','Scary','Space','War'],Y=[2,-1,1,-2],B=[[1,-2,2,-1],[-1,2,1,-1],[-2,1,-1,2]],X=[31,47,63,79],sg=v=>v>0?'+'+v:'−'+-v,T=['Nearly the same taste','Some films fit, some do not','You like what they hate'];
  st.innerHTML=`<div class="pap d06-p" style="height:45cqw"><svg viewBox="0 0 92 45" aria-hidden="true">${F.map((f,j)=>`<text x="${X[j]}" y="6" text-anchor="middle" style="fill:#5b6577">${f}</text><text x="${X[j]}" y="13" text-anchor="middle" style="font-weight:700">${sg(Y[j])}</text><text class="b" x="${X[j]}" y="20" text-anchor="middle" style="font-weight:700"></text>`).join('')}<text x="4" y="13">You</text><text x="4" y="20">Friend</text><text x="4" y="35">Product</text><path d="M22 33.500H88" stroke="#0b2239" stroke-width=".5"/><g class="d06-u">${X.map(x=>`<rect x="${x-5}" y="24" width="10" height="9.500" rx="1"/>`).join('')}</g>${X.map(x=>`<text class="v" x="${x}" text-anchor="middle" style="font-weight:700"></text>`).join('')}</svg></div><div class="pap d06-n" style="top:50cqw;height:13cqw"></div>`;
  const b=$$('.b',st),r=$$('.d06-u rect',st),v=$$('.v',st),n=$('.d06-n',st);
  return states(ctl,['Friend A','Friend B','Friend C'],i=>{let s=0;B[i].forEach((q,j)=>{const z=q*Y[j];s+=z;b[j].textContent=sg(q);r[j].style.transformOrigin='50% 100%';r[j].style.transform=`scaleY(${z/4*.85})`;r[j].style.fill=z>0?'#2a5296':'#e8431f';v[j].textContent=sg(z);v[j].setAttribute('y',z>0?38.500:31.500)});n.innerHTML=`<b>Sum: ${s<0?'−'+-s:s}</b><span>${T[i]} (example)</span>`;hop($('b',n))},2500)};

/* two arrows to change by hand */
pics.play=el=>{
  el.innerHTML=`<div class="d06-q" role="group" aria-label="Examples"></div><div class="d06-g"><svg viewBox="0 0 220 100" aria-hidden="true"><path d="M14 95H206" stroke="#d9d3c4" stroke-width="1.500"/><path class="w" fill="#ffd257"/><path class="d" stroke="#8d97a3" stroke-width="1.500" stroke-dasharray="4 4"/><g transform="translate(110 95)">${arrow(60,'#1b3663',3)}</g><g class="m"></g></svg></div><label class="d06-s"><span>Angle</span><input type="range" id="d06-a" min="0" max="180"><span></span></label><label class="d06-s"><span>Length</span><input type="range" id="d06-l" min="0.5" max="3" step="0.1"><span></span></label><div class="d06-t" role="status">${['Cosine','Dot','Distance'].map(t=>`<div><b></b>${t}</div>`).join('')}</div>`;
  const I=$$('input',el),o=$$('.d06-s span:last-child',el),b=$$('.d06-t b',el),m=$('.m',el),w=$('.w',el),d=$('.d',el),P=[[30,2],[30,3],[90,2],[180,2]],U=30;
  const draw=()=>{const a=+I[0].value,l=+I[1].value,c=Math.cos(a*R),x=110+c*l*U,y=95-Math.sin(a*R)*l*U;m.innerHTML=`<g transform="translate(110 95) rotate(${-a})">${arrow(l*U,'#e8431f',3)}</g>`;w.setAttribute('d',a?`M110 95h14A14 14 0 0 0 ${110+14*c} ${95-14*Math.sin(a*R)}Z`:'');d.setAttribute('d',`M170 95L${x} ${y}`);o[0].textContent=a+'°';o[1].textContent=l.toFixed(1);[c,2*l*c,Math.sqrt(Math.max(0,4+l*l-4*l*c))].forEach((v,i)=>b[i].textContent=f2(Math.abs(v)<.005?0:v))};
  const ui=btns($('.d06-q',el),['Start','Longer','90°','180°'],i=>{I[0].value=P[i][0];I[1].value=P[i][1];draw()});I.forEach(e=>e.oninput=()=>{ui.show(-1);draw()});ui.b[0].click();return null};

/* espresso 5.12 long; cappuccino 4.52 at 35.0 degrees; coffee 5.845 at 48.4 degrees. Real lengths and angles to espresso */
pics.shadow=(st,ctl)=>{
  const s=7.4,A=[['cappuccino',4.52,35,'#1f8a70'],['coffee',5.845,48.4,'#e8431f']],tip=q=>[7+Math.cos(q[2]*R)*q[1]*s,38-Math.sin(q[2]*R)*q[1]*s],T=['The smaller angle wins, whatever the length.','Coffee is a long arrow. Its shadow is longer.'],K=[[['cappuccino','0.82'],['coffee','0.66']],[['coffee','19.9'],['cappuccino','19.0']]];
  st.innerHTML=`<div class="pap d06-p" style="height:46cqw"><svg viewBox="0 0 92 46" aria-hidden="true"><g transform="translate(7 38)">${arrow(5.12*s,'#1b3663')}</g><text x="47" y="39.500" style="font-weight:700">espresso</text>${A.map(q=>{const t=tip(q);return`<path class="d06-f dr" d="M${t}V38" stroke="${q[3]}" stroke-width=".6" stroke-dasharray="1.500 1.200"/>`}).join('')}${A.map((q,i)=>`<rect class="d06-sh" x="7" y="${39.800+i*2.700}" width="${(tip(q)[0]-7).toFixed(2)}" height="2" fill="${q[3]}"/>`).join('')}${A.map((q,i)=>`<path class="d06-f an" d="M${7+(9+i*3)} 38A${9+i*3} ${9+i*3} 0 0 0 ${7+Math.cos(q[2]*R)*(9+i*3)} ${38-Math.sin(q[2]*R)*(9+i*3)}" fill="none" stroke="${q[3]}" stroke-width="1"/><g transform="translate(7 38) rotate(${-q[2]})">${arrow(q[1]*s,q[3])}</g>`).join('')}</svg></div><div class="d06-r"><div></div><div></div></div><div class="pap d06-n" style="top:52cqw;height:10cqw"></div>`;
  const dr=$$('.dr',st),sh=$$('.d06-sh',st),an=$$('.an',st),r=$$('.d06-r div',st),n=$('.d06-n',st);
  return states(ctl,['Cosine','Dot product'],i=>{dr.forEach(e=>e.style.opacity=i);an.forEach(e=>e.style.opacity=1-i);sh.forEach(e=>e.style.transform=`scaleX(${i})`);r.forEach((e,j)=>{const[w,v]=K[i][j];e.innerHTML=`${j+1}. ${v}<b style="color:${w==='coffee'?'#a32209':'#17664f'}">${w}</b>`;hop(e)});n.textContent=T[i]},2800)};

/* 20 dots for each group: the 2.5, 7.5 ... 97.5 percent points of the real likenesses */
pics.lanes=(st,ctl)=>{
  const M=[['MiniLM',[-.09,-.02,.03,.06,.07,.09,.11,.13,.15,.17,.2,.23,.25,.27,.28,.3,.33,.37,.43,.52],[.61,.75,.77,.81,.83,.86,.87,.88,.89,.9,.91,.91,.92,.93,.95,.95,.96,.97,.98,.99]],['BGE',[.31,.35,.39,.42,.43,.45,.48,.48,.49,.52,.55,.57,.59,.61,.63,.64,.66,.68,.71,.73],[.8,.86,.89,.9,.91,.92,.93,.93,.94,.94,.95,.95,.96,.96,.97,.97,.98,.99,.99,.99]],['E5',[.68,.7,.72,.74,.75,.76,.77,.77,.78,.79,.8,.81,.82,.83,.83,.84,.86,.86,.87,.89],[.92,.94,.95,.96,.96,.97,.97,.97,.97,.98,.98,.98,.98,.99,.99,.99,.99,.99,1,1]]],x=v=>27+v*58,T=['Red: pairs that have nothing in common.','Blue: pairs that mean the same.','Red over 0.7: 0%, 10% and 93%.'];
  st.innerHTML=`<div class="pap d06-p" style="height:46cqw"><svg viewBox="0 0 92 46" aria-hidden="true">${M.map((m,k)=>{const y=10+k*12.500;return`<text x="3" y="${y+1.500}" style="font-weight:700">${m[0]}</text><path d="M21 ${y}H88" stroke="#d9d3c4" stroke-width=".5"/>${[1,2].map(g=>`<g class="g${g}">${m[g].map((v,j)=>`<circle class="d06-d" cx="${x(v).toFixed(1)}" cy="${(y+[0,-2.300,2.300,-1.100,1.100][j%5]).toFixed(1)}" r="1.250" fill="${g>1?'#2a5296':'#d63c1a'}" fill-opacity=".8" data-v="${v}"/>`).join('')}</g>`).join('')}`}).join('')}<g class="d06-f l"><path d="M${x(.7)} 3V41" stroke="#0b2239" stroke-width="1"/></g><text x="${x(0)}" y="44.500" text-anchor="middle">0</text><text x="${x(.7)}" y="44.500" text-anchor="middle">0.7</text><text x="${x(1)}" y="44.500" text-anchor="middle">1</text></svg></div><div class="pap d06-n" style="top:52cqw;height:10cqw"></div>`;
  const c=[1,2].map(g=>$$(`.g${g} circle`,st)),l=$('.l',st),n=$('.d06-n',st);
  return states(ctl,['Strangers','+ Twins','Line at 0.7'],i=>{c[1].forEach((e,j)=>{e.style.transitionDelay=i===1?j%20*15+'ms':'';e.style.opacity=i?1:0;e.style.transform=i?'none':'translateY(-6px)'});c[0].forEach(e=>e.style.opacity=i===2&&+e.dataset.v<.7?.2:1);l.style.opacity=i>1?1:0;n.textContent=T[i]},2500)};

/* three rocks and the planks between them. GloVe: apple-fruit .54, apple-microsoft .74, fruit-microsoft .11 */
pics.bridge=(st,ctl)=>{
  const rock=(x,y,w,t,c)=>`<path d="M${x-w} 45L${x-w*.86} ${y+3}Q${x-w*.8} ${y} ${x-w*.6} ${y}H${x+w*.6}Q${x+w*.8} ${y} ${x+w*.86} ${y+3}L${x+w} 45z" fill="#1b3663"/><rect x="${x-w*.92}" y="${y-14}" width="${w*1.84}" height="8" rx="2" fill="${c}"/><path d="M${x} ${y-6}v6" stroke="#0b2239" stroke-width="1.400"/><text x="${x}" y="${y-8.500}">${t}</text>`,plank=(a,b,y,k,c)=>`<g class="pl" data-k="${k}">${range(6).map(i=>`<rect class="d06-d" x="${a+(b-a)/6*i+.4}" y="${y}" width="${(b-a)/6-.8}" height="2.600" rx=".6" fill="${c}"/>`).join('')}</g>`,T=['likeness 0.54: a good bridge','likeness 0.74: an even stronger one','likeness 0.11: no bridge at all'];
  st.innerHTML=`<div class="d06-o"><svg viewBox="0 0 100 45" aria-hidden="true">${rock(13,29,12,'fruit','#fffdf7')}${rock(50,29,11,'apple','#ffd257')}${rock(84,29,14.500,'microsoft','#fffdf7')}${plank(23.500,40.500,29,0,'#fffdf7')}${plank(59.500,71.500,29,1,'#fffdf7')}<g class="d06-f x"><path d="M13 13Q48 -5 84 13" fill="none" stroke="#e8431f" stroke-width="1.500" stroke-dasharray="3 2.400"/><circle cx="48.500" cy="4.500" r="4.200" fill="#e8431f"/><path d="M46.700 2.700l3.600 3.600m0-3.600l-3.600 3.600" stroke="#fff" stroke-width="1"/></g></svg></div><div class="pap d06-n" style="top:50cqw;height:11.500cqw;font-weight:700"></div>`;
  const P=$$('.pl',st),x=$('.x',st),n=$('.d06-n',st);
  return states(ctl,['Left','Right','Across'],i=>{P.forEach((g,k)=>$$('rect',g).forEach((e,j)=>{const on=i>=k;e.style.transitionDelay=on&&i===k?j*90+'ms':'';e.style.transform=on?'none':'translateY(16px) rotate(8deg)';e.style.opacity=on?1:0}));x.style.opacity=i>1?1:0;n.textContent=T[i]},2400)};

/* the query against 100,000 pages. Times are measured, the drawing is slowed down */
pics.sheet=(st,ctl)=>{
  const Z=9,C=8,T=[['Number by number','1.9 s'],['Page by page','0.11 s'],['One matrix product','0.004 s']];
  st.innerHTML=`<div class="pap d06-p" style="height:43cqw"><svg viewBox="0 0 92 43" aria-hidden="true"><text x="4" y="7.700">question</text>${range(C).map(j=>`<rect x="${30+j*5.600}" y="4" width="4.800" height="4" rx=".8" fill="#ffd257"/>`).join('')}<text x="4" y="25">pages</text>${range(Z).map(i=>range(C).map(j=>`<rect class="d06-c" x="${30+j*5.600}" y="${10.500+i*3.450}" width="4.800" height="2.700" rx=".6"/>`).join('')).join('')}${range(Z).map(i=>`<rect class="d06-c o" x="79" y="${10.500+i*3.450}" width="8" height="2.700" rx="1.300"/>`).join('')}<text x="83" y="7.700" text-anchor="middle">score</text></svg></div><div class="pap d06-n" style="top:49cqw;height:12.500cqw"></div>`;
  const c=$$('.d06-c:not(.o)',st),o=$$('.o',st),n=$('.d06-n',st),set=(k,r)=>{c.forEach((e,i)=>e.classList.toggle('d06-y',i<k));o.forEach((e,i)=>e.classList.toggle('d06-z',i<r))};
  const fill=runner(async(s,i)=>{set(0,0);if(RM.matches){set(72,9);return}await s.w(250);if(i===0)for(let k=1;k<=72;k++){set(k,Math.floor(k/C));await s.w(32)}else if(i===1)for(let k=1;k<=Z;k++){set(k*C,k);await s.w(140)}else set(72,9)});
  const run=states(ctl,['Cells','Rows','All'],i=>{n.innerHTML=`<span>${T[i][0]}</span><b>${T[i][1]}</b>`;hop($('b',n));fill(i)},2900),f=(...a)=>run(...a);f.stop=()=>{run.stop();fill.stop()};return f};

/* 48 random pairs for each size: the angle between the two */
pics.fan=(st,ctl)=>{
  const A=[[145,8,9,83,43,34,41,70,16,82,114,58,152,24,8,42,14,121,61,86,56,20,79,87,51,19,110,29,76,90,106,33,59,41,128,107,115,168,107,62,90,125,53,165,11,42,43,126],[103,109,108,78,84,86,50,66,85,88,118,83,120,71,115,65,67,86,122,89,98,89,86,71,82,82,109,59,79,90,94,103,88,93,61,85,70,104,92,86,99,76,89,104,98,82,109,74],[89,88,90,87,90,90,92,89,87,97,91,90,91,89,89,88,86,95,91,91,89,89,88,87,89,91,94,91,89,93,89,90,92,89,91,90,92,92,92,87,94,91,93,91,91,91,93,91]],T=['2 numbers each: every angle turns up.','10 numbers: most stand near 90°.','768 numbers: nearly all stand at 90°.'];
  st.innerHTML=`<div class="d06-o" style="height:46cqw"><svg viewBox="0 0 100 46" aria-hidden="true"><path d="M8 43h84" stroke="#b7c4e6" stroke-width=".5"/><g transform="translate(50 43)">${range(48).map(i=>`<g class="d06-tn"><path d="M0 0H${34+i*7%5}" stroke="#ffd257" stroke-width=".7" opacity=".8"/><circle cx="${34+i*7%5}" r="1.100" fill="#fffdf7"/></g>`).join('')}${arrow(38,'#ff8767',1.700)}</g></svg></div><div class="pap d06-n" style="top:52cqw;height:10cqw"></div>`;
  const g=$$('.d06-tn',st),n=$('.d06-n',st);
  return states(ctl,['2','10','768'],i=>{g.forEach((e,j)=>e.style.transform=`rotate(${-A[i][j]}deg)`);n.textContent=T[i]},2500)};

/* GPT-2, last layer: share of each of the 768 numbers in the average likeness of two random words. The area is the share */
pics.giants=(st,ctl)=>{
  const B=[[23,23,17.600,'71%','#e8431f'],[51,15,8,'15%','#ff8767'],[51,33,6.500,'10%','#ffb08f']],T=[['0.98','Two random words look like twins.'],['0.72','Three numbers out: a bit better.'],['0.01','Average taken off: strangers again.']];
  st.innerHTML=`<div class="pap d06-p d06-b" style="height:45cqw"><svg viewBox="0 0 92 45" aria-hidden="true">${range(96).map(i=>`<circle cx="${(64+i%8*3.300+rnd(i,2)*1.400).toFixed(1)}" cy="${(3.500+Math.floor(i/8)*3.100+rnd(i,5)*1.200).toFixed(1)}" r=".75" fill="#2a5296"/>`).join('')}${B.map(b=>`<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="none" stroke="#8d97a3" stroke-width=".4" stroke-dasharray="1.500 1.300"/>`).join('')}${B.map(b=>`<circle class="G" cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="${b[4]}"/>`).join('')}${B.map(b=>`<text class="d06-f t" x="${b[0]}" y="${b[1]+1.600}" text-anchor="middle" style="font-weight:700">${b[3]}</text>`).join('')}<text x="77" y="44" text-anchor="middle">others: 4%</text></svg></div><div class="pap d06-n" style="top:50.500cqw;height:13cqw"></div>`;
  const G=$$('.G',st),t=$$('.t',st),n=$('.d06-n',st);$('.t',st).style.fontSize='8px';$('.t',st).setAttribute('y',25.800);
  return states(ctl,['All 768','Without 3','Centred'],i=>{G.forEach((e,j)=>e.style.transform=i?`scale(${i>1?1.100/B[j][2]:0})`:'none');t.forEach(e=>e.style.opacity=i?0:1);$('svg text:last-child',st).style.opacity=i?0:1;n.innerHTML=`<b>likeness ${T[i][0]}</b><span>${T[i][1]}</span>`},2600)};

pics.spread=el=>lineChart(el,{title:'With more numbers, chance likeness shrinks',name:'Numbers',labels:['2','3','10','100','384','768','1536'],series:[{name:'Typical size of the cosine',data:[.71,.58,.31,.1,.05,.04,.03]}],source:'20,000 random pairs for each length (standard deviation).'});

DAY(6,{pics,src:['Measured on 25 Dec 2026 with the word vectors glove-wiki-gigaword-100 (400,000 words, https://huggingface.co/fse/glove-wiki-gigaword-100)','Sentences: all-MiniLM-L6-v2, bge-small-en-v1.5 and e5-small-v2 on the 1,379 test pairs of the STS benchmark (sentence-transformers/stsb on Hugging Face): 178 pairs that people scored under 0.5 of 5, and 162 scored 4.5 or more','GPT-2 small, one random token from each of 400 sentences of the same set, average of three draws. Times: NumPy 2.5.3, 100,000 vectors of 384 numbers, four processor cores','Why some models score high: https://huggingface.co/intfloat/e5-small-v2 and https://huggingface.co/BAAI/bge-small-en-v1.5','A model made for the dot product: https://huggingface.co/sentence-transformers/multi-qa-mpnet-base-dot-v1','Signs for the measures in pgvector: https://github.com/pgvector/pgvector','A few loud numbers: Timkey and van Schijndel 2021, All Bark and No Bite, https://arxiv.org/abs/2109.04404'],cards:[
 {kind:'cover',pic:'kites',t:'A small angle means alike',p:'Two vectors that point the same way mean nearly the same.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'turn',t:'Direction carries the meaning',p:'Each sentence is an arrow. Alike sentences point the same way.',deep:`
  <h3>In plain words</h3><p>Two people point at things in the sky. If their arms are nearly parallel, they mean the same star. How long their arms are does not matter.</p>
  <h3>What was measured</h3><p>An embedding model (all-MiniLM-L6-v2) turned each sentence into 384 numbers. Such a list is an arrow in a space with 384 directions. We cannot draw that, but two arrows always have one angle between them. The picture shows this angle.</p>
  <table class="r-num"><thead><tr><th>“How do I reset my password?” and ...</th><th>Angle</th><th>Cosine</th></tr></thead><tbody><tr><th>Where can I change my password?</th><td>38°</td><td>0.79</td></tr><tr><th>I forgot my login and cannot get in.</th><td>49°</td><td>0.65</td></tr><tr><th>How do I bake bread?</th><td>78°</td><td>0.20</td></tr><tr><th>The cafeteria serves soup on Friday.</th><td>91°</td><td>−0.01</td></tr></tbody></table>
  <p>The forgotten login shares hardly a word with the question, and is still close. That is what keyword search (day 4) cannot do.</p>
  <h3>Why the cosine?</h3><p>The cosine turns an angle into a handy score. Same direction: 1. A right angle: 0. Opposite direction: −1. It is the “likeness” you saw on days 1 and 5.</p>
  <p class="take">A cosine of 0 does not mean “the opposite”. It means “nothing in common”.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'taste',t:'Multiply, then add',p:'Agreement adds points, disagreement takes them away. That is the dot product.',deep:`
  <h3>In plain words</h3><p>You and a friend rate four kinds of film, from −2 (hate) to +2 (love). For each kind, multiply the two ratings. Both love it: plus. Both hate it: also plus. One loves it, one hates it: minus. Add it all up, and you know how well a film night will go.</p>
  <h3>The numbers in the picture</h3><table class="r-num"><thead><tr><th></th><th>Funny</th><th>Scary</th><th>Space</th><th>War</th><th>Sum</th></tr></thead><tbody><tr><th>You</th><td>2</td><td>−1</td><td>1</td><td>−2</td><td></td></tr><tr><th>A</th><td>1</td><td>−2</td><td>2</td><td>−1</td><td>8</td></tr><tr><th>B</th><td>−1</td><td>2</td><td>1</td><td>−1</td><td>−1</td></tr><tr><th>C</th><td>−2</td><td>1</td><td>−1</td><td>2</td><td>−10</td></tr></tbody></table>
  <h3>In code</h3><pre><code>import numpy as np

you = np.array([2, -1, 1, -2])
a = np.array([1, -2, 2, -1])
b = np.array([-1, 2, 1, -1])

you @ a   <i># 8</i>
you @ b   <i># -1</i></code></pre>
  <h3>From the dot product to the cosine</h3><p>Divide the dot product by the lengths of both arrows, and only the angle is left:</p>
  <pre><code>def cos(a, b):
  return (a @ b) / (
    np.linalg.norm(a)
    * np.linalg.norm(b))

cos(you, a)      <i># 0.80</i>
cos(you, 3 * a)  <i># 0.80, the same</i></code></pre>
  <p>In a real embedding nobody has given names such as “funny” to the numbers. The calculation is the same.</p>
  <p class="take">You will meet this small sum everywhere: in search, in attention, and in every layer of a network.</p>`},

 {lv:'Starter',tone:'ask',lab:'play',t:'Turn the arrow yourself',p:'Length changes the dot product. It never changes the cosine.',deep:`
  <h3>Three ways to compare</h3><table><thead><tr><th>Name</th><th>It asks</th><th>Most alike</th></tr></thead><tbody><tr><th>Cosine</th><td>How large is the angle?</td><td>1</td></tr><tr><th>Dot product</th><td>Angle and length together?</td><td>the largest number</td></tr><tr><th>Distance</th><td>How far apart are the tips?</td><td>0</td></tr></tbody></table>
  <p>The blue arrow is always 2 long. The dashed line is the distance.</p>
  <h3>Try these</h3><ul><li>Press <b>Longer</b>. The cosine stays 0.87, but the dot product grows from 3.46 to 5.20.</li><li>Press <b>90°</b>. Cosine and dot product are both 0, at any length.</li><li>Set the angle to 0 and move the length. The cosine stays 1. The distance is 0 only when both are 2 long.</li></ul>
  <h3>The same in a database</h3><p>In pgvector, a well-known add-on for Postgres, each measure has its own sign:</p>
  <table><thead><tr><th>Sign</th><th>Measure</th></tr></thead><tbody><tr><th><code>&lt;=&gt;</code></th><td>cosine distance, which is 1 − cosine</td></tr><tr><th><code>&lt;#&gt;</code></th><td>dot product with a minus in front</td></tr><tr><th><code>&lt;-&gt;</code></th><td>distance between the tips</td></tr></tbody></table>
  <p>All three are made so that the smallest number is the best match. Sort from small to large, or you get the worst matches first.</p>
  <p class="take">Before you read a score, ask two things: which measure is it, and is large good or bad?</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'shadow',t:'Long arrows get a bonus',p:'Who is nearest to espresso? The two measures choose different words.',deep:`
  <h3>In plain words</h3><p>The sun stands right above the espresso arrow. The other arrows throw a shadow on it. The dot product measures this shadow (times the length of espresso, which is the same for all). A long arrow can throw a longer shadow, even if it points a bit further away.</p>
  <h3>The real numbers</h3><table class="r-num"><thead><tr><th>Word</th><th>Length</th><th>Cosine</th><th>Dot</th></tr></thead><tbody><tr><th>cappuccino</th><td>4.52</td><td>0.82</td><td>19.0</td></tr><tr><th>latte</th><td>5.12</td><td>0.71</td><td>18.5</td></tr><tr><th>coffee</th><td>5.84</td><td>0.66</td><td>19.9</td></tr></tbody></table>
  <p>Among all 400,000 words, cappuccino has the highest cosine. By dot product it falls to fourth place, behind coffee, chocolate and cream.</p>
  <h3>Why are some arrows long?</h3><p>In these word vectors (GloVe), common words tend to be longer. Words of rank 1,000 to 10,000 are 5.5 long on average. Words after rank 100,000 are 3.6 long. So the dot product likes well-known words.</p>
  <h3>Is that bad?</h3><p>Not always. In a shop, a long arrow could stand for a popular product, and you may want that bonus. But you should want it, not get it by accident.</p>
  <h3>In practice</h3><p>Use the measure that the model was trained with. It is on the model's page. For example, multi-qa-mpnet-base-dot-v1 was made for the dot product. Many other models give vectors of length 1. Then there is no bonus, and both measures choose the same winner.</p>
  <p class="take">Cosine asks “which way?”. The dot product asks “which way, and how strongly?”.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'lanes',t:'0.7 alone means nothing',p:'For one model it is a strong match. For another, a stranger.',deep:`
  <h3>In plain words</h3><p>It is 30 degrees outside. In Celsius you go swimming. In Fahrenheit you need a coat. A number without its scale tells you nothing.</p>
  <h3>The test</h3><p>People gave 1,379 pairs of sentences a score for how alike they are. We took the 178 pairs with nothing in common and the 162 that mean the same, and asked three embedding models. Each dot in the picture stands for 5% of the pairs.</p>
  <table class="r-num"><thead><tr><th>Model</th><th>Strangers</th><th>Same</th><th>Strangers over 0.7</th></tr></thead><tbody><tr><th>all-MiniLM-L6-v2</th><td>0.19</td><td>0.90</td><td>0%</td></tr><tr><th>bge-small-en-v1.5</th><td>0.54</td><td>0.95</td><td>10%</td></tr><tr><th>e5-small-v2</th><td>0.79</td><td>0.98</td><td>93%</td></tr></tbody></table>
  <p>The numbers are the middle values. E5 is not a bad model: it puts the pairs in order better than MiniLM does. It only uses a small part of the scale. Its makers say that this is expected, because of how it was trained, and that the order is what matters.</p>
  <h3>Where it bites</h3><ul><li>You change the embedding model and keep the rule “only use hits over 0.7”. With E5, nearly everything gets through. With MiniLM, some good hits are lost.</li><li>You mix the scores of two models in one list. The model with the higher scale always wins.</li></ul>
  <h3>How to find your own line</h3><ol><li>Take about 50 questions from your own data, each with a right and a wrong text.</li><li>Write down the scores of both groups.</li><li>Put the line where the groups separate, and check it again after each change of model.</li></ol>
  <p class="take">Trust the order. Trust a fixed line only if you measured it for this model and these texts.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'bridge',t:'Likeness is not a chain',p:'Fruit is near apple, apple is near Microsoft. The ends stay strangers.',deep:`
  <h3>In plain words</h3><p>You know Maria from work. Maria knows Tom from her choir. That does not make you and Tom friends.</p>
  <h3>How can that be?</h3><p>Think of angles. Turn 45° to the left and you still look partly forward. Turn 45° to the right: the same. But between left and right there are now 90°, so nothing is shared.</p>
  <table class="r-num"><thead><tr><th>Pair (GloVe)</th><th>Cosine</th><th>Angle</th></tr></thead><tbody><tr><th>apple, fruit</th><td>0.54</td><td>57°</td></tr><tr><th>apple, microsoft</th><td>0.74</td><td>42°</td></tr><tr><th>fruit, microsoft</th><td>0.11</td><td>84°</td></tr></tbody></table>
  <p>“apple” has one single vector for two meanings. It has to stand somewhere between the fruit and the company.</p>
  <h3>Where it bites</h3><ul><li><b>Finding duplicates.</b> A is like B, and B is like C, so a simple program puts all three together. With long chains, texts with nothing in common land in one group. Compare each text with the centre of the group instead.</li><li><b>“More like this”.</b> If a user clicks from hit to hit, they can end far away from the first question.</li></ul>
  <h3>What does hold</h3><p>Likeness goes both ways: the cosine of A and B is the cosine of B and A. That is also a limit. “A dog is an animal” is true, “an animal is a dog” is not always, and one cosine cannot tell the two apart.</p>
  <p class="take">Near and near do not add up to near.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'sheet',t:'One sheet, all scores',p:'Stack the pages into a matrix, and score 100,000 at once.',deep:`
  <h3>In plain words</h3><p>You can carry a hundred plates to the kitchen one by one. Or you can take a trolley. The plates are the same, but you walk once.</p>
  <h3>In code</h3><pre><code>import numpy as np

rng = np.random.default_rng(0)
pages = rng.normal(
  size=(100_000, 384))
pages = pages.astype("float32")
q = pages[7]

scores = pages @ q    <i># all at once</i>
top = np.argpartition(
  -scores, 10)[:10]
best = top[np.argsort(-scores[top])]
best[0]               <i># 7, itself</i></code></pre>
  <h3>Measured</h3><table class="r-num"><thead><tr><th>Way</th><th>Time</th></tr></thead><tbody><tr><th>Python, number by number</th><td>1.9 s</td></tr><tr><th>NumPy, page by page</th><td>0.11 s</td></tr><tr><th>NumPy, one matrix product, with the top 10</th><td>0.004 s</td></tr></tbody></table>
  <p>The work is the same each time: 38.4 million multiplications. (For the first row we timed 2,000 pages and multiplied by 50.) The matrix product is quicker because the processor takes many numbers in one go, uses all its cores, and does not go back to Python after each page.</p>
  <h3>What this means for you</h3><ul><li>For 100,000 chunks you do not need a vector database for speed. One array in memory will do.</li><li>The time grows with the number of pages. With many millions, an index that skips most pages begins to pay off.</li><li>Attention (day 12) uses the same trick: it scores every word against every other word with one matrix product.</li></ul>
  <p class="take">Write the loop as a matrix product. It is the same sum, and here about 28 times quicker than page by page.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'fan',t:'Strangers stand at right angles',p:'With many numbers, two random arrows hardly ever point the same way.',deep:`
  <h3>In plain words</h3><p>In a narrow street, two people walk the same way or towards each other. In an open field there are many more ways to go. In 768 directions, there is so much room that two random arrows almost never meet.</p>
  <h3>Measured with random vectors</h3><div data-live="spread"></div>
  <p>With 2 numbers, 94% of the pairs have a cosine above 0.1 or below −0.1. With 768 numbers it is 0.5%.</p>
  <pre><code>import numpy as np
rng = np.random.default_rng(0)

for d in (2, 10, 768):
  a, b = rng.normal(
    size=(2, 10000, d))
  c = (a * b).sum(1) / (
    np.linalg.norm(a, axis=1)
    * np.linalg.norm(b, axis=1))
  print(d, abs(c).mean().round(2))
<i># 2 0.63, 10 0.26, 768 0.03</i></code></pre>
  <p>The rule: the typical size is about 1 divided by the square root of the number of directions. For 768 that is 0.036.</p>
  <h3>Why this is good news</h3><ul><li>In a long vector, a cosine of 0.3 is no accident. With only 2 numbers it would mean nothing.</li><li>There is room for a huge number of topics that hardly disturb each other. This is one reason why a few hundred numbers can hold so much meaning.</li></ul>
  <h3>The catch</h3><p>Real embeddings are not random. They crowd into a part of the space, as you saw with E5. So compare with real strangers from your own texts, not with this ideal.</p>
  <p class="take">More directions, more room. In 768 of them, “nothing in common” has a clear place: 90°.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'giants',t:'Three numbers drown the rest',p:'Inside GPT-2, any two words look alike. A few loud numbers are why.',deep:`
  <h3>In plain words</h3><p>You compare two choirs. In both, somebody stands in front and shouts the same note. A microphone would say: they sound the same. To hear the choirs, you must first take away the shouting.</p>
  <h3>The test</h3><p>We took one random word from each of 400 sentences and looked at its 768 numbers after the last layer of GPT-2. Then we compared random pairs. The average cosine was 0.98, although the words had nothing to do with each other.</p>
  <h3>Who makes the noise?</h3><p>A cosine is a sum of 768 small products, so you can see what each one adds. One single number (number 496) brought 71% of it, two more brought 25%. They are large for nearly every word, so they say almost nothing about this one.</p>
  <table class="r-num"><thead><tr><th>What we did</th><th>Average cosine</th></tr></thead><tbody><tr><th>all 768 numbers</th><td>0.98</td></tr><tr><th>without the three</th><td>0.72</td></tr><tr><th>average word taken off</th><td>0.01</td></tr></tbody></table>
  <h3>The repair</h3><pre><code><i># X: one row for each word</i>
X = X - X.mean(axis=0)
X /= np.linalg.norm(
  X, axis=1, keepdims=True)
likeness = X @ X.T</code></pre>
  <p>Taking off the average is called centring. What all words share is gone, and what is special about each word remains. Timkey and van Schijndel described this problem for several models in 2021.</p>
  <h3>Where it bites</h3><p>Someone takes the inner numbers of a chat model as embeddings, because they are free. All cosines are around 0.9, and search looks broken. A model that was trained for likeness (day 23) does not have this problem to the same degree. Use one of those for search.</p>
  <p class="take">If every pair looks alike, the texts may be fine. Look for a few loud numbers first.</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['You make one of two vectors three times as long. What happens?',[['The cosine gets three times larger',0,'The cosine looks only at the angle, and that stays the same.'],['Only the dot product changes',1,'Yes. It grows three times. The cosine does not move.'],['Both stay the same',0,'The dot product counts length too, so it grows three times.']]],
  ['Two texts get a cosine of 0.75. Are they about the same thing?',[['Yes, it is over 0.7',0,'With E5, 93% of the unrelated pairs were over 0.7.'],['It depends on the model',1,'Yes. First look at what strangers get with this model.'],['No, it must be over 0.9',0,'With MiniLM, many pairs that mean the same are under 0.9.']]],
  ['What does a cosine of 0 tell you?',[['The texts say opposite things',0,'Opposite directions would give −1. And opposites in meaning are often close.'],['One of the texts is empty',0,'An empty arrow has no direction, so it has no cosine at all.'],['They have nothing in common',1,'Yes. The arrows stand at a right angle.']]]]},

 {kind:'end',t:'It is all in the angle',p:'Multiply, add, and mind the length. Then ask what strangers score.'}
]});
}
