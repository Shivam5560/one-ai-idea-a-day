// Day 15. Measured on 25 Dec 2026: BERT base uncased, GPT-2 small and SmolLM2-135M from Hugging Face, with transformers. Settings of other models: their config files on huggingface.co, read the same day.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d15-mills{position:absolute;left:50%;bottom:140px;translate:-50% 0;width:min(96vw,480px,52vh);aspect-ratio:100/92}.d15-mills svg{width:100%;height:100%;overflow:visible;display:block}.d15-mills text{font:700 6.4px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d15-mills .d15-ro{transition:transform 1.3s var(--spring)}.d15-mills .d15-bd{transition:transform .9s var(--out)}
.d15-go{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d15-n{left:5cqw;right:5cqw;padding:1.2cqw 3cqw;text-align:center;font-weight:600;display:grid;place-items:center;line-height:1.3}
.d15-s{left:3cqw;right:3cqw;height:12.5cqw;display:flex;justify-content:center;gap:2cqw;transition:opacity .4s}.d15-s b{min-width:14cqw;padding:0 2cqw;display:grid;place-content:center;justify-items:center;border-radius:1.8cqw;background:var(--paper);font:700 max(14px,4.7cqw)/1.15 Figtree,sans-serif}.d15-s b.d15-me{background:#ffd257}.d15-s small{font:700 max(13px,3.7cqw)/1.1 Figtree,sans-serif;color:#b8300f}
.d15-fly{padding:1.4cqw 2.4cqw;border-radius:1.8cqw;background:var(--paper);font:700 max(14px,4.7cqw)/1.15 Figtree,sans-serif;opacity:0;left:0;top:0}
.d15-sack{left:35cqw;top:17.5cqw;width:30cqw;height:26cqw;transition:opacity .4s}.d15-sack svg{width:100%;height:100%;overflow:visible;display:block}
.d15-o{left:4cqw;right:4cqw;top:45.5cqw;height:16.5cqw;padding:1.6cqw 3.4cqw;display:grid;grid-template-rows:1fr 1fr;align-items:center;font-weight:600}.d15-o p{display:grid;grid-template-columns:1fr repeat(3,15.6cqw);align-items:center;white-space:nowrap}.d15-o i{font-style:normal;font-weight:700;text-align:right;font-variant-numeric:tabular-nums}.d15-o.d15-df p:last-child i{color:#b8300f}
.d15-p{left:4cqw;right:4cqw;top:3.5cqw}.d15-p svg{width:100%;height:100%;display:block}.d15-p text,.d15-pier text{font:600 4.4px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d15-p text.b,.d15-pier text.b{font-weight:700}
.d15-pier{inset:0;overflow:hidden}.d15-pier svg{width:100%;height:100%;display:block}
.d15-pier .d15-wk{transition:transform 1.2s var(--out)}
.d15-r{left:4cqw;right:4cqw;height:14.5cqw;padding:1.4cqw 3.4cqw;display:grid;align-content:center;gap:1cqw;font-weight:600}.d15-r p{display:flex;justify-content:space-between;white-space:nowrap}.d15-r p b{font-variant-numeric:tabular-nums}.d15-r u{display:block;height:3.4cqw;background:#e9e3d4;border-radius:1cqw;overflow:hidden}.d15-r u i{display:block;height:100%;background:var(--navy);transition:width .7s var(--out)}.d15-r.d15-hot u i{background:var(--pop)}
.d15-p .d15-mv{transition:transform .9s var(--out)}
.d15-dial svg{display:block;width:100%;max-height:23vh}.d15-dial text{font:700 5px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}
.d15-l{display:grid;gap:2px}.d15-l label{display:grid;grid-template-columns:2.6em minmax(0,1fr) 4.4em;gap:10px;align-items:center;font-weight:700;font-size:16px;min-height:38px}.d15-l input{width:100%;accent-color:var(--c);touch-action:none}.d15-l output{text-align:right;font-variant-numeric:tabular-nums}
.d15-f{display:grid;grid-template-columns:1fr 1fr;text-align:center;font-weight:600;font-size:15px}.d15-f b{display:block;font:800 25px/1.15 Figtree,sans-serif;font-variant-numeric:tabular-nums}.d15-dial+.d15-l+.d15-f+button{justify-self:center}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
.d15-big{left:5cqw;right:5cqw;padding:1.4cqw 4cqw;display:grid;grid-template-columns:auto 1fr;gap:4cqw;align-items:center;font-weight:600;line-height:1.3}.d15-big b{font:800 10cqw/1 Figtree,sans-serif;font-variant-numeric:tabular-nums;min-width:20cqw;text-align:center}
.d15-g{left:4cqw;right:4cqw;top:4cqw;height:46cqw;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:1fr 1fr;gap:3cqw;perspective:120cqw}.d15-g div{border-radius:2.6cqw;background:var(--paper);display:grid;place-content:center;justify-items:center;text-align:center;font-weight:600;line-height:1.25}.d15-g b{font:700 max(14px,4.2cqw)/1.25 Figtree,sans-serif}.d15-g span{color:var(--grey)}.d15-g .d15-ta{background:#d9d3c4}.d15-g .d15-tu{background:#ffd257}.d15-g .d15-tu span,.d15-g .d15-ta span{color:var(--ink)}
</style>`);
const pics={},pol=(x,y,r,a)=>[x+r*Math.sin(a*Math.PI/180),y-r*Math.cos(a*Math.PI/180)];
/* an arrow from one point to another */
const arr=(x,y,X,Y,c,w=1.5)=>{const a=Math.atan2(Y-y,X-x),h=w*2.4,p=t=>`${(X-h*Math.cos(a+t)).toFixed(2)} ${(Y-h*Math.sin(a+t)).toFixed(2)}`;return`<path d="M${x.toFixed(2)} ${y.toFixed(2)}L${(X-w*Math.cos(a)).toFixed(2)} ${(Y-w*Math.sin(a)).toFixed(2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${X.toFixed(2)} ${Y.toFixed(2)}L${p(.5)}L${p(-.5)}z" fill="${c}"/>`};

/* cover: the place turns the mill, whoever stands there */
pics.mills=p=>{
  const X=[17,50,83],W=['dog','bites','man'],blade=(a,c)=>`<path transform="rotate(${a})" d="M-.8-2V-17.500Q-.8-19 .8-19L5-17.500V-6L.8-4.500V-2z" fill="${c}" stroke="#0b2239" stroke-width=".5"/>`;
  p.innerHTML=land('noon',{w:900,h:1100,seed:17,hy:.6,sun:[150,520,46],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.3,hy,s,o),near:(c,w,h)=>`<path fill="${c.m}" d="M0 ${h}V${h*.61}Q${w*.3} ${h*.635} ${w*.6} ${h*.61}T${w} ${h*.625}V${h}Z"/><path fill="${c.n}" d="M0 ${h}V${h*.75}Q${w*.35} ${h*.775} ${w*.6} ${h*.755}T${w} ${h*.765}V${h}Z"/>`})
   +`<div class="d15-mills"><svg viewBox="0 0 100 92" aria-hidden="true">${X.map((x,i)=>`<path d="M${x-7} 76L${x-3.6} 34h7.200L${x+7} 76z" fill="#fffdf7" stroke="#0b2239" stroke-width=".6"/><path d="M${x-4.400} 34Q${x} 26 ${x+4.400} 34z" fill="#1b3663"/><text x="${x}" y="66">${i+1}</text><g transform="translate(${x} 33)"><g class="d15-ro">${[90,180,270].map(a=>blade(a,'#dbe6f8')).join('')}${blade(0,'#e8431f')}<circle r="2" fill="#0b2239"/></g></g>`).join('')}${W.map((w,i)=>`<g class="d15-bd" style="transform:translate(${X[i]}px,83px)"><rect x="-14" y="-6" width="28" height="12" rx="2" fill="#ffd257"/><text y="2.200">${w}</text></g>`).join('')}</svg></div><button class="pill d15-go">Swap dog and man</button>`;
  const r=$$('.d15-ro',p),b=$$('.d15-bd',p);let sw=false;const turn=()=>r.forEach((e,i)=>e.style.transform=`rotate(${(i+1)*28}deg)`),put=()=>[0,2].forEach(i=>b[i].style.transform=`translate(${X[sw?2-i:i]}px,83px)`);
  turn();const run=runner(async s=>{if(RM.matches)return;r.forEach(e=>e.style.transform='none');await s.w(700);for(let i=0;i<3;i++){r[i].style.transform=`rotate(${(i+1)*28}deg)`;await s.w(450)}});
  $('.d15-go',p).onclick=()=>{run.stop();turn();sw=!sw;put()};return run};

/* the first three of the 768 numbers of "dog" at the end of BERT */
pics.bag=(st,ctl)=>{
  const S=[['the','dog','bit','the','man'],['the','man','bit','the','dog']],V={off:['0.428','1.024','0.317'],a:['0.250','0.757','0.025'],b:['0.090','0.124','−0.433']},row=(w,n)=>w.map((x,i)=>`<b${x==='dog'?' class="d15-me"':''}>${x}${n?`<small>${i+1}</small>`:''}</b>`).join('');
  st.innerHTML=`<div class="d15-s" style="top:3.500cqw"></div><div class="d15-sack"><svg viewBox="0 0 30 26" aria-hidden="true"><path d="M9 7C-1 13-1 26 7 26H23C31 26 31 13 21 7z" fill="#b07a12"/><path d="M9 7C3 13 2 24 7 26H11C6 22 7 12 12 7z" fill="#8f620c"/><path d="M7 1.500Q15 5 23 1.500L20.500 7h-11z" fill="#c98f22"/><path d="M9 7q6 2 12 0" stroke="#0b2239" stroke-width="1.200" fill="none"/></svg></div><div class="d15-s" style="top:22cqw;opacity:0"></div><div class="pap d15-o"><p></p><p></p></div>`;
  const[a,b]=$$('.d15-s',st),k=$('.d15-sack',st),o=$('.d15-o',st),P=$$('p',o),line=(p,t,v)=>p.innerHTML=`<span>${t}</span>${v?v.map(x=>`<i>${x}</i>`).join(''):''}`,T=['“dog”, sentence 1','“dog”, sentence 2'];
  const drop=()=>{const s=st.getBoundingClientRect();if(!s.width)return;$$('b',a).forEach((e,i)=>{const r=e.getBoundingClientRect(),c=document.createElement('div');c.className='d15-fly';c.textContent=e.textContent;st.append(c);const x=r.left-s.left,y=r.top-s.top,an=go(c,[{transform:`translate(${x}px,${y}px)`,opacity:1},{transform:`translate(${s.width*.45}px,${s.width*.13}px) scale(.9)`,opacity:1,offset:.6},{transform:`translate(${s.width*.45}px,${s.width*.25}px) scale(.4)`,opacity:0}],{duration:900,delay:250+i*130,fill:'backwards'});if(an)an.onfinish=()=>c.remove();else c.remove()});go(k,[{transform:'none'},{transform:'scale(1.080,.94)'},{transform:'none'}],{duration:500,delay:1200})};
  return states(ctl,['Dog bit man','Man bit dog','With places'],i=>{const w=i>1;$$('.d15-fly',st).forEach(e=>e.remove());a.innerHTML=row(S[w?0:i],w);b.innerHTML=w?row(S[1],1):'';b.style.opacity=+w;k.style.opacity=+!w;o.classList.toggle('d15-df',w);
    line(P[0],T[0],w?V.a:V.off);line(P[1],T[1],w?V.b:i?V.off:null);if(!w)drop()},2900)};

/* five of the 512 numbers of the 2017 table, from its own formula */
pics.waves=(st,ctl)=>{
  const D=[0,32,64,96,128],N=40,f=(j,p)=>Math.sin(p/10000**(D[j]/512)),x=p=>5+p*1.55,y=(j,v)=>8+j*9-v*3.200,C=['#e8431f','#b07a12','#1f8a70','#2a5296','#7a4fb0'];
  st.innerHTML=`<div class="pap d15-p" style="height:49cqw"><svg viewBox="0 0 92 49" aria-hidden="true">${D.map((_,j)=>`<path d="M${range(N*4+1).map(q=>x(q/4).toFixed(2)+' '+y(j,f(j,q/4)).toFixed(2)).join('L')}" fill="none" stroke="${C[j]}" stroke-width="1"/><rect x="73" y="${4+j*9}" width="16" height="8" rx="1.500" fill="${C[j]}" fill-opacity=".16"/><text class="b" x="81" y="${9.600+j*9}"></text>`).join('')}<path class="ln" d="" stroke="#0b2239" stroke-width=".8"/>${D.map(()=>'<circle r="1.500" fill="#0b2239"/>').join('')}</svg></div><div class="pap d15-n" style="top:54cqw;height:8cqw"></div>`;
  const t=$$('text',st),c=$$('circle',st),l=$('.ln',st),n=$('.d15-n',st),Q=[1,8,30];let at=0;
  const draw=p=>{at=p;l.setAttribute('d',`M${x(p)} 2V47`);D.forEach((_,j)=>{const v=f(j,p);c[j].setAttribute('cx',x(p));c[j].setAttribute('cy',y(j,v));t[j].textContent=v.toFixed(2).replace('-','−')});n.textContent=`Place ${Math.round(p)} has this pattern. No other place has it.`};
  const mv=runner((s,b)=>{const a=at;return tween(s,1300,k=>draw(a+(b-a)*ease(k)))});draw(0);
  return states(ctl,Q.map(q=>'Place '+q),i=>void mv(Q[i]),2500)};

/* GPT-2 has 1,024 rows for places; the next word finds no row */
pics.pier=(st,ctl)=>{
  const L=[['Place 1','The first word takes row 1 of the table.'],['Place 1,024','The last row. The table is full.'],['Place 1,025','No row left: “index out of range”.']];
  st.innerHTML=`<div class="d15-pier"><svg viewBox="0 0 100 80" preserveAspectRatio="xMidYMin meet" aria-hidden="true"><rect y="49" width="100" height="31" fill="#1d93b5"/><path d="M0 53q5-2 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0" stroke="#d3f1ee" stroke-width=".7" fill="none"/><g class="d15-wk"><rect x="-10" y="-11" width="20" height="10" rx="2" fill="#ffd257" stroke="#0b2239" stroke-width=".5"/><text class="b" y="-4.300">word</text></g><path d="M4 41v24M22 41v24M54 41v24M70 41v24" stroke="#5c4720" stroke-width="2.400"/>${range(6).map(i=>`<rect x="${1+i*5.600}" y="38" width="5" height="4" rx=".6" fill="#c98f22"/>`).join('')}${range(5).map(i=>`<rect x="${46.500+i*5.600}" y="38" width="5" height="4" rx=".6" fill="#c98f22"/>`).join('')}<g fill="#fffdf7"><circle cx="37" cy="40" r="1"/><circle cx="40.500" cy="40" r="1"/><circle cx="44" cy="40" r="1"/></g><text class="b" x="13" y="61" style="fill:#fffdf7;font-size:4.800px">1</text><text class="b" x="62" y="61" style="fill:#fffdf7;font-size:4.800px">1,024</text><g class="sp" opacity="0" stroke="#fffdf7" stroke-width="1" fill="none" stroke-linecap="round"><path d="M80 47l-3-5M86 46v-6M92 47l3-5"/></g></svg></div><div class="pap d15-n" style="top:4cqw;height:14cqw"></div>`;
  const w=$('.d15-wk',st),n=$('.d15-n',st),sp=$('.sp',st),T=['translate(12px,37.500px)','translate(68px,37.500px)','translate(86px,62px) rotate(24deg)'];w.style.transform=T[0];
  return states(ctl,L.map(l=>l[0]),i=>{const from=w.style.transform;w.style.transform=T[i];if(i>1&&from!==T[2])go(w,[{transform:T[1]},{transform:'translate(84px,34px)',offset:.4},{transform:T[2]}],{duration:1300,easing:'ease-in'});sp.setAttribute('opacity',i>1?1:0);if(i>1)go(sp,[{opacity:0},{opacity:0,offset:.7},{opacity:1}],{duration:1500});n.innerHTML=`<span><b>${L[i][0]}.</b> ${L[i][1]}</span>`},2500)};

/* the likeliest next word and its chance */
pics.slide=(st,ctl)=>{
  const P=[0,300,900],G=[['time',18],['once',43],['once',35]],S=[['time',88],['time',88],['time',88]],x=p=>8+p/900*76;
  st.innerHTML=`<div class="pap d15-p" style="height:24cqw"><svg viewBox="0 0 92 24" aria-hidden="true"><path d="M8 15H84" stroke="#0b2239" stroke-width=".8"/>${range(10).map(i=>`<path d="M${x(i*100)} 15v${i%3?1.500:2.600}" stroke="#0b2239" stroke-width=".7"/>`).join('')}${[0,300,600,900].map(p=>`<text x="${x(p)}" y="22">${p}</text>`).join('')}<g class="d15-mv pn"><path d="M0 14.500l-2.200-4h4.400z" fill="#e8431f"/></g><g class="d15-mv sn"><rect x="-18" y="2" width="36" height="8.600" rx="2" fill="#ffd257"/><text class="b" y="7.900">Once upon a …</text></g></svg></div>${['GPT-2: a table of places','SmolLM2: only distances'].map((t,i)=>`<div class="pap d15-r" style="top:${30.500+i*16.500}cqw"><p><span>${t}</span><b></b></p><u><i></i></u></div>`).join('')}`;
  const b=$$('.d15-r b',st),u=$$('.d15-r u i',st);
  return states(ctl,['At the start','300 on','900 on'],i=>{$('.pn',st).style.transform=`translateX(${x(P[i])}px)`;$('.sn',st).style.transform=`translateX(${Math.max(21,Math.min(71,x(P[i])))}px)`;[G,S].forEach((v,j)=>{b[j].textContent=`“${v[i][0]}” ${v[i][1]}%`;u[j].style.width=v[i][1]+'%';u[j].parentNode.parentNode.classList.toggle('d15-hot',v[i][0]!=='time')})},2400)};

/* left: a place arrow is added. right: the arrow is turned. The arrows are an example */
pics.arrow=(st,ctl)=>{
  const R=13,A=-20,P=[[9,-3],[8,9],[-7,-5]],w=pol(0,0,R,A);
  st.innerHTML=`<div class="pap d15-p" style="height:44.500cqw"><svg viewBox="0 0 92 46" fill="none" aria-hidden="true"><text class="b" x="23" y="6.500">Add (GPT-2)</text><text class="b" x="69" y="6.500">Turn (RoPE)</text><path d="M46 4v38" stroke="#d9d3c4" stroke-width=".6"/><circle cx="23" cy="25" r="13" stroke="#cfc8b7" stroke-width=".6" stroke-dasharray="1.500 1.500"/><circle cx="69" cy="25" r="13" stroke="#cfc8b7" stroke-width=".6" stroke-dasharray="1.500 1.500"/><g class="l"></g><g class="r"></g><text class="b" x="23" y="43.500"></text><text class="b" x="69" y="43.500"></text></svg></div><div class="pap d15-n" style="top:49.500cqw;height:12.500cqw">Grey: the word. Red: the word with its place. The arrows are an example.</div>`;
  const l=$('.l',st),r=$('.r',st),t=$$('text',st).slice(2);let c=[0,0,0];
  const draw=([x,y,a])=>{c=[x,y,a];const X=23+w[0],Y=25+w[1],q=pol(69,25,R,A+a),len=Math.hypot(w[0]+x,w[1]+y)/R;l.innerHTML=arr(23,25,X,Y,'#a9b2bd')+(Math.hypot(x,y)>2?arr(X,Y,X+x,Y+y,'#b07a12',1.100):'')+arr(23,25,X+x,Y+y,'#e8431f',1.700);const g=pol(69,25,R,A);r.innerHTML=arr(69,25,...g,'#a9b2bd')+arr(69,25,...q,'#e8431f',1.700);t[0].textContent=`length ${len.toFixed(1)}`;t[1].textContent='length 1.0'};
  const mv=runner((s,b)=>{const a=c;return tween(s,800,k=>draw(a.map((v,i)=>v+(b[i]-v)*ease(k))))});draw([0,0,0]);
  return states(ctl,['Place 1','Place 2','Place 3'],i=>void mv([...P[i],(i+1)*50]),2100)};

pics.dial=el=>{
  el.innerHTML=`<div class="d15-dial"><svg viewBox="0 0 100 60" fill="none" aria-hidden="true"></svg></div><div class="d15-l">${[['hot',4,'#2a5296'],['tea',5,'#e8431f']].map(([w,v,c])=>`<label style="--c:${c}"><span>${w}</span><input type="range" min="1" max="40" value="${v}"><output></output></label>`).join('')}</div><div class="d15-f" role="status"></div><button class="pill">Move both on by 10 places</button>`;
  const I=$$('input',el),O=$$('output',el),g=$('svg',el),f=$('.d15-f',el),C=['#2a5296','#e8431f'];
  const draw=()=>{const p=I.map(i=>+i.value),d=p[1]-p[0],a=((d*30)%360+360)%360,m=a>180?360-a:a,s=a>180?1:0,q=p.map(v=>pol(50,30,13,v*30)),from=q[0],to=q[1];
    g.innerHTML=`<circle cx="50" cy="30" r="27" fill="#efe8d8"/>${range(12).map(i=>{const u=pol(50,30,27,i*30),v=pol(50,30,24.800,i*30);return`<path d="M${u}L${v}" stroke="#8d97a3" stroke-width=".8"/>`}).join('')}${m&&m<180?`<path d="M50 30L${from}A13 13 0 0 ${s?0:1} ${to}z" fill="#ffd257"/>`:m?`<circle cx="50" cy="30" r="13" fill="#ffd257"/>`:''}${p.map((v,i)=>arr(50,30,...pol(50,30,i?22:23.500,v*30),C[i],i?2:2.800)).join('')}<circle cx="50" cy="30" r="2.200" fill="#0b2239"/>`;
    O.forEach((o,i)=>o.textContent='place '+p[i]);f.innerHTML=`<span><b>${m}°</b>between them</span><span><b>${Math.cos(m*Math.PI/180).toFixed(2).replace('-','−')}</b>dot product</span>`};
  I.forEach(i=>i.oninput=draw);$('.pill',el).onclick=()=>{const by=I.some(i=>+i.value>30)?-10*Math.floor((Math.min(...I.map(i=>+i.value))-1)/10):10;I.forEach(i=>i.value=+i.value+by);draw()};draw();return null};

/* four pairs with base 10,000: one step turns them by 1, 0.1, 0.01 and 0.001 radians */
pics.hands=(st,ctl)=>{
  const X=[12,34.700,57.300,80],C=['#e8431f','#b07a12','#1f8a70','#2a5296'],T=['The fast hand is nearly round. The others hardly moved.','Now the second hand has made its round.','The third one too. The slow hand is still on its way.'];
  st.innerHTML=`<div class="pap d15-p" style="height:39cqw"><svg viewBox="0 0 92 39" aria-hidden="true"><text x="46" y="6">Places for one full round</text>${X.map((x,i)=>`<circle cx="${x}" cy="19" r="9.500" fill="#efe8d8" stroke="${C[i]}" stroke-width="1.300"/>${range(4).map(k=>`<path d="M${pol(x,19,8.500,k*90)}L${pol(x,19,7,k*90)}" stroke="#8d97a3" stroke-width=".6"/>`).join('')}<g transform="translate(${x} 19)"><g class="hd"><path d="M0 1.500V-7" stroke="${C[i]}" stroke-width="1.700" stroke-linecap="round"/></g><circle r="1.300" fill="#0b2239"/></g><text class="b" x="${x}" y="35">${['6','63','628','6,283'][i]}</text>`).join('')}</svg></div><div class="pap d15-big" style="top:46cqw;height:15.500cqw"><b></b><span></span></div>`;
  const h=$$('.hd',st),b=$('.d15-big b',st),t=$('.d15-big span',st),Q=[6,63,628];let at=0;
  const draw=p=>{at=p;h.forEach((e,i)=>e.setAttribute('transform',`rotate(${(p/10**i*180/Math.PI)%360})`));b.textContent=Math.round(p)};
  const mv=runner((s,z)=>{const a=at;return tween(s,1700,k=>draw(a+(z-a)*ease(k)))});draw(0);
  return states(ctl,Q.map(q=>'Place '+q),i=>{t.textContent=T[i];mv(Q[i])},3000)};

/* the small pointer on the rim shows how far a vector is turned */
pics.gate=(st,ctl)=>{
  const K=[['q','#e8431f',9,60],['k','#2a5296',23,30],['v','#1f8a70',39,0]],X=[[10,33,60,60],[10,33,60,60],[10,33,56,76]],T=['Each word brings a query, a key and a value.','Query and key are turned by their place.','They meet and give a score: how much to look.','The value was never turned. It is only weighed.'];
  st.innerHTML=`<div class="pap d15-p" style="height:47cqw"><svg viewBox="0 0 92 47" aria-hidden="true"><path d="M10 9H60M10 23H60M10 39H88" stroke="#d9d3c4" stroke-width="1"/><g transform="translate(33 16)"><g class="d15-mv wh"><circle r="14.500" fill="#fff3c8" stroke="#b07a12" stroke-width="1.200"/>${range(8).map(i=>`<path transform="rotate(${i*45})" d="M0-14.500v3" stroke="#b07a12" stroke-width="1.200"/>`).join('')}</g></g><rect x="52.500" y="1.500" width="15" height="29" rx="7.500" fill="#dbe6f8" stroke="#2a5296" stroke-width=".8"/><text class="b" x="79" y="14.500">score</text><path class="dn" d="M68 20H76V31M73.800 28.500L76 31.500L78.200 28.500" fill="none" stroke="#e8431f" stroke-width="1.200"/>${K.map(k=>`<g class="d15-mv tk"><g class="d15-mv pt"><path d="M-2.600-5L0-9L2.600-5z" fill="${k[1]}"/></g><circle r="5.600" fill="${k[1]}"/><text class="b" y="1.700" style="fill:#fff;font-size:5px">${k[0]}</text></g>`).join('')}</svg></div><div class="pap d15-n" style="top:53cqw;height:8.800cqw"></div>`;
  const k=$$('.tk',st),r=$$('.pt',st),w=$('.wh',st),n=$('.d15-n',st),d=$('.dn',st);
  return states(ctl,['Start','Turn','Score','Mix'],i=>{k.forEach((e,j)=>{e.style.transform=`translate(${X[j][i]}px,${K[j][2]}px)`;r[j].style.transform=`rotate(${i?K[j][3]:0}deg)`});w.style.transform=`rotate(${i?90:0}deg)`;d.style.opacity=+(i>2);n.textContent=T[i]},2300)};

/* what stands in the config file of each model */
pics.flip=(st,ctl)=>{
  const M=[['GPT-2','2019','table','1,024 rows',0],['OPT 125M','2022','table','2,048 rows',0],['Mistral 7B','2023','turned','10,000',1],['DeepSeek-V3','2024','turned','10,000',1],['Qwen3 8B','2025','turned','1,000,000',1],['gpt-oss 20B','2025','turned','150,000',1]];
  st.innerHTML=`<div class="d15-g">${M.map(()=>'<div></div>').join('')}</div><div class="pap d15-n" style="top:53cqw;height:8.800cqw"></div>`;const c=$$('.d15-g div',st),n=$('.d15-n',st);let v=0;
  const set=(e,m,b)=>{e.className=b?(m[4]?'d15-tu':'d15-ta'):'';e.innerHTML=b?`<b>${m[2]}</b><span>${m[3]}</span>`:`<b>${m[0]}</b><span>${m[1]}</span>`};
  return states(ctl,['Models','Their config files'],i=>{const me=++v;n.textContent=i?'Yellow: RoPE, with the base of its clock.':'How does each one know the word order?';c.forEach((e,j)=>{const a=go(e,[{transform:'rotateY(0)'},{transform:'rotateY(90deg)'}],{duration:260,delay:j*110,easing:'ease-in'});if(!a){set(e,M[j],i);return}if(!e.innerHTML)set(e,M[j],0);a.onfinish=()=>{if(me!==v)return;set(e,M[j],i);go(e,[{transform:'rotateY(-90deg)'},{transform:'rotateY(0)'}],{duration:300})}})},2600)};

DAY(15,{pics,src:['Measured on 25 Dec 2026 with BERT base uncased, GPT-2 small and SmolLM2-135M from Hugging Face, transformers 5.27.1. Texts: the first 120 tokens of four pages of Simple English Wikipedia (Bicycle, Moon, River, Tea)','Sine waves and the learned table: Vaswani and others 2017, Attention Is All You Need, https://arxiv.org/abs/1706.03762','RoPE: Su and others 2021, RoFormer, https://arxiv.org/abs/2104.09864','Distances instead of places: Shaw and others 2018, https://arxiv.org/abs/1803.02155, and ALiBi, Press and others 2021, https://arxiv.org/abs/2108.12409','Decoders without places: Kazemnejad and others 2023, https://arxiv.org/abs/2305.19466','Settings of the models: the config.json files on https://huggingface.co of openai-community/gpt2, facebook/opt-125m, bigscience/bloom-560m, EleutherAI/gpt-j-6b, mistralai/Mistral-7B-v0.1 and v0.3, deepseek-ai/DeepSeek-V3, Qwen/Qwen3-8B, openai/gpt-oss-20b, HuggingFaceTB/SmolLM3-3B and answerdotai/ModernBERT-base, read on 25 Dec 2026'],cards:[
 {kind:'cover',pic:'mills',t:'Each place has its turn',p:'A word is turned by the place where it stands.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'bag',t:'Attention sees a bag',p:'Without places, both sentences give “dog” the same numbers.',deep:`
  <h3>In plain words</h3><p>Write each word of a sentence on a card and throw the cards into a bag. You still know the words. But who bit whom? The bag cannot tell you.</p>
  <h3>What we tested</h3><p>BERT has a table with one row for each place. We set all its rows to zero and gave it “the dog bit the man” and “the man bit the dog”. The picture shows the first three of the 768 numbers of “dog” at the end.</p>
  <table class="r-num"><thead><tr><th>Largest difference in “dog”</th><th></th></tr></thead><tbody><tr><th>Places off</th><td>0.000003</td></tr><tr><th>Places on</th><td>1.37</td></tr></tbody></table>
  <p>The tiny rest is rounding. We also mixed the 11 words of a longer sentence 20 times. With places off, “cat” stayed the same each time.</p>
  <h3>Why?</h3><p>Attention scores each pair of words and adds up the results. A sum does not care about the order: 2 + 3 is 3 + 2.</p>
  <pre><code>import numpy as np
rng = np.random.default_rng(0)
x = rng.normal(size=(5, 8))

def attend(x):
  s = x @ x.T / 8 ** 0.5
  w = np.exp(s)
  w /= w.sum(1, keepdims=True)
  return w @ x

p = [4, 2, 0, 1, 3]  <i># a new order</i>
a = attend(x)[p]
b = attend(x[p])
np.allclose(a, b)    <i># True</i></code></pre>
  <h3>The honest part</h3><p>A decoder such as GPT looks only backwards. So the third word sees three words and the tenth sees ten. That is a weak hint about the order. GPT-2 cannot use it well: with the same place for all words, its chances for the next word were nearly equal after both sentences (at most 0.01 percentage points apart). Small decoders that were trained without places did learn from this hint.</p>
  <p class="take">Attention knows who is in the room. Somebody has to tell it who stands where.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'waves',t:'Waves mark each place',p:'In 2017 every place got a pattern, added to the word.',deep:`
  <h3>In plain words</h3><p>Look at the counter for kilometres in a car. The last wheel moves all the time, the next one ten times slower, and so on. Together the wheels show one number, and it never comes twice.</p>
  <h3>How it works</h3><p>The first transformer gave each place 512 numbers. They come from waves: some short, some very long. The shortest repeats after 6.3 places, the longest after about 61,000. The picture shows five of the 512.</p>
  <pre><code>import numpy as np

def waves(place, d=512):
  i = np.arange(0, d, 2)
  a = place / 10000 ** (i / d)
  out = np.empty(d)
  out[0::2] = np.sin(a)
  out[1::2] = np.cos(a)
  return out

<i># word: its row in the table</i>
<i># x = word + waves(place)</i></code></pre>
  <p>So “dog” at place 2 and “dog” at place 5 go in as different lists. The bag is gone.</p>
  <h3>A quiet gift</h3><p>Compare the patterns of two places with a dot product (day 6). The result depends only on how far apart they are:</p>
  <pre><code>f = lambda a, b: waves(a) @ waves(b)
f(0, 5), f(100, 105), f(1000, 1005)
<i># 189.6, 189.6, 189.6</i></code></pre>
  <p>RoPE is built on this idea.</p>
  <h3>Fixed or learned?</h3><p>The authors also tried a table that is learned in training. It was just as good: 25.7 against 25.8 points in their translation test. GPT-2 and BERT took the table.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'pier',t:'The table has an end',p:'GPT-2 learned 1,024 places. Word 1,025 finds no row.',deep:`
  <h3>In plain words</h3><p>A theatre has 1,024 numbered seats. Visitor 1,025 has a ticket, but there is no seat.</p>
  <h3>How it works</h3><p>GPT-2 has two tables: one row for each token (day 1) and one row for each place. Both have 768 columns. The two rows are added, once, before the first layer.</p>
  <pre><code>import torch
from transformers import GPT2Model
m = GPT2Model.from_pretrained("gpt2")

ids = torch.full((1, 1024), 464)
m(ids)  <i># works</i>
ids = torch.full((1, 1025), 464)
m(ids)  <i># IndexError: index out of</i>
        <i># range in self</i></code></pre>
  <p>The place table has 1,024 × 768 = 786,432 numbers. All of them are learned. BERT has the same kind of table with 512 rows.</p>
  <h3>Why not just add rows?</h3><p>You can, but the new rows know nothing. They need training on longer texts. What a row learned for place 500 does not carry over to place 1,500.</p>
  <p>One nice detail: nobody told GPT-2 that place 500 is next to place 501. After the training, neighbouring rows have a cosine of 0.998 on average. It found out by itself.</p>
  <h3>Where it bites</h3><ul><li>Many tools cut a text at the limit and do not tell you. An embedding model built on BERT then never reads the end of a long page.</li><li>So count the tokens before you send a text, and cut long pages into pieces yourself.</li></ul>
  <p class="take">A learned table is simple, but it only knows the places it has seen.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'slide',t:'Distance matters, not the place',p:'We moved one sentence along. GPT-2 changed its mind, SmolLM2 did not.',deep:`
  <h3>In plain words</h3><p>“Hot tea” means the same on page 1 and on page 30. What counts is that “hot” stands right before “tea”, not that it is word 4 or word 9,000.</p>
  <h3>The test</h3><p>We gave two models the words “Once upon a” and told them that the text begins later. The words stayed the same. The bars show the likeliest next word and its chance.</p>
  <table class="r-num"><thead><tr><th>Moved by</th><th>GPT-2</th><th>SmolLM2</th></tr></thead><tbody><tr><th>0</th><td>time, 18%</td><td>time, 88%</td></tr><tr><th>1</th><td>upon, 87%</td><td>time, 88%</td></tr><tr><th>300</th><td>once, 43%</td><td>time, 88%</td></tr><tr><th>900</th><td>once, 35%</td><td>time, 88%</td></tr></tbody></table>
  <p>GPT-2 has a table of places. SmolLM2 uses RoPE, and there only the distances count.</p>
  <h3>Is this fair to GPT-2?</h3><p>In its training, every text began at the first row. A text that begins at row 300 is new to it. That is the weak point: a table learns places, and only as it has seen them.</p>
  <h3>On longer texts</h3><p>We did the same with the first 120 tokens of four Wikipedia pages. The number says how surprised a model is by the text (perplexity, day 58). Lower is better. Compare each column only with itself.</p>
  <table class="r-num"><thead><tr><th>Moved by</th><th>GPT-2</th><th>SmolLM2</th></tr></thead><tbody><tr><th>0</th><td>18</td><td>9.5</td></tr><tr><th>100</th><td>920</td><td>9.5</td></tr><tr><th>300</th><td>1,179</td><td>9.5</td></tr><tr><th>900</th><td>5,571</td><td>9.5</td></tr></tbody></table>
  <p>SmolLM2 does need the order. When we gave all words the same place, its number rose from 9.5 to 89.</p>
  <h3>Two older ways to use distance</h3><ul><li><b>Learned distances</b> (Shaw and others, 2018): a small vector for “one before”, “two before” and so on.</li><li><b>ALiBi</b> (2021): take points away from the score, more for each step of distance. BLOOM uses it.</li></ul>
  <p>RoPE gets there without a table and without a penalty. The next two cards show how.</p>
  <p class="take">A place is an address. A distance is a relation. Language is about relations.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'arrow',t:'Turn it, do not push',p:'Adding changes the length of the arrow. Turning keeps it.',deep:`
  <h3>In plain words</h3><p>You want to mark a compass needle with a number. You could glue something on it, and it gets longer and heavier. Or you turn it a little. It is still the same needle.</p>
  <h3>How RoPE does it</h3><p>RoPE means “rotary position embedding”. It cuts a vector into pairs. Two numbers are a point on a page, so a pair is an arrow. Each arrow is turned by an angle that grows with the place: place 2 turns twice as far as place 1.</p>
  <pre><code>import numpy as np

def turn(pair, angle):
  x, y = pair
  c, s = np.cos(angle), np.sin(angle)
  return np.array([x*c - y*s,
                   x*s + y*c])

v = np.array([3.0, 4.0])
np.linalg.norm(v)           <i># 5.0</i>
np.linalg.norm(turn(v, 2))  <i># 5.0</i></code></pre>
  <h3>Why is the length important?</h3><p>The numbers of a word carry its meaning. In GPT-2, a word vector has a length of 4.0 on average, and the vector of a place 3.4. The two are mixed in one list, and the layers must learn to tell them apart. A turn adds nothing to the list.</p>
  <h3>In a real model</h3><p>In SmolLM2 each head works with 64 numbers. That makes 32 pairs, so 32 arrows for each word. They do not all turn at the same speed: that comes in the Advanced part.</p>
  <p class="take">Adding mixes the place into the word. Turning only changes the direction.</p>`},

 {lv:'Intermediate',tone:'make',lab:'dial',t:'Only the difference is left',p:'Move both words on. The angle between them stays the same.',deep:`
  <h3>What you see</h3><p>Two arrows of the same length. At place 0 both point to 12 o'clock. Each place turns them by 30 degrees (an example, like the hours of a clock). The dot product says how much they agree: 1 is the same direction, −1 the opposite.</p>
  <p>Press the button. Both arrows turn, but the yellow piece keeps its size, and so does the dot product.</p>
  <h3>The maths in one line</h3><p>One word is turned by m steps, the other by n steps. In the dot product, the two turns cancel out, except for the difference n − m.</p>
  <h3>The whole of RoPE</h3><pre><code>import numpy as np

def rope(v, place, base=10000):
  d = len(v)
  i = np.arange(0, d, 2)
  a = place / base ** (i / d)
  x, y = v[0::2], v[1::2]
  c, s = np.cos(a), np.sin(a)
  out = np.empty(d)
  out[0::2] = x*c - y*s
  out[1::2] = x*s + y*c
  return out

rng = np.random.default_rng(0)
q, k = rng.normal(size=(2, 8))

rope(q, 5) @ rope(k, 3)      <i># -1.76</i>
rope(q, 105) @ rope(k, 103)  <i># -1.76</i>
rope(q, 5) @ rope(k, 4)      <i># -1.70</i></code></pre>
  <p>The first two are equal: both pairs are two places apart. The third has another distance and another result.</p>
  <h3>Before or after?</h3><p>With real vectors the direction counts too: “one before” and “one after” give different scores. In the lab both arrows start at the same point, so there you cannot see it.</p>
  <p class="take">RoPE tells each word its place. The dot product only ever hears the distance.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'hands',t:'Fast hands and slow hands',p:'Each pair turns at its own speed, like the hands of a clock.',deep:`
  <h3>In plain words</h3><p>A clock with only a second hand is useless after one minute: it starts again. With a minute hand and an hour hand you can read the whole day.</p>
  <h3>The same in RoPE</h3><p>With one speed only, place 0 and place 44 look almost alike, because 44 steps are nearly 7 full rounds. So each pair has its own speed. This is a vector of 8 numbers, with the usual base of 10,000:</p>
  <table class="r-num"><thead><tr><th>Pair</th><th>One place</th><th>Full round</th></tr></thead><tbody><tr><th>1</th><td>57.3°</td><td>6.3 places</td></tr><tr><th>2</th><td>5.73°</td><td>63 places</td></tr><tr><th>3</th><td>0.573°</td><td>628 places</td></tr><tr><th>4</th><td>0.057°</td><td>6,283 places</td></tr></tbody></table>
  <p>The fast hands tell close neighbours apart. The slow ones tell “same page” from “far away”.</p>
  <h3>What the base does</h3><p>The base sets how slow the slowest hand is. A larger base makes room for longer texts.</p>
  <pre><code>import math

def slowest(base, d):
  <i># places for one full round</i>
  return 2*math.pi * base**((d-2)/d)

slowest(1e4, 128)  <i># 54,410</i>
slowest(1e6, 128)  <i># 5,063,256</i></code></pre>
  <p>Mistral 7B had 10,000 in version 0.1 and has 1,000,000 in version 0.3. Qwen3 8B also has 1,000,000.</p>
  <h3>Can it read longer than in training?</h3><p>There is no table that ends, so there is no error. But the angles of far places were never seen in training, and the quality can drop. How to stretch the clock is the topic of day 74.</p>
  <p class="take">One angle is not enough. Many hands with many speeds give each place its own look.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'gate',t:'Queries and keys turn',p:'The value goes past the gate. It is only weighed, never turned.',deep:`
  <h3>In plain words</h3><p>To choose a parcel you compare the address on two papers. What is inside the parcel does not need an address. You just open it.</p>
  <h3>Why not the value?</h3><p>Query and key only meet in the dot product, and there the turns cancel down to the distance. A value is not compared with anything. It is added to other values. If it were turned, the same word would arrive as a different content at each place.</p>
  <h3>In the code of transformers</h3><pre><code><i># shortened, modeling_llama.py</i>
def rotate_half(x):
  n = x.shape[-1] // 2
  x1, x2 = x[..., :n], x[..., n:]
  return torch.cat((-x2, x1), -1)

q = q * cos + rotate_half(q) * sin
k = k * cos + rotate_half(k) * sin
<i># v stays as it is</i></code></pre>
  <p>It pairs number 1 with number 33 of 64, not with number 2. This is only another way to choose the pairs. But weights trained with one way do not work with the other.</p>
  <h3>Three more differences to GPT-2</h3><ul><li><b>In every layer.</b> GPT-2 adds the place once, at the start. RoPE turns queries and keys again in each layer.</li><li><b>Nothing to learn.</b> The angles come from a formula. RoPE has no weights at all.</li><li><b>Good for the cache.</b> A key is turned once, by its own place. Later words do not change it, so it can be stored as it is (day 21).</li></ul>
  <p class="take">Turn what is compared. Leave alone what is carried.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'flip',t:'Most open models turn',p:'Look for the word “rope” in their config files.',deep:`
  <h3>Read it yourself</h3><p>Every model on Hugging Face has a file config.json. We opened the files of 11 models from 2023 or later. All of them use RoPE. Some of them, and four older models:</p>
  <table><thead><tr><th>Model</th><th>Places</th><th>Base</th></tr></thead><tbody><tr><th>GPT-2</th><td>table, 1,024</td><td></td></tr><tr><th>OPT 125M</th><td>table, 2,048</td><td></td></tr><tr><th>BLOOM 560M</th><td>ALiBi</td><td></td></tr><tr><th>GPT-J 6B</th><td>RoPE</td><td></td></tr><tr><th>Mistral 7B v0.1</th><td>RoPE</td><td>10,000</td></tr><tr><th>DeepSeek-V3</th><td>RoPE</td><td>10,000</td></tr><tr><th>gpt-oss 20B</th><td>RoPE</td><td>150,000</td></tr><tr><th>Qwen3 8B</th><td>RoPE</td><td>1,000,000</td></tr><tr><th>SmolLM3 3B</th><td>RoPE</td><td>5,000,000</td></tr></tbody></table>
  <p>The file of GPT-J (2021) names no base. It only says <code>"rotary": true</code>. ModernBERT, a newer encoder, also uses RoPE.</p>
  <h3>In code</h3><pre><code>from transformers import AutoConfig

c = AutoConfig.from_pretrained(
  "Qwen/Qwen3-8B")
c.max_position_embeddings  <i># 40960</i>
c.rope_parameters
<i># {'rope_theta': 1000000,</i>
<i>#  'rope_type': 'default'}</i></code></pre>
  <h3>What to look for</h3><ul><li><b>rope_theta</b> is the base from the last cards.</li><li><b>max_position_embeddings</b> is the longest text the makers planned for.</li><li><b>rope_scaling</b> with numbers in it means that the clock was stretched. gpt-oss goes from 4,096 to 131,072 places in this way (day 74).</li></ul>
  <h3>Not in every layer</h3><p>SmolLM3 leaves RoPE out in every fourth layer. Those layers see the order only through the others and through the mask.</p>
  <p class="take">Before you plan for long texts, open the config file. It takes a minute.</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['A model gets no information about places. What can it not tell apart?',[['“dog bites man” and “man bites dog”',1,'Yes. The same words in the bag give the same numbers.'],['“dog” and “cat”',0,'It can. The word table gives them different rows.'],['Long and short sentences',0,'The number of words is still there. Only the order is lost.']]],
  ['Two words both move 100 places on. What does RoPE change in their score?',[['It gets weaker',0,'Both arrows turn by the same angle, so nothing gets weaker.'],['Nothing',1,'Yes. Only the distance between the two words counts.'],['It needs 100 new rows',0,'That is the problem of a table. RoPE calculates its angles.']]],
  ['What does RoPE turn?',[['Queries, keys and values',0,'Values are only added up. They are left as they are.'],['The word vector, once at the start',0,'GPT-2 adds its places there. RoPE works in every layer.'],['Queries and keys',1,'Yes. These two are compared, so the distance shows there.']]]]},

 {kind:'end',t:'Turn, then compare',p:'The place becomes an angle. The score hears only the distance.'}
]});
}
