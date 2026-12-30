// Day 21. Measured on 31 Dec 2026 with Qwen3-0.6B and GPT-2 small (torch 2.16.0, transformers 5.27.1, four processor cores): time to the first and to each further token, writing with and without the cache, reading at once and one by one, which stored numbers change with one word, and an answer from old notes.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d21-cv{position:absolute;left:50%;bottom:140px;translate:-50% 0;width:min(94vw,480px,41vh);aspect-ratio:100/84}.d21-cv svg{width:100%;height:100%;overflow:visible;display:block}.d21-cv text{font:700 5px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}
.d21-go{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d21-p{left:4cqw;right:4cqw;top:4cqw;height:45cqw;overflow:hidden}.d21-p svg{width:100%;height:100%;display:block}.d21-p text{font:600 4.4px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d21-p text.b{font-weight:700}.d21-p text.s{text-anchor:start}
.d21-n{left:4cqw;right:4cqw;top:51cqw;height:11.5cqw;padding:1cqw 3cqw;text-align:center;font-weight:600;display:grid;place-items:center;line-height:1.28;text-wrap:balance}
.d21-mv{transition:transform .9s var(--out),opacity .5s}
.d21-lab{display:grid;gap:7px}.d21-bt{display:flex;gap:7px}.d21-bt button{flex:1;min-height:44px;padding:0 4px;border-radius:10px;border:2px solid var(--line);background:#fff;font-weight:700;font-size:15px}.d21-bt button[aria-pressed=true]{border-color:#0b2239;background:#efe8d8}
.d21-gp{position:relative;height:66px;border:3px solid #0b2239;border-radius:10px;background:#efe8d8;overflow:hidden;display:flex}.d21-gp div{flex:none;height:100%;transition:width .25s}.d21-gp .d21-we{background:#1b3663;color:#fff;display:grid;place-items:center;font-weight:700;font-size:14px;overflow:hidden;white-space:nowrap}.d21-gp .d21-ch{border-right:1px solid #fffdf7}
.d21-sl label{display:flex;justify-content:space-between;font-weight:700;font-size:16px}.d21-sl input{width:100%;min-height:30px;margin:0;accent-color:#e8431f}
.d21-sy{font-weight:600;font-size:16px;line-height:1.35;min-height:2.7em}.d21-sy b{display:block;font-size:19px}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
</style>`);
const pics={},A='#e8431f',R='#b8300f',W='#ffd257',N='#1b3663',B='#2a5296',K='#0b2239',P='#fffdf7',G='#1f8a70';
const panel=(svg,bg)=>`<div class="pap d21-p"${bg?` style="background:${bg}"`:''}><svg viewBox="0 0 92 45" aria-hidden="true">${svg}</svg></div>`,note='<div class="pap d21-n"></div>';
/* the buttons and an animation of its own, stopped together */
const both=(run,w)=>{const f=(...a)=>run(...a);f.stop=()=>{w.stop();run.stop()};return f};

/* cover: each word that was read becomes an acorn in the store */
pics.store=p=>{
  const T=['The','cat','sat','on','the'],S=[[63,58],[79,58],[63,43],[79,43],[71,28]],nut=(t)=>`<path d="M-6.500-1Q-6.500 7 0 9Q6.500 7 6.500-1z" fill="#d99a4e" stroke="${K}" stroke-width=".5"/><path d="M-7.500-.5Q-7-6 0-6T7.500-.5z" fill="#8a5a2b" stroke="${K}" stroke-width=".5"/><path d="M0-6v-2.500" stroke="${K}" stroke-width="1"/><text y="4.300" style="font-size:4.700px">${t}</text>`;
  p.innerHTML=land('noon',{w:900,h:1100,seed:21,hy:.6,sun:[210,470,46],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.3,hy,s,o),near:(c,w,h)=>`<path fill="${c.m}" d="M0 ${h}V${h*.64}Q${w*.3} ${h*.62} ${w*.6} ${h*.645}T${w} ${h*.63}V${h}Z"/>`})
   +`<div class="d21-cv"><svg viewBox="0 0 100 84" aria-hidden="true"><path d="M-12 73H112" stroke="#8c6f3a" stroke-width="3" stroke-linecap="round"/><g fill="#2f9d62" stroke="${K}" stroke-width=".5"><circle cx="54" cy="8" r="13"/><circle cx="88" cy="8" r="14"/><circle cx="71" cy="-1" r="15"/></g><path d="M44 74Q51 62 50 40V10H92V40Q91 62 98 74z" fill="#8c6238" stroke="${K}" stroke-width=".6"/><path d="M54 30Q54 17 71 17T88 30V60Q88 69 71 69T54 60z" fill="#3b2616" stroke="${K}" stroke-width=".6"/>${T.map((t,i)=>`<g class="nt" transform="translate(${S[i]})">${nut(t)}</g>`).join('')}<g class="sq"><path d="M-9 0Q-25 2-24-13T-13-26Q-5-25-8-17Q-14-19-14-12T-5-3z" fill="#c8662c" stroke="${K}" stroke-width=".5"/><path d="M-10 1Q-12-15 0-16Q9-14 7 1z" fill="#d97a3a" stroke="${K}" stroke-width=".5"/><path d="M1 0Q-1-9 4-11Q8-8 6.500 0z" fill="#f7dcc0"/><path d="M1-24l1-5 3.500 4z" fill="#d97a3a" stroke="${K}" stroke-width=".5"/><circle cx="5" cy="-19" r="6.500" fill="#d97a3a" stroke="${K}" stroke-width=".5"/><circle cx="7" cy="-20.500" r="1.200" fill="${K}"/><circle cx="11.300" cy="-18.500" r=".9" fill="${K}"/><path d="M3-10l8 1" stroke="${K}" stroke-width="1.300" stroke-linecap="round"/><path d="M-4 1h9" stroke="${K}" stroke-width="1.800" stroke-linecap="round"/></g></svg></div><button class="pill d21-go">Fill it again</button>`;
  const n=$$('.nt',p),q=$('.sq',p),at=(e,x,y,o=1)=>{e.setAttribute('transform',`translate(${x} ${y})`);e.setAttribute('opacity',o)},rest=()=>{n.forEach((e,i)=>at(e,...S[i]));at(q,26,71)};rest();
  const run=runner(async s=>{if(RM.matches)return rest();n.forEach(e=>at(e,0,0,0));for(let i=0;i<5;i++){await tween(s,420,t=>{const x=2+30*ease(t),y=71-Math.abs(Math.sin(t*9.4))*2;at(q,x,y);at(n[i],x+14,y-9)});const a=[46,62];await tween(s,480,t=>{const e=ease(t);at(n[i],a[0]+(S[i][0]-a[0])*e,a[1]+(S[i][1]-a[1])*e-Math.sin(t*Math.PI)*10)});if(i<4)await tween(s,220,t=>at(q,32-30*t,71))}rest()});
  $('.d21-go',p).onclick=()=>run();return run};

/* Qwen3-0.6B, four processor cores. One grain of corn = 50 tokens */
pics.corn=(st,ctl)=>{
  const V=[[2,.26,'0.06'],[20,2.1,'0.07'],[80,11,'0.13']],D=[500,1200,2300],T=['A short text: the first word comes at once.','1,000 tokens: 2 seconds of silence. Then it pops.','4,000 tokens: 11 seconds of silence. Then it still pops quickly.'];
  st.innerHTML=panel(`<rect y="38" width="92" height="7" fill="#46527e"/><g class="fl">${range(5).map(i=>`<path d="M${15+i*7} 38q-3-3 0-6 3 3 0 6z" fill="${i%2?W:A}"/>`).join('')}</g><g class="pk">${range(8).map(i=>`<g class="po" opacity="0"><circle cx="-1.200" r="1.700" fill="${P}"/><circle cx="1.200" cy=".3" r="1.600" fill="${P}"/><circle cy="-1.300" r="1.600" fill="#fff3c9"/></g>`).join('')}</g><path d="M9 14V29Q9 32 12 32H46Q49 32 49 29V14z" fill="#cfe0ea" opacity=".75" stroke="${K}" stroke-width=".7"/><path d="M49 19h11" stroke="${K}" stroke-width="2.400" stroke-linecap="round"/><g class="gr">${range(80).map(i=>`<ellipse class="d21-mv" cx="${(11.5+i%20*1.84+(i/20|0)%2*.7).toFixed(2)}" cy="${(30.300-(i/20|0)*2.1).toFixed(1)}" rx=".85" ry="1" fill="#f2b51d" stroke="#b07a12" stroke-width=".2"/>`).join('')}</g><text x="75" y="8.500">the first word</text><text class="b fi" x="75" y="17" style="font-size:8px;fill:${R}"></text><text class="nl" x="75" y="26.500">each next one</text><text class="b ne" x="75" y="34" style="font-size:7px"></text>`,'#fbe9cf')+note;
  const gr=$$('.gr ellipse',st),po=$$('.po',st),fi=$('.fi',st),ne=$('.ne',st),nl=$('.nl',st),n=$('.d21-n',st),f=v=>(v<1?v.toFixed(2):v<10?v.toFixed(1):v.toFixed(0))+' s';
  const w=runner(async(s,i)=>{const[c,t1,t2]=V[i];gr.forEach((e,j)=>e.style.opacity=j<c?1:0);po.forEach(e=>e.setAttribute('opacity',0));ne.textContent='';nl.style.opacity=0;await tween(s,D[i],t=>fi.textContent=f(t1*t));fi.textContent=f(t1);nl.style.opacity=1;ne.textContent=t2+' s';
    for(let j=0;j<8;j++){const e=po[j],x=13+j*4.600;if(RM.matches){e.setAttribute('transform',`translate(${x} ${9-j%2*4})`);e.setAttribute('opacity',1);continue}await tween(s,150,t=>{e.setAttribute('opacity',1);e.setAttribute('transform',`translate(${x} ${26-(17+j%2*4)*t})`)})}});
  return both(states(ctl,['100 tokens','1,000','4,000'],i=>{n.textContent=T[i];w(i)},4400),w)};

/* keys and values of the old words do not change: measured change 0 */
pics.slabs=(st,ctl)=>{
  const X=[2.5,24.700,46.900,69.100],T=['Each word leaves a key and a value. Then it sets, like concrete.','A new word comes. It leaves its own two prints.','It looks back at the old prints. They did not change at all.'];
  st.innerHTML=panel(`<rect y="22" width="92" height="23" fill="#8fbf7a"/><path d="M0 40h92v5H0z" fill="#6fa35c"/>${['The','cat','sat','on'].map((t,i)=>`<g class="d21-mv sb"><rect x="${X[i]}" y="21" width="20.400" height="18" rx="1.200" fill="${i>2?'#e9e4d6':'#c3c8cc'}" stroke="${K}" stroke-width=".5"/><text class="b" x="${X[i]+10.200}" y="28" style="font-size:6px">${t}</text>${[['key',.7,7.600,W],['value',8.700,11.100,'#9ed8b4']].map(([k,x,w,c])=>`<rect x="${X[i]+x}" y="31" width="${w}" height="6" rx="1" fill="${c}" stroke="${K}" stroke-width=".35"/><text x="${X[i]+x+w/2}" y="35.300" style="font-size:4px">${k}</text>`).join('')}</g>`).join('')}<g class="d21-mv lk" fill="none" stroke="${A}" stroke-width="1" stroke-linecap="round">${[0,1,2].map(i=>`<path pathLength="1" stroke-dasharray="1" d="M79 19.500Q${(79+X[i]+10)/2} ${[-4,3,9.500][i]} ${X[i]+10.200} 18.500"/>`).join('')}${[0,1,2].map(i=>`<path d="M${X[i]+8.400} 16.200l1.800 3 2.200-2.600"/>`).join('')}</g><text class="b d21-mv tx s" x="3" y="6.500" style="font-size:4.800px;fill:${R}">change: 0</text>`,'#d5edf7')+note;
  const s4=$$('.sb',st)[3],lk=$('.lk',st),tx=$('.tx',st),n=$('.d21-n',st);
  return states(ctl,['Three words','One more','Look back'],i=>{s4.style.transform=i?'none':'translateY(-20px)';s4.style.opacity=i?1:0;lk.style.opacity=tx.style.opacity=i>1?1:0;if(i>1)$$('path[pathLength]',lk).forEach((e,j)=>go(e,[{strokeDashoffset:1},{strokeDashoffset:0}],{duration:700,delay:200*(2-j),fill:'backwards'}));n.textContent=T[i]},2700)};

/* 200 tokens of text, 50 tokens of answer. One line = one step, its length = the tokens that were read. To scale: 249 and 11,225 */
pics.plough=(st,ctl)=>{
  const q=80/249,h=.6,T=['It reads the text once. Then only its own newest word.','For each new word it reads everything again, from the start.'],L=['249 tokens read, 3.5 seconds','11,225 tokens read, 24 seconds'];
  st.innerHTML=panel(`<rect x="6" y="4" width="80" height="31" fill="#b9d98a"/>${range(50).map(i=>`<rect class="rw" y="${(4.500+i*h).toFixed(2)}" height="${h+.02}" fill="#8a5a2b"/>`).join('')}<g class="tc"><rect x="-6" y="-3.500" width="7" height="3.500" rx=".8" fill="${A}" stroke="${K}" stroke-width=".4"/><rect x="-6" y="-7" width="4" height="4" rx=".6" fill="#eaf4fb" stroke="${K}" stroke-width=".4"/><circle cx="-4.300" cy=".3" r="2" fill="${K}"/><circle cx="-4.300" cy=".3" r=".8" fill="${W}"/><circle cx=".2" cy=".8" r="1.300" fill="${K}"/></g><text class="b v" x="46" y="42" style="font-size:5px;fill:${R}"></text>`,'#dff0f7')+note;
  const rw=$$('.rw',st),tc=$('.tc',st),v=$('.v',st),n=$('.d21-n',st),set=(i,k,t=1)=>{const from=k||!i?0:199+i,to=200+i;rw[i].setAttribute('x',6+from*q);rw[i].setAttribute('width',Math.max(.01,(to-from)*q*t));rw[i].setAttribute('fill',k||!i?'#8a5a2b':A);tc.setAttribute('transform',`translate(${6+(from+(to-from)*t)*q} ${4.500+i*h})`)};
  const w=runner(async(s,k)=>{rw.forEach(e=>e.setAttribute('width',0));v.textContent='';if(RM.matches){range(50).forEach(i=>set(i,k))}else{await tween(s,900,t=>set(0,k,t));for(let i=1;i<50;i++)await tween(s,k?60:18,t=>set(i,k,t))}v.textContent=L[k]});
  return both(states(ctl,['With notes','Without'],i=>{n.textContent=T[i];w(i)},4300),w)};

/* 200 tokens read together: 0.41 s. One at a time: 13.0 s. The scores at the end are the same */
pics.oven=(st,ctl)=>{
  const T=['A given text is known in advance. All tokens go in together.','One at a time, the oven runs 200 times. Writing works like this.'],dots=`${range(200).map(i=>`<circle cx="${(-9.500+i%20).toFixed(1)}" cy="${((i/20|0)*1.500-6.750).toFixed(2)}" r=".44"/>`).join('')}`;
  st.innerHTML=panel(`<rect y="36" width="92" height="9" fill="#d9b98a"/><g class="ty"><rect x="-11.500" y="-8.500" width="23" height="17" rx="1.500" fill="#aab4c0" stroke="${K}" stroke-width=".5"/><g class="dt">${dots}</g></g><g class="tw" opacity="0">${[14,78].map((x,k)=>`<g transform="translate(${x} 22)"><rect x="-11.500" y="-8.500" width="23" height="17" rx="1.500" fill="#aab4c0" stroke="${K}" stroke-width=".5"/><g class="${k?'bk':'rd'}" fill="${k?'#b5672f':'#f7e7bd'}">${dots}</g></g>`).join('')}</g><g class="ck"><circle r="2" stroke="${K}" stroke-width=".4"/><circle cx="-.6" cy="-.5" r=".35" fill="${K}"/><circle cx=".7" cy=".4" r=".35" fill="${K}"/></g><rect x="31" y="5" width="30" height="31" rx="2" fill="${N}" stroke="${K}" stroke-width=".6"/><rect class="gw" x="34" y="12" width="24" height="18" rx="1.500" fill="#5b2a1a"/>${range(4).map(i=>`<circle cx="${37+i*6}" cy="8.500" r="1.200" fill="${i?P:A}"/>`).join('')}<text class="b v" x="46" y="42.700" style="font-size:5px;fill:${R}"></text>`,'#f3ead7')+note;
  const ty=$('.ty',st),dt=$('.dt',st),ck=$('.ck',st),tw=$('.tw',st),rd=$$('.rd circle',st),bk=$$('.bk circle',st),have=c=>{rd.forEach((e,i)=>e.setAttribute('opacity',i<c?0:1));bk.forEach((e,i)=>e.setAttribute('opacity',i<c?1:0))},gw=$('.gw',st),v=$('.v',st),n=$('.d21-n',st),raw='#f7e7bd',done='#b5672f',put=(e,x,on=1)=>{e.setAttribute('transform',`translate(${x} 22)`);e.setAttribute('opacity',on)},glow=o=>gw.setAttribute('fill',o?'#ff9a4d':'#5b2a1a');
  const w=runner(async(s,k)=>{v.textContent='';glow(0);put(ck,-9,0);put(ty,14,k?0:1);tw.setAttribute('opacity',k?1:0);have(0);dt.setAttribute('fill',raw);
    if(!k){if(!RM.matches){await s.w(600);await tween(s,700,t=>put(ty,14+32*ease(t)));glow(1);await s.w(700)}dt.setAttribute('fill',done);glow(0);await tween(s,700,t=>put(ty,46+31*ease(t)));v.textContent='once through: 0.41 seconds';return}
    if(!RM.matches){for(let i=0;i<5;i++){ck.setAttribute('fill',raw);await tween(s,260,t=>put(ck,14+32*t));glow(1);await s.w(130);glow(0);ck.setAttribute('fill',done);await tween(s,260,t=>put(ck,46+32*t));have(i+1);v.textContent=i+1+' of 200 …'}put(ck,46,0);await tween(s,1300,t=>{const c=Math.round(5+195*t);have(c);glow(c%12<6);v.textContent=c+' of 200 …'});glow(0)}have(200);v.textContent='200 times: 13 seconds'});
  return both(states(ctl,['Together','One by one'],i=>{n.textContent=T[i];w(i)},4600),w)};

/* lab: Qwen3-8B. Weights 16.38 GB, notes 2 x 36 layers x 8 heads x 128 numbers x 2 bytes = 147,456 bytes for each token */
pics.fill=el=>{
  const WE=16381470720,TK=147456,L=[500,1000,2000,4000,8000,16000,24000,32000,40000],C=[1,2,4,8,16,32,64],G2=[24,80];let g=0,l=3,c=1;
  el.innerHTML=`<div class="d21-lab"><div class="d21-bt" role="group" aria-label="Graphics card">${G2.map(x=>`<button>Card with ${x} GB</button>`).join('')}</div><div class="d21-gp" aria-hidden="true"></div>${[['Tokens in each chat',L,'t'],['Chats at the same time',C,'c']].map(([t,a,k])=>`<div class="d21-sl"><label for="d21-${k}"><span>${t}</span><span></span></label><input id="d21-${k}" type="range" min="0" max="${a.length-1}" step="1"></div>`).join('')}<p class="d21-sy" role="status"></p></div>`;
  const b=$$('.d21-bt button',el),bx=$('.d21-gp',el),sl=$$('.d21-sl input',el),lb=$$('.d21-sl label span:last-child',el),sy=$('.d21-sy',el),gb=v=>(v/1e9).toFixed(1);
  const draw=()=>{const M=G2[g]*1e9,one=L[l]*TK,all=one*C[c],ok=WE+all<=M,most=Math.floor((M-WE)/one);b.forEach((e,i)=>e.setAttribute('aria-pressed',i===g));lb[0].textContent=L[l].toLocaleString('en-US');lb[1].textContent=C[c];
    bx.innerHTML=`<div class="d21-we" style="width:${WE/M*100}%">${g?'':'the model'}</div>${range(C[c]).map(i=>`<div class="d21-ch" style="width:${one/M*100}%;background:${WE+one*(i+1)>M+1?A:i%2?'#f0b429':W}"></div>`).join('')}`;
    sy.innerHTML=`<b style="color:${ok?'#17734d':'#a32209'}">${ok?'It fits.':'Too much.'} Notes: ${gb(all)} GB</b>The model needs ${gb(WE)} GB. There is room for ${most?most.toLocaleString('en-US')+(most===1?' such chat.':' such chats.'):'no such chat.'}`};
  b.forEach((e,i)=>e.onclick=()=>{g=i;draw()});sl[0].value=l;sl[1].value=c;sl[0].oninput=()=>{l=+sl[0].value;draw()};sl[1].oninput=()=>{c=+sl[1].value;draw()};draw();return null};

/* 20 tokens; one was changed. Stored numbers that stay the same: 2, 7, 17 */
pics.tiles=(st,ctl)=>{
  const V=[[2,'Monday','Friday'],[7,'kind','calm'],[17,'short','long']],T=['Change word 3: only 2 of 20 notes can stay.','Change word 8: 7 of 20 notes can stay.','Change word 18: 17 of 20 notes can stay.'];
  st.innerHTML=panel(`<rect y="37" width="92" height="8" fill="#8c6f3a"/><path d="M0 37h92" stroke="${K}" stroke-width=".5"/>${range(20).map(i=>`<g transform="translate(${4+i*4.150} 37)"><g class="dm" style="transform-origin:1.500px 0"><rect x="0" y="-15" width="1.900" height="15" rx=".4" fill="${N}"/><circle cx=".95" cy="-11" r=".45" fill="${P}"/><circle cx=".95" cy="-4" r=".45" fill="${P}"/></g></g>`).join('')}<g class="d21-mv fg"><path d="M-11-14.500h7.500" stroke="#f0c49a" stroke-width="2.600" stroke-linecap="round"/><path d="M-18-14.500h7" stroke="${A}" stroke-width="4.500"/></g><text class="b tx" x="46" y="9" style="font-size:6px"></text><text class="b v" x="46" y="43" style="font-size:4.500px;fill:#fff"></text>`,'#e3f1f8')+note;
  const d=$$('.dm',st),fg=$('.fg',st),tx=$('.tx',st),v=$('.v',st),n=$('.d21-n',st);
  return states(ctl,['Front','Middle','End'],i=>{const[p,a,b]=V[i];tx.innerHTML=`“${a}” becomes <tspan fill="${R}">“${b}”</tspan>`;v.textContent=`${p} stay, ${20-p} are made again`;fg.style.transform=`translate(${4+p*4.15+2}px,37px)`;
    d.forEach((e,j)=>{const f=j>=p,to=j===19?88:68;$('rect',e).setAttribute('fill',f?A:N);e.style.transform=f?`rotate(${to}deg)`:'none';if(f)go(e,[{transform:'rotate(0deg)'},{transform:`rotate(${to}deg)`}],{duration:420,delay:700+(j-p)*75,fill:'backwards',easing:'ease-in'})});n.textContent=T[i]},3400)};

/* five words, the mask in place: 1+2+3+4+5 = 15 looks, or only the 5 of the last word */
pics.beams=(st,ctl)=>{
  const X=range(5).map(i=>10+i*18),T=['All five words ask again. Four of the answers are not needed.','Only the new word asks. The old ones just stand there, with key and value.'],w5=['The','cat','sat','on','the'];
  st.innerHTML=panel(`<rect width="92" height="45" fill="#0c1a40"/>${range(24).map(i=>`<circle cx="${(rnd(i,1)*92).toFixed(1)}" cy="${(rnd(i,2)*12).toFixed(1)}" r=".3" fill="#fff"/>`).join('')}<path d="M0 34q46-4 92 0v11H0z" fill="#1d6fa0"/>${range(5).map(i=>`<g class="d21-mv bm" fill="${W}" opacity="0">${range(i+1).map(j=>j<i?`<path opacity=".55" d="M${X[i]} 11.500L${X[j]-3} 30.500h6z"/>`:`<circle cx="${X[i]}" cy="11.500" r="4.500" opacity=".55"/>`).join('')}</g>`).join('')}${X.map((x,i)=>`<path d="M${x-3.200} 33L${x-2} 14h4L${x+3.200} 33z" fill="${P}" stroke="${K}" stroke-width=".4"/><path d="M${x-2.700} 26h5.400l.4 4h-6.200zM${x-2.250} 18h4.500l.3 4h-5.100z" fill="${A}"/><rect x="${x-1.700}" y="9.500" width="3.400" height="4.500" fill="#46527e" class="lp"/><path d="M${x-2.400} 9.500L${x} 6.500l2.400 3z" fill="${K}"/><text class="b" x="${x}" y="40.500" style="font-size:5px;fill:#fff">${w5[i]}</text>`).join('')}<text class="b v s" x="3" y="5.500" style="font-size:4.800px;fill:${W}"></text>`)+note;
  const m=$$('.bm',st),lp=$$('.lp',st),v=$('.v',st),n=$('.d21-n',st);
  return states(ctl,['Without notes','With notes'],i=>{m.forEach((e,j)=>{const on=!i||j===4;e.style.opacity=on?1:0;e.style.transitionDelay=i||RM.matches?'0s':j*.25+'s';lp[j].setAttribute('fill',on?W:'#46527e')});v.textContent=i?'5 looks':'15 looks';n.textContent=T[i]},3300)};

/* Qwen3-0.6B: seconds for the next token with 16, 1,000 and 4,000 tokens in the cache. The pile is to scale, the steps are 14 times slower than measured */
pics.pack=(st,ctl)=>{
  const V=[[16,60],[1000,75],[4000,132]],T=['Hardly any notes: 60 thousandths of a second for a word.','1,000 tokens in the bag: 75 thousandths.','4,000 tokens: 132 thousandths. Twice as slow.'];
  st.innerHTML=panel(`<path d="M0 0h92v45H0z" fill="#22384f"/>${range(14).map(i=>`<circle cx="${(rnd(i,1)*92).toFixed(1)}" cy="${(rnd(i,3)*16).toFixed(1)}" r=".35" fill="#fff"/>`).join('')}<circle cx="82" cy="17" r="4" fill="#f5efd6"/><path d="M0 34L20 21l14 11 18-14 22 16 18-8v19H0z" fill="#2c3f74"/><rect y="36" width="92" height="9" fill="#2f6b52"/><g class="fp">${range(10).map(i=>`<ellipse cx="${15+i*6.600}" cy="38.500" rx="1.500" ry=".7" fill="${W}" opacity="0"/>`).join('')}</g><g class="hk"><path class="l1" d="M0-8V0" stroke="${K}" stroke-width="1.800" stroke-linecap="round"/><path class="l2" d="M0-8V0" stroke="${N}" stroke-width="1.800" stroke-linecap="round"/><rect class="pl" x="-9" width="6.500" fill="${P}" stroke="${K}" stroke-width=".4"/><path class="pg" stroke="#8d97a3" stroke-width="5.500" stroke-dasharray=".3 1"/><rect x="-9.500" y="-8.500" width="7.500" height="1.300" rx=".5" fill="#8c6f3a"/><path d="M-3-8Q-3-16 0-16T3-8z" fill="${A}" stroke="${K}" stroke-width=".4"/><circle cy="-18.300" r="2.700" fill="#f0c49a" stroke="${K}" stroke-width=".4"/><path d="M-2.800-19Q0-23.500 2.800-19z" fill="#6b3f1d"/><path d="M1-13l4.500 2.500V0" fill="none" stroke="#8c6f3a" stroke-width=".9"/></g><text class="b v" x="46" y="43.300" style="font-size:4.600px;fill:#fff"></text>`)+note;
  const hk=$('.hk',st),l1=$('.l1',st),l2=$('.l2',st),pl=$('.pl',st),fp=$$('.fp ellipse',st),v=$('.v',st),n=$('.d21-n',st),put=t=>{const x=14+66*t,a=Math.sin(t*10*Math.PI)*22;hk.setAttribute('transform',`translate(${x.toFixed(2)} 38)`);l1.setAttribute('transform',`rotate(${a.toFixed(1)} 0 -8)`);l2.setAttribute('transform',`rotate(${(-a).toFixed(1)} 0 -8)`);fp.forEach((e,j)=>e.setAttribute('opacity',j<=t*10-.3?1:0))};
  const w=runner(async(s,i)=>{const h=Math.max(.2,V[i][0]/4000*26);pl.setAttribute('height',h);pl.setAttribute('y',-8.500-h);$('.pg',st).setAttribute('d',h>1?`M-5.750 -9.500V${-8.500-h}`:'');if(RM.matches)return put(.5+i*.15);await tween(s,V[i][1]*14,put)});
  return both(states(ctl,['16 tokens','1,000','4,000'],i=>{v.textContent=`10 words: ${(V[i][1]/100).toFixed(V[i][1]===75?2:1)} seconds`;n.textContent=T[i];w(i)},3100),w)};

/* Qwen3-0.6B: the text says ten; with the cache made from "nine" the answer is nine */
pics.parrot=(st,ctl)=>{
  const V=[['ten','ten'],['nine','nine']],T=['The notes come from this text. The answer is right.','The notes come from the old text. The new one is skipped.'];
  st.innerHTML=panel(`<rect y="38" width="92" height="7" fill="#46527e"/><rect x="4" y="13" width="31" height="25" fill="#f2a08c" stroke="${K}" stroke-width=".6"/><path d="M2 13h35l-3-6H5z" fill="${N}"/>${range(4).map(i=>`<path d="M${5+i*8} 13h4v3q-2 2-4 0z" fill="${P}"/>`).join('')}<rect x="26.500" y="21" width="7" height="17" fill="#7a4b26" stroke="${K}" stroke-width=".4"/><rect x="5.500" y="19" width="19.500" height="14" rx="1" fill="${P}" stroke="${K}" stroke-width=".5"/><text x="15.200" y="24.500" style="font-size:4px">opens at</text><text class="b" x="15.200" y="30.800" style="font-size:5.500px">ten</text><g><path d="M40 21l7-1.500 7 1.500v13l-7-1.500L40 34z" fill="${W}" stroke="${K}" stroke-width=".5"/><path d="M47 19.500v13" stroke="${K}" stroke-width=".4"/><text x="47" y="16.500">notes</text><text class="b nb" x="47" y="29" style="font-size:5px"></text></g><path d="M62 38V31M58 31h17" stroke="#8c6f3a" stroke-width="1.600" stroke-linecap="round"/><g class="pt"><path d="M66 31l-7 9 5-1 5-8z" fill="${B}"/><path d="M61 31Q59 18 68 15Q77 15 75 24Q73 31 67 31.500z" fill="${G}" stroke="${K}" stroke-width=".5"/><path d="M62 29q-1-8 5-9 4 5-1 10z" fill="${W}"/><circle cx="71.500" cy="18.500" r="2.200" fill="#fff"/><circle cx="72" cy="18.500" r="1" fill="${K}"/><path d="M75 18q5 0 3.500 5.500-3-1.500-4-1z" fill="${A}" stroke="${K}" stroke-width=".4"/></g><g class="bb"><path d="M69 2h18q2 0 2 2v6q0 2-2 2h-7l-3 3v-3h-8q-2 0-2-2V4q0-2 2-2z" fill="${P}" stroke="${K}" stroke-width=".5"/><text class="b sy" x="78" y="9.300" style="font-size:6px"></text></g>`,'#dbe6f8')+note;
  const nb=$('.nb',st),sy=$('.sy',st),bb=$('.bb',st),n=$('.d21-n',st);bb.style.transformBox='fill-box';bb.style.transformOrigin='50% 100%';
  return states(ctl,['New notes','Old notes'],i=>{nb.textContent=V[i][0];sy.textContent=V[i][1];nb.style.fill=sy.style.fill=i?R:'#17734d';go(bb,[{transform:'scale(0)'},{transform:'scale(0)',offset:.5},{transform:'none'}],{duration:1300});n.textContent=T[i]},3200)};

pics.wait=el=>lineChart(el,{title:'The first word waits for the whole text',name:'Tokens in the text',unit:'s',labels:['16','100','500','1,000','2,000','4,000'],series:[{name:'First word',data:[.16,.26,1.03,2.08,4.8,10.99]},{name:'Each next word',data:[.06,.06,.07,.07,.1,.13]}],source:'Seconds. Qwen3-0.6B on four processor cores.'});
pics.load=el=>lineChart(el,{title:'More notes, slower words',name:'Tokens in the notes',unit:'ms',labels:['16','100','500','1,000','2,000','4,000'],series:[{name:'One more word',data:[60,61,67,75,97,132]}],source:'Thousandths of a second. Qwen3-0.6B on four processor cores.'});

DAY(21,{pics,src:['Measured on 31 Dec 2026 with torch 2.16.0 and transformers 5.27.1 on four processor cores. Times: Qwen3-0.6B (https://huggingface.co/Qwen/Qwen3-0.6B) on text of the test part of WikiText-2 (Salesforce/wikitext on Hugging Face), middle of 1 to 5 runs for the first token and of 16 tokens for the next ones','With and without the cache: 200 tokens of text and 50 tokens of answer, always the likeliest token, one run each. Changed words: one sentence of 20 tokens, keys and values of all 28 layers. Second message: 2,000 tokens of history and 30 new ones, middle of 3 runs. Old notes: two sentences of 10 tokens each','Size of the notes: layers, heads and head size from the config files of Qwen/Qwen3-8B, mistralai/Mistral-7B-v0.1 and openai-community/gpt2 on https://huggingface.co, and the size of the weights of Qwen3-8B from its index file, read on 31 Dec 2026','Reading and writing as two phases, and memory as the limit of writing: Pope and others 2022, Efficiently Scaling Transformer Inference, https://arxiv.org/abs/2211.05102','Kinds of cache, copying a cache, and no check of the text: https://huggingface.co/docs/transformers/main/en/kv_cache','Price and lifetime of stored prompts: https://platform.claude.com/docs/en/build-with-claude/prompt-caching, read on 31 Dec 2026'],cards:[
 {kind:'cover',pic:'store',t:'Store it once, use it often',p:'A model keeps notes on every word it has read. That is the KV cache.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'corn',t:'First a wait, then it pops',p:'It must read your whole text before it can write one word.',deep:`
  <h3>In plain words</h3><p>You put corn in a pan. For a while nothing happens. Then it pops, pop after pop. A chat works like this: silence first, then the words run. The more corn, the longer the silence.</p>
  <h3>Two different times</h3><ul><li><b>Time to first token</b> (TTFT): the model reads your whole text and then writes its first token.</li><li><b>Time for each next token:</b> now it only has to read the one token it has just written.</li></ul>
  <div data-live="wait"></div>
  <p>We used a small model on four processor cores. A graphics card is far quicker, but the shape is the same: the first token waits for the whole text.</p>
  <h3>Why is the second word so cheap?</h3><p>To write word two, the model again needs all the words before it. But it did that work already, and it kept notes. The notes are called the KV cache: K for key, V for value (day 13). A cache is a store for things you will need again.</p>
  <h3>Where it bites</h3><p>Your RAG system puts 20 pages into the prompt, and users say it is slow. Look at which time is long. A long wait at the start: the prompt is too long. Slow words later: the model or the machine is the limit.</p>
  <p class="take">The first token pays for reading. The next ones pay only for writing.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'slabs',t:'Old words never change',p:'A word cannot see what comes later. So its notes stay true.',deep:`
  <h3>In plain words</h3><p>You press your hand into wet concrete. It sets. Whoever walks by tomorrow sees the same print. The print does not know who comes next.</p>
  <h3>Why this is allowed</h3><p>In a decoder like GPT, a mask hides the future (day 13). Word 3 is worked out from words 1, 2 and 3 only. If word 4 arrives, nothing in word 3 can change. This is true in every layer.</p>
  <h3>We checked it</h3><p>We stored the keys and values of a sentence with 20 tokens in Qwen3-0.6B. Then we added three more words and worked everything out again. Change in the first 20: exactly 0.</p>
  <h3>What the notes hold</h3><p>For each token, in each layer:</p><ul><li>its <b>key</b>: how others find it,</li><li>its <b>value</b>: what it gives to them.</li></ul>
  <p>The notes do not hold the text, and no finished answers. They are lists of numbers.</p>
  <h3>And BERT?</h3><p>BERT reads both ways (day 18). There a new word at the end changes all the words before it. So BERT cannot keep such notes. This is one reason why chat models are decoders.</p>
  <p class="take">No look ahead means no change behind. That makes the notes safe.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'plough',t:'Without notes, it starts over',p:'Same model, same answer: 24 seconds instead of 3.5.',deep:`
  <h3>In plain words</h3><p>You write a letter. Before each new word, you read the letter again from “Dear”. It works, but it takes all day.</p>
  <h3>What we did</h3><p>A text of 200 tokens, an answer of 50. Once with the cache, once without.</p>
  <table class="r-num"><thead><tr><th></th><th>With notes</th><th>Without</th></tr></thead><tbody><tr><th>First token</th><td>0.4 s</td><td>0.4 s</td></tr><tr><th>All 50 tokens</th><td>3.5 s</td><td>23.8 s</td></tr><tr><th>Tokens read</th><td>249</td><td>11,225</td></tr></tbody></table>
  <p>Both wrote the same 50 tokens. The cache does not change the answer, only the work. And the first token takes the same time: the notes must be made first.</p>
  <h3>Why not 45 times faster?</h3><p>It reads 45 times fewer tokens, but it is only 7 times faster. A single token still has to go through all the layers. On a small computer, one token costs 0.06 seconds, and 100 tokens together only 0.26. The next card is about this.</p>
  <h3>The loop in code</h3><pre><code>import torch
from transformers import (
  AutoTokenizer as T,
  AutoModelForCausalLM as M)

n = "openai-community/gpt2"
tok = T.from_pretrained(n)
model = M.from_pretrained(n)

x = tok("The cat sat on the",
  return_tensors="pt").input_ids
notes, out = None, []
for _ in range(4):
  print("reads", x.shape[1])
  r = model(x, cache=notes,
            use_cache=True)
  notes = r.cache
  x = r.logits[:, -1:].argmax(-1)
  out.append(x.item())
print(tok.decode(out))
<i># reads 5</i>
<i># reads 1</i>
<i># reads 1</i>
<i># reads 1</i>
<i>#  floor, and the</i></code></pre>
  <p>Look at <code>x</code>: after the first round it is only the newest token. In older versions of transformers the word <code>cache</code> was <code>past_key_values</code>.</p>
  <p class="take">With notes, each step reads one token. Without them, each step reads everything.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'oven',t:'Read together, write alone',p:'200 tokens at once: 0.4 seconds. One by one: 13.',deep:`
  <h3>In plain words</h3><p>One tray with 200 cookies needs the oven once. Bake each cookie alone, and the oven runs 200 times.</p>
  <h3>Two phases with two names</h3><table><thead><tr><th></th><th>Prefill</th><th>Decode</th></tr></thead><tbody><tr><th>What</th><td>reads your text, fills the notes</td><td>writes the answer</td></tr><tr><th>Tokens in one pass</th><td>all together</td><td>one</td></tr><tr><th>Limit on a graphics card</th><td>how fast it calculates</td><td>how fast it fetches from memory</td></tr></tbody></table>
  <h3>Measured</h3><p>We gave Qwen3-0.6B the same 200 tokens in two ways. Together: 0.41 seconds. One after the other, with the cache: 13.0 seconds, 32 times longer. The scores for the next word were the same, up to 0.00004.</p>
  <h3>Why not write together too?</h3><p>Your text is known in advance, so all its words can be worked on side by side. Each word looks only at the words before it, and they are all there. The answer is not known. Word 2 depends on which word 1 was drawn (day 20). So the model must wait for itself.</p>
  <h3>Why the memory is the limit</h3><p>For one pass, the chip must fetch all the weights of the model. With 200 tokens, one trip serves them all. With one token, the same long trip serves only one. The chip is hungry and waits for the memory.</p>
  <h3>Where it bites</h3><p>So servers let many users share one trip: they write one token for each of 50 chats in the same pass. This is called batching. Day 30 shows another trick for the slow phase: guessing several words ahead.</p>
  <p class="take">Reading is a tray. Writing is one cookie at a time.</p>`},

 {lv:'Intermediate',tone:'make',lab:'fill',t:'The notes need room',p:'Longer chats, more chats: when is this graphics card full?',deep:`
  <h3>What you see</h3><p>The blue block is the model Qwen3-8B, 16.4 GB. Each yellow block holds the notes of one chat. Red does not fit any more. Real servers also need a little space for other things, which we left out.</p>
  <h3>How big is a note?</h3><p>Count the numbers for one token:</p>
  <table class="r-num"><thead><tr><th>Qwen3-8B</th><th></th></tr></thead><tbody><tr><th>Key and value</th><td>2</td></tr><tr><th>Layers</th><td>× 36</td></tr><tr><th>Heads with own notes</th><td>× 8</td></tr><tr><th>Numbers in each head</th><td>× 128</td></tr><tr><th>Bytes for each number</th><td>× 2</td></tr><tr><th>One token</th><td>147,456 bytes</td></tr></tbody></table>
  <p>One token of text is about four letters. Its notes are about 147,000 bytes.</p>
  <pre><code>def cache_gb(layers, heads, size,
    tokens, chats=1, bytes=2):
  one = 2 * layers * heads * size
  return (one * bytes * tokens
          * chats / 1e9)

print(cache_gb(36, 8, 128, 1000))
<i># 0.147456</i>
print(cache_gb(36, 8, 128, 40_000))
<i># 5.89824</i></code></pre>
  <h3>Other models</h3><table class="r-num"><thead><tr><th></th><th>Bytes for one token</th></tr></thead><tbody><tr><th>GPT-2 small</th><td>36,864</td></tr><tr><th>Mistral 7B</th><td>131,072</td></tr><tr><th>Qwen3-8B</th><td>147,456</td></tr></tbody></table>
  <p>All with two bytes for each number.</p>
  <h3>Where it bites</h3><p>“The model has 16 GB, my card has 24, so I can serve it.” Yes, for a few users. The 7.6 GB that are left hold about 51,000 tokens, shared by all chats. That is one very long chat, or 50 short ones.</p>
  <h3>Ways to save</h3><p>Qwen3-8B has 32 heads, but always four of them share one set of notes. Without this, the notes would be four times as big. Days 68 to 70 show such tricks.</p>
  <p class="take">The weights are paid once. The notes are paid for every token of every chat.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'tiles',t:'One new word tips the rest',p:'Notes can be used again only up to the first change.',deep:`
  <h3>In plain words</h3><p>Push one domino, and all behind it fall. Those in front of it stay up.</p>
  <h3>Why</h3><p>Each word has looked at all the words before it. If one of them is another word now, the notes of all later words are out of date. They were made for a different text.</p>
  <h3>Measured</h3><p>The text: “Today is Monday . You are a kind helper for a small shop . Answer in one short line .” It has 20 tokens. We changed one word and compared the keys and values in all 28 layers.</p>
  <table class="r-num"><thead><tr><th>Change</th><th>Notes that stay the same</th></tr></thead><tbody><tr><th>Word 3: Monday, Friday</th><td>2 of 20</td></tr><tr><th>Word 8: kind, calm</th><td>7 of 20</td></tr><tr><th>Word 18: short, long</th><td>17 of 20</td></tr></tbody></table>
  <p>In the first layer only the changed word itself was different. From the second layer on, all the words behind it were too, because attention had carried the news along.</p>
  <h3>Second message in a chat</h3><p>If the server kept the notes, it reads only what is new. We had a history of 2,000 tokens and a new message of 30:</p>
  <table class="r-num"><thead><tr><th></th><th>First word after</th></tr></thead><tbody><tr><th>Notes kept</th><td>0.3 s</td></tr><tr><th>Notes thrown away</th><td>5.4 s</td></tr></tbody></table>
  <h3>Where it bites</h3><p>Many services sell this as prompt caching. On Claude, stored text costs a tenth of the normal price or less, and it is kept for 5 minutes after the last use, if you do not pay for more. But a clock time in the first line of your prompt makes every request a new text. Put what never changes in front, and what changes at the end. More on days 246 and 247.</p>
  <p class="take">The same beginning, letter by letter: only then do old notes help.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'beams',t:'Only the new word asks',p:'That is why keys and values are stored, but no queries.',deep:`
  <h3>In plain words</h3><p>Five lighthouses stand on the coast. Only the newest one must look around, because only its answer is new. The others can switch off their lamps. But they must stay where they are, or nobody can see them.</p>
  <h3>Who needs what?</h3><p>The next word is guessed from the last place in the text only. For the last place, attention needs:</p><ul><li>one <b>query</b>: that of the newest word,</li><li>all <b>keys</b>: to see who fits,</li><li>all <b>values</b>: to mix the answer.</li></ul>
  <p>An old query was used when its word was new. Nobody asks for it again. So it is thrown away.</p>
  <h3>The sizes</h3><table><thead><tr><th>With n words</th><th>Without notes</th><th>With notes</th></tr></thead><tbody><tr><th>Query</th><td>n rows</td><td>1 row</td></tr><tr><th>Key, value</th><td>n rows, made again</td><td>n rows, 1 is new</td></tr><tr><th>Scores</th><td>n × n</td><td>1 × n</td></tr></tbody></table>
  <h3>Same answer? Check it</h3><pre><code>import torch

torch.manual_seed(0)
q, k, v = torch.randn(3, 5, 8)

def look(q, k, v):
  s = q @ k.T / 8 ** 0.5
  return s.softmax(-1) @ v

<i># all five words, with the mask</i>
s = q @ k.T / 8 ** 0.5
no = torch.ones(5, 5).triu(1) > 0
s[no] = float("-inf")
full = s.softmax(-1) @ v

<i># only word 5, with the notes</i>
last = look(q[4:], k, v)
print(torch.allclose(full[4:],
  last, atol=1e-6))
<i># True</i></code></pre>
  <p>Do you see that <code>look</code> needs no mask? The future is not in the notes yet, so there is nothing to hide.</p>
  <h3>Do not forget the place</h3><p>With RoPE (day 15), keys are turned by their place before they are stored. So the new word must get the right place number: 5, not 0. If you write your own loop and get nonsense after the first word, look there first.</p>
  <p class="take">Queries are questions of the moment. Keys and values are the library.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'pack',t:'The bag gets heavier',p:'Each new word looks through all the notes, and adds its own.',deep:`
  <h3>What we measured</h3><div data-live="load"></div>
  <p>With 16 tokens in the notes, one more word takes 60 milliseconds. With 4,000 it takes 132. The notes save the making, not the looking.</p>
  <h3>Two parts of one step</h3><ul><li><b>Fixed:</b> the new token goes through all the weights. This costs the same each time. Here it is about 60 ms.</li><li><b>Growing:</b> the new query meets every stored key, and mixes every stored value. Here it is about 18 ms for each 1,000 tokens.</li></ul>
  <pre><code>def step(tokens):  <i># ms, our fit</i>
  return 60 + 0.018 * tokens

for n in (1000, 4000, 40_000):
  print(n, round(step(n)))
<i># 1000 78</i>
<i># 4000 132</i>
<i># 40000 780</i></code></pre>
  <p>The last line is not measured. It only shows where the road leads if nothing changes.</p>
  <h3>From square to straight</h3><p>Without notes, the work of attention for one new word grows with the square of the length. With notes, it grows in a straight line. For the whole answer together it is still a square, only a much smaller one.</p>
  <h3>What people do about it</h3><ul><li>Fewer notes: heads share them (days 68 and 69).</li><li>Shorter notes: look only at the last few thousand words (day 71).</li><li>Smaller numbers: 8 or 4 bits in place of 16 (day 326).</li></ul>
  <h3>Where it bites</h3><p>An agent that works for an hour drags its whole history along. Each step gets a little slower and needs more memory. Cleaning up the history helps both. But remember the dominoes: if you delete something at the front, all the notes behind it must be made again.</p>
  <p class="take">The cache turns “read all again” into “look at all again”. That is cheaper, but not free.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'parrot',t:'Old notes, wrong answer',p:'The text says ten. The notes say nine. The model says nine.',deep:`
  <h3>What we did</h3><p>First we let Qwen3-0.6B read: “The shop opens at nine and closes at six.” We kept its notes. Then we sent a new text with “ten” in place of “nine”, together with the old notes, and asked when the shop opens.</p>
  <table><thead><tr><th>Notes</th><th>Answer</th></tr></thead><tbody><tr><th>New</th><td>ten</td></tr><tr><th>Old</th><td>nine</td></tr></tbody></table>
  <p>There was no error and no warning. The function counted 10 tokens in the notes and skipped the first 10 tokens of the text. It did not compare them. The documentation says so too.</p>
  <h3>The second trap: notes grow</h3><p>In transformers, a cache is one object, and the model writes into it. If you want to use the same start for many questions, give each one a copy.</p>
  <pre><code>from copy import deepcopy
import torch
from transformers import (
  AutoTokenizer as T,
  AutoModelForCausalLM as M)

torch.set_grad_enabled(False)
n = "openai-community/gpt2"
tok = T.from_pretrained(n)
model = M.from_pretrained(n)

def ids(t):
  return tok(t,
    return_tensors="pt").input_ids

notes = model(ids("The cat sleeps."),
  use_cache=True).cache
size = notes.get_seq_length
print(size())   <i># 4</i>

more = ids(" It is black.")
model(more, cache=deepcopy(notes))
print(size())   <i># 4, still clean</i>
model(more, cache=notes)
print(size())   <i># 8, written on</i></code></pre>
  <p>We tried it without a copy. The first question was about a cat. The second was “Who has a dog?”, and the text said “Tom has a dog. The dog is called Rex.” With clean notes the answer was “Tom”. With the used ones it was “Rex”.</p>
  <h3>How servers stay safe</h3><p>A good server does not trust a name such as “prompt 7”. It compares the tokens themselves, or a fingerprint of them, from the first one on. It uses the notes only as far as both are the same.</p>
  <p class="take">For the model, the notes are the text. If they are wrong, nothing else can save the answer.</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['What is in the KV cache?',[['Answers to earlier questions',0,'It holds no finished answers. It holds numbers for each token that was read.'],['Keys and values of the tokens so far',1,'Yes. In every layer, for every token of the text.'],['The words with the best scores',0,'Scores are made new for each word. They are not kept.']]],
  ['Why does the first word take longest?',[['The model plans the whole answer first',0,'It writes one token at a time. The wait is for reading.'],['The first word is the hardest one',0,'Easy or hard, each token takes the same work.'],['It must read your whole text first',1,'Yes. After that, each step reads only one new token.']]],
  ['Your prompt starts with the time of day. Do old notes help?',[['Hardly: a new start spoils the notes after it',1,'Yes. Put the time at the end, and the rest can be used again.'],['Yes, only the time is read again',0,'All later words have looked at the time. Their notes changed too.'],['Yes, if the rest is long enough',0,'Length does not help. The texts must be the same from the first token on.']]]]},

 {kind:'end',t:'Read once, keep the notes',p:'Keys and values stay. Only the newest word has to ask.'}
]});
}
