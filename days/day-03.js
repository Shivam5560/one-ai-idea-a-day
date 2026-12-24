// Day 3. Measured on 24 Dec 2026 with spaCy 3.8 and its small English pipeline en_core_web_sm 3.8.0. Every label in the pictures is the real output of that pipeline.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d03-bd{position:absolute;left:50%;bottom:150px;translate:-50% 0;width:min(90vw,440px,44vh);height:min(66vw,320px,32vh);container-type:size;color:var(--ink)}.d03-bd>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.d03-p{position:absolute;left:0;right:0;top:0;height:80cqh;border-radius:4cqw}
.d03-p>*{position:absolute;transition:opacity .35s,transform .6s var(--spring)}.d03-p .off{opacity:0;transform:translateY(-5cqh)}.d03-p b{top:33cqh;height:18cqh;display:grid;place-items:center;font:700 max(16px,6.6cqw)/1 Figtree,sans-serif}.d03-p i{top:33cqh;height:18cqh;border:2px solid #8d97a3;border-radius:2cqw}.d03-p em{top:56cqh;font:700 max(13px,4cqw)/1.5 Figtree,sans-serif;text-align:center;color:#fff;border-radius:99px}.d03-p u{top:31cqh;height:22cqh;border-radius:2.4cqw;background:#ffd257}.d03-p svg{left:0;top:4cqh;width:100%;height:27cqh;overflow:visible}
.d03-go{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d03-l{left:0;right:0;display:flex;justify-content:center}.d03-l span{background:var(--paper);height:12cqw;display:grid;place-items:center;font:700 6.6cqw/1 Figtree,sans-serif;padding:0;margin-left:0;transition:margin .55s var(--spring),padding .4s,border-radius .4s,background .3s}.d03-l .s{padding-left:1.8cqw;margin-left:2cqw;border-radius:2cqw 0 0 2cqw}.d03-l .e{padding-right:1.8cqw;border-radius:0 2cqw 2cqw 0}.d03-l .s.e{border-radius:2cqw}.d03-l .h{background:#ffd257}
.d03-n{left:6cqw;right:6cqw;padding:2.4cqw 4cqw;text-align:center;font-weight:600;display:grid;place-items:center}
.d03-w{left:3cqw;right:3cqw;top:8cqw;height:36cqw;display:grid;grid-template-columns:repeat(6,1fr);gap:1.4cqw}.d03-w div{display:grid;grid-template-rows:11cqw 1fr;gap:1.4cqw}.d03-w em{font-style:normal;font-weight:700;display:grid;place-items:center;border-radius:2cqw;color:#fff;transition:transform .5s var(--spring),opacity .3s}.d03-w b{display:grid;place-items:center;font:700 5.4cqw/1 Figtree,sans-serif}.d03-w .no{opacity:0;transform:translateY(11cqw)}
.d03-b{display:flex;gap:7px}.d03-b .pill{flex:1;padding-inline:4px;font-size:14px;background:#efe8d8;color:var(--ink)}.d03-b .pill[aria-pressed=true]{background:var(--ink);color:#fff}.d03-o{display:flex;flex-wrap:wrap;gap:8px 6px;align-content:start;min-height:172px}.d03-o span{padding:5px 9px;border-radius:9px;background:#efe8d8;font-weight:700;line-height:1.25;text-align:center}.d03-o small{display:block;font-size:13px;font-weight:600}.d03-k{font-size:15px;font-weight:600;color:var(--grey)}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
.d03-t{left:4cqw;right:4cqw;top:4cqw;height:42cqw}.d03-t svg{position:absolute;inset:0;width:100%;height:100%}.d03-t path{stroke:#8d97a3;stroke-width:.7;transition:opacity .5s}.d03-t b{position:absolute;translate:-50% -50%;padding:1.2cqw 1.5cqw;border-radius:1.8cqw;background:#dbe6f8;font:700 4.4cqw/1.1 Figtree,sans-serif;transition:left .9s var(--spring),top .9s var(--spring),background .3s,color .3s}.d03-t b.h{background:var(--pop);color:#fff}.d03-t b.v{background:#ffd257}
.d03-r{left:0;right:0;display:flex;justify-content:center;gap:1.4cqw}.d03-r div{position:relative;width:18.4cqw;text-align:center}.d03-r b{display:grid;place-items:center;height:11cqw;border-radius:2cqw;background:var(--paper);font:700 4.7cqw/1 Figtree,sans-serif;transition:background .3s,border-radius .3s,box-shadow .3s,color .3s}.d03-r small{display:block;margin-top:1cqw;font-size:max(13px,3.7cqw);font-weight:700;color:#0b2239;background:#ffe7a0;border-radius:99px;transition:opacity .3s,transform .4s var(--spring)}.d03-r small.no{opacity:0;transform:translateY(-3cqw)}.d03-r .j b{border-radius:2cqw 0 0 2cqw;box-shadow:1.6cqw 0 0 var(--c)}
.d03-id{left:8cqw;right:8cqw;top:4.5cqw;height:44.5cqw;padding:2cqw 4cqw;text-align:center;font-weight:600}.d03-id>b{display:block;font:800 9cqw/1.15 Gabarito,sans-serif}.d03-id>b i{font-style:normal;color:var(--pop)}.d03-id div{display:grid;grid-template-columns:1fr 1fr;gap:1.4cqw;margin-top:1cqw}.d03-id span{background:#efe8d8;border-radius:2cqw;padding:.9cqw;line-height:1.25}.d03-id span b{display:block;font-weight:700;font-size:1.15em}.d03-id span.h{background:#ffd257}
.d03-h{left:4cqw;right:4cqw;top:4cqw;height:41cqw}.d03-h svg{width:100%;height:100%;display:block}.d03-h text{font:700 4.3px Figtree,sans-serif;fill:#0b2239}.d03-h .w{fill:#fff}.d03-h g{transition:opacity .4s}.d03-h .f{fill:none;stroke:#e8431f;stroke-width:1.1;stroke-dasharray:3 2.5}.on .d03-h .f{animation:flow 1.4s linear infinite}
.d03-s{top:4cqw;height:27cqw;padding:2cqw 3cqw;font-weight:600}.d03-s p{color:var(--grey)}.d03-s div{display:flex;flex-direction:column-reverse;align-items:flex-start;gap:.7cqw;margin-top:.6cqw}.d03-s div.x{flex-direction:row;gap:1.4cqw;flex-wrap:wrap}.d03-s b{padding:.4cqw 2cqw;border-radius:1.4cqw;background:#dbe6f8;line-height:1.25}
.d03-a{left:4cqw;right:4cqw;top:33cqw;height:27.5cqw}.d03-a svg{width:100%;height:100%;display:block}.d03-a text{font:700 4.3px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d03-a path{fill:none;stroke:#e8431f;stroke-width:.8}.d03-a .ar{fill:#e8431f;stroke:none}.d03-a .i{font-weight:600;fill:#5b6577;text-anchor:start}
.d03-m{left:4cqw;right:4cqw;top:4cqw;height:57cqw;display:grid;grid-template-rows:auto repeat(4,1fr);align-items:center;color:#fff;font-weight:700;text-align:left}.d03-m>p{justify-self:center;background:var(--paper);color:var(--ink);border-radius:99px;padding:1cqw 4cqw;font-weight:600}.d03-m>div{display:grid;grid-template-columns:5.4em 1fr 3em;align-items:center;background:rgba(8,20,36,.82);border-radius:3cqw;padding:2cqw 3cqw}.d03-m span{display:grid;grid-template-columns:repeat(20,1fr);gap:.5cqw}.d03-m i{height:5cqw;border-radius:1cqw;background:#33447a;transition:background .3s}.d03-m i.l{background:#ffd257}.d03-m b{text-align:right}
</style>`);
const pics={},hop=e=>{e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop')};
const KIND={NOUN:'#2a5296',PROPN:'#2a5296',VERB:'#d63c1a',AUX:'#a13a63',ADJ:'#1f7a63',DET:'#5b6577',PRON:'#7a4fb0',ADP:'#8a5c08',PART:'#8a5c08',NUM:'#1f7a63',SYM:'#5b6577',PUNCT:'#5b6577'};

/* cover: four layers settle on one line. Real output for "Marie moved to Paris" */
pics.board=p=>{
  const X=[3,27.5,57,73],B=[22.5,27.5,14,24],K=['PROPN','VERB','ADP','PROPN'],c=X.map((x,i)=>x+B[i]/2),arc=(a,b,h)=>`<path d="M${c[a]} 26C${c[a]} ${h} ${c[b]} ${h} ${c[b]} 25" fill="none" stroke="#e8431f" stroke-width="1.3"/><path d="M${c[b]} 28l-2.2-5h4.4z" fill="#e8431f"/>`;
  p.innerHTML=land('noon',{w:900,h:1100,seed:21,hy:.6,sun:[250,480,48],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.36,hy,s,o),near:(c,w,h)=>`<path fill="${c.m}" d="M0 ${h}V${h*.61}Q${w*.3} ${h*.64} ${w*.6} ${h*.61}T${w} ${h*.62}V${h}Z"/><path fill="${c.n}" d="M0 ${h}V${h*.74}Q${w*.35} ${h*.77} ${w*.6} ${h*.745}T${w} ${h*.75}V${h}Z"/>`})
   +`<div class="d03-bd"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M14 70h5v36h-5zM81 70h5v36h-5z" fill="#1b3663"/></svg><div class="pap d03-p">${[0,3].map(i=>`<u class="off" style="left:${X[i]-.6}%;width:${B[i]+1.2}%"></u>`).join('')}${X.map((x,i)=>`<i class="off" style="left:${x}%;width:${B[i]}%"></i><b style="left:${x}%;width:${B[i]}%">${['Marie','moved','to','Paris'][i]}</b><em class="off k" style="left:${x+(i===2?-1.5:0)}%;width:${B[i]+(i===2?3:0)}%;background:${KIND[K[i]]}">${['name','verb','prep','name'][i]}</em>`).join('')}<svg class="off" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">${arc(1,0,4)}${arc(1,2,8)}${arc(2,3,8)}</svg></div></div><button class="pill d03-go">Add the next step</button>`;
  const L=[$$('.d03-p i',p),$$('.d03-p em',p),$$('.d03-p svg',p),$$('.d03-p u',p)],T=['Cut into words','Name the kinds','Link the words','Mark the names'],b=$('.d03-go',p);let n=0;
  const show=k=>{n=k;L.forEach((a,i)=>a.forEach(e=>e.classList.toggle('off',i>=k)));b.textContent=k<4?T[k]:'Start again'};
  const run=runner(async s=>{for(let k=0;k<=4;k++){show(k);await s.w(1050)}});show(4);b.onclick=()=>{run.stop();show(n>3?0:n+1)};return run};

pics.cut=(st,ctl)=>{
  const R=[['(','Do','n\'t','go','to','the'],['U.K.','!',')']],S=[[[0,3,4,5],[0]],[[0,1,3,4,5],[0,1,2]],[[0,1,2,3,4,5],[0,1,2]]],H=[[[],[]],[[0],[1,2]],[[1,2],[0]]],T=['First, cut at every space.','Then peel signs off both ends.','A list of exceptions: Don\'t is two words, U.K. stays one.'];
  st.innerHTML=R.map((r,i)=>`<div class="d03-l" style="top:${6+i*15}cqw">${r.map(w=>`<span>${w}</span>`).join('')}</div>`).join('')+'<div class="pap d03-n" style="top:39cqw;height:21cqw"></div>';const l=$$('.d03-l',st).map(e=>$$('span',e)),n=$('.d03-n',st);
  return states(ctl,['Spaces','Edges','Exceptions'],i=>{l.forEach((r,k)=>r.forEach((e,j)=>{e.classList.toggle('s',S[i][k].includes(j));e.classList.toggle('e',j===r.length-1||S[i][k].includes(j+1));e.classList.toggle('h',H[i][k].includes(j))}));n.textContent=T[i]},2200)};

pics.kinds=(st,ctl)=>{
  const W=[['She','PRON','she'],['ca','AUX','can'],['n\'t','PART','not'],['book','VERB','book'],['the','DET','the'],['book','NOUN','book']],T=['Two times “book”. Are they the same?','The first is a verb, the second a noun.','“ca” goes back to “can”, “n\'t” to “not”.'];
  st.innerHTML=`<div class="d03-w">${W.map(w=>`<div><em style="background:${KIND[w[1]]}">${w[1]}</em><b class="pap">${w[0]}</b></div>`).join('')}</div><div class="pap d03-n" style="top:47.5cqw;height:13cqw"></div>`;const e=$$('.d03-w em',st),b=$$('.d03-w b',st),n=$('.d03-n',st);
  return states(ctl,['Words','Kinds','Basic form'],i=>{e.forEach((x,j)=>{x.style.transitionDelay=i===1?j*90+'ms':'0ms';x.classList.toggle('no',i<1)});b.forEach((x,j)=>{const t=W[j][i>1?2:0];x.style.background=i<2&&W[j][0]==='book'?'#ffd257':i>1&&W[j][0]!==t&&j?'#ffd257':'';if(x.textContent!==t){x.textContent=t;hop(x)}});n.textContent=T[i]},2300)};

/* [word, kind, link, head, name] exactly as spaCy gives them */
const SEN=[['Shop',[['Apple','PROPN','nsubj',2,'ORG'],['is','AUX','aux',2],['buying','VERB','ROOT',2],['a','DET','det',5],['small','ADJ','amod',5],['shop','NOUN','dobj',2],['in','ADP','prep',2],['Berlin','PROPN','pobj',6,'GPE'],['.','PUNCT','punct',2]]],
 ['Gift',[['The','DET','det',1],['teacher','NOUN','nsubj',2],['gave','VERB','ROOT',2],['Asha','PROPN','dative',2,'PERSON'],['a','DET','det',6],['new','ADJ','amod',6],['book','NOUN','dobj',2],['in','ADP','prep',2],['March','PROPN','pobj',7,'DATE'],['.','PUNCT','punct',2]]],
 ['Money',[['Google','PROPN','nsubj',1,'ORG'],['paid','VERB','ROOT',1],['$','SYM','quantmod',4,'MONEY'],['5','NUM','compound',4,'MONEY'],['million','NUM','dobj',1,'MONEY'],['for','ADP','prep',1],['a','DET','det',8],['tiny','ADJ','amod',8],['startup','NOUN','pobj',5],['.','PUNCT','punct',1]]]];
pics.views=el=>{
  el.innerHTML='<div class="d03-b" role="group" aria-label="Sentences"></div><div class="d03-b" role="group" aria-label="Views"></div><div class="d03-o"></div><p class="d03-k" role="status"></p>';const[a,b]=$$('.d03-b',el),o=$('.d03-o',el),k=$('.d03-k',el);let s=0,v=1;
  const T=['Each box is one token. The full stop is one too.','PROPN is a name word, ADP a small link word.','Each word hangs on one other word. One is the root.','ORG is a firm, GPE a place with a government.'];
  const draw=()=>{const w=SEN[s][1],g=[];w.forEach((x,i)=>{if(v===3&&x[4]&&i&&w[i-1][4]===x[4])g.at(-1)[0]+=' '+x[0];else g.push([x[0],...x.slice(1)])});
    o.innerHTML=g.map(x=>{const c=v===1?KIND[x[1]]:v===3&&x[4]?'#d63c1a':'',l=v===1?x[1]:v===2?(x[2]==='ROOT'?'root':'on “'+w[x[3]][0]+'”'):v===3?x[4]||'':'';return`<span style="${c?`background:${c};color:#fff`:v===2&&x[2]==='ROOT'?'background:#ffd257':''}">${esc(x[0])}${l?`<small>${l}</small>`:''}</span>`}).join('');k.textContent=T[v]};
  const A=btns(a,SEN.map(x=>x[0]),i=>{s=i;draw()}),B=btns(b,['Words','Kinds','Links','Names'],i=>{v=i;draw()});A.show(0);B.show(1);draw();return null};

pics.tree=(st,ctl)=>{
  const W=[['The',7.5,2],['small',21,2],['dog',34.5,3],['chased',50,3],['a',63,6],['red',72.5,6],['ball',84.5,3]],P=[[12,34],[29,34],[22,21],[46,8],[62,34],[80,34],[70,21]],T=['On the page, words stand in a line.','Each word hangs on the word it belongs to.','Who chased? The dog. What? The ball.'];
  st.innerHTML=`<div class="pap d03-t"><svg viewBox="0 0 92 42" aria-hidden="true">${W.map((w,i)=>i===3?'':`<path d="M${P[i][0]} ${P[i][1]}L${P[w[2]][0]} ${P[w[2]][1]}"/>`).join('')}</svg>${W.map(w=>`<b>${w[0]}</b>`).join('')}</div><div class="pap d03-n" style="top:48.5cqw;height:12cqw"></div>`;const b=$$('.d03-t b',st),l=$$('.d03-t path',st),n=$('.d03-n',st);
  return states(ctl,['Line','Tree','Who and what'],i=>{b.forEach((e,j)=>{const[x,y]=i?P[j]:[W[j][1],21];e.style.left=x+'cqw';e.style.top=y+'cqw';e.classList.toggle('v',i>0&&j===3);e.classList.toggle('h',i>1&&(j===2||j===6))});l.forEach(e=>e.style.opacity=i?1:0);n.textContent=T[i]},2300)};

pics.spans=(st,ctl)=>{
  const R=[[['Marie','begin','PERSON'],['Curie','last','PERSON'],['moved','out'],['from','out']],[['Warsaw','single','GPE'],['to','out'],['Paris','single','GPE'],['in','out'],['1891','single','DATE']]],C={PERSON:'#ffd257',GPE:'#9fe0c8',DATE:'#ffb39c'};
  st.innerHTML=R.map((r,k)=>`<div class="d03-r" style="top:${6+k*20}cqw">${r.map(w=>`<div style="--c:${C[w[2]]||'transparent'}"><b>${w[0]}</b><small class="no"></small></div>`).join('')}</div>`).join('')+'<div class="pap d03-n" style="top:47.5cqw;height:13cqw"></div>';
  const d=$$('.d03-r>div',st),A=R.flat(),n=$('.d03-n',st),T=['Can you see the names?','At each word it makes one move.','“Begin” and “last” become one name.'];
  return states(ctl,['Text','Moves','Names'],i=>{d.forEach((e,j)=>{const w=A[j],b=$('b',e),s=$('small',e);s.style.transitionDelay=b.style.transitionDelay=i===1?j*170+'ms':'0ms';b.style.background=i>1&&w[2]?C[w[2]]:i===1&&w[1]!=='out'?'#fff3c9':'';e.classList.toggle('j',i>1&&j===0);if(i)s.textContent=i===1?w[1]:w[2]||'';s.classList.toggle('no',!i||i>1&&(!w[2]||j===1));s.style.translate=i>1&&!j?'9.9cqw 0':''});n.textContent=T[i]},2700)};

/* the four signs that the net reads for each word, and what the pipeline said about made-up words */
pics.ending=(st,ctl)=>{
  const W=[['blick','ing','b','ing','VERB'],['da','xes','d','xes','NOUN'],['happe','rly','h','rly','ADV']],N=['a verb: blicking','a noun: the daxes','an adverb: happerly'];
  st.innerHTML='<div class="pap d03-id"><b></b><div><span></span><span></span><span class="h"></span><span></span></div></div><div class="pap d03-n" style="top:50.5cqw;height:10.5cqw"></div>';const b=$('.d03-id>b',st),s=$$('.d03-id span',st),n=$('.d03-n',st);
  return states(ctl,['blicking','daxes','happerly'],i=>{const w=W[i],full=w[0]+w[1];b.innerHTML=w[0]+`<i>${w[1]}</i>`;[['whole word',full],['first letter',w[2]],['last three',w[3]],['shape','x'.repeat(Math.min(4,full.length))]].forEach((q,j)=>s[j].innerHTML=`${q[0]}<b>${q[1]}</b>`);n.textContent='spaCy says '+N[i];hop(b);hop(n)},2300)};

pics.share=(st,ctl)=>{
  const box=(x,y,w,h,f,t,u,c='w')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${f}"/><text class="${c}" x="${x+w/2}" y="${y+h/2+(u?-.6:1.5)}" text-anchor="middle">${t}</text>${u?`<text class="${c}" x="${x+w/2}" y="${y+h/2+4.6}" text-anchor="middle" style="font-weight:600">${u}</text>`:''}`;
  st.innerHTML=`<div class="pap d03-h"><svg viewBox="0 0 92 41" aria-hidden="true"><g class="a"><path class="f" d="M36 11H50M36 11C44 11 42 21 50 21"/>${box(4,4,32,14,'#2a5296','Reader 1','1.57 million')}${box(50,6,38,9,'#dbe6f8','Kinds: 4,850','','k')}${box(50,17,38,9,'#dbe6f8','Links: 79,786','','k')}</g><g><path class="f" d="M36 32H50"/>${box(4,25,32,13,'#d63c1a','Reader 2','1.5 million')}${box(50,28,38,9,'#ffd257','Names','','k')}</g></svg></div><div class="pap d03-n" style="top:47.5cqw;height:13.5cqw"></div>`;const a=$('.a',st),n=$('.d03-n',st);
  return states(ctl,['Everything','Names only'],i=>{a.style.opacity=i?.18:1;n.innerHTML=i?'<span><b>46,500</b> tokens in a second</span>':'<span><b>18,900</b> tokens in a second</span>';hop(n)},2600)};

/* the moves that lead to spaCy's own tree for this sentence: S = shift, L/R = link */
pics.moves=(st,ctl)=>{
  const W=['The','dog','chased','a','ball'],X=[8,26,46,64,81],M=[['S'],['L','det',1,0],['S'],['L','nsubj',2,1],['S'],['S'],['L','det',4,3],['R','dobj',2,4]];
  st.innerHTML='<div class="pap d03-s" style="left:4cqw;width:29cqw"><p>Pile</p><div></div></div><div class="pap d03-s" style="right:4cqw;width:61cqw"><p>Still waiting</p><div class="x"></div><p class="m" role="status" style="position:absolute;left:3cqw;bottom:2cqw;color:var(--ink)"></p></div><div class="pap d03-a"><svg viewBox="0 0 92 27.5" aria-hidden="true"></svg></div>';
  const[p,q]=$$('.d03-s div',st),m=$('.m',st),g=$('.d03-a svg',st);let k=0;
  const draw=()=>{const s=[];let b=0;const A=[];let say='Two choices: pile up, or link.';for(let i=0;i<k;i++){const[t,l,h,d]=M[i];if(t==='S'){say=`Pile up “${W[b]}”`;s.push(b++)}else{A.push([h,d,l]);say=`Link: “${W[d]}” hangs on “${W[h]}”`;if(t==='L')s.pop();else s.push(b++)}}
    p.innerHTML=s.map(i=>`<b>${W[i]}</b>`).join('');q.innerHTML=W.slice(b).map(w=>`<b>${w}</b>`).join('');m.textContent=say;
    g.innerHTML=W.map((w,i)=>`<text x="${X[i]}" y="25">${w}</text>`).join('')+A.map(([h,d])=>{const a=X[h],z=X[d],y=19-Math.abs(h-d)*6.5;return`<path d="M${a} 19.5C${a} ${y} ${z} ${y} ${z} 18"/><path class="ar" d="M${z} 20.6l-1.4-3h2.8z"/>`}).join('')};
  const run=runner(async s=>{if(RM.matches){k=8;draw();return}for(k=0;k<=8;k++){draw();if(k===8)break;await s.w(1150)}});
  btns(ctl,['Next move','Start again'],i=>{run.stop();k=i?0:Math.min(8,k+1);draw()},false);draw();return run};

pics.lamps=(st,ctl)=>{
  const N=['Dates','Places','People','Firms'],V=[[100,100,100,100],[97,70,45,21],[69,38,19,33]],T=['Ravi works at Google in Berlin.','ravi works at google in berlin.','RAVI WORKS AT GOOGLE IN BERLIN.'];
  st.innerHTML=`<div class="d03-m"><p></p>${N.map(n=>`<div>${n}<span>${'<i></i>'.repeat(20)}</span><b></b></div>`).join('')}</div>`;const r=$$('.d03-m>div',st),p=$('.d03-m p',st);
  return states(ctl,['As written','all small','ALL CAPITALS'],i=>{p.textContent=T[i];r.forEach((e,j)=>{$('b',e).textContent=V[i][j]+'%';$$('i',e).forEach((x,k)=>{x.style.transitionDelay=(20-k)*12+'ms';x.classList.toggle('l',k<Math.round(V[i][j]/5))})})},2400)};

pics.score=el=>rankChart(el,{title:'Common names are found, rare kinds are not',name:'Kind',unit:'%',hot:'Product',rows:[['Money',91],['Place (GPE)',90.4],['Person',88],['Date',86.7],['Firm (ORG)',80.5],['Law',41.7],['Product',30.9]],source:'F score of en_core_web_sm 3.8.0, published by its makers. Seven of 18 kinds.'});

DAY(3,{pics,src:['Measured on 24 Dec 2026 with spaCy 3.8.21 and en_core_web_sm 3.8.0, on four processor cores','Test of small letters and capitals: 1,000 paragraphs of Simple English Wikipedia (2023-11-01). Speed: 400 paragraphs, 30,889 tokens, middle one of three runs','Scores and settings of the pipeline: the meta and config files inside en_core_web_sm 3.8.0','How the parts are connected: https://spacy.io/models#design','How the tokenizer works: https://spacy.io/usage/linguistic-features#how-tokenizer-works'],cards:[
 {kind:'cover',pic:'board',t:'spaCy reads in small steps',p:'Cut, name the kinds, link the words, mark the names.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'cut',t:'Rules cut the text first',p:'No learning here: spaces, edges, and a list of exceptions.',deep:`
  <h3>In plain words</h3><p>Think of peeling an onion. First you separate the onions (spaces). Then you take off the outer skins one by one (brackets, commas, quotes). You stop when only the core is left.</p>
  <h3>Not the tokenizer of day 2</h3><table><thead><tr><th></th><th>LLM</th><th>spaCy</th></tr></thead><tbody><tr><th>Goal</th><td>short lists of ids</td><td>words that a person knows</td></tr><tr><th>Made by</th><td>counting pairs</td><td>rules for each language</td></tr><tr><th>don't</th><td>don · 't</td><td>do · n't</td></tr><tr><th>PROJ-273</th><td>PRO · J · - · 273</td><td>PROJ-273</td></tr></tbody></table>
  <p>spaCy cuts at the grammar: “do” is a verb and “n't” means “not”. The LLM pieces do not care.</p>
  <h3>Ask why it cut</h3><pre><code>import spacy
nlp = spacy.load("en_core_web_sm")

t = "(Don't go to the U.K.!)"
nlp.tokenizer.explain(t)
<i># PREFIX (      SPECIAL-1 Do</i>
<i># SPECIAL-2 n't  TOKEN go ...</i>
<i># TOKEN U.K.  SUFFIX !  SUFFIX )</i></code></pre>
  <p class="take">spaCy never loses a sign. Put the tokens and their spaces together again, and you have the same text.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'kinds',t:'Every word gets a kind',p:'The same word can be a verb here and a noun there.',deep:`
  <h3>In plain words</h3><p>“Book a table” and “read a book”: you know the difference from the words around it. A small network does the same. This step is called part-of-speech tagging.</p>
  <h3>Three facts for each word</h3><table><thead><tr><th>Token</th><th>Kind</th><th>Fine tag</th><th>Basic form</th></tr></thead><tbody><tr><th>ca</th><td>AUX</td><td>MD</td><td>can</td></tr><tr><th>n't</th><td>PART</td><td>RB</td><td>not</td></tr><tr><th>book</th><td>VERB</td><td>VB</td><td>book</td></tr><tr><th>book</th><td>NOUN</td><td>NN</td><td>book</td></tr></tbody></table>
  <p>The basic form is called the lemma. In this pipeline it comes from tables and rules, and those need the kind first.</p>
  <pre><code>doc = nlp("She can't book the book.")
for t in doc:
    print(t.text, t.pos_,
          t.tag_, t.lemma_)</code></pre>
  <h3>Where it helps</h3><ul><li>A keyword search with lemmas finds “bought” when you look for “buy”.</li><li>Keep only nouns and names, and you have a quick list of topics.</li></ul>
  <h3>The honest part</h3><p>Its makers report 97.3% right tags. That is about one wrong word in 37. In “Book the flight.” this pipeline takes “Book” for a name, because of the capital letter.</p>`},

 {lv:'Starter',tone:'ask',lab:'views',t:'One line, four views',p:'Choose a sentence, then change the view. All labels are real.',deep:`
  <h3>One object holds it all</h3><p>spaCy gives you a “Doc”. Each step writes its results into the same Doc, and you read what you need.</p>
  <table><thead><tr><th>View</th><th>In code</th></tr></thead><tbody><tr><th>Words</th><td><code>t.text</code></td></tr><tr><th>Kinds</th><td><code>t.pos_</code></td></tr><tr><th>Links</th><td><code>t.head</code>, <code>t.dep_</code></td></tr><tr><th>Names</th><td><code>doc.ents</code></td></tr></tbody></table>
  <pre><code>doc = nlp("Apple is buying a small "
          "shop in Berlin.")
for e in doc.ents:
    print(e.text, e.label_)
<i># Apple ORG</i>
<i># Berlin GPE</i></code></pre>
  <h3>The labels are short on purpose</h3><p>Ask spaCy what one means: <code>spacy.explain("GPE")</code> gives “Countries, cities, states”.</p>
  <h3>Which steps are inside?</h3><p><code>nlp.pipe_names</code> lists them: tok2vec, tagger, parser, attribute_ruler, lemmatizer, ner. The tokenizer always runs before them and is not in the list.</p>
  <p class="take">A pipeline is a row of small workers. Each one reads the Doc, adds its notes and hands it on.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'tree',t:'Links show who did what',p:'The parser hangs each word on the word it belongs to.',deep:`
  <h3>In plain words</h3><p>Think of a mobile above a baby's bed. The verb hangs from the ceiling. The dog and the ball hang from the verb, and small words hang from them.</p>
  <h3>The names of the links</h3><table><thead><tr><th>Link</th><th>Meaning</th><th>Here</th></tr></thead><tbody><tr><th>nsubj</th><td>who does it</td><td>dog</td></tr><tr><th>dobj</th><td>what it is done to</td><td>ball</td></tr><tr><th>amod</th><td>describes a noun</td><td>small, red</td></tr><tr><th>det</th><td>the, a</td><td>The, a</td></tr></tbody></table>
  <h3>Get “who did what” in code</h3><pre><code>def who(doc):
  for v in doc:
    if v.pos_ != "VERB": continue
    s = [c for c in v.children
         if c.dep_ == "nsubj"]
    o = [c for c in v.children
         if c.dep_ == "dobj"]
    if s and o:
      print(s[0], v.lemma_, o[0])

who(nlp("The small dog chased "
        "a red ball."))
<i># dog chase ball</i></code></pre>
  <p>These triples can fill a knowledge graph (day 34). The order of the words alone would not do: in “The dog was chased by the cat”, the first noun is not the hunter. The link there is called nsubjpass.</p>
  <h3>The honest part</h3><p>About 9 of 10 links are right (89.9% with the right name, says the maker's test). In “Dogs chase red balls.” this small pipeline hangs all words on “balls”.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'spans',t:'Names are found by moves',p:'Word by word it decides: begin, last, single or out.',deep:`
  <h3>In plain words</h3><p>You read with a yellow marker in your hand. At each word you decide: put the pen down on the paper, keep drawing, lift it, or do nothing.</p>
  <h3>The moves</h3><table><thead><tr><th>Move</th><th>Means</th></tr></thead><tbody><tr><th>B, begin</th><td>a longer name starts</td></tr><tr><th>I, in</th><td>it goes on</td></tr><tr><th>L, last</th><td>it ends here</td></tr><tr><th>U, unit</th><td>a name of one word (“single” in the picture)</td></tr><tr><th>O, out</th><td>no name</td></tr></tbody></table>
  <p>B and U also choose the kind, such as B-PERSON or U-GPE. This pipeline knows 18 kinds. The step is called named entity recognition, NER.</p>
  <h3>Why not give each word a label alone?</h3><p>Because then a name could end without a beginning. With moves, only legal steps are allowed: after “begin”, only “in” or “last” can follow.</p>
  <h3>Where you would use it</h3><ul><li><b>Personal data:</b> find people and places, and hide them before a text goes to an LLM. Test it first: it will miss some.</li><li><b>RAG:</b> store the firms and dates of a chunk as metadata, then filter by them (day 109).</li></ul>
  <p class="take">NER does not look names up in a list. It judges each word by its form and its neighbours.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'ending',t:'Endings give words away',p:'spaCy has never seen “blicking”. Its ending and neighbours tell enough.',deep:`
  <h3>The test</h3><p>The full sentence was “The wug was blicking the daxes happerly.” All four strange words are made up. spaCy named the kind of each one correctly.</p><p>The ending does not work alone. In “They saw the blicking there.” spaCy called the same word a noun. There it stands after “the”.</p>
  <h3>What the network reads</h3><p>For each word, four signs are turned into numbers and mixed: the word in small letters, its first letter, its last three letters, and its shape. (The reader for kinds and links also gets two signs about spaces.)</p>
  <table><thead><tr><th>Word</th><th>Last three</th><th>Shape</th></tr></thead><tbody><tr><th>blicking</th><td>ing</td><td>xxxx</td></tr><tr><th>Delhi</th><td>lhi</td><td>Xxxxx</td></tr><tr><th>1891</th><td>891</td><td>dddd</td></tr></tbody></table>
  <p>In a shape, X is a capital, x a small letter, d a digit. Runs longer than four are cut to four.</p>
  <h3>A small table for all words</h3><p>GPT-2 has one row for each piece. spaCy uses a trick: it sends each word through a hash function, which picks a few of only 5,000 rows. Two words may share a row, but hardly ever all of them. So any word gets a vector, and the whole pipeline is a download of 12.8 MB.</p>
  <h3>Then the neighbours</h3><p>Four layers follow. Each one looks one word to the left and one to the right, so in the end a word sees four neighbours on each side. We changed one word in a line: exactly the vectors up to four places away changed.</p>
  <p class="take">Compare with BERT: there each word sees the whole text. That costs far more, and it catches clues that stand far away.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'share',t:'One reader, two helpers',p:'Kinds and links share a reader. Names have their own.',deep:`
  <h3>In plain words</h3><p>One person reads the letter aloud, and two clerks fill in their forms while they listen. That is cheaper than three people reading it.</p>
  <h3>Where the numbers sit</h3><table class="r-num"><thead><tr><th>Part</th><th>Weights</th></tr></thead><tbody><tr><th>tok2vec (reader 1)</th><td>1,565,664</td></tr><tr><th>tagger</th><td>4,850</td></tr><tr><th>parser</th><td>79,786</td></tr><tr><th>ner, with reader 2</th><td>1,536,874</td></tr></tbody></table>
  <p>The tagger is tiny: 96 numbers for a word go in, 50 scores come out, one for each tag. The hard work is done by the reader.</p>
  <h3>Switch off what you do not need</h3><pre><code>with nlp.select_pipes(enable=["ner"]):
    for doc in nlp.pipe(texts):
        print([(e.text, e.label_)
               for e in doc.ents])</code></pre>
  <table class="r-num"><thead><tr><th>400 paragraphs</th><th>Seconds</th></tr></thead><tbody><tr><th>all, one at a time</th><td>2.82</td></tr><tr><th>all, with nlp.pipe</th><td>1.64</td></tr><tr><th>names only, nlp.pipe</th><td>0.66</td></tr></tbody></table>
  <h3>Where it bites</h3><p>If you disable tok2vec to save time, the tagger and the parser get nothing useful to read. Switch them off together. And the lemmatizer needs the kinds.</p>
  <p class="take">An LLM is one large reader with one task. Here, small tasks share one small reader.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'moves',t:'The parser builds with moves',p:'Pile a word up, or link it. One pass builds the tree.',deep:`
  <h3>The two places</h3><p>There is a pile of words that still wait for a partner, and the rest of the sentence. At each step a small network looks at both and picks the next move.</p>
  <h3>The moves</h3><table><thead><tr><th>Move</th><th>What happens</th></tr></thead><tbody><tr><th>S, shift</th><td>put the next word on the pile</td></tr><tr><th>L, left link</th><td>the top of the pile hangs on the next word and leaves</td></tr><tr><th>R, right link</th><td>the next word hangs on the top of the pile and joins it</td></tr><tr><th>D, reduce</th><td>take a finished word off the pile</td></tr></tbody></table>
  <p>“The dog chased a ball” needs: S, L, S, L, S, S, L, R. (With the full stop, a few steps more.) These are the moves that lead to the tree spaCy gave.</p>
  <h3>Why this way?</h3><p>With n words there are about n² possible links. Moves need only about 2n steps. So the time grows in a straight line with the length of the text.</p>
  <h3>The price</h3><p>It is greedy: it takes the best move now and does not come back. One early mistake can bend the rest of the tree. That is the same risk an LLM has when it writes token after token.</p>
  <p class="take">Names and links use the same machine in spaCy: a small network that chooses moves.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'lamps',t:'Small letters hide names',p:'In small letters, only 21% of the firms are found again.',deep:`
  <h3>The test</h3><p>1,000 paragraphs went through NER as written. Then the same text again, in small letters and in capitals. The number says how many of the first names came back with the same place and label. So 100% means “same as before”, not “all correct”.</p>
  <h3>Why?</h3><p>Shape is one of the four signs. “Apple” is Xxxxx, “apple” is xxxx. News and web text, its school, writes names with a capital. Chat messages and speech-to-text often do not.</p>
  <h3>How good is it at best?</h3><div data-live="score"></div>
  <h3>And names it has rarely seen</h3><p>In “Priya flew from Mumbai to London on Monday.” it found both cities and the day, but not Priya. A model knows best what its training texts were full of.</p>
  <h3>Add your own rules</h3><pre><code>r = nlp.add_pipe("entity_ruler",
                 before="ner")
r.add_patterns([
  {"label": "TICKET", "pattern":
   [{"TEXT":
     {"REGEX": r"^PROJ-\\d+$"}}]},
  {"label": "PERSON",
   "pattern": "Priya"}])

nlp("Priya closed PROJ-273 in Mumbai.").ents
<i># before: PROJ-273 was an ORG</i>
<i># now: Priya, PROJ-273, Mumbai</i></code></pre>
  <h3>spaCy or an LLM?</h3><p>For millions of texts and fixed labels, a small pipeline is quick, cheap and stays on your machine. For few texts or unusual questions, an LLM is easier. Many teams let the LLM label examples and then train the small one.</p>
  <p class="take">Test with text that looks like yours, not with clean news sentences.</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['How does spaCy decide that “Paris” is a name?',[['It looks it up in a list of cities',0,'There is no such list inside. You can add one with your own rules.'],['A small network judges form and neighbours',1,'Yes. That is why small letters confuse it.'],['It asks a large language model',0,'No. The whole pipeline is 12.8 MB and runs on your machine.']]],
  ['You only need names. What can you switch off?',[['Nothing, each step needs the one before',0,'NER has its own reader. It does not wait for kinds or links.'],['The tagger and the parser',1,'Yes. In our test this was more than twice as fast.'],['The tokenizer',0,'No. Every step works on its tokens.']]],
  ['Why did spaCy know that “blicking” is a verb?',[['Its last letters and its neighbours',1,'Yes. “was …ing” looks like a verb, even in a made-up word.'],['It was in the training text',0,'We made the word up for this day.'],['It guesses “verb” for all strange words',0,'“daxes” became a noun and “happerly” an adverb.']]]]},

 {kind:'end',t:'Small steps, one Doc',p:'Rules cut. A small reader looks. Kinds, links and names follow.'}
]});
}
