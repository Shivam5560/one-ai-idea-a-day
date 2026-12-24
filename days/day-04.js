// Day 4. Measured on 25 Dec 2026: 241,787 pages of Simple English Wikipedia (2023-11-01), and the 5,183 texts and 300 questions of SciFact. BM25 with k1 = 1.2 and b = 0.75.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d04-bal{position:absolute;left:50%;bottom:142px;translate:-50% 0;width:min(88vw,430px,44vh);aspect-ratio:100/88}.d04-bal svg{width:100%;height:100%;overflow:visible;display:block}.d04-bal text{font:700 6.2px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d04-bal .n{font-size:5.4px;font-weight:600;fill:#5b6577}
.d04-go{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d04-top{left:4cqw;right:4cqw;top:4cqw;height:11.5cqw;display:flex;align-items:center;justify-content:space-between;padding:0 4cqw;font-weight:600}.d04-top b{font:700 6cqw/1 Figtree,sans-serif}
.d04-col{left:4cqw;right:4cqw;top:17.5cqw;height:43.5cqw;padding:2cqw 2.4cqw;display:grid;grid-template-columns:repeat(5,1fr);gap:1.6cqw}.d04-col div{display:grid;grid-template-rows:1fr auto auto;justify-items:center;font-weight:700}.d04-col u{align-self:end;width:9cqw;background:#2a5296;border-radius:4px 4px 0 0;transition:height .9s var(--out)}.d04-col .p u{background:var(--pop)}.d04-col b{font-variant-numeric:tabular-nums}.d04-col span{color:var(--grey);font-weight:600}
.d04-dots{left:4cqw;right:4cqw;top:4cqw;height:40.5cqw}.d04-dots svg{width:100%;height:100%;display:block}
.d04-two{left:4cqw;right:4cqw;top:47cqw;height:14cqw;display:grid;grid-template-columns:1.25fr 1fr;align-items:center;padding:0 4cqw;font-weight:600;line-height:1.25}.d04-two b{display:block;font:700 5.6cqw/1.15 Figtree,sans-serif}.d04-two div+div{border-left:1px solid var(--line);padding-left:4cqw}
.d04-i{width:100%;min-height:46px;border:1px solid #b9b09c;border-radius:12px;padding:0 14px;font:600 17px Figtree,system-ui,sans-serif;background:#fff;color:var(--ink)}.d04-b{display:flex;gap:7px}.d04-b .pill{flex:1;padding-inline:6px;font-size:14px;background:#efe8d8;color:var(--ink)}.d04-b .pill[aria-pressed=true]{background:var(--ink);color:#fff}
.d04-w{display:flex;flex-wrap:wrap;gap:5px;height:58px;overflow:hidden auto;align-content:start}.d04-w span{padding:1px 9px;border-radius:7px;color:#fff;font-weight:600;font-size:14px;line-height:1.7}.d04-w .mis{background:#efe8d8!important;color:var(--grey)}
.d04-r{display:grid;gap:7px;min-height:126px;align-content:start;font-weight:600;font-size:15px}.d04-r>div{display:grid;grid-template-columns:1fr auto;line-height:1.25}.d04-r u{grid-column:1/-1;display:flex;height:13px;gap:1px;margin-top:2px;text-decoration:none}.d04-r u i{border-radius:2px;transition:width .4s var(--out)}.d04-r .win{font-weight:800}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
.d04-jar{left:4cqw;right:4cqw;top:4cqw;height:57cqw}.d04-jar svg{width:100%;height:100%;display:block}.d04-jar text{font:600 4.3px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d04-jar .n{font-weight:700;font-size:6.4px}.d04-jar .w{transition:transform .9s var(--out)}.d04-jar .o{transition:opacity .4s .3s}
.d04-pg{width:21cqw;padding:1.6cqw 2.2cqw;border-radius:1.6cqw;top:auto;bottom:18.5cqw}.d04-pg i{display:block;height:.9cqw;border-radius:9px;background:#d9d3c4;margin-bottom:1.1cqw}.d04-pg i.h{background:var(--pop);height:1.7cqw}
.d04-tag{width:25cqw;height:11.5cqw;border-radius:2cqw;background:#0b2239;color:#fff;text-align:center;font-weight:600;line-height:1.2;display:grid;align-content:center;bottom:auto;transition:background .3s}.d04-tag b{display:block;font:700 5.8cqw/1.1 Figtree,sans-serif}.d04-tag.best{background:#ffd257;color:#0b2239}
.d04-cab{left:6cqw;right:6cqw;top:4cqw;height:42cqw;background:#1b3663;border-radius:2.4cqw;padding:2cqw;display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);gap:1.6cqw}.d04-cab div{position:relative}.d04-cab span{position:absolute;left:0;right:0;bottom:0;height:100%;border-radius:1.2cqw;background:#8c6f3a;color:#fff;display:grid;place-items:center;font-weight:700;font-size:max(13px,4.2cqw);transition:transform .6s var(--spring),background .3s,color .3s;box-shadow:inset 0 -.7cqw 0 rgba(11,34,57,.3)}.d04-cab em{position:absolute;left:1cqw;right:1cqw;top:0;height:6.4cqw;background:var(--paper);border-radius:1cqw 1cqw 0 0;font:700 max(13px,3.7cqw)/6.2cqw Figtree,sans-serif;text-align:center;color:var(--ink);opacity:0;transition:opacity .3s}.d04-cab .op span{transform:translateY(5.6cqw);background:#ffd257;color:var(--ink);z-index:2}.d04-cab .op em{opacity:1}.d04-cab .op{z-index:2}
.d04-n{left:6cqw;right:6cqw;padding:1.6cqw 4cqw;text-align:center;font-weight:600;display:grid;place-items:center;line-height:1.3}.d04-n b{font-weight:700}
.d04-fl{left:3cqw;right:3cqw;top:3cqw;height:43cqw}.d04-fl svg{width:100%;height:100%;display:block;overflow:visible}.d04-fl .f{transform-box:fill-box;transform-origin:50% 100%;transform:scale(0);transition:transform .6s var(--spring)}.d04-fl .f.u{transform:none}
.d04-ro{left:0;right:0;display:flex;justify-content:center;gap:2cqw}.d04-ro b{height:11cqw;padding:0 2.4cqw;display:grid;place-items:center;border-radius:2cqw;background:var(--paper);font:700 max(15px,5cqw)/1 Figtree,sans-serif;transition:background .3s}.d04-ro b.y{background:#ffd257}.d04-ln{left:0;top:16.4cqw;width:100cqw;height:19.4cqw}.d04-ln path{stroke:#ffd257;stroke-width:1.1;stroke-dasharray:30;transition:stroke-dashoffset .6s var(--out)}
.d04-v{left:4cqw;right:4cqw;top:4cqw;height:38cqw}.d04-v svg{width:100%;height:100%;display:block}.d04-v text{font:600 4.3px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d04-v .n{font-weight:700;font-size:7px}.d04-v g,.d04-v circle{transition:opacity .4s,fill-opacity .4s}
</style>`);
const pics={},hop=e=>{e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop')};

/* cover: "the" against a rarer and rarer word. Weights: idf over 241,787 pages */
pics.balance=p=>{
  const W=[['who',2.06],['built',3.55],['tower',5.24],['eiffel',8.2]];
  p.innerHTML=land('noon',{w:900,h:1100,seed:31,hy:.6,sun:[210,470,48],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.36,hy,s,o),near:(c,w,h)=>`<path fill="${c.m}" d="M0 ${h}V${h*.625}Q${w*.3} ${h*.6} ${w*.6} ${h*.63}T${w} ${h*.615}V${h}Z"/><path fill="${c.n}" d="M0 ${h}V${h*.75}Q${w*.35} ${h*.725} ${w*.6} ${h*.745}T${w} ${h*.74}V${h}Z"/>`})
   +`<div class="d04-bal"><svg viewBox="0 0 100 88" aria-hidden="true"><path d="M47.5 10h5v70h-5z" fill="#1b3663"/><path d="M50 10h2.5v70H50z" fill="#0b2239"/><path d="M34 80h32l4 7H30z" fill="#1b3663"/><path class="bm" fill="#8c6f3a"/><circle cx="50" cy="13" r="4" fill="#e8431f"/><g class="l"></g><g class="r"></g></svg></div><button class="pill d04-go">Weigh the next word</button>`;
  const bm=$('.bm',p),L=$('.l',p),R=$('.r',p);let n=0,now=0;
  const pan=(g,x,y,w,v)=>{const h=8.5+v*1.35,by=y+33;g.innerHTML=`<path d="M${x} ${y}L${x-15} ${by}M${x} ${y}L${x+15} ${by}" stroke="#0b2239" stroke-width=".8"/><rect x="${x-12}" y="${by-h}" width="24" height="${h}" rx="1.6" fill="${v>1?'#ffd257':'#fffdf7'}"/><text x="${x}" y="${by-h/2+2.2}">${w}</text><path d="M${x-18} ${by}h36q-3 5-10 5h-16q-7 0-10-5z" fill="#1b3663"/><rect x="${x-9}" y="${by+6}" width="18" height="7.4" rx="3.7" fill="#fffdf7"/><text class="n" x="${x}" y="${by+11.5}">${v.toFixed(1)}</text>`};
  const set=(v,w)=>{now=v;const a=(v-.1)/8.1*.27,c=Math.cos(a)*30,s=Math.sin(a)*30;bm.setAttribute('d',`M${50-c} ${13-s-1.4}L${50+c} ${13+s-1.4}v2.8L${50-c} ${13-s+1.4}z`);pan(L,50-c,13-s,'the',.1);pan(R,50+c,13+s,W[w][0],W[w][1])};
  const run=runner(async(s,all)=>{for(let k=0;k<(all&&!RM.matches?4:1);k++){if(k||!all)n=(n+1)%4;else n=RM.matches?3:0;const a=now;await tween(s,900,t=>set(a+(W[n][1]-a)*ease(t),n));await s.w(900)}});
  set(8.2,3);n=3;$('.d04-go',p).onclick=()=>run();return()=>run(true)&&0};

/* the page that wins when words are only counted, against the right page. Real counts */
pics.noise=(st,ctl)=>{
  const Q=['who','built','the','eiffel','tower'],V=[[83,1,1149,0,0],[2,7,109,17,24]],T=['A list of book characters','The page “Eiffel Tower”'];
  st.innerHTML=`<div class="pap d04-top"><span></span><b></b></div><div class="pap d04-col">${Q.map(w=>`<div${w==='the'?' class="p"':''}><u></u><b></b><span>${w}</span></div>`).join('')}</div>`;const u=$$('.d04-col u',st),b=$$('.d04-col b',st),t=$('.d04-top span',st),n=$('.d04-top b',st);
  return states(ctl,['The winner','The right page'],i=>{t.textContent=T[i];n.textContent=V[i].reduce((a,x)=>a+x,0).toLocaleString('en-US');hop(n);u.forEach((e,j)=>{e.style.height=V[i][j]?Math.max(.8,V[i][j]/1149*28)+'cqw':'0';b[j].textContent=V[i][j].toLocaleString('en-US')})},2600)};

/* 1,000 dots stand for all pages; the weight is the idf */
pics.rare=(st,ctl)=>{
  const D=[['the',902,'902 of 1,000','0.10'],['built',29,'29 of 1,000','3.55'],['tower',5,'5 of 1,000','5.24'],['eiffel',0,'66 of 241,787','8.20']],o=range(1000).sort((a,b)=>rnd(a,3)-rnd(b,3)),box=k=>`M${(1.6+k%50*1.78).toFixed(2)} ${(1.9+Math.floor(k/50)*1.88).toFixed(2)}h1.2v1.2h-1.2z`;
  st.innerHTML='<div class="pap d04-dots"><svg viewBox="0 0 92 40.5" aria-hidden="true"><path class="a" fill="#d9d3c4"/><path class="b" fill="#e8431f"/></svg></div><div class="pap d04-two"><div></div><div></div></div>';const a=$('.a',st),b=$('.b',st),t=$$('.d04-two div',st);a.setAttribute('d',o.map(box).join(''));
  return states(ctl,D.map(d=>d[0]),i=>{b.setAttribute('d',o.slice(0,D[i][1]).map(box).join(''));go(b,[{opacity:0},{opacity:1}],{duration:500});t[0].innerHTML=`pages with “${D[i][0]}”<b>${D[i][2]}</b>`;t[1].innerHTML=`weight<b>${D[i][3]}</b>`;hop($('b',t[1]))},1900)};

/* a real, small search engine over eight short pages */
const PG=[['The bakery','The baker opens the shop at the start of the day. The bread is in the oven, the cakes are on the shelf and the door is open.'],['Eiffel Tower','The Eiffel Tower is an iron tower in Paris. The company of Gustave Eiffel built it. It was finished in 1889.'],['Red panda','The red panda lives in the mountains of Asia. It likes to eat bamboo.'],['Giant panda','The giant panda is a bear from China. It can eat bamboo for most of the day.'],['Volcano','A volcano opens when hot rock comes up from below. The rock cools down and builds a mountain.'],['Tea','Tea is made from the leaves of a plant. Hot water draws out the taste.'],['Flat tyre','To fix a flat tyre, take off the wheel, find the hole and glue a patch on it.'],['The Moon','The Moon goes around the Earth in about 27 days. It has no air.']];
const cutw=s=>s.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu)||[],IX=PG.map(p=>cutw(p.join(' '))),AVG=IX.reduce((a,d)=>a+d.length,0)/IX.length;
pics.search=el=>{
  el.innerHTML='<input class="d04-i" id="d04-text" maxlength="60" autocomplete="off" aria-label="Your question"><div class="d04-b" role="group" aria-label="Method"></div><div class="d04-w"></div><div class="d04-r" role="status"></div>';const inp=$('input',el),w=$('.d04-w',el),r=$('.d04-r',el);let m=0;
  const draw=()=>{const q=[...new Set(cutw(inp.value))],N=IX.length,n=q.map(x=>IX.filter(d=>d.includes(x)).length),idf=n.map(k=>k?m===0?1:m===1?Math.log(N/k):Math.log(1+(N-k+.5)/(k+.5)):0),H=q.filter((x,i)=>n[i]),C=q.map(x=>[...SERIES,'#a13a63','#0b2239','#5b6577'][Math.max(0,H.indexOf(x))%8]);
    w.innerHTML=q.map((x,i)=>`<span${n[i]?'':' class="mis"'} style="background:${C[i]}">${esc(x)} ${n[i]?idf[i].toFixed(m?1:0):'no page'}</span>`).join('');
    const S=IX.map((d,j)=>{const p=q.map((x,i)=>{const f=d.filter(y=>y===x).length;return idf[i]*(m<2?f:f*2.2/(f+1.2*(.25+.75*d.length/AVG)))});return[j,p,p.reduce((a,x)=>a+x,0)]}).filter(s=>s[2]>.001).sort((a,b)=>b[2]-a[2]).slice(0,3),top=S[0]?.[2]||1;
    r.innerHTML=S.length?S.map((s,i)=>`<div${i?'':' class="win"'}><span>${PG[s[0]][0]}</span><span>${s[2].toFixed(m?1:0)}</span><u>${s[1].map((v,k)=>v?`<i style="width:${v/top*100}%;background:${C[k]}"></i>`:'').join('')}</u></div>`).join(''):'<p>No page has one of these words.</p>'};
  const ui=btns($('.d04-b',el),['Count','TF-IDF','BM25'],i=>{m=i;draw()});ui.show(0);inp.oninput=draw;inp.value='what does the red panda eat in the day';draw();return null};

/* two jars: plain counting runs over, BM25 fills up to 2.2 */
pics.jar=(st,ctl)=>{
  const F=[1,5,195],B=[1,1.77,2.19],h=v=>Math.min(33,v*13),jar=(x,c,k)=>`<clipPath id="d04-${k}"><path d="M${x} 9h28v32q0 3-3 3h-22q-3 0-3-3z"/></clipPath><g clip-path="url(#d04-${k})"><rect class="w" x="${x}" y="44" width="28" height="40" fill="${c}"/></g><path d="M${x} 8v33q0 3 3 3h22q3 0 3-3V8" fill="none" stroke="#5b6577" stroke-width="1.2" stroke-linecap="round"/>`;
  st.innerHTML=`<div class="pap d04-jar"><svg viewBox="0 0 92 57" aria-hidden="true"><g class="o"><path d="M8 9q-3.4 1-3.4 8v26M38 9q3.4 1 3.4 8v26" fill="none" stroke="#d63c1a" stroke-width="2"/><ellipse cx="23" cy="44.6" rx="21" ry="2" fill="#d63c1a"/><path d="M8 11q15-6 30 0z" fill="#d63c1a"/></g>${jar(9,'#d63c1a','a')}${jar(55,'#2a5296','b')}<path d="M51 ${44-2.2*13}h36" stroke="#0b2239" stroke-width=".7" stroke-dasharray="2 1.6"/><text x="69" y="6">limit: 2.2</text><text class="n" x="23" y="54.5"></text><text class="n" x="69" y="54.5"></text></svg></div>`;
  const w=$$('.w',st),o=$('.o',st),n=$$('.n',st);
  return states(ctl,['1 time','5 times','195 times'],i=>{w[0].style.transform=`translateY(-${h(F[i])+(i?2:0)}px)`;w[1].style.transform=`translateY(-${h(B[i])}px)`;o.style.opacity=i?1:0;n[0].textContent='count: '+F[i];n[1].textContent='BM25: '+B[i].toFixed(2)},2200)};

/* three hits in three lengths: 3 * 2.2 / (3 + 1.2 * (1 - b + b * length / average)) */
pics.toll=(st,ctl)=>{
  const L=[[8,3,90],[39.5,7,181],[71,15,362]],V=[[1.57,1.57,1.57],[1.76,1.57,1.29]],H=[[0,1,2],[1,3,5],[2,7,12]];
  st.innerHTML=L.map((q,k)=>`<div class="pap d04-pg" style="left:${q[0]}cqw;">${range(q[1]).map(j=>`<i${H[k].includes(j)?' class="h"':''}></i>`).join('')}</div><div class="d04-tag" style="left:${q[0]-2}cqw;top:0"><b></b>${q[2]} words</div>`).join('')+'';
  const P=$$('.d04-pg',st),t=$$('.d04-tag',st);const put=()=>P.forEach((p,k)=>{t[k].style.top=[39.5,29,7.5][k]+'cqw'});put();
  return states(ctl,['Ignore length','Count length'],i=>t.forEach((e,k)=>{const b=$('b',e);b.textContent=V[i][k].toFixed(2);e.classList.toggle('best',i===1&&k===0);hop(b)}),2400)};

pics.drawers=(st,ctl)=>{
  const W=['eagle','eiffel','engine','moon','red','the','tower','tulip','zebra'],O=[[],['eiffel','tower'],['eiffel','tower','the']],C={eiffel:'66',tower:'1,286',the:'218,179'},T=['Without an index: read all <b>241,787</b> pages.','“eiffel tower”: score only <b>1,305</b> pages.','Add “the”: now nearly every page is in.'];
  st.innerHTML=`<div class="d04-cab">${W.map(w=>`<div data-w="${w}"><em>${C[w]||''}</em><span>${w}</span></div>`).join('')}</div><div class="pap d04-n" style="top:49.5cqw;height:11.5cqw"></div>`;const d=$$('.d04-cab div',st),n=$('.d04-n',st);
  return states(ctl,['All closed','Open two','Add “the”'],i=>{d.forEach(e=>e.classList.toggle('op',O[i].includes(e.dataset.w)));n.innerHTML=`<span>${T[i]}</span>`},2300)};

/* 100 flowers stand for the 300 questions: 18.3, 68.7 and 80.7 percent */
pics.bloom=(st,ctl)=>{
  const V=[18,69,81],T=['words counted','rare words weigh more','plus ceiling and length'],o=range(100).sort((a,b)=>rnd(a,8)-rnd(b,8)),rk=[];o.forEach((k,i)=>rk[k]=i);
  st.innerHTML=`<div class="d04-fl"><svg viewBox="0 0 94 43" aria-hidden="true">${range(100).map(k=>{const x=3.2+k%20*4.6+(Math.floor(k/20)%2?1:0),y=8.6+Math.floor(k/20)*8.4;return`<path d="M${x} ${y}v-3.6" stroke="#4d7f7a" stroke-width=".7"/><circle cx="${x}" cy="${y-3.8}" r=".8" fill="#6b7bb0"/><g class="f" data-k="${rk[k]}">${range(6).map(a=>`<circle cx="${(x+Math.cos(a*1.047)*1.25).toFixed(2)}" cy="${(y-4.6+Math.sin(a*1.047)*1.25).toFixed(2)}" r=".95" fill="#ffd257"/>`).join('')}<circle cx="${x}" cy="${y-4.6}" r=".9" fill="#b3421f"/></g>`}).join('')}</svg></div><div class="pap d04-two" style="top:48cqw;height:13cqw;grid-template-columns:auto 1fr"><b style="font-size:9cqw;padding-right:4cqw"></b><div></div></div>`;const f=$$('.f',st),b=$('.d04-two b',st),t=$('.d04-two div',st);
  return states(ctl,['Count','+ Rare','+ BM25'],i=>{f.forEach(e=>{const k=+e.dataset.k;e.style.transitionDelay=(k%50)*8+'ms';e.classList.toggle('u',k<V[i])});b.textContent=V[i]+'%';t.textContent=T[i];hop(b)},2300)};

pics.stems=(st,ctl)=>{
  const Q=[['Running','shoe'],['running','shoe'],['run','shoe']],P=[['Red','shoes','for','running'],['red','shoes','for','running'],['red','shoe','for','run']],M=[[],[[0,3]],[[0,3],[1,1]]],T=['0 of 2 words match. “R” is not “r”.','1 of 2 match. “shoe” is not “shoes”.','2 of 2 match: the endings are gone.'];
  st.innerHTML='<div class="d04-ro" style="top:5cqw"></div><svg class="d04-ln" viewBox="0 0 100 19.4" aria-hidden="true"></svg><div class="d04-ro" style="top:36cqw"></div><div class="pap d04-n" style="top:50cqw;height:11cqw"></div>';const r=$$('.d04-ro',st),g=$('.d04-ln',st),n=$('.d04-n',st);
  return states(ctl,['As written','Small letters','Stems'],i=>{[Q,P].forEach((X,k)=>{r[k].innerHTML=X[i].map((w,j)=>`<b${M[i].some(m=>m[k]===j)?' class="y"':''}>${w}</b>`).join('')});const s=st.getBoundingClientRect(),x=(k,j)=>{const q=r[k].children[j],b=q.getBoundingClientRect();return s.width?(b.left+b.width/2-s.left)/s.width*100:50};
    g.innerHTML=M[i].map(([a,b])=>`<path d="M${x(0,a)} 0L${x(1,b)} 19.4"/>`).join('');$$('path',g).forEach(e=>go(e,[{strokeDashoffset:70,strokeDasharray:70},{strokeDashoffset:0,strokeDasharray:70}],{duration:700}));$$('path',g).forEach(e=>e.style.strokeDasharray='none');n.textContent=T[i]},2300)};

/* 300 questions: found by both 216, only by words 26, only by meaning 22, by neither 36 */
pics.venn=(st,ctl)=>{
  const T=['“PPM1D”: a rare name. Words find it, meaning does not.','“Bcl2” in the question, “BCL-2” on the page. Only meaning finds it.','Together they find 264 of 300.'];
  st.innerHTML='<div class="pap d04-v"><svg viewBox="0 0 92 38" aria-hidden="true"><circle class="a" cx="36" cy="19" r="17" fill="#d63c1a"/><circle class="b" cx="56" cy="19" r="17" fill="#2a5296"/><g class="x"><text class="n" x="26" y="19.5">26</text><text x="26" y="25">only</text></g><g><text class="n" x="46" y="19.5">216</text><text x="46" y="25">both</text></g><g class="y"><text class="n" x="66" y="19.5">22</text><text x="66" y="25">only</text></g><text x="9.5" y="6" style="fill:#a32209;font-weight:700">Words</text><text x="80.5" y="6" style="fill:#2a5296;font-weight:700">Meaning</text></svg></div><div class="pap d04-n" style="top:45cqw;height:16cqw"></div>';
  const a=$('.a',st),b=$('.b',st),x=$('.x',st),y=$('.y',st),n=$('.d04-n',st);
  return states(ctl,['Words','Meaning','Both'],i=>{a.setAttribute('fill-opacity',i===1?.08:.38);b.setAttribute('fill-opacity',i===0?.08:.38);x.style.opacity=i===1?.12:1;y.style.opacity=i===0?.12:1;n.textContent=T[i]},2600)};

pics.fill=el=>lineChart(el,{title:'BM25 levels off, a plain count does not',name:'Times',labels:['0','1','2','3','4','5','6','7','8','9','10'],series:[{name:'BM25',data:[0,1,1.38,1.57,1.69,1.77,1.83,1.88,1.91,1.94,1.96]},{name:'Straight line',data:[0,1,2,3,4,5,6,7,8,9,10],old:true}],source:'Calculated for a page of average length, k1 = 1.2.'});
pics.hits=el=>rankChart(el,{title:'Rarity gives the largest jump',name:'Method',unit:'%',hot:'BM25',rows:[['Count',18.3],['TF-IDF',68.7],['BM25',80.7],['BM25 + stems',84]],source:'300 questions of SciFact, 5,183 texts. A right text among the first ten.'});

DAY(4,{pics,src:['Measured on 25 Dec 2026 on 241,787 pages of Simple English Wikipedia (2023-11-01, wikimedia/wikipedia on Hugging Face) with BM25, k1 = 1.2 and b = 0.75','Hits in the first ten: SciFact from the BEIR collection, 5,183 texts and 300 test questions (BeIR/scifact on Hugging Face). Search by meaning: all-MiniLM-L6-v2, texts cut at 256 tokens','Rare words count more: Spärck Jones 1972, https://doi.org/10.1108/eb026526','BM25: Robertson and others, Okapi at TREC-3, 1994, https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/okapi_trec3.pdf','Default settings: https://www.elastic.co/guide/en/elasticsearch/reference/current/index-modules-similarity.html and https://lucene.apache.org/core/9_0_0/core/org/apache/lucene/search/similarities/BM25Similarity.html'],cards:[
 {kind:'cover',pic:'balance',t:'Rare words find the page',p:'“the” weighs almost nothing. “eiffel” tips the scale.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'noise',t:'Plain counting rewards “the”',p:'Who built the Eiffel Tower? Count the words, and a long list wins.',deep:`
  <h3>In plain words</h3><p>You ask a librarian for a book on the Eiffel Tower. They bring the thickest book in the house, because it has the word “the” most often. That is search by plain counting.</p>
  <h3>What happened here</h3><p>We searched all 241,787 pages of the Simple English Wikipedia for “who built the eiffel tower”. The score was: how often do these five words stand on the page?</p>
  <table class="r-num"><thead><tr><th>Word</th><th>The winner</th><th>Eiffel Tower</th></tr></thead><tbody><tr><th>the</th><td>1,149</td><td>109</td></tr><tr><th>who</th><td>83</td><td>2</td></tr><tr><th>built</th><td>1</td><td>7</td></tr><tr><th>tower</th><td>0</td><td>24</td></tr><tr><th>eiffel</th><td>0</td><td>17</td></tr></tbody></table>
  <p>The winner is a list of characters from a series of books. It is 15,920 words long and never mentions the tower.</p>
  <h3>Words you should know</h3><ul><li><b>Term frequency (TF):</b> how often a word stands on one page.</li><li><b>Bag of words:</b> the page as a list of counts. The order of the words is gone.</li></ul>
  <p>Two things are wrong with the plain count. All words weigh the same, and long pages have more of everything. The next cards repair both.</p>
  <p class="take">The most common words say the least about a page.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'rare',t:'Rare words weigh more',p:'The fewer pages have a word, the more it tells you.',deep:`
  <h3>In plain words</h3><p>“The thief had two legs” does not help the police. “The thief had a green beard” does. A sign that fits only a few is worth more.</p>
  <h3>How it is measured</h3><p>Count the pages that have the word at least once. This is the document frequency, n. Then turn it round: few pages, high weight. The result is the inverse document frequency, IDF. Karen Spärck Jones published the idea in 1972.</p>
  <pre><code>from math import log
N = 241787   <i># all pages</i>

def idf(n):
  return log(1 + (N-n+.5) / (n+.5))

idf(218179)  <i># the     0.10</i>
idf(6911)    <i># built   3.55</i>
idf(1286)    <i># tower   5.24</i>
idf(66)      <i># eiffel  8.20</i></code></pre>
  <h3>Why the logarithm?</h3><p>Without it, “eiffel” would weigh 3,300 times as much as “the”, and one rare word would decide everything. The logarithm turns “ten times rarer” into “about 2.3 points more”.</p>
  <h3>TF-IDF</h3><p>Multiply the two: how often is it here (TF), and how rare is it elsewhere (IDF)? Add this up for all words of the question.</p>
  <h3>Where it bites</h3><ul><li>The weight belongs to your collection, not to the language. In a folder with only tower documents, “tower” weighs almost nothing.</li><li>A typing mistake is very rare, so it gets a very high weight. If it matches a page with the same mistake, that page jumps up.</li></ul>
  <p class="take">Nobody has to write a list of unimportant words. The counts find them.</p>`},

 {lv:'Starter',tone:'ask',lab:'search',t:'Search it yourself',p:'Eight small pages. Change the question, then change the method.',deep:`
  <h3>What you see</h3><p>Each word of the question has a colour and a weight. The bars show which word brought how many points. All of it is calculated on this page, while you type. The eight pages are short examples.</p>
  <h3>Try these</h3><ul><li><b>what does the red panda eat in the day</b> with Count: the bakery wins with “the”, “in” and “day”. With TF-IDF the red panda comes first.</li><li><b>physician</b>: no page has the word, so there is nothing to find.</li><li><b>pandas</b>: also nothing. The pages say “panda”. Card 9 looks at this.</li></ul>
  <h3>The same in Python</h3><pre><code>from sklearn.feature_extraction.text \\
  import TfidfVectorizer

docs = ["the iron tower in paris",
  "the baker and the oven",
  "the red panda"]
v = TfidfVectorizer()
X = v.fit_transform(docs)
q = v.transform(["red tower"])
(X @ q.T).toarray().round(2)
<i># [[0.34], [0.], [0.46]]</i></code></pre>
  <p>scikit-learn uses a slightly different IDF, and it scales each page to length 1. The third text wins because it is shorter.</p>
  <p class="take">You can read off why a page won: this word, this many points. With vectors from a neural network you cannot.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'jar',t:'The tenth time adds little',p:'A plain count runs over. BM25 fills up and stops.',deep:`
  <h3>In plain words</h3><p>The first spoon of sugar changes your tea. The tenth you hardly notice. It is the same with a word on a page: once is news, twice is stronger, 195 times is not 195 times better.</p>
  <h3>Why this matters: a real failure</h3><p>With plain TF-IDF our question about the Eiffel Tower brings up “List of castles in Spain”. That page has “tower” 195 times and “eiffel” not once. The page “Eiffel Tower” comes second. With BM25 it comes first.</p>
  <h3>The curve</h3><div data-live="fill"></div>
  <pre><code>def fill(tf, k=1.2):
  return tf * (k + 1) / (tf + k)

fill(1), fill(5), fill(195)
<i># 1.0   1.77   2.19</i></code></pre>
  <p>The result can never pass k + 1, here 2.2. The setting is called k1. A small k1 fills up at once: then only “is the word there?” counts. A large k1 comes close to plain counting.</p>
  <h3>A nice side effect</h3><p>Take two words of the same weight. A page of average length that has both once gets 2.0. A page that has only one of them, ten times, gets 1.96. So BM25 likes pages that cover the whole question.</p>
  <p class="take">Repeating a keyword a hundred times is no trick to win a BM25 search.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'toll',t:'Long pages pay a toll',p:'Three hits in a short page mean more than in a long one.',deep:`
  <h3>In plain words</h3><p>Three people in red on a bus: you notice. Three people in red in a stadium: you do not. The same number means less in a larger crowd.</p>
  <h3>How it works</h3><p>BM25 compares each page with the average length, here 181 words. In a page of twice that length, each hit fills the jar more slowly. In a short page it fills faster.</p>
  <pre><code>def part(tf, size, k=1.2, b=0.75):
  long = 1 - b + b * size
  return tf*(k+1) / (tf + k*long)

<i># size = length / average</i>
part(3, 0.5)  <i># 1.76</i>
part(3, 1)    <i># 1.57</i>
part(3, 2)    <i># 1.29</i></code></pre>
  <h3>The setting b</h3><p>b = 0 ignores the length. b = 1 counts it in full. The usual 0.75 stands between them, because a page can be long for two reasons: it repeats itself, or it says more.</p>
  <h3>Does it help?</h3><p>That depends on the texts. Among the scientific abstracts of SciFact the lengths are alike, and b hardly mattered: with b = 0 a right text was in the first ten for 78.7% of the questions, with b = 0.75 for 80.7%.</p>
  <h3>In a RAG system</h3><p>If you cut all documents into chunks of the same size, b has little to do. If titles, notes and long pages stand in one index, it matters much more.</p>
  <p class="take">k1 asks: how much does repeating help? b asks: how much does length hurt?</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'drawers',t:'The index opens few drawers',p:'One drawer for each word. The rest of the pages stay untouched.',deep:`
  <h3>In plain words</h3><p>At the back of a cookbook there is a list: “ginger: pages 12, 40, 77”. You do not read the whole book to find ginger. A search engine makes such a list for every word. It is called an inverted index.</p>
  <h3>What is in a drawer</h3><p>For each page with the word: the page number, and how often it stands there. That is all BM25 needs, with the length of each page.</p>
  <pre><code>from collections import Counter

docs = ["the iron tower in paris",
  "the baker and the oven",
  "the red panda"]

index = {}
for i, d in enumerate(docs):
  for w, n in Counter(d.split()).items():
    index.setdefault(w, []).append((i, n))

index["tower"]  <i># [(0, 1)]</i>
index["the"]    <i># [(0, 1), (1, 2), (2, 1)]</i></code></pre>
  <h3>The numbers</h3><table class="r-num"><thead><tr><th>Drawer</th><th>Pages inside</th></tr></thead><tbody><tr><th>eiffel</th><td>66</td></tr><tr><th>tower</th><td>1,286</td></tr><tr><th>either of them</th><td>1,305</td></tr><tr><th>the</th><td>218,179</td></tr></tbody></table>
  <h3>And the full drawer?</h3><p>Common words cost the most work and bring the fewest points. Older systems threw them out as “stop words”. Modern engines keep them, but skip pages that cannot reach the top ten any more. So “to be or not to be” can still be found.</p>
  <p class="take">Keyword search needs no GPU and no model. That is why it is still everywhere.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'bloom',t:'Each part earns its place',p:'How often is a right page among the first ten?',deep:`
  <h3>The test</h3><p>SciFact has 300 scientific claims and 5,183 short texts. People marked which texts belong to which claim. We searched with each claim and looked at the first ten results.</p>
  <div data-live="hits"></div>
  <h3>The whole formula</h3><pre><code>from math import log

def bm25(q, doc, docs, k=1.2, b=.75):
  N = len(docs)
  avg = sum(map(len, docs)) / N
  s = 0
  for w in q:
    n = sum(w in d for d in docs)
    tf = doc.count(w)
    idf = log(1 + (N-n+.5) / (n+.5))
    long = 1 - b + b*len(doc)/avg
    s += (idf * tf*(k+1)
          / (tf + k*long))
  return s</code></pre>
  <p>Read it as three questions for each word. Is it rare (idf)? Is it here, and more than once (tf)? Is the page long (long)?</p>
  <h3>The name</h3><p>BM means “best matching”, and 25 is the number of the try. It comes from the Okapi system in London and was shown in 1994. Lucene and Elasticsearch use it by default, with k1 = 1.2 and b = 0.75.</p>
  <h3>Should you tune it?</h3><p>Try it, but expect little. On the same test, k1 between 0.9 and 2 gave 80.0% to 80.7%. A better word cutter (next card) gave more.</p>
  <p class="take">BM25 has two knobs and no training. Always measure a new search against it.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'stems',t:'The word cutter decides',p:'BM25 compares letters. One “s” too many, and nothing matches.',deep:`
  <h3>In plain words</h3><p>A key opens a lock only if every tooth fits. For BM25, “shoe” and “shoes” are two different keys.</p>
  <h3>What a search engine does first</h3><ol><li>Cut the text into words.</li><li>Make all letters small.</li><li>Cut off endings (stemming), if you switch it on for your language.</li></ol>
  <p>It does the same with the question. Both sides must go through the same steps, or they never meet.</p>
  <pre><code>import snowballstemmer as sb
s = sb.stemmer("english")

s.stemWords(["shoes", "running",
             "ran", "university",
             "universal"])
<i># ['shoe', 'run', 'ran',</i>
<i>#  'universiti', 'universal']</i></code></pre>
  <p>“ran” stays “ran”: a stemmer only cuts, it does not know grammar. The lemmas of day 3 would find “run”, but they take longer.</p>
  <h3>Does it help?</h3><p>On SciFact, stemming and dropping stop words took the hits from 80.7% to 84.0%. That is more than any setting of k1 or b that we tried.</p>
  <h3>Where it bites</h3><ul><li><b>Keys.</b> A usual word cutter splits PROJ-273 into “proj” and “273”. Then every page with “273” gets points. Keep such keys whole in a field of their own.</li><li><b>Other languages.</b> German glues words together, and Chinese has no spaces. They need their own cutters.</li><li><b>Not the tokenizer of the LLM.</b> Here you want whole words, not the pieces of day 2.</li></ul>
  <p class="take">If a search misses a page that is clearly there, look at the word cutter first.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'venn',t:'It cannot read meaning',p:'Words and meaning miss different pages. Each finds some alone.',deep:`
  <h3>The test</h3><p>The same 300 claims, two searches: BM25, and a small embedding model (all-MiniLM-L6-v2) that compares vectors. When was a right text among the first ten?</p>
  <table class="r-num"><thead><tr><th>Found by</th><th>Claims</th></tr></thead><tbody><tr><th>both</th><td>216</td></tr><tr><th>only BM25</th><td>26</td></tr><tr><th>only vectors</th><td>22</td></tr><tr><th>neither</th><td>36</td></tr></tbody></table>
  <p>In total BM25 found 242 and the model 238. A method from 1994, without any training, keeps up with this small network. Larger models do better, and other texts give other numbers.</p>
  <h3>Two real cases</h3><ul><li><b>“Activation of PPM1D suppresses p53 function.”</b> PPM1D is the name of a gene, and very rare. For BM25 that is a gift. The embedding model did not have the right text in its first ten.</li><li><b>“Silencing of Bcl2 is important ... of tumors.”</b> The right text writes BCL-2, with a hyphen. The word cutter makes two words of it, “bcl” and “2”. So BM25 misses the match, and the vectors find it.</li></ul>
  <h3>Which one for your RAG system?</h3><table><thead><tr><th>People search for</th><th>Good at it</th></tr></thead><tbody><tr><th>names, codes, error messages</th><td>BM25</td></tr><tr><th>a question in their own words</th><td>vectors</td></tr><tr><th>both, as in most systems</th><td>both, then merge (days 160 and 161)</td></tr></tbody></table>
  <p class="take">BM25 finds what you typed. Vectors find what you may have meant. Tomorrow: how a word gets such a vector.</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['Which word helps a search most?',[['The one that stands in most pages',0,'That is “the”. It fits every page, so it tells you nothing.'],['The one that few pages have',1,'Yes. “eiffel” is on 66 of 241,787 pages, so it points straight at them.'],['The first word of the question',0,'BM25 does not know the order. Only counts matter.']]],
  ['A page repeats your word 200 times. What does BM25 do?',[['It gives 200 times the points',0,'That is plain counting. In BM25 the jar is nearly full after a few.'],['It gives a bit more than for 5 times',1,'Yes. 5 times gives 1.77, and the ceiling is 2.2.'],['It removes the page as spam',0,'BM25 removes nothing. Repeating just stops paying off.']]],
  ['You search “doctor”. A page only says “physician”. Does BM25 find it?',[['Yes, they mean the same',0,'BM25 knows no meaning. It compares letters.'],['No, the letters differ',1,'Yes. For this you need synonyms or vectors.'],['Yes, stemming joins them',0,'Stemming only cuts endings. “physician” never becomes “doctor”.']]]]},

 {kind:'end',t:'Rare, present, not too long',p:'Three small ideas, and search still runs on them.'}
]});
}
