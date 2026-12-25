// Day 9. Measured on 25 Dec 2026 with scikit-learn 1.9.1: SVMs on small drawn sets, their training time, and a news test with few labels on TF-IDF and on all-MiniLM-L6-v2.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d09-top{position:absolute;left:50%;bottom:142px;translate:-50% 0;width:min(96vw,480px,52vh);aspect-ratio:100/88}.d09-top svg{width:100%;height:100%;overflow:visible;display:block}
.d09-go{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d09-p{left:4cqw;right:4cqw;top:4cqw;height:45cqw;overflow:hidden}.d09-p svg{width:100%;height:100%;display:block}.d09-p text{font:700 4.3px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}
.d09-n{left:4cqw;right:4cqw;top:50.5cqw;height:11.5cqw;padding:1cqw 3.4cqw;text-align:center;font-weight:600;display:grid;place-items:center;line-height:1.3}
.d09-turn{transition:transform 1s var(--out);transform-box:view-box;transform-origin:0 0}.d09-x{transition:opacity .3s}
.d09-road{transition:transform .9s var(--out);transform-box:view-box;transform-origin:0 0}.d09-h{transition:opacity .5s}
.d09-hill{transition:opacity .5s,transform .7s var(--out);transform-box:view-box;transform-origin:0 24px}
.d09-t{transition:opacity .35s,transform .5s var(--spring);transform-box:fill-box;transform-origin:center}
.d09-f{left:4cqw;top:4cqw;width:50cqw;height:58cqw}.d09-f svg{position:absolute;left:4cqw;top:4cqw;width:42cqw;height:42cqw;display:block}.d09-f p{position:absolute;left:0;right:0;bottom:2.6cqw;text-align:center;font-weight:600;line-height:1.3}
.d09-k{left:57cqw;right:4cqw;height:27.500cqw;padding:3.4cqw 3cqw;display:grid;align-content:center;text-align:center;font-weight:600;line-height:1.25}.d09-k b{font:800 max(24px,8.4cqw)/1.1 Figtree,sans-serif}
.d09-lift{transition:transform 1s var(--out);transform-box:view-box}
.d09-lid{transition:transform .7s var(--spring);transform-box:view-box}.d09-in{transition:opacity .4s .15s,transform .7s var(--spring) .1s;transform-box:fill-box;transform-origin:50% 100%}
.d09-m{position:relative;aspect-ratio:160/92;border-radius:12px;overflow:hidden;background:#efe8d8}.d09-m canvas,.d09-m svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.d09-b{display:grid;grid-template-columns:3.900em 1fr;gap:8px;align-items:center;font-weight:700}.d09-b>div{display:flex;gap:5px}.d09-b .pill{flex:1;padding-inline:0;font-size:15px;background:#efe8d8;color:var(--ink)}.d09-b .pill[aria-pressed=true]{background:var(--ink);color:#fff}
.d09-s{display:grid;grid-template-columns:7.400em 1fr 3.500em;gap:5px 8px;align-items:center;font-weight:600}.d09-s u{display:block;height:15px;border-radius:0 4px 4px 0;transition:width .4s var(--out)}.d09-s span:nth-child(3n){text-align:right;font-weight:700;font-variant-numeric:tabular-nums}.d09-s i{background:#efe8d8;border-radius:0 4px 4px 0;display:block}
</style>`);
const pics={},IN='#e8431f',OUT='#2a5296',INK='#0b2239';

/* 12 dots inside, 28 outside, in hundredths. The same ring stands on the cover and on card 2 */
const RP=[[25,-2],[26,14],[15,30],[-1,41],[-9,18],[-27,16],[-33,0],[-19,-9],[-6,-11],[-3,-41],[10,-18],[19,-11],[92,16],[80,28],[83,50],[57,62],[55,72],[27,83],[13,90],[-2,82],[-28,77],[-55,76],[-62,71],[-77,47],[-91,37],[-82,7],[-96,-13],[-79,-22],[-81,-57],[-64,-66],[-47,-78],[-29,-95],[-13,-94],[14,-94],[30,-73],[40,-77],[59,-54],[68,-46],[78,-29],[95,-18]];

/* cover: height = distance from the middle, squared. A flat sheet at 0.4 parts the two colours */
pics.dome=p=>{
  p.innerHTML=land('noon',{w:900,h:1100,seed:23,hy:.6,sun:[720,430,48],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.36,hy,s,o),near:(c,w,h)=>`<path fill="${c.m}" d="M0 ${h}V${h*.61}Q${w*.3} ${h*.635} ${w*.6} ${h*.61}T${w} ${h*.625}V${h}Z"/><path fill="${c.n}" d="M0 ${h}V${h*.73}Q${w*.35} ${h*.755} ${w*.6} ${h*.735}T${w} ${h*.745}V${h}Z"/>`})
   +'<div class="d09-top"><svg viewBox="0 0 100 88" aria-hidden="true"></svg></div><button class="pill d09-go"></button>';
  const g=$('.d09-top svg',p),b=$('.d09-go',p),S=42,V=.42,CY=67,UP=48;let up=false,h=0,s=0,a=.35;
  const at=(x,y,z)=>{const X=x*Math.cos(a)-y*Math.sin(a),Y=x*Math.sin(a)+y*Math.cos(a);return[50+X*S,CY+Y*S*V-z*UP,Y]};
  const draw=()=>{const D=RP.map(([x,y],i)=>{x/=100;y/=100;const z=(x*x+y*y)*h,q=at(x,y,z);return{i,x:q[0],y:q[1],d:q[2],f:at(x,y,0)[1]}}).sort((m,n)=>m.d-n.d),dot=e=>`<circle cx="${e.x.toFixed(2)}" cy="${e.y.toFixed(2)}" r="${(2.1+e.d*.25).toFixed(2)}" fill="${e.i<12?IN:OUT}" stroke="#fffdf7" stroke-width=".55"/>`,
    ring=r=>`<ellipse cx="50" cy="${CY-r*r*h*UP}" rx="${r*S}" ry="${r*S*V}" fill="none" stroke="#1b3663" stroke-opacity="${.3*h}" stroke-width=".5"/>`,q=.86,sh=[[-q,-q],[q,-q],[q,q],[-q,q]].map(c=>{const e=at(c[0],c[1],.4);return`${(e[0]+(1-s)*95).toFixed(1)},${e[1].toFixed(1)}`}).join(' ');
    g.innerHTML=`<ellipse cx="50" cy="${CY+1.6}" rx="${S*1.1}" ry="${S*V*1.1}" fill="#0d4148" opacity=".35"/><ellipse cx="50" cy="${CY}" rx="${S*1.1}" ry="${S*V*1.1}" fill="#fffdf7"/>${D.map(e=>`<ellipse cx="${e.x.toFixed(2)}" cy="${e.f.toFixed(2)}" rx="1.7" ry=".8" fill="${INK}" opacity="${.16*h}"/>`).join('')}${D.filter(e=>e.i<12).map(dot).join('')}${[.35,.63].map(ring).join('')}${s>.01?`<polygon points="${sh}" fill="#ffd257" fill-opacity=".82" stroke="#8c6f3a" stroke-width=".6" stroke-linejoin="round"/>`:''}${s>.6?D.filter(e=>e.i<12).map(e=>`<circle cx="${e.x.toFixed(2)}" cy="${e.y.toFixed(2)}" r="1.8" fill="${IN}" opacity="${((s-.6)*1.7).toFixed(2)}"/>`).join(''):''}${[.8,1].map(ring).join('')}${D.filter(e=>e.i>11).map(dot).join('')}`;b.textContent=up?'Put them down':'Lift the points'};
  const run=runner(async(k,to)=>{up=to;const h0=h,s0=s,a0=a;if(!to)await tween(k,500*(s0>0),t=>{s=s0*(1-ease(t));draw()});await tween(k,1300,t=>{h=h0+((to?1:0)-h0)*ease(t);a=a0+(to?.55:-.55)*ease(t)*Math.abs((to?1:0)-h0);draw()});if(to){await k.w(250);await tween(k,900,t=>{s=s0+(1-s0)*ease(t);draw()})}});
  if(RM.matches){up=true;h=s=1;a=.9}draw();b.onclick=()=>run(!up);return()=>{if(!RM.matches)run(true)}};

/* a line turns over the ring. Left and right are counted here, so the picture and the number agree */
pics.spin=(st,ctl)=>{
  const L=[[0,0],[45,0],[90,0],[0,-120]],T=['A line through the middle:','Turned:','Turned again:','The best line there is:'],E=['That is like a coin.','No better.','No better.','It calls every dot blue.'];
  const X=x=>46+x*.205,Y=y=>22.5+y*.205;
  st.innerHTML=`<div class="pap d09-p"><svg viewBox="0 0 92 45" aria-hidden="true"><g class="d09-turn"><rect x="0" y="-90" width="150" height="180" fill="${IN}" opacity=".17"/><rect x="-150" y="-90" width="150" height="180" fill="${OUT}" opacity=".17"/><path d="M0-90V90" stroke="${INK}" stroke-width=".9"/></g>${RP.map((p,i)=>`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="1.45" fill="${i<12?IN:OUT}"/><path class="d09-x" transform="translate(${X(p[0])} ${Y(p[1])})" d="M-1.500-1.500l3 3M1.500-1.500l-3 3" stroke="${INK}" stroke-width=".7" stroke-linecap="round"/>`).join('')}</svg></div><div class="pap d09-n"></div>`;
  const g=$('.d09-turn',st),x=$$('.d09-x',st),n=$('.d09-n',st);
  return states(ctl,['Upright','Tilted','Flat','Best line'],i=>{const[d,o]=L[i],r=d*Math.PI/180,side=RP.map(p=>p[0]*Math.cos(r)+p[1]*Math.sin(r)>o),ok=i<3?side.map((s,j)=>s===(j<12)):RP.map((_,j)=>j>11),k=ok.filter(Boolean).length,f=i<3&&k<20;
    g.style.transform=`translate(${46+o*.205*(i>2?1:0)}px,22.5px) rotate(${i>2?180:d+(f?180:0)}deg)`;x.forEach((e,j)=>e.style.opacity=(f?!ok[j]:ok[j])?0:1);n.textContent=`${T[i]} ${f?40-k:k} of 40 right. ${E[i]}`},2100)};

/* ten dots on a wire. The second number is (place - 4.6) squared */
const WX=[.8,1.5,2.1,3.6,4.3,5,5.6,7.2,7.9,8.6],GOOD=i=>i>2&&i<7,PX=t=>4+t*9.2;
pics.wire=(st,ctl)=>{
  st.innerHTML=`<div class="pap d09-p"><svg viewBox="0 0 92 45" aria-hidden="true"><rect class="lo" x="0" width="92" y="0" height="0" fill="${IN}" opacity=".15"/><path class="wi" fill="none" stroke="#8c6f3a" stroke-width="1.1"/><path class="cu" stroke="${INK}" stroke-width="1" stroke-dasharray="2.400 1.600"/>${WX.map((_,i)=>`<circle r="2.300" fill="${GOOD(i)?IN:OUT}"/>`).join('')}<text x="${PX(1.45)}" y="43" fill="${OUT}">too cold</text><text x="${PX(4.6)}" y="43">good</text><text x="${PX(7.9)}" y="43">too hot</text></svg></div><div class="pap d09-n"></div>`;
  const w=$('.wi',st),c=$$('circle',st),cu=$('.cu',st),lo=$('.lo',st),n=$('.d09-n',st),y=t=>33-h*(t-4.6)**2*1.72;let h=0,T=['One cut leaves “good” and “too hot” on the same side.','Add a second number: how far from the middle, squared.','Now one flat cut is enough: 10 of 10 right.'];
  const draw=()=>{w.setAttribute('d','M'+range(41).map(j=>{const t=.45+j*.2075;return`${PX(t).toFixed(1)} ${y(t).toFixed(2)}`}).join('L'));c.forEach((e,i)=>{e.setAttribute('cx',PX(WX[i]));e.setAttribute('cy',y(WX[i]).toFixed(2))})};
  const bend=runner(async(s,to)=>{const a=h;await tween(s,1000,t=>{h=a+(to-a)*ease(t);draw()})});draw();
  return states(ctl,['One cut','Bend the wire','Cut flat'],i=>{bend(i?1:0);cu.setAttribute('d',i===0?`M${PX(2.85)} 5V38`:i>1?'M0 25.500H92':'M0 0');lo.setAttribute('y',25.5);lo.setAttribute('height',i>1?12.5:0);if(i>1)go(cu,[{transform:'translateX(-92px)'},{transform:'none'}],{duration:700});n.textContent=T[i]},2500)};

/* two groups of houses. The widest road was found by trying 360,000 directions: [turn, middle, width] */
pics.street=(st,ctl)=>{
  const A=[[14.1,36.7],[25.7,19.7],[14.2,27.2],[29,32.1],[37,23.4],[26.4,7.8],[8.8,31.5],[18.7,22],[6.9,23.2],[23,27.9],[23.4,39]],B=[[72.8,27.1],[58.3,10],[79.9,30.7],[49.1,5.6],[66.4,28.2],[79.4,8.6],[57.6,32.6],[85.7,17.9],[60.7,23.6],[69.5,20.6],[77.7,20.1]],R=[[12.55,45.2,7.9],[-17.45,36.72,16.88],[-17.45,36.72,16.88]],T=['This road parts the two villages, but it is tight.','This one has the most room on both sides.','Only 3 houses touch it. Without the rest it stays the same.'];
  const hs=(p,c,k)=>`<g class="d09-h${k?' ke':''}" transform="translate(${p[0]} ${p[1]})">${k?`<circle class="d09-t rg" r="4" fill="none" stroke="${IN}" stroke-width=".9"/>`:''}<path d="M-1.700 1.900V-.3H-2.300L0-2.300L2.300-.3H1.700V1.900Z" fill="${c}"/></g>`;
  st.innerHTML=`<div class="pap d09-p" style="background:#dcefd9"><svg viewBox="0 0 92 45" aria-hidden="true"><g class="d09-road ro"><g class="d09-road wd"><rect x="-.5" y="-60" width="1" height="120" fill="#5b6577"/></g><path d="M0-60V60" stroke="#ffd257" stroke-width=".8" stroke-dasharray="3 2.200"/></g>${A.map((p,i)=>hs(p,OUT,i===4)).join('')}${B.map((p,i)=>hs(p,'#7a4fb0',i===3||i===6)).join('')}</svg></div><div class="pap d09-n"></div>`;
  const ro=$('.ro',st),wd=$('.wd',st),n=$('.d09-n',st),H=$$('.d09-h',st),rg=$$('.rg',st);
  return states(ctl,['Any road','The widest','Only 3 houses'],i=>{const[d,m,w]=R[i],a=d*Math.PI/180,c=Math.cos(a),s=Math.sin(a),v=(46-c*m)*-s+(22.5-s*m)*c;ro.style.transform=`translate(${(c*m-s*v).toFixed(2)}px,${(s*m+c*v).toFixed(2)}px) rotate(${d}deg)`;wd.style.transform=`scaleX(${w-4.6})`;H.forEach(e=>e.style.opacity=i>1&&!e.classList.contains('ke')?.13:1);rg.forEach(e=>{e.style.opacity=i?1:0;e.style.transform=i?'none':'scale(.3)'});n.textContent=T[i]},2600)};

/* (a.b) squared = the product of the lifted points: 5 x 5 = 9 + 12 + 4 */
pics.tunnel=(st,ctl)=>{
  st.innerHTML=`<div class="pap d09-p" style="background:#dbe9f8"><svg viewBox="0 0 92 45" aria-hidden="true"><defs><clipPath id="d09-mt"><path d="M13 38L37 7Q46-2 55 7L79 38Z"/></clipPath></defs><path d="M13 38L37 7Q46-2 55 7L79 38Z" fill="#1d6378"/><path d="M33 12.200L37 7Q46-2 55 7L59 12.200L53 10.500L46 13.500L40 10.500Z" fill="#fffdf7"/><path d="M0 38H92V45H0Z" fill="#8c6f3a"/><path clip-path="url(#d09-mt)" d="M0 28.500H92V38H0Z" fill="#0b2239"/><g class="d09-t ov"><rect x="24" y="14.500" width="44" height="11.600" rx="1.800" fill="#fffdf7"/><text x="46" y="19.300">a → 1, 2.83, 4</text><text x="46" y="24.600">b → 9, 4.24, 1</text></g><text class="d09-t un" x="46" y="34.900" style="fill:#ffd257">5 × 5</text><text x="8.500" y="21">a (1, 2)</text><text x="8.500" y="27">b (3, 1)</text><g class="d09-t en"><rect x="78" y="17" width="12" height="9" rx="1.800" fill="#ffd257"/><text x="84" y="23.500" style="font-size:5.600px">25</text></g><circle class="ba" r="2.500" fill="${IN}" stroke="#fffdf7" stroke-width=".6" transform="translate(84 35.500)"/></svg></div><div class="pap d09-n"></div>`;
  const o=$('.ov',st),u=$('.un',st),e=$('.en',st),b=$('.ba',st),n=$('.d09-n',st),P=[[[6,35.5],[13,35.5],[36,5.5],[41,1.8],[51,1.8],[56,5.5],[79,35.5],[84,35.5]],[[6,35.5],[84,35.5]]],T=['Lift both points to three numbers, multiply, add: 9 + 12 + 4 = 25.','Multiply first: 1·3 + 2·1 = 5. Then square it: 25. Nothing was lifted.'];
  const roll=runner(async(s,i)=>{const p=P[i],l=p.map((q,j)=>j?Math.hypot(q[0]-p[j-1][0],q[1]-p[j-1][1]):0),sum=l.reduce((a,c)=>a+c,0);e.style.opacity=RM.matches?1:0;await tween(s,i?1000:2600,t=>{let d=t*sum,j=1;while(j<p.length-1&&d>l[j])d-=l[j++];const f=Math.min(1,d/l[j]);b.setAttribute('transform',`translate(${(p[j-1][0]+(p[j][0]-p[j-1][0])*f).toFixed(2)} ${(p[j-1][1]+(p[j][1]-p[j-1][1])*f).toFixed(2)})`)});e.style.opacity=1});
  return states(ctl,['Over the top','Through the tunnel'],i=>{o.style.opacity=i?0:1;u.style.opacity=i?1:0;n.textContent=T[i];roll(i)},3600)};

/* the ten dots of the wire, now with an RBF SVM (gamma 0.6, C 1): [dot, weight], and the last number is the shift */
pics.hills=(st,ctl)=>{
  const W=[[0,-.3746],[2,-.7845],[7,-.744],[9,-.4244],[3,1],[4,.1788],[5,.1487],[6,1]],SH=-.3501,k=(t,c)=>Math.exp(-.6*(t-c)**2),f=t=>W.reduce((a,[i,w])=>a+w*k(t,WX[i]),SH),J=range(89).map(j=>-.434+j*.1136),Z=24,H=14.5,y=v=>(Z-v*H).toFixed(2),line=g=>J.map(t=>`${PX(t).toFixed(1)} ${y(g(t))}`).join('L'),T=['Its likeness is 1 at the dot and falls with the distance.','Good dots push up, the others push down. Eight dots count.','Add them up. Above the line means “good”: 10 of 10 right.'];
  st.innerHTML=`<div class="pap d09-p"><svg viewBox="0 0 92 45" aria-hidden="true"><defs><clipPath id="d09-a"><rect width="92" height="${Z}"/></clipPath><clipPath id="d09-u"><rect y="${Z}" width="92" height="30"/></clipPath></defs>${W.map(([i,w],j)=>`<path class="d09-hill hi" data-j="${j}" d="M0 ${Z}L${line(t=>w*k(t,WX[i]))}L92 ${Z}Z" fill="${w>0?IN:OUT}" fill-opacity=".34" stroke="${w>0?IN:OUT}" stroke-width=".7"/>`).join('')}<g class="d09-hill su">${[['a',IN],['u',OUT]].map(([c,q])=>`<path clip-path="url(#d09-${c})" d="M0 ${Z}L${line(f)}L92 ${Z}Z" fill="${q}" fill-opacity=".3"/>`).join('')}<path d="M${line(f)}" fill="none" stroke="${INK}" stroke-width="1.300"/></g><path d="M0 ${Z}H92" stroke="${INK}" stroke-width=".6"/>${WX.map((t,i)=>`<circle cx="${PX(t)}" cy="${Z}" r="1.900" fill="${GOOD(i)?IN:OUT}" stroke="#fffdf7" stroke-width=".5"/>`).join('')}</svg></div><div class="pap d09-n"></div>`;
  const h=$$('.hi',st),s=$('.su',st),n=$('.d09-n',st);
  return states(ctl,['One dot','All dots','Added up'],i=>{h.forEach((e,j)=>{const on=i===1||i===0&&W[j][0]===3;e.style.opacity=on?1:0;e.style.transform=on?'none':'scaleY(0)'});s.style.opacity=i>1?1:0;s.style.transform=i>1?'none':'scaleY(0)';n.textContent=T[i]},2600)};

/* 15 real SVMs from scikit-learn, trained on these 80 dots. P: place in hundredths and colour. M: shift, right on the 80, right on 5,000 new ones. b: the weights, divided by C, as 16-bit numbers */
const KN={P:[[218,16,1],[-78,125,0],[157,-6,1],[9,120,0],[33,134,0],[153,-38,1],[159,-69,1],[116,-34,1],[92,28,0],[-70,17,0],[50,-12,1],[38,48,1],[118,-51,1],[33,82,0],[-54,110,0],[68,22,0],[104,-40,1],[23,96,0],[-132,-3,0],[-39,49,0],[76,76,0],[58,49,0],[110,103,0],[102,54,0],[140,-44,1],[-38,62,0],[-1,90,1],[-10,77,0],[2,80,1],[11,97,0],[149,3,1],[3,119,0],[-3,16,1],[48,71,0],[214,37,1],[-80,120,0],[-132,40,0],[48,92,0],[-124,79,0],[-68,65,0],[22,146,0],[57,-58,1],[-86,60,0],[52,-17,1],[-95,26,0],[-42,10,1],[7,50,1],[-93,59,0],[-62,109,0],[127,-53,1],[11,-56,1],[52,34,0],[-142,33,0],[27,-13,1],[207,79,1],[103,-15,0],[177,18,1],[103,-37,1],[200,-2,1],[118,-81,1],[-16,74,0],[196,-1,1],[75,-7,0],[137,31,0],[-26,-9,1],[-157,-10,0],[12,12,1],[163,-2,1],[-69,0,0],[84,-37,1],[182,-67,1],[206,21,1],[36,-40,1],[22,106,0],[15,10,1],[163,-15,1],[94,34,0],[181,-4,1],[99,-33,1],[-14,15,1]],M:[[-0.0007,76.2,78.2],[0.0283,75.0,79.3],[-1.5495,83.8,85.4],[-0.0176,76.2,79.0],[-0.081,78.8,83.8],[3.4416,91.2,88.6],[-0.0683,83.8,86.9],[0.0725,92.5,92.0],[0.0138,97.5,90.1],[-0.0515,95.0,90.7],[-0.103,96.2,91.0],[-0.192,100.0,86.7],[-0.0562,100.0,63.2],[-0.0375,100.0,78.8],[-0.0299,100.0,79.6]],b:'/38BgP9/AYABgP9//3//fwGAAYD/f/9//38BgAGAAYD/fwGAAYABgAGAAYABgAGA/38BgP9/AYD/fwGA/38BgP9/AYD/fwGAAYABgAGAAYABgP9/AYD/fwGA/3//fwGAAYD/f/9/AYABgP9//38BgP9//3//f/9/AYD/fwGAAYD/fwGA/3//fwGA/3//f/9//38BgP9//38BgP9//3//fwAAAAD/fwGAAYD/fwAA/38BgAGA/3//f/9/AYABgAGA/38BgAGAAYABgAGAAYABgP9/AYD/fwGA/38BgP9/AYD/fwGA/38AAKbMAYAAAAGAAYD/fwGA/38BgP9//38BgAGA/3//fwGAAAD/f/9/AYD/f/9/AAD/fwGAWjMBgAGA/38BgP9//38BgP9/AAD/f/9/AYD/f/9/AYD/f/9//38AAAAAAAAAAAAAAAAAAAAAAYABgP9//38AAAAAAAABgAAAAAABgOzoAYABgAGAAYAAAAAA/38AAP9/AAAAAAAA/38BgP9/AAAAAAAAAAAAAAAAAAAAAP9/AAD/f/9/AAAAAAAAAAABgAAA/3//fwGAW2wAAAAAAAAAAAAAAYABgP9/uar/fwAAAYAAAAAAAAAAAAAA/38AAAGAAAAAAP9//3+Sjf9/AYABgP9//3//fwGAAYD/f/9//38BgAGAAYD/fwGAAYABgAGAAYABgAGA/38BgP9/AYD/fwGA/38BgP9/AYD/fwGAAYABgG/yAYABgP9/AYD/fwGA/3//fwGAAYD/f/9/AYABgP9//38BgP9//3//f/9/AYD/fwGAAYD/fwGA/3//fwGA/38AAP9//38BgP9//38BgP9//3//fwAAAAAAAAAAAAAAAAAAAAABgAGA/3//fwAAAYAAAAGAAAABgAGAAYABgAGAAYABgAAAAAD/f1q2/38AAP9/AAD/fwGA/38AAAAAAYAAAAAAAADERwAA/38BgP9//38AAAAAAAD/fwGAAAD/f/9/AYD/fwAAAAAAAAAAAAABgAGA/395i/9/AAABgP9/AABldv9/AAD/fwAAAYAAAAAA/38AAAAAGzYAAAAAAAAAAAAAAYABgP9//38AAAAAAAABgAAAAAAAAAGAAAABgAAAAAAAAAGA/38AAP9/AAD/fwAA/38AAAAAAAAAAAAAAAAAAAAAAAAAACcGAAD/f/9/AAAAAAAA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'};
pics.knobs=el=>{
  const G=[.01,.1,1,10,100],C=[.1,1,100],W=160,H=92,X0=-1.9,X1=2.5,Y0=-1.12,Y1=1.77,raw=atob(KN.b),v=i=>{const n=raw.charCodeAt(2*i)|raw.charCodeAt(2*i+1)<<8;return(n>32767?n-65536:n)/32767},px=x=>(x-X0)/(X1-X0)*W,py=y=>(Y1-y)/(Y1-Y0)*H,memo={};
  el.innerHTML=`<div class="d09-m"><canvas width="${W}" height="${H}"></canvas><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${KN.P.map(p=>`<circle cx="${px(p[0]/100).toFixed(1)}" cy="${py(p[1]/100).toFixed(1)}" r="2.200" fill="${p[2]?IN:OUT}" stroke="#fffdf7" stroke-width=".7"/>`).join('')}</svg></div><div class="d09-b"><span id="d09-g">Gamma</span><div role="group" aria-labelledby="d09-g"></div></div><div class="d09-b"><span id="d09-c">C</span><div role="group" aria-labelledby="d09-c"></div></div><div class="d09-s" role="status"></div>`;
  const x=$('canvas',el).getContext('2d'),[gb,cb]=$$('.d09-b>div',el),s=$('.d09-s',el);let g=2,c=1,cur=null;
  const field=m=>memo[m]||(memo[m]=(()=>{const F=new Float32Array(W*H),q=G[Math.floor(m/3)],w=KN.P.map((p,i)=>[p[0]/100,p[1]/100,v(m*80+i)*C[m%3]]).filter(e=>e[2]);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const a=X0+(i+.5)/W*(X1-X0),b=Y1-(j+.5)/H*(Y1-Y0);let t=KN.M[m][0];for(const e of w)t+=e[2]*Math.exp(-q*((a-e[0])**2+(b-e[1])**2));F[j*W+i]=t/(Math.abs(t)+.35)}return F})());
  const paint=F=>{const I=x.createImageData(W,H);F.forEach((t,i)=>{const p=t>0?[232,67,31]:[42,82,150],a=.2+.36*Math.min(1,Math.abs(t));for(let k=0;k<3;k++)I.data[i*4+k]=255+(p[k]-255)*a;I.data[i*4+3]=255});x.putImageData(I,0,0)};
  const run=runner(async k=>{const m=g*3+c,to=field(m),from=cur||to;s.innerHTML=[['These 80 dots',KN.M[m][1],'#8d97a3'],['5,000 new dots',KN.M[m][2],IN]].map(r=>`<span>${r[0]}</span><i><u style="width:${r[1]}%;background:${r[2]}"></u></i><span>${r[1].toFixed(1)}%</span>`).join('');await tween(k,450,t=>{cur=t<1?to.map((q,i)=>from[i]+(q-from[i])*t):to;paint(cur)})});
  const a=btns(gb,G.map(String),i=>{g=i;run()}),b=btns(cb,C.map(String),i=>{c=i;run()});a.show(2);b.show(1);paint(field(7));run();return null};

/* one tile = 16 million pairs. Seconds: SVC with the RBF kernel, 50 numbers for each example */
pics.floor=(st,ctl)=>{
  const N=['4,000','8,000','16,000','32,000'],M=['16','64','256','1,024'],S=['0.3','1.0','4.3','17.3'];
  st.innerHTML=`<div class="pap d09-f"><svg viewBox="0 0 80 80" aria-hidden="true">${range(64).map(i=>{const c=i%8,r=Math.floor(i/8),m=Math.max(c,r);return`<rect class="d09-t" data-m="${m}" x="${c*10+.5}" y="${70-r*10+.5}" width="9" height="9" rx="1.200" fill="${m?OUT:IN}"/>`}).join('')}</svg><p></p></div><div class="pap d09-k" style="top:4cqw"><b></b><span>million pairs to compare</span></div><div class="pap d09-k" style="top:34.500cqw"><b></b><span>seconds to train</span></div>`;
  const R=$$('rect',st),p=$('p',st),[a,b]=$$('.d09-k b',st);
  return states(ctl,N,i=>{R.forEach(e=>{const on=+e.dataset.m<2**i;e.style.transitionDelay=on&&!RM.matches?+e.dataset.m*45+'ms':'0ms';e.style.opacity=on?1:0;e.style.transform=on?'none':'scale(.2)'});p.textContent=`${N[i]} × ${N[i]}`;a.textContent=M[i];b.textContent=S[i]},1700)};

/* two lifts in one house: the floor is the share of right answers. The ground floor is 25%, a blind guess among four topics */
pics.lifts=(st,ctl)=>{
  const V=[[48.9,68.3,80.5],[73.3,83.5,86.1]],y=p=>38-(p-25)/75*35,T=['8 examples for each topic. The vectors start high.','32 for each topic. The gap gets smaller.','128 for each topic. Now simple word counts are near.'];
  st.innerHTML=`<div class="pap d09-p"><svg viewBox="0 0 92 45" aria-hidden="true">${[25,50,75,100].map(p=>`<path d="M14 ${y(p)}H92" stroke="#d9d3c4" stroke-width=".6"/><text x="7" y="${y(p)+(p>99?3:1.5)}" style="font-weight:600;fill:#5b6577">${p}%</text>`).join('')}${[24,59].map((x,j)=>`<rect x="${x}" y="1.500" width="22" height="36.500" rx="1.200" fill="${j?'#ffe7a0':'#dbe6f8'}"/><g class="d09-lift"><path d="M${x+11}-60V-8" stroke="#8c6f3a" stroke-width=".8"/><rect x="${x+2}" y="-8.500" width="18" height="8.500" rx="1.300" fill="${j?IN:OUT}"/><text x="${x+11}" y="-2.700" style="fill:#fff;font-size:5px"></text></g>`).join('')}<text x="35" y="43">Word counts</text><text x="70" y="43">Embeddings</text></svg></div><div class="pap d09-n"></div>`;
  const l=$$('.d09-lift',st),n=$('.d09-n',st);l.forEach(e=>e.style.transform=`translateY(${y(25)}px)`);
  return states(ctl,['32 labels','128 labels','512 labels'],i=>{l.forEach((e,j)=>{e.style.transform=`translateY(${y(V[j][i]).toFixed(2)}px)`;$('text',e).textContent=V[j][i].toFixed(1)+'%'});n.textContent=T[i]},2300)};

/* three nuts with the same name on the shell */
pics.nuts=(st,ctl)=>{
  const I=[`<circle cx="-6" cy="-6" r="2.400" fill="${IN}"/><circle cx="6" cy="-6" r="2.400" fill="${IN}"/><path d="M-2.800-6H2.800" stroke="${INK}" stroke-width="1" stroke-dasharray="1.400 1"/><text y="-11" style="font-size:4.300px">0.9</text>`,`<g fill="#ffd257" stroke="${INK}" stroke-width=".5">${range(9).map(i=>`<rect x="${-6+i%3*4}" y="${-14+Math.floor(i/3)*4}" width="4" height="4"/>`).join('')}</g>`,`<path d="M-9-11h18M-9-7h18M-4-16v14M0-16v14M4-16v14" stroke="#8c6f3a" stroke-width="1"/><rect x="-6.500" y="-14" width="13" height="10" rx="1.200" fill="#1f7a63"/><text y="-7.400" style="fill:#fff;font-size:4.300px">GPU</text>`],X=[16,46,76],T=['For an SVM: a function that says how alike two points are.','In a CNN: a small window of weights that slides along.','On a GPU: a piece of code that thousands of threads run.'];
  st.innerHTML=`<div class="pap d09-p"><svg viewBox="0 0 92 45" aria-hidden="true">${X.map((x,i)=>`<g transform="translate(${x} 0)"><g class="d09-in" transform="translate(0 28)"><g>${I[i]}</g></g><path d="M-12.500 25H12.500Q12.500 39 0 42.500Q-12.500 39-12.500 25Z" fill="#8c5a2b"/><text y="33.500" style="fill:#fff">kernel</text><g class="d09-lid"><path d="M-13.500 25.400Q-13.500 13 0 11.500Q13.500 13 13.500 25.400Z" fill="#5f3a1c"/><path d="M-1.300 12Q-1.800 8.500 .8 6.800L2.400 8.300Q1 9.500 1.300 12Z" fill="#5f3a1c"/></g></g>`).join('')}</svg></div><div class="pap d09-n"></div>`;
  const l=$$('.d09-lid',st),c=$$('.d09-in>g',st),n=$('.d09-n',st);l.forEach(e=>e.style.transformOrigin='0 25px');c.forEach(e=>{e.style.transition='opacity .4s .15s'});
  return states(ctl,['Today','Day 10','Day 28'],i=>{l.forEach((e,j)=>{e.style.transform=j===i?'translate(1px,-13.200px) rotate(14deg) scale(.58)':'none';c[j].style.opacity=j===i?1:0});n.textContent=T[i]},2500)};

pics.time=el=>lineChart(el,{title:'Twice the examples, about four times the seconds',name:'Examples',unit:'s',labels:['2k','4k','8k','16k','32k'],series:[{name:'RBF kernel (SVC)',data:[.1,.3,1,4.3,17.3]},{name:'Straight line (LinearSVC)',data:[0,0,0,.1,.1],old:1}],source:'Seconds to train, 50 numbers for each example, on one laptop.'});

DAY(9,{pics,src:['Measured on 25 Dec 2026 with scikit-learn 1.9.1 and NumPy 2.4.6: all small drawn sets, the 15 SVMs of card 7 (80 dots of make_moons with noise 0.28, tested on 5,000 new ones) and the training times (make_classification, 50 numbers for each example, 5% wrong labels, one laptop)','Few labels: AG News, four topics, 1,000 test texts, average of ten random picks of examples (SetFit/ag_news on Hugging Face). Embeddings: all-MiniLM-L6-v2, 384 numbers, texts cut at 128 tokens','The kernel trick for the widest road: Boser, Guyon and Vapnik 1992, A training algorithm for optimal margin classifiers, https://doi.org/10.1145/130385.130401','Mistakes at a price C: Cortes and Vapnik 1995, Support-vector networks, https://doi.org/10.1007/BF00994018','Gamma, C and the cost of training: https://scikit-learn.org/stable/modules/svm.html','Short cuts for many examples: Rahimi and Recht 2007, https://papers.nips.cc/paper/2007/hash/013a006f03dbc5392effeb8f18fda755-Abstract.html'],cards:[
 {kind:'cover',pic:'dome',t:'Lift it, then cut it',p:'No line can part this ring. One flat sheet can, after a lift.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'spin',t:'No line splits a ring',p:'Turn it as you like. One colour always sits on both sides.',deep:`
  <h3>In plain words</h3><p>Children sit in a circle around a cake. Lay one long stick on the floor so that the cake is on one side and all children are on the other. You cannot. The children are on every side of the cake.</p>
  <h3>What the picture counts</h3><p>There are 12 red dots in the middle and 28 blue dots around them. A line through the middle gets 20 to 22 of 40 right, hardly better than a coin. We tried 720 directions and 481 places for each. No line got more than 28 right, and you reach 28 without any line: just call every dot blue.</p>
  <h3>Why this matters</h3><p>Many simple models draw a straight border. They multiply each number by a weight, add up, and look if the sum is above zero. That is quick and often good enough. But if the answer is “in the middle”, no weights can say it.</p>
  <h3>Try it</h3><pre><code>from sklearn.datasets \\
  import make_circles
from sklearn.svm import SVC

X, y = make_circles(400, noise=.1,
  factor=.3, random_state=0)
<i># new dots, for the test</i>
Xn, yn = make_circles(4000, noise=.1,
  factor=.3, random_state=1)
for k in ("linear", "rbf"):
  m = SVC(kernel=k).fit(X, y)
  print(k, round(m.score(Xn, yn), 2))
<i># linear 0.66, rbf 1.0</i></code></pre>
  <p>One word in the code changes everything. The rest of this day explains that word.</p>
  <h3>The word “kernel”</h3><p>Today it means a function that compares two points. Tomorrow the same word means a small filter that slides over data. These are two different things.</p>
  <p class="take">“Too little is bad, too much is bad” is a ring in disguise. A straight border cannot learn it.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'wire',t:'Bend the wire',p:'Give each dot one more number, and a flat cut is enough.',deep:`
  <h3>In plain words</h3><p>Bath water can be too cold, good or too hot. On the scale of a thermometer, “good” lies between two bad parts. One mark cannot part good from bad. But ask another question, “how far is it from the best temperature?”, and one mark is enough.</p>
  <h3>The lift</h3><p>Each dot had one number: its place t. We add a second one: the distance from the middle, squared. The dots do not move left or right. They only go up, and the far ones go up most.</p>
  <pre><code>import numpy as np

t = np.array([.8, 1.5, 2.1, 3.6,
  4.3, 5.0, 5.6, 7.2, 7.9, 8.6])
h = (t - 4.6) ** 2  <i># the lift</i>
(h &lt; 4).astype(int)
<i># 0 0 0 1 1 1 1 0 0 0</i></code></pre>
  <p>The numbers are an example. On the cover it is the same: the height is x² + y².</p>
  <h3>A straight cut becomes a curve</h3><p>Look at the flat cut from the old, unbent wire. There it is two marks, one on each side of “good”. On the floor of the cover it is a circle. So a simple border high up is a curved border down here.</p>
  <h3>Two questions stay open</h3><ul><li>Many flat cuts would work. Which one is best? (Next card)</li><li>We knew which number to add. What if you do not know it, or need millions of them? (Card 5)</li></ul>
  <p class="take">Do not bend the border. Bend the space, and keep the border flat.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'street',t:'The widest road wins',p:'It leaves the most room, and only a few houses hold it.',deep:`
  <h3>In plain words</h3><p>You plan a road between two villages. You want it as wide as possible, without pulling down a house. The road gets wider until it touches a house on each side. Then it is fixed.</p>
  <h3>Why the widest?</h3><p>A new dot will fall near the old ones, but not on them. With much room on both sides, a small step does not put it on the wrong side.</p>
  <h3>The words for it</h3><table><thead><tr><th>Picture</th><th>Name</th></tr></thead><tbody><tr><th>Middle line</th><td>the border</td></tr><tr><th>Width of the road</th><td>the margin</td></tr><tr><th>Houses that touch it</th><td>support vectors</td></tr></tbody></table>
  <p>That gives the method its name: support vector machine, or SVM. In the picture 3 of 22 houses are support vectors. We searched again with only these 3, and the widest road was the same.</p>
  <h3>See them in code</h3><pre><code>from sklearn.svm import SVC

X = [[1, 1], [2, 1], [1, 2],
     [5, 5], [6, 5], [5, 6]]
y = [0, 0, 0, 1, 1, 1]
m = SVC(kernel="linear").fit(X, y)
m.support_vectors_
<i># [[2, 1], [1, 2], [5, 5]]</i></code></pre>
  <h3>And if the villages overlap?</h3><p>Then no clean road exists. Since 1995 the SVM allows some houses on the road or on the wrong side, but each one costs a penalty. How high it is, you choose with a number called C (card 7).</p>
  <p class="take">Most examples could be thrown away after the training. The hard cases near the border decide.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'tunnel',t:'Skip the trip up',p:'The kernel gets the same number and never lifts a point.',deep:`
  <h3>In plain words</h3><p>You want to know how much time two friends spend together. You could write down both diaries and compare them page by page. Or you ask one question. If the answer is always the same, nobody needs the diaries.</p>
  <h3>What the SVM really needs</h3><p>To find the widest road, it never looks at one point alone. It only uses the dot product of two points: multiply their numbers in pairs and add up. So it does not need the lifted points. It needs only the dot products between them.</p>
  <h3>The trick</h3><p>For some lifts there is a short way to that number. Lift (x, y) to three numbers: x², √2·x·y and y². The dot product of two lifted points is exactly the old dot product, squared.</p>
  <pre><code>import numpy as np
a = np.array([1, 2])
b = np.array([3, 1])

def lift(v):
  x, y = v
  return np.array(
    [x*x, 2**.5 * x*y, y*y])

round(lift(a) @ lift(b), 6)  <i># 25.0</i>
(a @ b) ** 2                 <i># 25</i></code></pre>
  <p>A function that takes two points and returns the dot product of their lifted forms is called a <b>kernel</b>. Here it is k(a, b) = (a·b)².</p>
  <h3>Why it is worth it</h3><p>With three numbers you save little. Now take vectors of 768 numbers, and lift them to all products of three of them.</p>
  <table><thead><tr><th>Way</th><th>Work for one pair</th></tr></thead><tbody><tr><th>Lift both</th><td>75,792,640 numbers each</td></tr><tr><th>Kernel (a·b)³</th><td>768 products, then the power of 3</td></tr></tbody></table>
  <h3>Not every formula may do this</h3><p>There must be some lift behind it. The test: for any set of points, the table of all kernel values may not have a negative eigenvalue (“positive semi-definite”). The usual kernels pass it.</p>
  <p class="take">A kernel is a short cut: the result of the high space at the price of the low one.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'hills',t:'Near examples count most',p:'The RBF kernel says 1 for “same place” and almost 0 for “far away”.',deep:`
  <h3>In plain words</h3><p>You look for a flat and ask people about the area. Someone from the same street helps you most. Someone from the other end of the city says little about it. You weigh each voice by its distance.</p>
  <h3>The formula</h3><p>RBF means radial basis function: only the distance counts, not the direction. In scikit-learn it is the default kernel of an SVM.</p>
  <pre><code>import numpy as np

def rbf(a, b, gamma=1.0):
  d2 = ((a - b) ** 2).sum()
  return np.exp(-gamma * d2)</code></pre>
  <table class="r-num"><thead><tr><th>Distance</th><th>gamma 0.1</th><th>gamma 1</th><th>gamma 10</th></tr></thead><tbody><tr><th>0</th><td>1.00</td><td>1.00</td><td>1.00</td></tr><tr><th>0.5</th><td>0.98</td><td>0.78</td><td>0.08</td></tr><tr><th>1</th><td>0.90</td><td>0.37</td><td>0.00</td></tr><tr><th>2</th><td>0.67</td><td>0.02</td><td>0.00</td></tr><tr><th>3</th><td>0.41</td><td>0.00</td><td>0.00</td></tr></tbody></table>
  <h3>How a new dot is judged</h3><p>Measure its likeness to every support vector. Multiply each by the weight that the training found: plus for “good”, minus for the others. Add up, and add a fixed shift. Above zero means “good”.</p>
  <p>The picture shows the bath water of card 3 with a real SVM (gamma 0.6, C 1). Of the 10 dots, 8 got a weight. Nobody told it to use “distance from the middle”; it found the good part alone.</p>
  <h3>And where is the lift?</h3><p>The high space behind this kernel has endlessly many dimensions. No computer could write down one lifted point. The kernel still gives the dot product with one small formula.</p>
  <p class="take">An SVM with RBF kernel is a vote of examples. Near ones speak loudly, far ones whisper.</p>`},

 {lv:'Intermediate',tone:'make',lab:'knobs',t:'Turn the two knobs',p:'Gamma: how near is “near”? C: what does a mistake cost?',deep:`
  <h3>What you see</h3><p>These are 15 real SVMs, all trained on the same 80 dots. The colour of the ground is the answer for a new dot at that place. The grey bar counts the 80 dots it learned from, the red bar 5,000 new dots.</p>
  <h3>Gamma: the reach of one example</h3><p>With a small gamma each example speaks for the whole map, and the border is nearly straight. With a large gamma it speaks only for its own spot, and you get islands around single dots.</p>
  <h3>C: the price of a mistake</h3><p>A small C accepts some dots on the wrong side and keeps the border calm. A large C bends the border until nearly every dot is right, even one that is there by accident.</p>
  <table class="r-num"><thead><tr><th>gamma, C</th><th>80 dots</th><th>New dots</th></tr></thead><tbody><tr><th>0.01, 1</th><td>75.0%</td><td>79.3%</td></tr><tr><th>1, 1</th><td>92.5%</td><td>92.0%</td></tr><tr><th>10, 100</th><td>100%</td><td>86.7%</td></tr><tr><th>100, 0.1</th><td>100%</td><td>63.2%</td></tr></tbody></table>
  <p>Four of the 15 models are perfect on their own dots. One of them is the worst of all on new dots: it learned its 80 dots by heart. That is overfitting, the topic of day 37.</p>
  <h3>How to choose</h3><pre><code>from sklearn.datasets \\
  import make_moons
from sklearn.model_selection \\
  import GridSearchCV
from sklearn.pipeline \\
  import make_pipeline
from sklearn.preprocessing \\
  import StandardScaler
from sklearn.svm import SVC

X, y = make_moons(80, noise=.28,
                  random_state=4)
m = make_pipeline(
  StandardScaler(), SVC())
g = GridSearchCV(m, {
  "svc__gamma": [.1, 1, 10],
  "svc__C": [.1, 1, 100]}, cv=5)
g.fit(X, y)
g.best_params_</code></pre>
  <h3>The mistake most people make</h3><p>They forget the scaler. The kernel measures distances. If one column runs from 0 to 1 and another from 0 to 1,000, only the second one counts.</p>
  <p class="take">Scale first, then try gamma and C in steps of ten, and judge only on new examples.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'floor',t:'The table grows too fast',p:'Twice the examples, four times the pairs. One tile is 16 million.',deep:`
  <h3>In plain words</h3><p>At a small dinner everybody can shake hands with everybody. With 32,000 guests that is more than 500 million handshakes.</p>
  <h3>Where the cost comes from</h3><p>The kernel saves you the high space. But now you need its value for the pairs of examples: n examples make a table of n × n.</p>
  <div data-live="time"></div>
  <p>The straight SVM keeps one weight for each column and never builds the table. With 32,000 examples it was ready after 0.1 seconds. But here it was also much worse: 70% right, against 93% with the kernel.</p>
  <h3>The table in memory</h3><table class="r-num"><thead><tr><th>Examples</th><th>Whole table</th></tr></thead><tbody><tr><th>16,000</th><td>2 GB</td></tr><tr><th>32,000</th><td>8 GB</td></tr><tr><th>100,000</th><td>80 GB</td></tr></tbody></table>
  <p>(8 bytes for each value.) Real programs keep only a part of it and calculate the rest again when needed. scikit-learn says that its SVC may be impractical beyond tens of thousands of examples.</p>
  <h3>The answer gets slower too</h3><p>Each question is compared with all support vectors. With 1,000 examples there were 697 of them, with 32,000 there were 10,293. So the model grows with the data. A neural network has a fixed size.</p>
  <h3>Ways out</h3><ul><li><b>LinearSVC</b> if a straight border is good enough.</li><li><b>Nystroem</b> or <b>RBFSampler</b>: a few hundred new columns that imitate the kernel, then a straight model. The idea is from 2007.</li><li><b>Boosted trees</b> (day 41) for large tables.</li></ul>
  <p class="take">A kernel makes many dimensions cheap and many examples expensive.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'lifts',t:'Strong with few labels',p:'A small SVM on ready-made vectors sorts news after 32 examples.',deep:`
  <h3>The job</h3><p>You have a few dozen labelled texts and want to sort the rest: tickets to teams, mails to topics. That is too little to train a large network from zero. But the hard part, turning text into good numbers, is already done by an embedding model (day 23). A small SVM on top only draws the borders.</p>
  <h3>The test</h3><p>News texts with four topics. A blind guess is right in 25%. We gave the SVM 8, 32 or 128 examples for each topic and tested it on 1,000 other texts.</p>
  <table class="r-num"><thead><tr><th>Labels</th><th>32</th><th>128</th><th>512</th></tr></thead><tbody><tr><th>Word counts, straight</th><td>49.5%</td><td>69.9%</td><td>80.5%</td></tr><tr><th>Word counts, RBF</th><td>48.9%</td><td>68.3%</td><td>80.5%</td></tr><tr><th>Embeddings, straight</th><td>73.7%</td><td>82.5%</td><td>84.9%</td></tr><tr><th>Embeddings, RBF</th><td>73.3%</td><td>83.5%</td><td>86.1%</td></tr></tbody></table>
  <p>With 512 labels, training the RBF model took 0.04 seconds. Making the vectors took longer: about 34 seconds for 7,553 texts on a laptop without a GPU.</p>
  <h3>Read the table honestly</h3><ul><li>The vectors made the big difference, not the kernel.</li><li>On these vectors a straight border is about as good as the RBF kernel. An embedding model has already done the lifting: it bends the space so that alike texts lie together.</li><li>With more labels, plain word counts come close. TF-IDF (day 4) needs no neural network at all.</li></ul>
  <h3>A sorter in ten lines</h3><pre><code>from sklearn.feature_extraction \\
  import text
from sklearn.pipeline \\
  import make_pipeline
from sklearn.svm import SVC

texts = ["refund my order",
  "I want my money back",
  "the app crashes",
  "the app will not open"]
team = ["pay", "pay", "tech", "tech"]
m = make_pipeline(
  text.TfidfVectorizer(),
  SVC(kernel="linear"))
m.fit(texts, team)
m.predict(["app crashes again"])
<i># tech</i></code></pre>
  <p>For embeddings, put their vectors in the place of the first step.</p>
  <h3>Where kernels are still a good first try</h3><p>Small tables with up to a few thousand rows, and Gaussian processes. These use the same kernels, but also say how unsure they are. That helps when each new measurement is expensive.</p>
  <p class="take">Few labels? Take ready-made vectors and a small model first. It is a baseline that a large one must beat.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'nuts',t:'One name, three things',p:'Tomorrow’s kernel is a sliding filter. It shares only the name.',deep:`
  <h3>Do not mix them up</h3><p>A kernel is the seed inside a nut, the core of a thing. Many fields took this word for their own core.</p>
  <table><thead><tr><th>Where</th><th>What it is</th><th>Day</th></tr></thead><tbody><tr><th>SVM</th><td>a function: two points in, one likeness out</td><td>9</td></tr><tr><th>CNN</th><td>a small grid of learned weights that slides over the data; also called a filter</td><td>10</td></tr><tr><th>GPU</th><td>a function that runs in thousands of threads at once</td><td>28</td></tr><tr><th>Operating system</th><td>the program that shares processor and memory, such as the Linux kernel</td><td></td></tr></tbody></table>
  <h3>How to tell them apart</h3><ul><li>Do you hear “RBF”, “gamma” or “support vector”? It is today’s kernel.</li><li>“Kernel size 3” or “stride”? It is the filter of tomorrow.</li><li>“Launch a kernel”, “CUDA” or “FlashAttention”? It is code on the GPU.</li></ul>
  <h3>The deep difference between today and tomorrow</h3><p>Today’s kernel is a formula that <b>you</b> choose; the training finds only the weight of each example. The numbers in tomorrow’s filter are found by the training itself. Today’s kernel compares two whole examples. The filter looks at one small part of one example.</p>
  <h3>Can the likeness be learned too?</h3><p>Yes. An embedding model learns to place texts so that a plain dot product is a good likeness. And attention (day 12) weighs words by a likeness that it learned.</p>
  <p class="take">When someone says “kernel”, first ask: a likeness, a filter, or a piece of code?</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['What does the kernel of an SVM give you?',[['A longer list of numbers for each point',0,'That is the lift. The kernel is there to avoid it.'],['One number for two points',1,'Yes. It is the dot product of the lifted points, without the lift.'],['A small window that slides over the data',0,'That is the other kernel, the filter of day 10.']]],
  ['An SVM gets 100% on its own examples. Is it a good model?',[['Not sure. Test it on new examples',1,'Yes. Here such a model had only 63% on new dots.'],['Yes, it made no mistake',0,'It may have learned the examples by heart.'],['Yes, if gamma is large',0,'A large gamma makes learning by heart easier.']]],
  ['You remove an example far away from the road. What happens?',[['The road gets wider',0,'It did not touch the road, so it did not hold it back.'],['The road turns a little',0,'Only the examples at its edge can turn it.'],['Nothing',1,'Yes. Only the support vectors hold the road.']]]]},

 {kind:'end',t:'A short cut to a higher place',p:'Compare points two by two, and a flat cut up there bends down here.'}
]});
}
