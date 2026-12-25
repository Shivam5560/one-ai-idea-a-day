// Day 8. Measured on 25 Dec 2026 with GPT-2 small (transformers 5.27.1, torch 2.16.0), NumPy 2.4.6 and scikit-learn 1.9.1. The scores 2, 1 and 0 for tea, coffee and milk are an example.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d08-wh{position:absolute;left:50%;bottom:198px;translate:-50% 0;width:clamp(140px,calc(100vh - 516px),min(70vw,330px))}.d08-wh svg{display:block;width:100%;overflow:visible}.d08-sp{transform-origin:50px 50px}
.d08-tg{position:absolute;left:50%;bottom:138px;translate:-50% 0;width:min(94vw,430px);display:grid;grid-template-columns:repeat(3,1fr);gap:9px;z-index:2}.d08-tg div{display:grid;justify-items:center;padding:9px 4px 7px;border-top:8px solid var(--c);line-height:1.25;font-weight:600;font-size:15px;color:var(--ink)}.d08-tg strong{font:700 25px/1.15 Figtree,sans-serif;font-variant-numeric:tabular-nums}.d08-tg .d08-won{box-shadow:0 0 0 4px var(--pop)}
.d08-go{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d08-p{left:4cqw;right:4cqw;top:4cqw;height:45cqw;overflow:hidden}.d08-p svg{width:100%;height:100%;display:block}.d08-p text{font:700 4.3px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}
.d08-n{left:4cqw;right:4cqw;top:51.5cqw;height:10cqw;padding:.6cqw 3cqw;text-align:center;font-weight:600;display:grid;place-items:center;line-height:1.25}
.d08-f{transition:left .8s var(--out),top .8s var(--out),width .8s var(--out),height .8s var(--out);border-radius:1cqw}.d08-v{translate:-50% 0;font:700 max(14px,4.3cqw)/1 Figtree,sans-serif;white-space:nowrap;transition:left .8s var(--out),top .8s var(--out),color .4s}.d08-box{left:7.4cqw;width:85.2cqw;top:19.4cqw;height:15.2cqw;border:.7cqw dashed #5b6577;border-radius:1.6cqw;transition:opacity .4s}
.d08-bar{display:flex;height:38px;border-radius:9px;overflow:hidden;gap:2px;background:#fffdf7}.d08-bar i{font:700 15px/38px Figtree,sans-serif;text-align:center;white-space:nowrap;transition:width .45s var(--out)}
.d08-row{display:grid;grid-template-columns:14px 1fr 46px 58px 46px 56px;gap:8px;align-items:center;font-weight:700}.d08-row i{height:22px;border-radius:4px}.d08-row output,.d08-row span{text-align:right;font-variant-numeric:tabular-nums}.d08-row output{text-align:center;font-size:18px}.d08-row .pill{padding:0;font-size:22px;background:#efe8d8;color:var(--ink)}
.d08-all{display:flex;gap:6px}.d08-all .pill{flex:1;padding-inline:4px;font-size:14px}.d08-say{font-size:15px;line-height:1.35;min-height:2.7em;font-weight:500}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
.d08-pl{transition:transform .8s var(--spring),opacity .3s}
.d08-j{left:2cqw;top:1cqw;width:36cqw;height:61cqw}.d08-j svg{width:100%;height:100%;overflow:visible;display:block}.d08-j g{transition:transform .8s var(--spring)}
.d08-t{left:40cqw;right:4cqw;top:5cqw;height:55cqw;padding:3cqw 4cqw;display:grid;align-content:space-evenly;font-weight:600;line-height:1.3}.d08-t b{font:700 8.6cqw/1.1 Figtree,sans-serif;display:block}.d08-t span{color:var(--grey)}
.d08-sky{left:4cqw;right:4cqw;top:3cqw;height:47cqw;border-radius:14px;background:#7f97ab;transition:background .6s}.d08-c{top:5cqw;width:34cqw;height:13.5cqw;display:grid;place-content:center;text-align:center;font-weight:600;line-height:1.2}.d08-c b{font:700 max(15px,5cqw)/1.15 Figtree,sans-serif}
.d08-co{width:17cqw;height:2.5cqw;border-radius:1cqw;background:#ffd257;border:.4cqw solid #8c6f3a}.d08-pay{translate:-50% 0;padding:.6cqw 2.4cqw;border-radius:99px;background:rgba(8,20,36,.88);color:#fff;font-weight:700;white-space:nowrap}
.d08-w{left:38cqw;top:19cqw;width:24cqw;height:27cqw}.d08-w svg{width:100%;height:100%;display:block;overflow:visible}
.d08-g rect{transition:y .8s var(--out),height .8s var(--out)}
.d08-k{left:9cqw;right:9cqw;top:2.5cqw;height:59.5cqw;border-radius:5cqw;background:#dfe6f5;padding:3.6cqw;display:grid;grid-template-rows:1fr auto;gap:3cqw;box-shadow:0 14px 30px -10px rgba(0,0,0,.6)}.d08-lcd{background:#d3dfc0;border-radius:2.4cqw;padding:1.4cqw 3.4cqw;display:grid;align-items:center;box-shadow:inset 0 0 0 .5cqw #93a27c}.d08-lcd p{display:grid;grid-template-columns:1fr 1.15fr 1.15fr;gap:1cqw;font-weight:600;align-items:center}.d08-lcd b{font:700 max(15px,5.6cqw)/1.1 Figtree,sans-serif;text-align:right;font-variant-numeric:tabular-nums}.d08-lcd .d08-bad{color:#a32209}.d08-ks{display:grid;grid-template-columns:repeat(6,1fr);gap:1.8cqw}.d08-ks i{height:5.4cqw;border-radius:1.4cqw;background:#1b3663}.d08-ks i:nth-child(6n){background:#e8431f}
.d08-ch{left:4cqw;right:4cqw;top:3.5cqw;height:9.5cqw;display:grid;place-items:center;font-weight:700;white-space:nowrap}.d08-q{left:4cqw;right:4cqw;top:14.5cqw;height:35.5cqw}.d08-q svg{width:100%;height:100%;display:block}.d08-q text{font:700 4.3px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}
</style>`);
const pics={},hop=e=>{e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop')};
const W=['tea','coffee','milk'],C=['#ffd257','#2a5296','#1f8a70'],INK=['#0b2239','#fff','#fff'];
const soft=z=>{const m=Math.max(...z),e=z.map(v=>Math.exp(v-m)),s=e.reduce((a,b)=>a+b,0);return e.map(v=>v/s)};
const min=(v,d)=>v.toFixed(d).replace('-','−'),pc=(p,d=0)=>(p*100).toFixed(d)+'%';

/* cover: a wheel. The slices are the softmax of the three scores, and the pointer lands by these chances */
pics.wheel=p=>{
  const Z=[[2,1,0],[1,1,1],[0,1,3],[2,2,-1]];
  p.innerHTML=land('noon',{w:900,h:1100,seed:23,hy:.6,sun:[700,470,46],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.36,hy,s,o),near:(c,w,h)=>`<path fill="${c.m}" d="M0 ${h}V${h*.61}Q${w*.3} ${h*.635} ${w*.6} ${h*.61}T${w} ${h*.625}V${h}Z"/><path fill="${c.n}" d="M0 ${h}V${h*.7}Q${w*.35} ${h*.725} ${w*.6} ${h*.705}T${w} ${h*.715}V${h}Z"/>`})
   +`<div class="d08-wh"><svg viewBox="0 0 100 114" aria-hidden="true"><path d="M50 40L20 114h10L50 66l20 48h10z" fill="#1b3663"/><circle cx="50" cy="50" r="48" fill="#fffdf7"/><g class="d08-sp">${C.map(c=>`<path fill="${c}"/>`).join('')}</g><circle cx="50" cy="50" r="6" fill="#fffdf7"/><path d="M43-5h14l-7 15z" fill="#e8431f"/></svg></div><div class="d08-tg">${W.map((w,i)=>`<div class="pap" style="--c:${C[i]}"><span>${w}</span><strong></strong><span class="d08-z"></span></div>`).join('')}</div><button class="pill d08-go">Another example</button>`;
  const S=$$('.d08-sp path',p),g=$('.d08-sp',p),T=$$('.d08-tg div',p);let k=0,rot=0,now=Z[0];
  const pt=a=>`${(50+45*Math.sin(a*2*Math.PI)).toFixed(2)} ${(50-45*Math.cos(a*2*Math.PI)).toFixed(2)}`;
  const draw=z=>{now=z;let a=0;soft(z).forEach((q,i)=>{S[i].setAttribute('d',`M50 50L${pt(a)}A45 45 0 ${q>.5?1:0} 1 ${pt(a+q)}Z`);a+=q;$('strong',T[i]).textContent=pc(q);$('.d08-z',T[i]).textContent='score '+min(z[i],0)})};
  const spin=async s=>{const u=Math.random(),q=soft(now),to=-u*360;T.forEach(t=>t.classList.remove('d08-won'));go(g,[{transform:`rotate(${rot}deg)`},{transform:`rotate(${to+1080}deg)`}],{duration:2200,easing:'cubic-bezier(.2,.7,.2,1)'});rot=to;g.style.transform=`rotate(${to}deg)`;await s.w(2250);const w=u<q[0]?0:u<q[0]+q[1]?1:2;T[w].classList.add('d08-won');hop(T[w])};
  const next=async s=>{k=(k+1)%Z.length;const a=now,b=Z[k];T.forEach(t=>t.classList.remove('d08-won'));await tween(s,900,t=>draw(a.map((v,i)=>v+(b[i]-v)*ease(t))));draw(b);await s.w(250);await spin(s)};
  const run=runner(async(s,all)=>{if(all){if(RM.matches)return;k=1;draw(Z[1]);await s.w(900);k=3;await tween(s,900,t=>draw(Z[1].map((v,i)=>v+(Z[0][i]-v)*ease(t))));k=0;draw(Z[0]);await spin(s)}else await next(s)});
  draw(Z[0]);$('.d08-go',p).onclick=()=>run();return()=>run(true)&&0};

/* real GPT-2 scores after "I would like a cup of" */
pics.depth=(st,ctl)=>{
  const D8=[['coffee',-79.52,'43%',21.5,17],['tea',-79.82,'32%',38.5,15],['water',-83.07,'1.2%',54,15.5],['sand',-88.78,'0.004%',67,16],['cement',-90.05,'0.001%',83.4,16.4]],y=z=>9+(-76-z)*2.05,T=['“I would like a cup of …” The highest wins.','Softmax turns the depth into a chance.'];
  st.innerHTML=`<div class="pap d08-p"><svg viewBox="0 0 92 45" aria-hidden="true"><rect width="92" height="45" fill="#bfe6ee"/><path d="M0 7q4-2 8 0t8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0V45H0z" fill="#3f9dbb"/><path d="M0 24H92V45H0z" fill="#0f4a63" opacity=".45"/><path d="M0 35H92V45H0z" fill="#0b2239" opacity=".4"/>${[-80,-85,-90].map(v=>`<path d="M0 ${y(v)}h2.500" stroke="#fff" stroke-width=".7"/><text x="3.300" y="${y(v)+1.500}" style="text-anchor:start;fill:#fff">${min(v,0)}</text>`).join('')}${D8.map((d,i)=>`<g class="d08-hg"><path d="M${d[3]} 0V${y(d[1])}" stroke="#fffdf7" stroke-width=".5"/><rect x="${d[3]-d[4]/2}" y="${y(d[1])-5}" width="${d[4]}" height="11" rx="2" fill="${i?'#fffdf7':'#ffd257'}"/><text x="${d[3]}" y="${y(d[1])-.4}">${d[0]}</text><text class="d08-dv" x="${d[3]}" y="${y(d[1])+4.400}" style="font-weight:600"></text></g>`).join('')}</svg></div><div class="pap d08-n"></div>`;
  const G=$$('.d08-hg',st),v=$$('.d08-dv',st),n=$('.d08-n',st);
  return states(ctl,['Raw scores','Chances'],i=>{G.forEach((g,j)=>{v[j].textContent=i?D8[j][2]:min(D8[j][1],2);v[j].style.fill=i?'#b8300f':'';if(!i)go(g,[{transform:'translateY(-46px)'},{transform:'none'}],{duration:900+j*130})});n.textContent=T[i]},2800)};

/* 2, 1, 0 -> e to that power -> shares of the sum, 11.107 */
pics.fall=(st,ctl)=>{
  const z=[2,1,0],e=z.map(Math.exp),q=soft(z),X=[22,50,78],b=42,U=3.9,T=['The raw scores of our example.','e to the power of the score. The sum is 11.1.','Divided by the sum, they fill 100% exactly.'];
  st.innerHTML=`<div class="pap d08-p"></div><div class="d08-box"></div>${C.map(c=>`<div class="d08-f" style="background:${c}"></div>`).join('')}${W.map(()=>'<b class="d08-v d08-val"></b>').join('')}${W.map(w=>`<span class="d08-v d08-nm">${w}</span>`).join('')}<div class="pap d08-n"></div>`;
  const F=$$('.d08-f',st),V=$$('.d08-val',st),N=$$('.d08-nm',st),n=$('.d08-n',st),box=$('.d08-box',st),set=(el,o)=>Object.entries(o).forEach(([k,v])=>el.style[k]=v+'cqw');
  return states(ctl,['Score','e to it','Share'],i=>{let l=8;box.style.opacity=i>1?1:0;F.forEach((f,j)=>{const h=Math.max(.6,(i?e[j]:z[j])*U),w=84*q[j];
    if(i<2){set(f,{left:X[j]-8,width:16,top:b-h,height:h});set(V[j],{left:X[j],top:b-h-5.6});set(N[j],{left:X[j],top:b+1.6});V[j].style.color=''}
    else{set(f,{left:l,width:w-.4,top:20,height:14});set(V[j],{left:l+w/2,top:24.8});set(N[j],{left:l+w/2,top:37});V[j].style.color=INK[j];l+=w}
    V[j].textContent=i>1?pc(q[j]):i?e[j].toFixed(1):z[j]});n.textContent=T[i]},2300)};

pics.level=el=>{
  let z=[2,1,0];
  el.innerHTML=`<div class="d08-bar">${W.map((w,i)=>`<i style="background:${C[i]};color:${INK[i]}"></i>`).join('')}</div>${W.map((w,i)=>`<div class="d08-row"><i style="background:${C[i]}"></i><b>${w}</b><button class="pill" aria-label="${w}, one point less">−</button><output></output><button class="pill" aria-label="${w}, one point more">+</button><span></span></div>`).join('')}<div class="d08-all"></div><p class="d08-say" role="status">Scores of an example. Change one, or all together.</p>`;
  const B=$$('.d08-bar i',el),R=$$('.d08-row',el),say=$('.d08-say',el),f=v=>min(+v.toFixed(2),Math.abs(v%1)<.005?0:Math.abs(v*10%1)<.05?1:2);
  const draw=t=>{const q=soft(z);q.forEach((p,i)=>{B[i].style.width=p*100+'%';B[i].textContent=p>.2?W[i]:'';$('output',R[i]).textContent=f(z[i]);$('span',R[i]).textContent=pc(p,1)});if(t)say.textContent=t};
  R.forEach((r,i)=>$$('button',r).forEach((b,j)=>b.onclick=()=>{if(Math.abs(z[i])<900)z[i]+=j?1:-1;draw(`Only ${W[i]} moved, but all three chances change.`)}));
  btns($('.d08-all',el),['All + 10','All × 2','All ÷ 2','Reset'],i=>{if(i<2&&Math.max(...z.map(Math.abs))>400)return draw('That is far enough. Press Reset.');z=i===3?[2,1,0]:z.map(v=>i===0?v+10:i===1?v*2:v/2);
    draw(['Ten more for all: the gaps are the same, so are the chances.','Twice the scores: the gaps grow, and the first takes more.','Half the scores: the gaps shrink, and the shares come closer.','Back to 2, 1 and 0.'][i])},false);draw();return null};

/* squares with the areas 1, e, e*e, e*e*e */
pics.plots=(st,ctl)=>{
  const s=range(4).map(i=>8.8*Math.exp(i/2)),F=['#1f8a70','#5cb08d','#97cfae','#cfe9d3'],L=['1','2.7','7.4','20'];
  st.innerHTML=`<div class="pap d08-p"><svg viewBox="0 0 92 45" aria-hidden="true">${[3,2,1,0].map(i=>`<g class="d08-pl" style="transform-origin:4px 42.500px"><rect x="4" y="${42.5-s[i]}" width="${s[i]}" height="${s[i]}" fill="${F[i]}" stroke="#fffdf7" stroke-width=".6"/><text x="${4+s[i]-(i?1.300:s[0]/2)}" y="${42.5-s[i]+(i?4.700:5.900)}" style="text-anchor:${i?'end':'middle'};${i?'':'fill:#fff'}">${L[i]}</text></g>`).join('')}<text x="69" y="13" style="font-size:4.600px;font-weight:600" class="d08-a"></text><text x="69" y="29" style="font-size:15px;fill:#b8300f" class="d08-b"></text><text x="69" y="37" style="font-size:4.600px;font-weight:600">the chance</text></svg></div><div class="pap d08-n"></div>`;
  const P=$$('.d08-pl',st).reverse(),a=$('.d08-a',st),b=$('.d08-b',st),n=$('.d08-n',st),T=['One point ahead: 2.7 times the other chance.','One more point: 2.7 times again.','And again. 2.7 × 2.7 × 2.7 is about 20.'];
  return states(ctl,['1 point','2 points','3 points'],i=>{P.forEach((g,j)=>{const on=j<=i+1;g.style.transform=on?'none':'scale(.6)';g.style.opacity=on?1:0});a.textContent=i?`${i+1} points ahead`:'1 point ahead';b.textContent='× '+L[i+1];n.textContent=T[i]},2100)};

/* real GPT-2: the loss of three words after "She put her money in the" */
pics.jack=(st,ctl)=>{
  const D8=[['bank','58%','0.55',.55],['bag','0.2%','6.23',6.23],['river','0.06%','7.38',7.38]],zig=range(12).map(i=>`L${i%2?-4:4} ${-(i+.5)/12}`).join('');
  st.innerHTML=`<div class="d08-j"><svg viewBox="0 0 36 61" aria-hidden="true"><g class="d08-spr"><path d="M0 0${zig}L0 -1" fill="none" stroke="#1b3663" stroke-width="4.500" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></g><g class="d08-hd"><path d="M-6 1Q0 6 6 1L4-3H-4z" fill="#ffd257"/><circle cy="-5" r="5.200" fill="#ffe0c2"/><path d="M-5.200-6.500Q0-9 5.200-6.500L1-15z" fill="#e8431f"/><circle cy="-15" cx="1" r="1.400" fill="#ffd257"/><circle cx="-1.900" cy="-5" r=".8" fill="#0b2239"/><circle cx="1.900" cy="-5" r=".8" fill="#0b2239"/><circle cy="-2.400" r="1.100" fill="#a32209"/></g><path d="M5 45h26v15H5z" fill="#1b3663"/><path d="M5 45h26v3H5z" fill="#2a5296"/><path d="M31 45l4-9-2-1-5 10z" fill="#2a5296"/><path d="M18 49.500l1.400 2.900 3.200.4-2.300 2.200.6 3.200-2.900-1.600-2.900 1.600.6-3.200-2.300-2.200 3.200-.4z" fill="#ffd257"/></svg></div><div class="pap d08-t"><p><span>She put her money in the</span><b class="d08-x"></b></p><p><span>GPT-2 gave it a chance of</span><b class="d08-y"></b></p><p><span>Surprise = loss</span><b class="d08-l" style="color:#b8300f"></b></p></div>`;
  const s=$('.d08-spr',st),h=$('.d08-hd',st),E=['.d08-x','.d08-y','.d08-l'].map(q=>$(q,st));
  return states(ctl,D8.map(d=>d[0]),i=>{const u=2+D8[i][3]*3.7;s.style.transform=`translate(18px,46px) scale(1,${u})`;h.style.transform=`translate(18px,${46-u}px)`;E.forEach((e,j)=>e.textContent=D8[i][j])},2300)};

/* -ln of the chance that each one gave to what happened; one coin is 0.5 */
pics.coins=(st,ctl)=>{
  const P=[[.6,.4],[.99,.01]],X=[22,78],T=['Rain. The bold one was right and saves only 0.50.','No rain. The bold one was wrong and pays five times as much.'];
  st.innerHTML=`<div class="d08-sky"></div>${['60%','99%'].map((p,i)=>`<div class="pap d08-c" style="left:${X[i]-17}cqw"><b>${p} rain</b><span>${i?'bold':'careful'}</span></div>`).join('')}<div class="d08-w"><svg viewBox="0 0 24 27" aria-hidden="true"></svg></div><div class="d08-cs" style="inset:0"></div>${X.map(x=>`<b class="d08-pay" style="left:${x}cqw"></b>`).join('')}<div class="pap d08-n"></div>`;
  const w=$('.d08-w svg',st),c=$('.d08-cs',st),y=$$('.d08-pay',st),n=$('.d08-n',st),sky=$('.d08-sky',st),cloud='<path d="M5 13a4 4 0 010-8 6 6 0 0111-1.500A4.800 4.800 0 0119 13z" fill="#fffdf7"/>';
  return states(ctl,['It rains','It stays dry'],i=>{sky.style.background=i?'#a9def0':'';w.innerHTML=i?`<g fill="#ffd257"><circle cx="12" cy="13" r="6"/>${range(8).map(k=>`<path transform="rotate(${k*45} 12 13)" d="M11.200 1.500h1.600v3.500h-1.600z"/>`).join('')}</g>`:cloud+range(5).map(k=>`<path d="M${4.500+k*3.600} ${16+k%2*3}l-1.200 5" stroke="#1b3663" stroke-width="1.300" stroke-linecap="round"/>`).join('');
    c.innerHTML=P.map((p,j)=>range(Math.round(-Math.log(p[i])/.5)).map(k=>`<div class="d08-co" style="position:absolute;left:${X[j]-8.5}cqw;top:${46.500-k*2.6}cqw"></div>`).join('')).join('');$$('.d08-co',c).forEach((e,k)=>go(e,[{transform:'translateY(-14cqw)',opacity:0},{transform:'none',opacity:1}],{duration:350,delay:k*70,fill:'backwards'}));
    y.forEach((e,j)=>{const L=-Math.log(P[j][i]);e.textContent='pays '+L.toFixed(2);e.style.top=49-Math.round(L/.5)*2.6-7+'cqw'});n.textContent=T[i]},3000)};

/* scores 2, 1, 0; the right word is milk; each step takes p - y off the scores */
pics.gap=(st,ctl)=>{
  const X=[10,38,67],y=[0,0,1],at=k=>{let z=[2,1,0];while(k--){const p=soft(z);z=z.map((v,i)=>v-(p[i]-y[i]))}return soft(z)},K=[0,0,1,20],T=['Example: “milk” is right. The dashed lines are the targets.','Each arrow is the push: from the chance to the target.','After one step the gaps are smaller, so are the pushes.','After 20 steps milk has 96%, and hardly anything is left to do.'],Y=p=>38-p*32;
  st.innerHTML=`<div class="pap d08-p"><svg class="d08-g" viewBox="0 0 92 45" aria-hidden="true"><path d="M2 38H90" stroke="#cfc8b7" stroke-width=".5"/>${X.map((x,i)=>`<rect x="${x-5.5}" width="11" rx=".8" fill="${C[i]}"/><path d="M${x-7.5} ${Y(y[i])}h16.500" stroke="#0b2239" stroke-width=".7" stroke-dasharray="1.800 1.200"/><text class="d08-nm2" x="${x}" y="43.300"></text><g class="d08-ar"></g>`).join('')}</svg></div><div class="pap d08-n"></div>`;
  const R=$$('.d08-g rect',st),N=$$('.d08-nm2',st),A=$$('.d08-ar',st),n=$('.d08-n',st);
  return states(ctl,['Guess','Push','1 step','20 steps'],i=>{const p=at(K[i]);p.forEach((q,j)=>{R[j].style.y=Y(q)+'px';R[j].style.height=q*32+'px';N[j].textContent=`${W[j]} ${pc(q)}`;const d=y[j]-q,a=Y(q),b=Y(y[j]),x=X[j]+7.7,s=d>0?1:-1,m=Math.min(2.200,Math.abs(a-b)*.7);
    A[j].innerHTML=i?`${m<2?'':`<path d="M${x} ${a}V${b+s*m}" stroke="#e8431f" stroke-width="1.300"/><path d="M${x} ${b}l-1.700 ${s*m}h3.400z" fill="#e8431f"/>`}<text x="${x+1.900}" y="${Math.min(36.500,(a+b)/2+1.500)}" style="text-anchor:start;fill:#b8300f">${d>0?'+':'−'}${Math.abs(d).toFixed(2)}</text>`:'';if(i)go(A[j],[{opacity:0},{opacity:1}],{duration:500,delay:350,fill:'backwards'})});n.textContent=T[i]},2600)};

/* NumPy: 89 and 88 in 32 bits, then GPT-2's real scores for coffee and tea in 16 bits, then the same two, full precision, with the largest taken off */
pics.calc=(st,ctl)=>{
  const S=[[['89','88'],['inf','1.7e38'],['nan','0']],[['−79.5','−79.8'],['0','0'],['nan','nan']],[['0','−0.3'],['1','0.74'],['57%','43%']]],B=['inf','nan'];
  st.innerHTML=`<div class="d08-k"><div class="d08-lcd">${['Scores','e to it','Share'].map(l=>`<p><span>${l}</span><b></b><b></b></p>`).join('')}</div><div class="d08-ks">${range(12).map(()=>'<i></i>').join('')}</div></div>`;const R=$$('.d08-lcd p',st);
  return states(ctl,['Too high','Too low','Repaired'],i=>R.forEach((r,j)=>$$('b',r).forEach((b,k)=>{const v=S[i][j][k];b.textContent=v;b.classList.toggle('d08-bad',B.includes(v)||i===1&&j===1);go(b,[{opacity:0},{opacity:1}],{duration:250,delay:j*450,fill:'backwards'})})),2900)};

/* the end of one sentence; GPT-2's loss for each word */
pics.quake=(st,ctl)=>{
  const X=[8,23,36.5,48,66,83],Q=['and','sets','in','the'],V=[[2.35,1.73,.75,.09,.21,.77],[2.35,1.73,.75,.09,14.86,1.23]],E=['west','kitchen'],T=['“west” had a chance of 81%. The needle rests.','“kitchen” had a chance of 1 in 2.8 million.'],K=1.65,B=28.5;
  st.innerHTML=`<div class="pap d08-ch">The sun rises in the east …</div><div class="pap d08-q"><svg viewBox="0 0 92 35.500" aria-hidden="true">${range(19).map(i=>`<path d="M${1+i*5} 0V30" stroke="#ece6d8" stroke-width=".4"/>`).join('')}<path class="d08-tr" fill="none" stroke="#1b3663" stroke-width=".9" stroke-linejoin="round" pathLength="1"/>${X.map(x=>`<text class="d08-lv" x="${x}" style="fill:#5b6577;font-weight:600"></text><text class="d08-wd" x="${x}" y="33.800"></text>`).join('')}</svg></div><div class="pap d08-n" style="top:52cqw"></div>`;
  const t=$('.d08-tr',st),L=$$('.d08-lv',st),D8=$$('.d08-wd',st),n=$('.d08-n',st);
  return states(ctl,E,i=>{t.setAttribute('d','M0 '+B+X.map((x,j)=>{const h=V[i][j]*K;return`H${x-3}L${x-1} ${B-h}L${x+.6} ${B+Math.min(1,h*.2)}L${x+1.800} ${B-h*.3}L${x+3} ${B}`}).join('')+'H92');go(t,[{strokeDasharray:'1 1',strokeDashoffset:1},{strokeDasharray:'1 1',strokeDashoffset:0}],{duration:1900,easing:'linear'});
    [...Q,E[i],'.'].forEach((w,j)=>{D8[j].textContent=w;const h=V[i][j]*K,big=h>15;L[j].textContent=V[i][j].toFixed(2);L[j].setAttribute('x',X[j]-1+(big?10:0));L[j].setAttribute('y',big?B-h+4:B-h-1.600);L[j].style.fill=big?'#b8300f':'#5b6577'});n.textContent=T[i]},3200)};

pics.twice=el=>pairChart(el,{title:'A second softmax makes the learning slow',name:'Steps',unit:'%',names:['Softmax twice','Raw scores'],rows:[['20 steps',28,89.8],['100 steps',61.2,93.7],['1,000 steps',91.2,96.5]],source:'Right answers on 540 pictures of digits, average of 5 runs.'});

DAY(8,{pics,src:['Measured on 25 Dec 2026 with GPT-2 small from Hugging Face (transformers 5.27.1, torch 2.16.0) and NumPy 2.4.6','Softmax twice: one linear layer on the digits data of scikit-learn 1.9.1, 1,257 pictures to learn and 540 to test, steps of 0.5, five runs','The name softmax: Bridle 1990, https://doi.org/10.1007/978-3-642-76153-9_28','Softmax, cross-entropy and the trick with the largest score: Goodfellow, Bengio and Courville, Deep Learning, chapters 4 and 6, https://www.deeplearningbook.org','What the loss expects: https://docs.pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html','Softer targets of 0.1: Vaswani and others 2017, https://arxiv.org/abs/1706.03762'],cards:[
 {kind:'cover',pic:'wheel',t:'Scores become slices',p:'The higher the score, the wider the slice.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'depth',t:'A model gives raw scores',p:'One number for each word. Here they are all below zero.',deep:`
  <h3>In plain words</h3><p>A jury gives points to every singer. The points say who is first. They do not say how sure the jury is. A raw score is such a point. Its technical name is <b>logit</b>.</p>
  <h3>Where the scores come from</h3><p>GPT-2 reads “I would like a cup of” and gives one score to each of its 50,257 tokens. The best is “coffee” with −79.5. The worst has −110.2. The numbers have no unit and no limits: another model could give 12 and −3.</p>
  <table class="r-num"><thead><tr><th>Next word</th><th>Score</th><th>Chance</th></tr></thead><tbody><tr><th>coffee</th><td>−79.52</td><td>42.6%</td></tr><tr><th>tea</th><td>−79.82</td><td>31.5%</td></tr><tr><th>water</th><td>−83.07</td><td>1.2%</td></tr><tr><th>sand</th><td>−88.78</td><td>0.004%</td></tr><tr><th>cement</th><td>−90.05</td><td>0.001%</td></tr></tbody></table>
  <h3>See it yourself</h3><pre><code>from transformers import (
  AutoTokenizer, GPT2LMHeadModel)

n = "openai-community/gpt2"
tok = (AutoTokenizer
  .from_pretrained(n))
gpt = (GPT2LMHeadModel
  .from_pretrained(n))

ids = tok("I would like a cup of",
  return_tensors="pt").input_ids
z = gpt(ids).logits[0, -1]
z.shape          <i># 50257 scores</i>
z.max()          <i># -79.52</i>
z.softmax(-1).max()      <i># 0.4263</i></code></pre>
  <p class="take">A score alone says nothing. It gets a meaning only beside the other scores.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'fall',t:'Softmax fills 100% exactly',p:'Raise e to each score. Then divide by the sum.',deep:`
  <h3>In plain words</h3><p>Three friends share one pizza. First each one says how hungry they are, always with a number above zero. Then each gets their part of the whole. The pizza is always used up, and nobody gets less than nothing.</p>
  <h3>The two steps</h3><table class="r-num"><thead><tr><th>Word</th><th>Score</th><th>e to it</th><th>Share</th></tr></thead><tbody><tr><th>tea</th><td>2</td><td>7.39</td><td>66.5%</td></tr><tr><th>coffee</th><td>1</td><td>2.72</td><td>24.5%</td></tr><tr><th>milk</th><td>0</td><td>1.00</td><td>9.0%</td></tr><tr><th>Sum</th><td></td><td>11.11</td><td>100%</td></tr></tbody></table>
  <p>e is the number 2.718…, and “e to it” means e to the power of the score. Programs call it <code>exp</code>.</p>
  <pre><code>import numpy as np

def softmax(z):
  e = np.exp(z)
  return e / e.sum()

softmax(np.array([2.0, 1.0, 0.0]))
<i># 0.665, 0.245, 0.090</i></code></pre>
  <p>(This version is for learning. Card 9 shows where it breaks.)</p>
  <h3>Why “soft” max?</h3><p>A hard maximum gives everything to the first and nothing to the others. Softmax gives most to the first and a little to all. John Bridle used the name in 1990.</p>
  <h3>Nobody gets zero</h3><p>In the sentence with the cup, ten tokens share 80% of the chance. The other 50,247 share the last 20%. Even “cement” gets 0.001%.</p>
  <p class="take">Softmax does two things: it makes every score positive, and it makes the sum 1.</p>`},

 {lv:'Starter',tone:'ask',lab:'level',t:'Only the gaps count',p:'Add 10 to all: nothing moves. Double all: the first takes more.',deep:`
  <h3>In plain words</h3><p>Three people stand on a stair. If the whole stair is lifted, the steps between them stay the same. Softmax sees only the steps between the scores, not the floor below.</p>
  <h3>Why adding changes nothing</h3><p>10 more points multiply every “e to it” by the same number, because e<sup>a+10</sup> = e<sup>a</sup> × e<sup>10</sup>. The sum grows by that number too. So it cancels out. This is also why GPT-2 can live with scores near −80.</p>
  <h3>Why multiplying changes a lot</h3><p>Twice the scores means twice the gaps. We did it with GPT-2 and “I would like a cup of”:</p>
  <table class="r-num"><thead><tr><th>Scores</th><th>coffee</th><th>tea</th><th>water</th></tr></thead><tbody><tr><th>halved</th><td>1.9%</td><td>1.6%</td><td>0.3%</td></tr><tr><th>as they are</th><td>42.6%</td><td>31.5%</td><td>1.2%</td></tr><tr><th>doubled</th><td>64.5%</td><td>35.3%</td><td>0.1%</td></tr></tbody></table>
  <p>With halved scores even “coffee” falls to 1.9%: thousands of weak words now take their part.</p>
  <h3>You may know this knob</h3><p>It is the “temperature” of a chat model: all scores are divided by one number before softmax. A temperature of 0.5 doubles the scores. What to do with it is the topic of day 20.</p>
  <p class="take">Add to all: no change. Multiply all: the model looks more sure, or less sure, with the same knowledge.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'plots',t:'One point, 2.7 times more',p:'One point ahead of another word means 2.7 times its chance.',deep:`
  <h3>In plain words</h3><p>On a piano, one octave higher means that the string swings twice as fast. You feel equal steps, but the numbers multiply. Softmax does the same: equal steps in the score, equal factors between two chances.</p>
  <h3>Why e to the power?</h3><p>We need a function that turns any score into a share. It should do three things:</p>
  <ul><li><b>Always give a positive number.</b> Scores can be below zero, chances cannot.</li><li><b>Keep the order.</b> A higher score must give a higher chance.</li><li><b>Care only about gaps.</b> Adding the same to all must change nothing.</li></ul>
  <p>Powers do all three. Simple ideas fail:</p>
  <table><thead><tr><th>Idea</th><th>Scores 2, 0, −1</th></tr></thead><tbody><tr><th>Divide by the sum</th><td>200%, 0%, −100%. Nonsense.</td></tr><tr><th>Cut below zero, then divide</th><td>100%, 0%, 0%. If one of the zeros comes true, the loss is infinite.</td></tr><tr><th>Softmax</th><td>84%, 11%, 4%</td></tr></tbody></table>
  <h3>Read a gap like a professional</h3><p>In GPT-2, “coffee” is 3.55 points ahead of “water”. e<sup>3.55</sup> is about 35, so coffee is 35 times as likely. You do not need the other 50,255 words for that.</p>
  <h3>Only two choices?</h3><p>Then softmax is the S-shaped curve called sigmoid: 1 / (1 + e<sup>−gap</sup>). Logistic regression uses it (day 40).</p>
  <h3>Why e, and not 2 or 10?</h3><p>Any number above 1 would work. It only stretches the scores, and the model can learn that itself. With e, the maths of the correction becomes very short (card 8).</p>
  <p class="take">A gap of 1 is 2.7 times, a gap of 3 is 20 times, a gap of 5 is 148 times.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'jack',t:'The loss is the surprise',p:'The less likely the right word was, the higher the jump.',deep:`
  <h3>In plain words</h3><p>Your friend is always late. Today, late again: no surprise. Today, on time: you are amazed. The surprise depends on what you expected before.</p>
  <h3>The formula</h3><p>Take the chance that the model gave to the <b>right</b> word. Take its logarithm and turn the sign: loss = −ln(p). That is cross-entropy for one word.</p>
  <table class="r-num"><thead><tr><th>Chance of the right word</th><th>Loss</th></tr></thead><tbody><tr><th>100%</th><td>0</td></tr><tr><th>90%</th><td>0.11</td></tr><tr><th>50%</th><td>0.69</td></tr><tr><th>10%</th><td>2.30</td></tr><tr><th>1%</th><td>4.61</td></tr><tr><th>0.1%</th><td>6.91</td></tr></tbody></table>
  <h3>Why a logarithm?</h3><p>The chance of a whole sentence is the chance of each word, multiplied. After 100 words that is a number like 0.000… with many zeros. Logarithms turn the product into a sum. So each word simply adds its own surprise.</p>
  <h3>Where the long name comes from</h3><p>The full formula is −Σ y · ln(p): over all words, the target y times the logarithm of the chance p. Only the right word has y = 1, all others have 0. So one term is left. “Entropy” itself is the topic of day 60.</p>
  <pre><code>import torch
import torch.nn.functional as F

z = torch.tensor([[2.0, 1.0, 0.0]])
y = torch.tensor([2])  <i># 2 is milk</i>
F.cross_entropy(z, y)       <i># 2.4076</i>
-z.softmax(-1)[0, 2].log()   <i># same</i></code></pre>
  <h3>A check for your next training</h3><p>A model that knows nothing gives every choice the same chance. Its loss is ln(number of choices): 2.30 for 10 classes, 10.82 for the 50,257 tokens of GPT-2. If your first loss is far above that, look for a mistake.</p>
  <p class="take">The loss asks one question only: how much chance did you give to what really came?</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'coins',t:'Bold and wrong costs most',p:'“99% sure” saves little when right and costs a lot when wrong.',deep:`
  <h3>What you see</h3><p>An example: two people forecast rain. Each pays the surprise at what really happens. One coin is 0.5.</p>
  <table class="r-num"><thead><tr><th>Forecast</th><th>It rains</th><th>Dry</th></tr></thead><tbody><tr><th>60% rain</th><td>0.51</td><td>0.92</td></tr><tr><th>99% rain</th><td>0.01</td><td>4.61</td></tr></tbody></table>
  <h3>Honest chances win</h3><p>Say it rains on 60 of 100 such days. The careful one pays 0.67 a day on average, the bold one 1.85. No other forecast beats 60% here. So this loss teaches a model to say the chance that fits the data, and not to show off.</p>
  <h3>Why not a simple squared error?</h3><p>There the bill has an upper limit of 1 for the right word: (1 − p)².</p>
  <table class="r-num"><thead><tr><th>Chance of the right word</th><th>Squared</th><th>Cross-entropy</th></tr></thead><tbody><tr><th>10%</th><td>0.81</td><td>2.30</td></tr><tr><th>1%</th><td>0.98</td><td>4.61</td></tr><tr><th>0.1%</th><td>1.00</td><td>6.91</td></tr></tbody></table>
  <p>For the squared error, 1% and 0.1% are nearly the same. For cross-entropy, each 10 times worse costs 2.30 more, without end.</p>
  <h3>Where it bites</h3><ul><li><b>Wrong labels.</b> A good model meets a wrong label and pays a huge bill for being right. Sort your training data by loss and read the top of the list. You will often find labels to repair there.</li><li><b>Softer targets.</b> Some trainings ask for a little less than 100%, so that the model does not become too sure. The first transformer (2017) kept back 10% and spread it over all words. This is called label smoothing.</li></ul>
  <p class="take">If you give 0% to something that can happen, the bill is infinite.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'gap',t:'The correction is the gap',p:'Each chance is pushed to its target. A large gap gives a strong push.',deep:`
  <h3>In plain words</h3><p>You steer a car back to the middle of the lane. Far away, you turn a lot. Nearly there, you turn a little. The distance itself tells you how much.</p>
  <h3>The shortest gradient in deep learning</h3><p>The gradient says how the loss changes when a score changes. For softmax with cross-entropy it is simply <b>p − y</b>: the chance minus the target. Training moves the other way, so the arrows show y − p.</p>
  <pre><code>z = torch.tensor([[2.0, 1.0, 0.0]],
  requires_grad=True)
y = torch.tensor([2])

F.cross_entropy(z, y).backward()
z.grad   <i># 0.6652, 0.2447, -0.9100</i></code></pre>
  <p>The sum of all pushes is zero: what one word wins, the others lose. In GPT-2 each step pushes one word up and 50,256 down, most of them only a tiny bit.</p>
  <h3>Why is it so short?</h3><p>The logarithm of the loss undoes the power in softmax. With ln(p) = score − ln(sum), the first part gives −1 for the right word, and the second part gives the share p for every word.</p>
  <h3>Compare: squared error after softmax</h3><p>Two choices, and the right one has only 1%. The push on its score:</p>
  <table class="r-num"><thead><tr><th>Loss</th><th>Push</th></tr></thead><tbody><tr><th>Cross-entropy</th><td>0.99</td></tr><tr><th>Squared error</th><td>0.02</td></tr></tbody></table>
  <p>With the squared error, a model that is very sure and very wrong hardly learns. With cross-entropy it learns fastest exactly there.</p>
  <h3>And then?</h3><p>These pushes stand at the exit of the network. How they travel back through all layers is backpropagation (day 46). In the picture each score moves by the full push. The size of such steps is the topic of day 47.</p>
  <p class="take">Chance minus target. If you remember one formula of today, take this one.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'calc',t:'Extreme scores break exp',p:'Take the largest score off first. The shares stay the same.',deep:`
  <h3>In plain words</h3><p>A pocket calculator has a small window. If the number is too long, it shows an error. Computers have such a window too, only larger.</p>
  <h3>How large is the window?</h3><table class="r-num"><thead><tr><th>Number type</th><th>exp breaks above</th></tr></thead><tbody><tr><th>float16</th><td>11.1</td></tr><tr><th>float32</th><td>88.7</td></tr><tr><th>float64</th><td>709.8</td></tr></tbody></table>
  <p>Above it you get <code>inf</code> (infinite), and inf / inf is <code>nan</code> (not a number). Very low scores are just as bad. In float16, all of GPT-2’s 50,257 scores for our sentence become 0, and 0 / 0 is also nan.</p>
  <h3>The repair</h3><p>Only the gaps count, so take the largest score off all of them. The highest is then 0, and e<sup>0</sup> = 1. Nothing can run over, and the sum is at least 1. For the loss, the same idea is called <b>log-sum-exp</b>:</p>
  <pre><code>def loss(z, right):
  m = z.max()
  s = np.exp(z - m).sum()
  return m + np.log(s) - z[right]

z = np.array([1000.0, 999.0, 998.0])
loss(z, 2)          <i># 2.4076</i>
-np.log(softmax(z)[2])      <i># nan</i></code></pre>
  <h3>So hand over the raw scores</h3><p>PyTorch does all this inside its loss. <code>CrossEntropyLoss</code> expects raw scores and runs softmax itself.</p>
  <pre><code>F.cross_entropy(z, y)        <i># right</i>
F.cross_entropy(p, y)  <i># wrong: p is</i>
                 <i># softmax already</i></code></pre>
  <p>The wrong line gives no error. The model even learns, only badly:</p>
  <div data-live="twice"></div>
  <p>Chances lie between 0 and 1, so the second softmax sees only tiny gaps. With 10 classes, a perfect answer still costs 1.46. If your loss stops near a number like this, look for a softmax too many.</p>
  <p class="take">In training, softmax lives inside the loss. Outside, use it only to read the chances.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'quake',t:'The needle finds odd words',p:'GPT-2 reads two real sentences. At one odd word the loss jumps.',deep:`
  <h3>What you see</h3><p>We gave GPT-2 two sentences. They differ in one word near the end. Each jump is the loss of that word, given all words before it.</p>
  <table class="r-num"><thead><tr><th>The sun rises in the east and sets in the …</th><th>west.</th><th>kitchen.</th></tr></thead><tbody><tr><th>loss of this word</th><td>0.21</td><td>14.86</td></tr><tr><th>average of the sentence</th><td>2.28</td><td>3.65</td></tr></tbody></table>
  <h3>This average is the training</h3><p>The loss of a language model is just this: the mean surprise over all tokens of the text. No person has to label anything, because the text itself holds the next word.</p>
  <pre><code>s = ("The sun rises in the east "
  "and sets in the west.")
ids = tok(s,
  return_tensors="pt").input_ids
gpt(ids, labels=ids).loss    <i># 2.280</i></code></pre>
  <p>The first token gets no loss here, because nothing stands before it.</p>
  <h3>Surprising is not the same as wrong</h3><ul><li>After “The capital of France is”, GPT-2 gives “the” 8.5% and “Paris” only 3.2%. Many true sentences go on in another way.</li><li>After “The cat sat on the”, the famous “mat” costs 5.51, and “floor” 2.57.</li><li>A chance from softmax is the model’s own opinion about the next word. It is not a proof of a fact.</li></ul>
  <h3>Where you would use this</h3><ul><li>Look at the loss of each token, not only at the average. One broken word hides well in a mean.</li><li>Compare two models on the same text: the one that is less surprised knows this kind of text better. The usual number for that is perplexity, e<sup>loss</sup>. For the sentence with “west” it is 9.8 (day 58).</li></ul>
  <p class="take">To train a language model means: make it less surprised by real text, one token after the other.</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['You add 10 to every raw score. What happens to the chances?',[['They all grow',0,'They cannot all grow. Together they are always 100%.'],['Nothing',1,'Yes. Only the gaps between the scores count.'],['The first word takes nearly all',0,'That happens when you multiply the scores, not when you add.']]],
  ['The right word got a chance of 1%. What is the loss?',[['0.99, the missing part',0,'That is the gap. The loss takes the logarithm, so it can be much larger than 1.'],['0, because 1% is almost nothing',0,'The loss is 0 only when the right word got 100%.'],['About 4.6',1,'Yes. −ln(0.01) is 4.61. A small chance for the right word is a big surprise.']]],
  ['What do you give to CrossEntropyLoss in PyTorch?',[['The raw scores',1,'Yes. It runs softmax itself, in a safe way.'],['The chances after softmax',0,'Then softmax runs twice. There is no error, but the model learns badly.'],['Only the best word',0,'The loss needs the scores of all words, and the number of the right one.']]]]},

 {kind:'end',t:'From score to surprise',p:'Softmax shares out 100%. The loss asks how much the right answer got.'}
]});
}
