// Day 2. Measured on 24 Dec 2026 with the tokenizers of GPT-2, BERT base uncased, T5 small and GPT-4, the word table of GPT-2 small, and three BPE tokenizers trained on 30 MB each of Simple English Wikipedia, Hindi Wikipedia and Python code.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d02-press{position:absolute;left:50%;bottom:146px;translate:-50% 0;width:min(86vw,420px,40vh);aspect-ratio:4/3;container-type:inline-size;font-size:max(13px,5cqw);color:var(--ink)}.d02-press>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.d02-ram{transition:transform .28s cubic-bezier(.6,0,.9,.5)}
.d02-t{position:absolute;top:32cqw;width:15cqw;height:15cqw;display:grid;place-items:center;font:800 9cqw/1 Gabarito,sans-serif;background:var(--paper);border-radius:2.4cqw;box-shadow:0 1cqw 0 #cfc8b7;transition:left .55s var(--out),top .55s var(--out),width .3s,background .3s,opacity .25s}.d02-t.j{width:30cqw;background:#ffd257;box-shadow:0 1cqw 0 #d3a72c}
.d02-shelf{position:absolute;left:0;right:0;bottom:-3cqw;height:19cqw;padding:1.6cqw;display:grid;grid-template-columns:repeat(4,1fr);gap:1.6cqw;border-radius:3cqw}.d02-shelf div{border-radius:2cqw;background:#efe8d8;display:grid;align-content:center;justify-items:center;line-height:1.12;font-weight:600}.d02-shelf b,.d02-shelf small{visibility:hidden}.d02-shelf .got{background:#ffd257}.d02-shelf .got *{visibility:visible}.d02-shelf small{font-size:13px}
.d02-send{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d02-w{left:4cqw;width:49cqw;top:5cqw;height:55cqw;padding:3cqw;display:grid;grid-template-rows:auto repeat(4,1fr);align-items:center;font-weight:600}.d02-w>div,.d02-c>div{display:grid}.d02-w>div{grid-template-columns:2em 1fr;align-items:center}.d02-w p,.d02-c p{color:var(--grey)}.d02-w span i{display:inline-block;font:700 5cqw/1 Figtree,sans-serif;text-align:center;width:6cqw;padding:2cqw 0;background:#dbe6f8;transition:margin .5s var(--spring),background .3s,border-radius .3s,color .3s}.d02-w span i.s{border-radius:1.6cqw 0 0 1.6cqw;margin-left:1cqw}.d02-w span i.e{border-radius:0 1.6cqw 1.6cqw 0}.d02-w span i.s.e{border-radius:1.6cqw}.d02-w span i.h{background:var(--pop);color:#fff}
.d02-w span{white-space:nowrap}
.d02-c{right:4cqw;width:40cqw;top:5cqw;height:55cqw;padding:3cqw;display:grid;grid-template-rows:auto repeat(3,1fr);align-items:center;font-weight:600}.d02-c>div{grid-template-columns:1fr auto;gap:0 2cqw}.d02-c u{grid-column:1/-1;height:3cqw;border-radius:0 4px 4px 0;background:#8d97a3;text-decoration:none;transition:width .6s var(--out)}.d02-c>div:nth-of-type(1) u{background:var(--pop)}
.d02-b{display:flex;gap:7px}.d02-b .pill{flex:1;padding-inline:6px;font-size:14px}.d02-b .pill.d02-a{background:#efe8d8;color:var(--ink)}
.d02-i{width:100%;min-height:48px;border:1px solid #b9b09c;border-radius:12px;padding:0 14px;font:600 17px Figtree,system-ui,sans-serif;background:#fff;color:var(--ink)}
.d02-o{display:flex;flex-wrap:wrap;gap:6px 11px;align-content:start;height:112px;overflow-y:auto}.d02-o>span{display:flex;gap:2px}.d02-o i{font-style:normal;font-weight:600;padding:2px 6px;border-radius:6px;background:#dbe6f8;line-height:1.5}.d02-o i.h{background:#ffd257}.d02-k{font-size:15px;font-weight:600;min-height:3em}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
.d02-l{left:5cqw;right:5cqw;top:4.5cqw;padding:2cqw 3cqw;text-align:center;font-weight:700;font-size:max(14px,4.6cqw);white-space:nowrap}
.d02-r{left:5cqw;right:5cqw;top:17cqw;height:43.5cqw;padding:2cqw 3.6cqw;display:grid;grid-template-rows:repeat(3,1fr);align-items:center;font-weight:600}.d02-r>div{display:grid;grid-template-columns:1fr auto;gap:.8cqw 0}.d02-r u{grid-column:1/-1;display:flex;gap:.45cqw;height:4.6cqw;text-decoration:none}.d02-r u i{background:#8d97a3;border-radius:.6cqw;min-width:0}.d02-r .best u i{background:#1f8a70}.d02-r .best b{color:#17734d}
.d02-ln{left:0;right:0;top:9cqw;height:24cqw;display:flex;justify-content:center;align-items:flex-end}.d02-ln span{display:flex;font:700 5.8cqw/1 Figtree,sans-serif;background:var(--paper);height:12cqw;align-items:center;white-space:pre;transition:padding .5s var(--out)}.d02-ln span:first-child{padding-left:2cqw;border-radius:2cqw 0 0 2cqw}.d02-ln span:last-child{padding-right:2cqw;border-radius:0 2cqw 2cqw 0}.d02-ln s{width:0;height:0;background:repeating-linear-gradient(0deg,#5a2549 0 2.6cqw,#fffdf7 2.6cqw 3cqw);border-radius:1cqw 1cqw 0 0;transition:height .55s var(--spring),width .3s}.d02-ln.w s{width:2.1cqw;height:21cqw}.d02-ln.w span{padding-inline:1.5cqw}.d02-ln em{width:0;height:12cqw;transition:width .5s var(--spring);background:var(--pop)}.d02-ln.p em{width:1cqw}
.d02-n{left:6cqw;right:6cqw;padding:2.6cqw 4cqw;text-align:center;font-weight:600}
.d02-br{left:4cqw;right:4cqw;top:3.5cqw;height:57.5cqw}.d02-br div{position:absolute;height:10.4cqw;display:flex;align-items:center;justify-content:center;gap:.3em;font-weight:700;border-radius:1.6cqw;transition:transform .55s var(--spring),opacity .25s;white-space:nowrap}.d02-br small{font-size:13px;font-weight:600;opacity:.85}.d02-br .up{transform:translateY(-14cqw);opacity:0}.d02-br p{position:absolute;left:3cqw;right:3cqw;top:2.2cqw;text-align:center;font-weight:600}
.d02-q{top:4.5cqw;height:38cqw;padding:2.4cqw;font-weight:600;text-align:center}.d02-q p{color:var(--grey)}.d02-sq{position:absolute;left:50%;bottom:2.4cqw;translate:-50% 0;background:#2a5296;border-radius:1cqw;transition:width .8s var(--spring),height .8s var(--spring)}.d02-q b{display:block;font:700 12cqw/1.2 Figtree,sans-serif}.d02-rb{height:4.6cqw;background:#e6e0d2;border-radius:0 4px 4px 0}.d02-rb i{display:block;height:100%;background:var(--pop);border-radius:0 4px 4px 0;transition:width .8s var(--out)}
.d02-ch{left:4cqw;right:4cqw;top:46cqw;height:14.5cqw;display:flex;align-items:center;justify-content:center;gap:1cqw;font-weight:700;font-size:max(13px,4.3cqw)}.d02-ch i{font-style:normal;padding:1.2cqw 1.3cqw;border-radius:1.4cqw;background:#dbe6f8}
.d02-bird{left:50%;top:3.5cqw;translate:-50% 0;width:22cqw;height:22cqw;border-radius:50%}.d02-bird svg{width:100%;height:100%}
.d02-by{left:0;right:0;top:28cqw;display:flex;justify-content:center;gap:2cqw}.d02-by div{width:14cqw;height:12cqw;display:grid;place-items:center;font:700 5.4cqw/1 Figtree,sans-serif}.d02-by .g2{margin-right:-2cqw;border-radius:14px 0 0 14px}.d02-by .g3{border-radius:0 14px 14px 0}.d02-by .un{width:40cqw;background:#46527e;color:#fff}
.d02-ids{left:5cqw;right:5cqw;top:44cqw;padding:2.2cqw 3cqw;text-align:center;font-weight:600}.d02-ids b{display:block;font:700 5.6cqw/1.3 Figtree,sans-serif}
.d02-g{left:4cqw;right:4cqw;top:4cqw;height:40cqw}.d02-g .l{position:absolute;top:19cqw;width:7.6cqw;height:15cqw;display:grid;place-items:center;font:800 7.6cqw/1 Gabarito,sans-serif}.d02-g .m{position:absolute;top:3.4cqw;height:13cqw;border:solid #8d97a3;border-width:0 2px 2px;border-radius:0 0 8px 8px;text-align:center;font-weight:600;color:var(--grey)}.d02-g .k{position:absolute;top:17.6cqw;height:19cqw;width:1.1cqw;margin-left:-.55cqw;border-radius:9px;background:var(--pop);transition:left .6s var(--spring),opacity .3s}
.d02-h{left:4cqw;right:4cqw;top:4cqw;height:57cqw}.d02-h svg{display:block;width:100%;height:100%}.d02-h text{font:600 4.3px Figtree,sans-serif;fill:#0b2239}.d02-h g{transition:opacity .4s}.d02-h .z{transition:transform .7s var(--spring)}
</style>`);
const pics={},hop=e=>{e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop')};

/* cover: a press glues two letters; the new piece goes to the shelf. Ids: real GPT-2 */
pics.press=p=>{
  const P=[['h','e',258],['i','n',259],['r','e',260],['o','n',261]];
  p.innerHTML=land('noon',{w:900,h:1100,seed:12,hy:.6,sun:[690,470,48],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.36,hy,s,o),near:(c,w,h)=>`<path fill="${c.m}" d="M0 ${h}V${h*.62}Q${w*.35} ${h*.585} ${w*.6} ${h*.62}T${w} ${h*.61}V${h}Z"/><path fill="${c.n}" d="M0 ${h}V${h*.76}Q${w*.35} ${h*.735} ${w*.6} ${h*.755}T${w} ${h*.75}V${h}Z"/>`})
   +`<div class="d02-press"><svg viewBox="0 0 100 75" aria-hidden="true"><path d="M12 58V6h8v52zM80 58V6h8v52z" fill="#1b3663"/><path d="M16 58V6h4v52zM84 58V6h4v52z" fill="#0b2239"/><g class="d02-ram"><path d="M46-8h8v26h-8z" fill="#d9d3c4"/><path d="M32 17h36v7H32z" fill="#e8431f"/><path d="M32 21h36v3H32z" fill="#a32209"/></g><rect x="6" y="2" width="88" height="10" rx="2" fill="#1b3663"/><path d="M8 48h84v8H8z" fill="#1b3663"/><path d="M8 53h84v3H8z" fill="#0b2239"/></svg><div class="d02-t"></div><div class="d02-t"></div><div class="pap d02-shelf">${P.map(q=>`<div><b>${q[0]+q[1]}</b><small>${q[2]}</small></div>`).join('')}</div></div><button class="pill d02-send">Press the next pair</button>`;
  const[a,b]=$$('.d02-t',p),ram=$('.d02-ram',p),S=$$('.d02-shelf div',p);let n=0;
  const put=(e,l,t=32)=>{e.style.left=l+'cqw';e.style.top=t+'cqw'},still=(e,f)=>{e.style.transition='none';f();void e.offsetWidth;e.style.transition=''};
  const lay=i=>{still(a,()=>{a.className='d02-t';a.textContent=P[i][0];a.style.opacity=1;put(a,22)});still(b,()=>{b.textContent=P[i][1];b.style.opacity=1;put(b,63)})};
  const run=runner(async(s,all)=>{for(let k=0;k<(RM.matches?4:all?2:1);k++){const i=n%4;if(!i)S.forEach(e=>e.classList.remove('got'));n++;ram.style.transform='';lay(i);await s.w(700);put(a,35);put(b,50);await s.w(650);ram.style.transform='translateY(9px)';await s.w(300);b.style.opacity=0;a.classList.add('j');a.textContent=P[i][0]+P[i][1];await s.w(200);ram.style.transform='';await s.w(800);put(a,[1,26,51,69][i],58);await s.w(420);a.style.opacity=0;S[i].classList.add('got');hop(S[i]);await s.w(500);if(!RM.matches)lay(n%4)}});
  lay(0);$('.d02-send',p).onclick=()=>run();return()=>run(true)&&0};

/* counting pairs in a tiny text; the numbers come from the code in "Go deeper" */
pics.glue=(st,ctl)=>{
  const W=[['rain',5],['train',4],['brain',2],['ran',3]],V=['','ra','rai','rain'],N=['ra','rai','rain',''],B=[[['r + a',14],['a + i',11],['i + n',11]],[['ra + i',11],['i + n',11],['t + ra',4]],[['rai + n',11],['t + rai',4],['ra + n',3]],[['t + rain',4],['ra + n',3],['b + rain',2]]];
  st.innerHTML=`<div class="pap d02-w"><p>Our tiny text</p>${W.map(w=>`<div>${w[1]} ×<span>${[...w[0]].map(l=>`<i>${l}</i>`).join('')}</span></div>`).join('')}</div><div class="pap d02-c"><p>Pairs, counted</p>${range(3).map(()=>'<div><span></span><b></b><u></u></div>').join('')}</div>`;
  const R=$$('.d02-w>div',st),C=$$('.d02-c>div',st);
  return states(ctl,['Letters','ra','rai','rain'],i=>{
    R.forEach((r,k)=>{const w=W[k][0],L=$$('i',r),v=V[i],has=v?w.indexOf(v):-1,nx=i<3?w.indexOf(N[i]):w==='train'?0:-1,len=i<3?N[i].length:5,part=v&&has<0?w.indexOf('ra'):-1;
      L.forEach((e,j)=>{const inn=(q,n)=>q>=0&&j>q&&j<q+n,s=!inn(has,v.length)&&!inn(part,2);e.classList.toggle('s',s);e.classList.toggle('h',nx>=0&&j>=nx&&j<nx+len)});L.forEach((e,j)=>e.classList.toggle('e',!L[j+1]||L[j+1].classList.contains('s')))});
    C.forEach((c,k)=>{const[t,n]=B[i][k];$('span',c).textContent=t;$('b',c).textContent=n;$('u',c).style.width=n/14*100+'%'})},2300)};

/* a real, small BPE trainer. It needs no network */
pics.own=el=>{
  el.innerHTML='<input class="d02-i" id="d02-text" maxlength="140" autocomplete="off" aria-label="Your text"><div class="d02-b"><button class="pill">Glue once</button><button class="pill">Glue 10 times</button><button class="pill d02-a">Start again</button></div><div class="d02-o"></div><p class="d02-k" role="status"></p>';
  const inp=$('input',el),B=$$('.pill',el),out=$('.d02-o',el),say=$('.d02-k',el);let T=[],made=[];
  const draw=()=>out.replaceChildren(...T.map(w=>{const s=document.createElement('span');w.forEach(p=>{const i=document.createElement('i');i.textContent=p;if(p===made.at(-1))i.className='h';s.append(i)});return s})),n=()=>T.reduce((a,w)=>a+w.length,0);
  const fresh=()=>{T=inp.value.trim().split(/\s+/).filter(Boolean).map(w=>[...w]);made=[];draw();say.textContent=`${n()} pieces in ${T.length} words. Press “Glue once”.`};
  const step=()=>{const C=new Map();for(const w of T)for(let i=0;i<w.length-1;i++){const k=w[i]+'\u0000'+w[i+1];C.set(k,(C.get(k)||0)+1)}
    let best='',top=1;for(const[k,c]of C)if(c>top){top=c;best=k}if(!best)return 0;const[a,b]=best.split('\u0000');
    T=T.map(w=>{const o=[];for(let i=0;i<w.length;i++)if(w[i]===a&&w[i+1]===b){o.push(a+b);i++}else o.push(w[i]);return o});made.push(a+b);return[a,b,top]};
  const press=k=>{let last=0;for(let i=0;i<k;i++){const r=step();if(!r)break;last=r}draw();say.textContent=last?`Rule ${made.length}: ${last[0]} + ${last[1]}, seen ${last[2]} times. ${n()} pieces are left.`:`Done: no pair comes twice. ${made.length} rules, ${n()} pieces.`};
  B[0].onclick=()=>press(1);B[1].onclick=()=>press(10);B[2].onclick=fresh;inp.oninput=fresh;inp.value='rain train brain drain again rain training raining';fresh();return null};

/* one line, cut by three dictionaries of 8,000 pieces. Widths: the true length of each piece in bytes */
pics.read=(st,ctl)=>{
  const o=n=>Array(n).fill(1),L=[['The river is long',[3,6,3,5],[3,2,4,3,5],[3,1,5,3,5],0],['नदी बहुत लंबी है',o(42),[6,3,7,3,3,4,3,3,3,4,3],o(42),1],['for item in items:',[3,3,2,3,6,1],[3,3,2,3,3,2,1,1],[3,5,3,6,1],2]];
  st.innerHTML=`<div class="pap d02-l"></div><div class="pap d02-r">${['Learned from English','Learned from Hindi','Learned from code'].map(t=>`<div><span>${t}</span><b></b><u></u></div>`).join('')}</div>`;const l=$('.d02-l',st),R=$$('.d02-r>div',st);
  return states(ctl,['English','Hindi','Code'],i=>{l.textContent=L[i][0];hop(l);R.forEach((r,k)=>{const a=L[i][k+1];$('b',r).textContent=a.length+' pieces';r.classList.toggle('best',k===L[i][4]);$('u',r).innerHTML=a.map(n=>`<i style="flex:${n} 0 0"></i>`).join('');$$('i',r).forEach((e,j)=>go(e,[{transform:'scaleY(.2)'},{transform:'none'}],{duration:380,delay:j*12,fill:'backwards'}))})},2400)};

pics.walls=(st,ctl)=>{
  const P=['I',' don','\'t',' owe',' $','1234','.'],T=['To the computer this is one long line.','Seven boxes. No piece may cross a wall.','Now the gluing starts, box by box. 1234 ends as 12 and 34.'];
  st.innerHTML=`<div class="d02-ln">${P.map((w,i)=>`${i?'<s></s>':''}<span>${w==='1234'?'12<em></em>34':w}</span>`).join('')}</div><div class="pap d02-n" style="top:39cqw;min-height:18cqw;display:grid;place-items:center"></div>`;const l=$('.d02-ln',st),n=$('.d02-n',st);
  return states(ctl,['Text','Walls','Pieces'],i=>{l.classList.toggle('w',i>0);l.classList.toggle('p',i>1);n.textContent=T[i]},2200)};

/* GPT-2 cuts "rainmaker": [from, letters, level, piece, rule] */
pics.replay=(st,ctl)=>{
  const w='rainmaker',x=j=>2.2+j*9.75,J=[[2,2,1,'in',4],[7,2,1,'er',8],[1,3,2,'ain',136],[5,2,1,'ak',206],[5,4,2,'aker',2855],[0,4,3,'rain',2946],[4,5,3,'maker',10042]],y=l=>46-l*11.4,T=['A new word. First, only letters.','The oldest rules go first.','No rule joins these two. Finished.'];
  st.innerHTML=`<div class="pap d02-br"><p></p>${[...w].map((c,j)=>`<div style="left:${x(j)}cqw;width:9.2cqw;top:${y(0)}cqw;background:#efe8d8">${c}</div>`).join('')}${J.map(q=>`<div class="b up" style="left:${x(q[0])}cqw;width:${q[1]*9.75-.55}cqw;top:${y(q[2])}cqw;background:${q[2]===3?'#ffd257':'#dbe6f8'}">${q[3]}<small>#${q[4].toLocaleString('en-US')}</small></div>`).join('')}</div>`;
  const b=$$('.b',st),t=$('p',st);
  return states(ctl,['Letters','Rules to 1,000','All rules'],i=>{const top=[0,1000,5e4][i];let k=0;b.forEach((e,j)=>{const on=J[j][4]<=top,was=!e.classList.contains('up');e.style.transitionDelay=on&&!was?k++*260+'ms':'0ms';e.classList.toggle('up',!on)});t.textContent=T[i]},2500)};

pics.size=(st,ctl)=>{
  const V=[1000,8000,64000],N=[2.57,1.71,1.39],P=[['ph','ot','os','y','n','t','hes','is'],['photos','yn','thes','is'],['photosynthesis']];
  st.innerHTML=`<div class="pap d02-q" style="left:4cqw;width:44cqw"><p>Dictionary</p><div class="d02-sq"></div></div><div class="pap d02-q" style="right:4cqw;width:44cqw"><p>Pieces for one word</p><b></b><div class="d02-rb"><i></i></div></div><div class="pap d02-ch"></div>`;const s=$('.d02-sq',st),b=$('.d02-q b',st),r=$('.d02-rb i',st),c=$('.d02-ch',st);
  return states(ctl,['1,000','8,000','64,000'],i=>{s.style.width=s.style.height=Math.sqrt(V[i]/64000)*27+'cqw';b.textContent=N[i].toFixed(2);r.style.width=N[i]/2.57*100+'%';c.innerHTML=P[i].map(x=>`<i>${x}</i>`).join('');hop(c)},2300)};

pics.byte=(st,ctl)=>{
  st.innerHTML=`<div class="pap d02-bird"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M27 44l-6 13 7-2 5-10z" fill="#1b3663"/><path d="M22 20c0-9 6-13 12-13s11 5 11 12c0 14-5 27-15 27S20 34 22 20z" fill="#d63c1a"/><path d="M24 27c8-1 13 4 11 18-7 2-13-4-11-18z" fill="#2a5296"/><path d="M25 27c4 4 5 9 4 16-4-3-6-9-4-16z" fill="#ffb81f"/><path d="M44 15c5 0 7 4 5 10-2-3-4-4-7-4z" fill="#0b2239"/><circle cx="37" cy="16" r="4" fill="#fffdf7"/><circle cx="38" cy="16" r="1.8" fill="#0b2239"/><path d="M12 47h36" stroke="#8c6f3a" stroke-width="3" stroke-linecap="round"/></svg></div><div class="d02-by"></div><div class="pap d02-ids"></div>`;const b=$('.d02-by',st),t=$('.d02-ids',st);
  return states(ctl,['BERT','GPT-2'],i=>{b.innerHTML=i?['f0','9f','a6','9c'].map((h,j)=>`<div class="pap${j<2?j?' g3':' g2':''}">${h}</div>`).join(''):'<div class="pap un">[UNK]</div>';
    t.innerHTML=i?'<b>8582 · 99 · 250</b>4 bytes, 3 pieces, nothing is lost':'<b>100</b>the same id for every unknown sign';$$('div',b).forEach((e,j)=>go(e,[{transform:'translateY(-14cqw) scale(.5)',opacity:0},{transform:'none',opacity:1}],{duration:480,delay:j*130,fill:'backwards'}))},2600)};

pics.three=(st,ctl)=>{
  const w='unhappiness',X=j=>4.2+j*7.6,C=[[2,3,3],[2,4,6],[2,3,6]],T=[['un · h · appiness','replays the list of glued pairs'],['un · ha · pp · iness','takes the longest piece that fits'],['un · h · app · iness','picks the most likely cut']];
  st.innerHTML=`<div class="pap d02-g">${[[0,2,'un'],[2,7,'happy'],[7,11,'ness']].map(m=>`<div class="m" style="left:${X(m[0])+.5}cqw;width:${(m[1]-m[0])*7.6-1}cqw">${m[2]}</div>`).join('')}${[...w].map((c,j)=>`<div class="l" style="left:${X(j)}cqw">${c}</div>`).join('')}${range(3).map(()=>'<div class="k"></div>').join('')}</div><div class="pap d02-ids" style="top:46.5cqw"></div>`;const k=$$('.k',st),t=$('.d02-ids',st);
  return states(ctl,['GPT-2','BERT','T5'],i=>{k.forEach((e,j)=>e.style.left=X(C[i][j])+'cqw');t.innerHTML=`<b>${T[i][0]}</b>${T[i][1]}`},2300)};

/* distance of a row from the middle of the table, GPT-2 small. 57 rows stand at 1.53 to 1.56 */
pics.heap=(st,ctl)=>{
  const x=d=>12+(d-1.54)*41,W=[['Friday',2.79,33],['dog',2.98,25],['banana',3.18,33]],H=[];for(let r=0,n=0;n<57;r++)for(let c=0;c<Math.max(1,11-r)&&n<57;c++,n++)H.push([x(1.54)-(10-r)*.95+c*1.9+1,43-r*1.75]);
  st.innerHTML=`<div class="pap d02-h"><svg viewBox="0 0 92 57" aria-hidden="true"><path d="M3 45h86" stroke="#8d97a3" stroke-width=".5"/><text x="3" y="52" style="fill:#5b6577">near the middle</text><text x="89" y="52" text-anchor="end" style="fill:#5b6577">far away</text><g class="w">${W.map(q=>`<path d="M${x(q[1])} 43V${q[2]+1.5}" stroke="#cfc8b7" stroke-width=".4"/><circle cx="${x(q[1])}" cy="43" r="1.5" fill="#2a5296"/><text x="${x(q[1])}" y="${q[2]}" text-anchor="middle">${q[0]}</text>`).join('')}</g><g class="q">${H.map(p=>`<circle class="z" cx="${p[0].toFixed(2)}" cy="${p[1].toFixed(2)}" r=".9" fill="#d63c1a"/>`).join('')}<text x="24" y="9" style="font-weight:700">57 pieces, one heap</text><text x="24" y="15">RandomRedditor</text><text x="24" y="20.5">quickShip</text><text x="24" y="26">reportprint</text></g></svg></div>`;const q=$('.q',st),z=$$('.z',st);
  return states(ctl,['Normal words','Never learned'],i=>{q.style.opacity=i?1:0;z.forEach((e,j)=>{e.style.transitionDelay=i?j*9+'ms':'0ms';e.style.transform=i?'none':'translateY(-46px)'})},2400)};

pics.curve=el=>lineChart(el,{title:'Each doubling helps less',name:'Dictionary',labels:['1k','2k','4k','8k','16k','32k','64k'],series:[{name:'Pieces for one word',data:[2.57,2.2,1.93,1.71,1.56,1.45,1.39]}],source:'Trained on 30 MB of Simple English Wikipedia, tested on 1 MB that it had not seen.'});

DAY(2,{pics,src:['Measured on 24 Dec 2026 with the tokenizers of GPT-2, BERT base uncased, T5 small and GPT-4, and the word table of GPT-2 small, all from Hugging Face','Three BPE tokenizers trained the same day with tokenizers 0.23.3 on 30 MB each of Simple English Wikipedia, Hindi Wikipedia (both 2023-11-01) and Python code (CodeXGLUE)','BPE for words: Sennrich and others 2016, https://arxiv.org/abs/1508.07909','Pieces across spaces: SuperBPE 2025, https://arxiv.org/abs/2503.13423','Pieces that were hardly trained: Land and Bartolo 2024, https://arxiv.org/abs/2405.05417'],cards:[
 {kind:'cover',pic:'press',t:'A tokenizer learns by counting',p:'Nobody writes the dictionary. Common pairs of letters get glued.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'glue',t:'The most common pair wins',p:'Count all neighbours, glue the top pair, and count again.',deep:`
  <h3>In plain words</h3><p>You write “see you” in every message, so your phone offers it as one key. A tokenizer does the same with letters: what often stands side by side becomes one piece.</p>
  <h3>The steps</h3><ol><li>Cut the text into single signs.</li><li>Count each pair of neighbours.</li><li>Glue the most common pair and write it down as a rule.</li><li>Count again, with the new piece in the text.</li></ol>
  <p>This is byte pair encoding, or BPE. The result is a list of rules in a fixed order. There is no network and no meaning in it, only counts.</p>
  <h3>All of it in code</h3><pre><code>from collections import Counter

def train(words, steps):
  text = {w: list(w) for w in words}
  rules = []
  for _ in range(steps):
    pairs = Counter()
    for w, p in text.items():
      for pair in zip(p, p[1:]):
        pairs[pair] += words[w]
    a, b = max(pairs, key=pairs.get)
    rules.append(a + b)
    for p in text.values():
      i = 0
      while i &lt; len(p) - 1:
        if (p[i], p[i+1]) == (a, b):
          p[i:i+2] = [a + b]
        i += 1
  return rules

train({"rain": 5, "train": 4,
       "brain": 2, "ran": 3}, 4)
<i># ['ra', 'rai', 'rain', 'train']</i></code></pre>
  <h3>In GPT-2</h3><p>Its first rules are “space + t”, “space + a”, “h + e” and “i + n”. The list has 50,000 rules, and the id of a piece shows how early it was made: “he” is 258, “in” is 259.</p>
  <p class="take">So an id does tell you one thing: a low number means an old, common piece.</p>`},

 {lv:'Starter',tone:'ask',lab:'own',t:'Build your own',p:'Type words that look alike, then glue. This one is real.',deep:`
  <h3>What you see</h3><p>The page counts all pairs in your text and glues the top one. The new piece is yellow. It stops when no pair comes twice.</p>
  <h3>Try these</h3><ul><li><b>play player played playing</b>: “play” becomes one piece after three rules.</li><li><b>One word only</b>: almost nothing happens, because nothing repeats.</li><li><b>A line in your own language</b>: it works with any signs.</li></ul>
  <h3>The same with a real library</h3><pre><code><i># pip install "tokenizers&lt;1"</i>
from tokenizers import (Tokenizer,
    models, trainers, pre_tokenizers)

tok = Tokenizer(models.BPE())
tok.pre_tokenizer = (
    pre_tokenizers.ByteLevel())
trainer = trainers.BpeTrainer(
    vocab_size=8000,
    special_tokens=["&lt;|end|&gt;"])
tok.train(["my_text.txt"], trainer)

tok.encode("the weather").tokens
<i># ['Ġthe', 'Ġweather']</i></code></pre>
  <p>“Ġ” is how the library shows a space. The space belongs to the word that follows it.</p>
  <h3>How long does it take?</h3><p>For this day three tokenizers were trained, each on 30 MB of text. All three together took 9 seconds on four processor cores. No GPU is needed.</p>
  <p class="take">“Special tokens” such as &lt;|end|&gt; are the exception: people add them by hand. No text is glued into them.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'read',t:'The training text decides',p:'Each dictionary has 8,000 pieces. Each is good at what it has read.',deep:`
  <h3>In plain words</h3><p>A cook who has only made pasta has a shelf full of pasta tools. Ask for a dosa, and each step takes longer.</p>
  <h3>Pieces for the same line</h3><table class="r-num"><thead><tr><th>Learned from</th><th>English</th><th>Hindi</th><th>Code</th></tr></thead><tbody><tr><th>English</th><td>4</td><td>42</td><td>6</td></tr><tr><th>Hindi</th><td>5</td><td>11</td><td>8</td></tr><tr><th>Python code</th><td>5</td><td>42</td><td>5</td></tr></tbody></table>
  <p>42 is the number of bytes in the Hindi line. The two other dictionaries know no Hindi at all, so they fall back to single bytes.</p>
  <h3>A look at their first rules</h3><ul><li>English: a + n, space + t, e + r</li><li>Python: space + space, then four spaces, then seven. Code is full of indents.</li><li>Hindi: the first two bytes that nearly all Hindi letters share.</li></ul>
  <h3>Where it bites</h3><ul><li>A model for law, medicine or a small language may pay too many tokens, because its tokenizer read other text.</li><li>You cannot simply swap the tokenizer of a finished model. Id 3290 points to one row of the table (day 1). A new tokenizer would point to the wrong rows.</li></ul>
  <p class="take">Who decided where the words are cut? The people who chose the training text.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'walls',t:'Walls go up first',p:'Before any gluing, a fixed rule splits the text into boxes.',deep:`
  <h3>Why walls?</h3><p>Without them, “day.” and “day,” and “day!” could each become a piece of their own. That wastes places in the dictionary. So a pattern first separates words, numbers and signs. This step is called pre-tokenization.</p>
  <h3>See the walls of GPT-2</h3><pre><code><i># pip install "tokenizers&lt;1"</i>
from tokenizers import pre_tokenizers

p = pre_tokenizers.ByteLevel(
    add_prefix_space=False)
p.pre_tokenize_str("I don't owe $1234.")
<i># I | Ġdon | 't | Ġowe | Ġ$ | 1234 | .</i></code></pre>
  <h3>A small wall with a large effect</h3><table><thead><tr><th>Text</th><th>GPT-2</th><th>GPT-4</th></tr></thead><tbody><tr><th>1234567</th><td>123 · 45 · 67</td><td>123 · 456 · 7</td></tr></tbody></table>
  <p>GPT-2 lets the counting decide how to cut a number. The pattern of GPT-4 puts a wall after every three digits, so long numbers are cut in a regular way. Day 62 looks at what this does to arithmetic.</p>
  <h3>Can the walls go?</h3><p>Newer work, SuperBPE (2025), takes the walls between words away in a second round. Then “by the way” can be one piece. The authors report up to 33% fewer tokens with a dictionary of 200,000.</p>
  <p class="take">People do write one part by hand: the pattern that sets the walls.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'replay',t:'New words replay the rules',p:'Nothing new is learned. The old rules run again, in order.',deep:`
  <h3>In plain words</h3><p>It is a recipe. The cook tried many things once and wrote down what worked. Now anyone can follow the steps and gets the same cake each time.</p>
  <h3>Two phases</h3><table><thead><tr><th></th><th>Training</th><th>Use</th></tr></thead><tbody><tr><th>When</th><td>once, before the model</td><td>for each text</td></tr><tr><th>Work</th><td>count pairs</td><td>apply the rules</td></tr><tr><th>Changes the list?</th><td>yes</td><td>never</td></tr></tbody></table>
  <h3>The core of it</h3><pre><code>def encode(word, rank):
    p = list(word)
    while True:
        r = [(rank[a + " " + b], i)
             for i, (a, b)
             in enumerate(zip(p, p[1:]))
             if a + " " + b in rank]
        if not r: return p
        _, i = min(r)  <i># oldest rule</i>
        p[i:i+2] = [p[i] + p[i+1]]

<i># rank: the 50,000 rules of GPT-2</i>
encode("rainmaker", rank)
<i># ['rain', 'maker']</i></code></pre>
  <p>In the picture, #4 is the fourth rule that GPT-2 learned. The rule numbers are real.</p>
  <h3>Where it bites</h3><ul><li>A space changes the start of the word, and so the cut: “snowman” is s · now · man, but “ snowman” after a space is snow · man.</li><li>That is why a prompt that ends with a space can give odd answers.</li></ul>
  <p class="take">The same text always gives the same ids. If they differ, you have two different tokenizers.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'size',t:'More pieces, less gain',p:'64 times the dictionary saves less than half of the tokens.',deep:`
  <h3>Measured</h3><div data-live="curve"></div>
  <p>Most of the gain comes early. Later pieces are rare words, and rare words do not come up often enough to save much.</p>
  <h3>The price of a big dictionary</h3><p>Each piece needs a row in the table. With 768 numbers in a row:</p>
  <table class="r-num"><thead><tr><th>Dictionary</th><th>Numbers in the table</th></tr></thead><tbody><tr><th>1,000</th><td>0.8 million</td></tr><tr><th>8,000</th><td>6.1 million</td></tr><tr><th>64,000</th><td>49.2 million</td></tr></tbody></table>
  <p>And the model must give a score to every piece, each time it writes one.</p>
  <h3>What real models chose</h3><table class="r-num"><thead><tr><th>Tokenizer</th><th>Pieces, about</th></tr></thead><tbody><tr><th>BERT</th><td>30,500</td></tr><tr><th>T5</th><td>32,000</td></tr><tr><th>GPT-2</th><td>50,000</td></tr><tr><th>GPT-4 (cl100k)</th><td>100,000</td></tr><tr><th>GPT-4o (o200k)</th><td>200,000</td></tr></tbody></table>
  <p>The dictionaries grew mainly to serve more languages and code. In plain English, 64,000 instead of 32,000 saved only 5% of the tokens.</p>
  <p class="take">Dictionary size is a trade: short texts on one side, a large table with thin rows on the other.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'byte',t:'Bytes catch every sign',p:'BERT gives up on the parrot. GPT-2 spells it in bytes.',deep:`
  <h3>In plain words</h3><p>You do not know a word in a foreign alphabet, but you can still copy it line by line. Bytes are those lines. There are only 256 of them, and every text on a computer is made of them.</p>
  <h3>How it works</h3><p>GPT-2 starts its training with 256 pieces, one for each byte, in place of letters. Whatever arrives later, it can always be spelled. BERT has a fixed set of signs. All others become [UNK], “unknown”, and the text cannot be rebuilt.</p>
  <pre><code>"🦜".encode("utf-8").hex(" ")
<i># 'f0 9f a6 9c'</i></code></pre>
  <p>Many emojis begin with f0 9f, so GPT-2 had glued those two. That leaves three pieces: 8582, 99 and 250.</p>
  <h3>Where it bites</h3><ul><li><b>Streaming.</b> One token may be a third of an emoji. If you print each token at once, the user sees “�”. Wait until the bytes form a full sign.</li><li><b>Cutting text by tokens.</b> A limit of 500 tokens can end in the middle of a letter, above all in Hindi or Bengali.</li><li><b>Searching logs for [UNK].</b> With BERT-like models it shows you which signs the model never saw.</li></ul>
  <p>T5 has the same gap as BERT: for the parrot it also gives its “unknown” id.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'three',t:'Nobody taught it grammar',p:'Three tokenizers, three cuts. None finds “happy” in the word.',deep:`
  <h3>Three ways to build and cut</h3><table><thead><tr><th>Method</th><th>Building</th><th>Cutting</th></tr></thead><tbody><tr><th>BPE<br>GPT-2</th><td>glue the pair with the highest count</td><td>replay the rules</td></tr><tr><th>WordPiece<br>BERT</th><td>glue the pair that is common for its parts</td><td>from the left, the longest piece that fits</td></tr><tr><th>Unigram<br>T5</th><td>start with far too many pieces, drop the least useful</td><td>the most likely of all cuts</td></tr></tbody></table>
  <h3>The idea behind WordPiece</h3><p>Plain counts favour letters that are common anyway. WordPiece divides by the counts of the parts:</p>
  <pre><code>score = count(ab) / (count(a) * count(b))</code></pre>
  <p>So q + u scores high: “q” hardly ever comes without “u”.</p>
  <h3>The idea behind Unigram</h3><p>Each piece has a probability. The probability of a cut is the product of its pieces. The tokenizer keeps the best cut. Because there are several good ones, you can also show the model different cuts of the same word during training.</p>
  <h3>Does a bad cut hurt?</h3><p>Less than you would think. The layers after it see “un”, “h” and “appiness” side by side and learn what they mean together. But rare names, long compound words and other languages pay with more tokens.</p>
  <p class="take">When a cut looks strange, do not search for a reason in the language. Search in the counts.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'heap',t:'Some pieces never learned',p:'They have an id, but the model hardly ever saw them.',deep:`
  <h3>What went wrong</h3><p>The tokenizer and the model learn at different times, and not always from the same text. A string can be common in the first pile and almost missing in the second. Then it has an id and a row, but the row was never trained.</p>
  <h3>Measured in GPT-2</h3><p>Take the average of all 50,257 rows, and measure how far each row is from it.</p>
  <table class="r-num"><thead><tr><th>Piece</th><th>Distance</th></tr></thead><tbody><tr><th>quickShip</th><td>1.53</td></tr><tr><th>RandomRedditor</th><td>1.54</td></tr><tr><th>reportprint</th><td>1.54</td></tr><tr><th>Friday</th><td>2.79</td></tr><tr><th>dog</th><td>2.98</td></tr><tr><th>half of all rows are above</th><td>3.37</td></tr></tbody></table>
  <p>57 rows stand between 1.53 and 1.57, almost on one spot. Among them are control bytes that no normal text contains. They all share the same fate: no text ever moved them to a place of their own.</p>
  <h3>The famous case</h3><p>“ SolidGoldMagikarp” is a single piece in GPT-2, id 43453. It was a user name on Reddit. In 2023 people found that GPT models gave strange answers when asked to repeat it. The tokenizer of GPT-4 cuts it into five normal pieces.</p>
  <h3>Where it bites</h3><ul><li>A 2024 study found such pieces in many models, and gives a method to search for them.</li><li>If you add special tokens for fine-tuning, their rows start untrained too. Your data must show them often.</li></ul>
  <p class="take">A place in the dictionary is not knowledge. Only training gives a piece its meaning.</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['What decides which two pieces are glued next?',[['The grammar of the language',0,'It knows no grammar. “unhappiness” is not even cut at “happy”.'],['How often they stand side by side',1,'Yes. BPE only counts, and the top pair wins.'],['A person who picks good word parts',0,'People choose the text, the size and the walls, not the pieces.']]],
  ['A brand-new word arrives at a finished tokenizer. What happens?',[['It gets a new id',0,'The dictionary is closed after training. No id is added.'],['The old rules cut it into known pieces',1,'Yes. In the worst case, down to single bytes.'],['GPT-2 marks it as unknown',0,'BERT can do that. GPT-2 starts from 256 bytes, so it can spell anything.']]],
  ['Your model runs. May you give it a better tokenizer?',[['Yes, it only cuts the text',0,'The ids would point to the wrong rows of the table.'],['Yes, if the size is the same',0,'Same size, but id 3290 would mean something else.'],['No, the model learned with these ids',1,'Yes. Model and tokenizer belong together.']]]]},

 {kind:'end',t:'Count, glue, repeat',p:'The text decided where words are cut. The rules only remember it.'}
]});
}
