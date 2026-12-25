// Day 13. Measured on 25 Dec 2026 with torch, BERT base uncased and GPT-2 small from Hugging Face. Pictures marked "example" use small numbers made up for the sum.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d13-mk{position:absolute;left:50%;bottom:146px;translate:-50% 0;width:min(94vw,460px,50vh);aspect-ratio:100/70}.d13-mk svg{width:100%;height:100%;overflow:visible;display:block}.d13-mk text{font:700 5px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d13-man{transition:transform 1.1s cubic-bezier(.5,0,.3,1)}.d13-sg{transition:fill .3s}.d13-mk .d13-gd{transition:transform .7s var(--spring)}
.d13-go{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d13-p{left:4cqw;right:4cqw;top:3cqw;height:45cqw}.d13-p>svg{width:100%;height:100%;display:block}.d13-p text{font:700 4.4px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}
.d13-n{left:4cqw;right:4cqw;top:49.3cqw;height:12.4cqw;padding:.6cqw 3cqw;text-align:center;font-weight:600;display:grid;place-items:center;line-height:1.3}
.d13-tl{transition:transform .9s var(--spring),opacity .4s}.d13-lb{transition:opacity .4s}
.d13-rd line,.d13-rd path{transition:stroke-width .6s var(--out),opacity .4s}
.d13-sh{background:#1b2a4d}.d13-sh text{fill:#fff}.d13-lm{transition:transform .9s var(--spring)}.d13-sd{transition:transform .5s var(--spring);transform-box:fill-box;transform-origin:center}
.d13-hd{position:absolute;left:3cqw;right:3cqw;top:2cqw;display:flex;justify-content:space-between;font-weight:600;color:var(--grey)}.d13-hd b{color:var(--ink)}.d13-hd,.d13-rw small,.d13-nm{word-spacing:.12em}
.d13-rw{position:absolute;left:3cqw;height:7.4cqw;display:flex;align-items:center;font-weight:700;white-space:nowrap}.d13-rw small{font:600 13px Figtree,sans-serif;color:var(--grey);margin-left:1.2cqw}
.d13-br{position:absolute;height:7.4cqw;transition:left .8s var(--spring),top .8s var(--spring),width .7s var(--out);background:var(--c);border-radius:1cqw}.d13-br.d13-bk{background:repeating-linear-gradient(90deg,var(--c) 0 5.8cqw,transparent 5.8cqw 6.5cqw)}
.d13-nm{position:absolute;right:3cqw;height:7.4cqw;display:flex;align-items:center;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}
.d13-cd text{fill:#0b2239}.d13-fl{transition:transform .8s var(--spring),opacity .3s}.d13-sm{transition:opacity .6s}
.d13-gr{position:absolute;left:3cqw;right:3cqw;top:2cqw;display:grid;grid-template-columns:14cqw repeat(4,1fr);gap:.8cqw;font-weight:700;text-align:center;align-items:center}.d13-gr span{height:7.6cqw;display:grid;place-items:center}.d13-gr span.d13-c{border-radius:1.4cqw;font-variant-numeric:tabular-nums;transition:background .5s}.d13-gr span.d13-w{justify-items:end;padding-right:1.6cqw}
.d13-st{position:absolute;inset:0;overflow:hidden;border-radius:14px;pointer-events:none}.d13-st svg{position:absolute;transition:transform .9s var(--out),opacity .5s}.d13-st text{fill:#fff}
.d13-mg{position:absolute;right:2.5cqw;width:13cqw;transition:top .8s var(--spring)}.d13-mg svg{display:block;width:100%}.d13-as{position:absolute;right:2.5cqw;width:13cqw;text-align:center;font-size:max(14px,4.2cqw);line-height:1.1;transition:top .8s var(--spring)}
.d13-hs{position:absolute;top:1cqw;font-size:13px;line-height:1.1;font-weight:600;color:var(--grey)}.d13-sc{position:absolute;left:0;width:11cqw;text-align:right;font-size:13px;line-height:4.400cqw;font-variant-numeric:tabular-nums}.d13-ln{position:absolute;left:15cqw;width:58cqw;height:1px;background:#e2dccd}
.d13-wd{position:absolute;height:4.400cqw;padding:0 1.4cqw;border-radius:1cqw;background:#efe8d8;font-weight:700;font-size:13px;line-height:4.400cqw;white-space:nowrap;transition:left .9s var(--spring),background .3s,color .3s}.d13-wd em{font-style:normal;margin-left:.6cqw}.d13-wd.d13-top{background:var(--pop);color:#fff}
.d13-tr{position:absolute;width:41cqw;padding:1.4cqw;display:grid;grid-template-columns:repeat(8,1fr);gap:.5cqw;border-radius:1.6cqw;transition:left .9s var(--spring),top .9s var(--spring);background:rgba(255,253,247,.55);box-shadow:0 0 0 .4cqw var(--c)}.d13-tr i{height:5.6cqw;border-radius:.6cqw}.d13-tr b{grid-column:1/-1;line-height:1.25}
.d13-q{display:flex;gap:7px}.d13-q .pill{flex:1;padding-inline:4px;font-size:14px;background:#efe8d8;color:var(--ink)}.d13-q .pill[aria-pressed=true]{background:var(--ink);color:#fff}.d13-dl svg{display:block;width:100%}.d13-dl text{font:700 7px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d13-dl .d13-gy{fill:#5b6577;font-weight:600}.d13-sl{display:grid;grid-template-columns:4.2em 1fr;align-items:center;gap:4px 10px;font-weight:600;font-size:15px}.d13-sl input{width:100%;height:30px;margin:0;accent-color:#e8431f}.d13-sy{font-weight:600;font-size:15px;min-height:2.7em;line-height:1.35}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
</style>`);
/* measured: scores and shares of the real heads */
const M13={"rod": ["sister", "she", 71, 12, 59, "One vector each: 71 from “she” to “sister”, and 71 back.", "“she” asks “sister”: 59. “sister” asks “she”: only 12."], "shadow": ["Query of “she”: −0.34, −0.23, 1.93 … 64 numbers.", "Key of “she”: −0.74, 0.32, −0.42 … 64 numbers.", "Value of “she”: −1.55, 0.38, 0.33 … 64 numbers."], "stairs": {"w": ["The", "dog", "runs", "home"], "s": [[-6.6, 45.4, 47.3, 48.8], [-8.1, -32.7, -15.2, -15.8], [-32.5, -30.6, -42.8, -15.0], [-49.4, -50.8, -38.7, -59.5]], "p": [[1, 0, 0, 0], [0.96, 0.04, 0, 0], [0.39, 0.5, 0.11, 0], [0.17, 0.14, 0.64, 0.05]]}, "magnet": {"w": ["my", "sister", "called", "and", "she", "was", "happy", "[SEP]"], "ask": ["called", "she"], "s": [[-19, -11, 51, -17, -6, 9, 8, 66], [7, 59, 13, 3, 35, -2, 15, 45]], "p": [[0, 0, 0.14, 0, 0, 0, 0, 0.85], [0, 0.81, 0, 0, 0.04, 0, 0, 0.13]], "T": ["“called” finds nothing here. It looks at the end mark.", "“she” asks. “sister” fits best and gets 81%."]}};
const pics={},hop=e=>{e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop')},mn=v=>String(v).replace('-','−');
const tint=v=>{const a=Math.min(1,.1+Math.abs(v)*.42);return v<0?`rgba(214,60,26,${a})`:`rgba(42,82,150,${a})`};

/* cover: the note is the query, the sign is the key, the goods are the value */
pics.stalls=p=>{
  const X=[18,50,82],S=['Tea','Books','Shoes'],Q=['hot drink?','a story?','for my feet?'],C=['#e8431f','#2a5296','#1f7a63'],
   G=['<path d="M-4-4h8l-1 8h-6z" fill="#fff" stroke="#0b2239" stroke-width=".6"/><path d="M4-2.500q3.500 0 2 3q-1 1.200-2.600 1" fill="none" stroke="#0b2239" stroke-width=".8"/><path d="M-1.500-5.500q-1.500-1.500 0-3M1.500-5.500q-1.500-1.500 0-3" fill="none" stroke="#0b2239" stroke-width=".6"/>','<path d="M-5-3q2.500-1.500 5 0q2.500-1.500 5 0v7q-2.500-1.500-5 0q-2.500-1.500-5 0z" fill="#fff" stroke="#0b2239" stroke-width=".6"/><path d="M0-3v7" stroke="#0b2239" stroke-width=".6"/>','<path d="M-5-4h3.500l1.500 3q4 .5 5 3v2h-10z" fill="#ffd257" stroke="#0b2239" stroke-width=".6"/>'];
  p.innerHTML=land('noon',{w:900,h:1100,seed:57,hy:.6,sun:[230,480,48],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.36,hy,s,o),near:(c,w,h)=>`<path fill="${c.m}" d="M0 ${h}V${h*.6}Q${w*.3} ${h*.625} ${w*.6} ${h*.605}T${w} ${h*.62}V${h}Z"/><path fill="${c.n}" d="M0 ${h}V${h*.74}Q${w*.35} ${h*.755} ${w*.6} ${h*.74}T${w} ${h*.75}V${h}Z"/>`})
   +`<div class="d13-mk"><svg viewBox="0 0 100 70" aria-hidden="true">${X.map((x,i)=>`<g transform="translate(${x} 0)"><path d="M-12 14v48M12 14v48" stroke="#5a3d17" stroke-width="1.600"/><rect x="-11.200" y="20" width="22.400" height="26" fill="#0b2239" opacity=".22"/><rect x="-13" y="44" width="26" height="18" rx="1" fill="#8c6f3a"/><path d="M-13 49h26M-13 55h26" stroke="#5a3d17" stroke-width=".6"/>${range(5).map(k=>`<path d="M${-14+k*5.6} 14h5.6v7a2.800 2.800 0 01-5.600 0z" fill="${k%2?'#fffdf7':C[i]}"/>`).join('')}<rect class="d13-sg" x="-11" y="3" width="22" height="9" rx="1.500" fill="#fffdf7"/><text y="9.300">${S[i]}</text><g class="d13-gd" style="transform:translate(6px,40px)">${G[i]}</g></g>`).join('')}
   <g class="d13-man"><ellipse cy="67" rx="7" ry="1.400" fill="#0b2239" opacity=".25"/><path d="M-3.200 58v9M3.200 58v9" stroke="#0b2239" stroke-width="2.200" stroke-linecap="round"/><path d="M-5.500 61q-1-15 5.500-15t5.500 15z" fill="#ffd257"/><circle cy="41.500" r="4.600" fill="#8a5a3c"/><path d="M-4.800 41q0-5.400 4.800-5.400t4.800 5.400q-4.800-2.400-9.600 0z" fill="#26120a"/><g class="d13-nt"><rect x="-16" y="24.500" width="32" height="8.500" rx="1.500" fill="#fffdf7" stroke="#0b2239" stroke-width=".7"/><path d="M-2 33l2 2.400l2-2.400" fill="#fffdf7" stroke="#0b2239" stroke-width=".7"/><text y="30.600"></text></g></g></svg></div><button class="pill d13-go">Ask something else</button>`;
  const m=$('.d13-man',p),t=$('.d13-nt text',p),g=$$('.d13-gd',p),sg=$$('.d13-sg',p);let n=0;
  const at=i=>m.style.transform=`translateX(${X[i]-3}px)`,clear=()=>{g.forEach(e=>e.style.transform='translate(6px,40px)');sg.forEach(e=>e.style.fill='')},get=i=>{sg[i].style.fill='#ffd257';g[i].style.transform='translate(5.500px,53px) scale(1.05)'};
  const visit=async(s,i)=>{clear();t.textContent=Q[i];await s.w(1000);at(i);await s.w(1150);sg[i].style.fill='#ffd257';await s.w(500);get(i)};
  const run=runner(async(s,all)=>{if(all&&RM.matches)return;if(all){await visit(s,1);await s.w(1500);n=0;await visit(s,0)}else{n=(n+1)%3;await visit(s,n)}});
  t.textContent=Q[0];at(0);get(0);$('.d13-go',p).onclick=()=>run();return()=>run(true)&&0};

pics.knife=(st,ctl)=>{
  const T=['Query: “Who am I in this sentence?”','Key: “I am a person, already known.”','Value: what others may take from “she”.'],me='#d9dde3',ed='#5b6577';
  st.innerHTML=`<div class="pap d13-p"><svg viewBox="0 0 92 46" aria-hidden="true">
   <g transform="translate(28 33)"><g class="d13-tl"><path d="M0-1.300h15v2.600h-15z" fill="${me}" stroke="${ed}" stroke-width=".5"/><circle cx="19" r="4.600" fill="#dbe6f8" stroke="${ed}" stroke-width="1.700"/></g></g>
   <g transform="translate(46 33)"><g class="d13-tl"><path transform="scale(1.25)" d="M0-1.100h17v4h-2v-1.800h-2.200v2.600h-2v-2.600h-10.800z" fill="${me}" stroke="${ed}" stroke-width=".5"/></g></g>
   <g transform="translate(64 33)"><g class="d13-tl"><path d="M0-1.200h-14v2.400h14z" fill="${me}" stroke="${ed}" stroke-width=".5"/><ellipse cx="-18" rx="5.200" ry="3.700" fill="${me}" stroke="${ed}" stroke-width=".7"/><ellipse cx="-18" rx="3.400" ry="2.200" fill="#b9c0ca"/></g></g>
   <rect x="22" y="27.500" width="48" height="11" rx="5.500" fill="#e8431f"/><circle cx="28" cy="33" r="1.300" fill="#fffdf7"/><circle cx="64" cy="33" r="1.300" fill="#fffdf7"/><text x="46" y="35" style="fill:#fff;font-size:6.500px">she</text>
   <text class="d13-lb" x="9" y="27">query</text><text class="d13-lb" x="54.500" y="13">key</text><text class="d13-lb" x="83" y="27">value</text></svg></div><div class="pap d13-n" style="font-weight:700"></div>`;
  const t=$$('.d13-tl',st),l=$$('.d13-lb',st),n=$('.d13-n',st),R=[-130,-90,130];
  return states(ctl,['Query','Key','Value'],i=>{t.forEach((e,j)=>{e.style.transform=`rotate(${j<=i?R[j]:0}deg)`;e.style.opacity=j<=i?1:0;l[j].style.opacity=j<=i?1:0;l[j].style.fill=j===i?'#c2330f':''});n.textContent=T[i]},2200)};

/* one stiff rod gives one number for both directions; two vectors give two */
pics.rod=(st,ctl)=>{
  const[a,b,one,ab,ba,T0,T1]=M13.rod,w=s=>Math.max(.5,.7+Math.max(0,s)/14);
  st.innerHTML=`<div class="pap d13-p d13-rd"><svg viewBox="0 0 92 46" aria-hidden="true"><g class="r0"><rect x="22" y="20.200" width="48" height="5" rx="2.500" fill="#8c6f3a"/><rect x="38" y="16.500" width="16" height="12.400" rx="2" fill="#fffdf7" stroke="#8c6f3a" stroke-width="1"/><text x="46" y="24.800" style="font-size:6px">${one}</text></g><g class="r1"><path d="M70 15Q46 1 25.500 13" fill="none" stroke="#e8431f" stroke-width="${w(ba)}"/><path d="M20.500 16.500l3.600-7.500 4.600 6.600z" fill="#e8431f"/><text x="46" y="18" style="font-size:7px;fill:#c2330f">${mn(ba)}</text><path d="M22 31Q46 45 67.500 33" fill="none" stroke="#8d97a3" stroke-width="${w(ab)}" stroke-dasharray="2 1.600"/><path d="M71.500 30l-2.400 5-3.200-4z" fill="#8d97a3"/><text x="46" y="34" style="font-size:6px;fill:#5b6577">${mn(ab)}</text></g>${[[13,a],[79,b]].map(([x,t])=>`<rect x="${x-11}" y="17" width="22" height="11.500" rx="2" fill="#0b2239"/><text x="${x}" y="24.600" style="fill:#fff;font-size:5.600px">${t}</text>`).join('')}</svg></div><div class="pap d13-n"></div>`;
  const g=[$('.r0',st),$('.r1',st)],n=$('.d13-n',st);
  return states(ctl,['One vector','Query and key'],i=>{g.forEach((e,j)=>{e.style.display=j===i?'':'none'});go(g[i],[{opacity:0,transform:'translateY(-4px)'},{opacity:1,transform:'none'}],{duration:450});n.textContent=[T0,T1][i]},2800)};

/* lab, example numbers: keys are directions on the dial, values are places on the map, the answer is the weighted middle */
pics.compass=el=>{
  const W=[['Mia','Who?',-90,[13,12]],['drinks','Does?',0,[51,16]],['tea','What?',90,[49,56]],['home','Where?',180,[14,50]]],rad=a=>a*Math.PI/180;
  el.innerHTML=`<div class="d13-q" role="group" aria-label="Questions"></div><div class="d13-dl"><svg viewBox="0 0 156 92" aria-hidden="true"><circle cx="42" cy="50" r="25" fill="#efe8d8"/><text class="d13-gy" x="2" y="8" style="text-anchor:start">keys</text><text class="d13-gy" x="90" y="8" style="text-anchor:start">values</text>${W.map(w=>`<circle class="d13-pin" cx="${42+25*Math.cos(rad(w[2]))}" cy="${50+25*Math.sin(rad(w[2]))}" fill="#2a5296"/>`).join('')}<g class="d13-nd"><path d="M0-2L20-1v-3.300L26 0L20 4.300V1L0 2z" fill="#e8431f"/><circle r="3.200" fill="#e8431f"/></g>${W.map((w,i)=>`<text x="${[34,68,34,15][i]}" y="${[16,39,91,39][i]}">${w[0]}</text><text class="d13-kt" x="${[52,68,52,15][i]}" y="${[16,67,91,67][i]}"></text>`).join('')}<rect x="90" y="13" width="66" height="78" rx="4" fill="#efe8d8"/>${W.map(w=>`<circle cx="${90+w[3][0]}" cy="${14+w[3][1]}" r="2.400" fill="#2a5296"/><text x="${90+w[3][0]}" y="${14+w[3][1]+10.500}">${w[0]}</text>`).join('')}<circle class="d13-an" r="4.400" fill="#e8431f" stroke="#fffdf7" stroke-width="1.200"/></svg></div><div class="d13-sl"><label for="d13-a">Turn</label><input type="range" id="d13-a" min="-135" max="225" value="-90" aria-label="Direction of the query"><label for="d13-l">Length</label><input type="range" id="d13-l" min="0" max="3" step=".1" value="1.5" aria-label="Length of the query"></div><p class="d13-sy" role="status"></p>`;
  const A=$('#d13-a',el),L=$('#d13-l',el),pin=$$('.d13-pin',el),kt=$$('.d13-kt',el),nd=$('.d13-nd',el),an=$('.d13-an',el),say=$('.d13-sy',el);
  const draw=()=>{const a=+A.value,l=+L.value,e=W.map(w=>Math.exp(l*3*Math.cos(rad(w[2]-a))/Math.SQRT2)),s=e.reduce((x,y)=>x+y),p=e.map(x=>x/s),o=[0,1].map(k=>p.reduce((t,x,i)=>t+x*W[i][3][k],0)),P=p.map(x=>Math.round(x*100)),b=p.indexOf(Math.max(...p));
    nd.setAttribute('transform',`translate(42 50) rotate(${a}) scale(${(.25+l*.25).toFixed(3)})`);pin.forEach((c,i)=>c.setAttribute('r',(2.2+p[i]*6).toFixed(1)));kt.forEach((c,i)=>c.textContent=P[i]+'%');an.setAttribute('cx',90+o[0]);an.setAttribute('cy',14+o[1]);
    say.textContent=l<.05?'No length, no question: all four get 25%.':p[b]>.6?`Example. “${W[b][0]}” fits best, so the answer lands near its value.`:'Example. The question lies between keys, so the answer is a mixture.'};
  const ui=btns($('.d13-q',el),W.map(w=>w[1]),i=>{A.value=W[i][2];if(+L.value<.5)L.value=1.5;draw()});A.oninput=L.oninput=()=>{ui.show(-1);draw()};ui.b[0].click();return null};

/* one solid, three lamps, three shadows: a table of weights is a projection */
pics.shadows=(st,ctl)=>{
  const L=[[78,6],[46,3],[14,6]],S=[[14,27],[46,31],[78,27]],F=['<circle r="5"/>','<rect x="-4.800" y="-4.800" width="9.600" height="9.600"/>','<path d="M0-5.200L5.500 4.500h-11z"/>'],N=['query','key','value'];
  st.innerHTML=`<div class="pap d13-p d13-sh"><svg viewBox="0 0 92 46" aria-hidden="true">${S.map(([x,y])=>`<rect x="${x-11}" y="${y-7}" width="22" height="14" rx="1.500" fill="#fffdf7" opacity=".28" class="d13-lb"/>`).join('')}<path class="d13-bm" fill="#ffe9a8" opacity=".38"/>${S.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><g class="d13-sd" fill="#0b2239">${F[i]}</g></g><text x="${x}" y="${i===1?43:39.200}">${N[i]}</text>`).join('')}
   <g transform="translate(46 15)"><path d="M-6 4.500L-3.500-5L4.500-4L6 4.500A6 2 0 01-6 4.500z" fill="#e8431f"/><path d="M-3.500-5L4.500-4L.5 6.500z" fill="#ff8767"/></g><g class="d13-lm"><circle r="4.200" fill="#ffe9a8" opacity=".4"/><circle r="2.500" fill="#ffd257"/></g></svg></div><div class="pap d13-n"></div>`;
  const r=$$('.d13-lb',st),b=$('.d13-bm',st),d=$$('.d13-sd',st),l=$('.d13-lm',st),n=$('.d13-n',st);
  return states(ctl,['Query table','Key table','Value table'],i=>{l.style.transform=`translate(${L[i][0]}px,${L[i][1]}px)`;const[x,y]=S[i];b.setAttribute('d',i===1?`M46 3L${x-11} ${y-7}h22z`:`M${L[i][0]} ${L[i][1]}L${x+(i?-11:11)} ${y-7}L${x+(i?11:-11)} ${y-7}v14z`);go(b,[{opacity:0},{opacity:.38}],{duration:600});r.forEach((e,j)=>e.style.opacity=j<=i?1:.28);d.forEach((e,j)=>e.style.transform=j<=i?'none':'scale(0)');n.textContent=M13.shadow[i]},2300)};

/* example numbers: q = [2,0,1,0], keys of 4 numbers, so the root is 2 */
pics.blocks=(st,ctl)=>{
  const R=[['tea','2 1 0 0',4,.67,'[10 0]','#d63c1a','#c2330f'],['is','0 2 0 1',0,.09,'[0 10]','#8d97a3','#5b6577'],['hot','0 1 2 0',2,.24,'[5 5]','#2a5296','#2a5296']],Y=[9,18,27],T=['Multiply number by number, add up: 2×2 + 0×1 + 1×0 + 0×0 = 4.','Divide by 2, the square root of the size 4.','Softmax turns the scores into shares that add up to 1.','Mix the values by share: that is the answer.'],U=6.5,X=33;
  st.innerHTML=`<div class="pap d13-p"><div class="d13-hd"><span><b>“hot” asks.</b> Query [2 0 1 0]</span><span>example</span></div>${R.map((r,i)=>`<div class="d13-rw" style="top:${Y[i]}cqw"><span style="color:${r[6]}">${r[0]}</span><small>[${r[1]}]</small></div><div class="d13-br" style="--c:${r[5]}"></div><div class="d13-nm" style="top:${Y[i]}cqw"></div>`).join('')}<div class="d13-rw d13-an2" style="top:36.500cqw">answer</div><div class="d13-nm d13-an2" style="top:36.500cqw">[7.9 2.1]</div></div><div class="pap d13-n"></div>`;
  const b=$$('.d13-br',st),m=$$('.d13-nm',st),z=$$('.d13-an2',st),n=$('.d13-n',st);
  return states(ctl,['Score','Divide','Share','Mix'],i=>{let x=X;b.forEach((e,j)=>{const r=R[j],w=i<2?Math.max(0,r[2]/(i+1)*U-.6):r[3]*26;e.classList.toggle('d13-bk',i<2);e.style.width=w+'cqw';e.style.left=(i===3?x:X)+'cqw';e.style.top=(i===3?36.5:Y[j])+'cqw';if(i===3)x+=w;m[j].textContent=i<2?r[2]/(i+1):i<3?r[3].toFixed(2):`${r[3].toFixed(2)} × ${r[4]}`});z.forEach(e=>e.style.visibility=i===3?'visible':'hidden');n.textContent=T[i]},2400)};

/* one draw of random numbers: ten keys, and the shares the softmax gives them */
pics.candles=(st,ctl)=>{
  const V=[[.04,.24,.03,.29,.01,.2,.07,.01,.11,.01],[0,.99,0,0,0,0,.01,0,0,0],[.01,.3,.08,.04,.09,.13,.15,.11,.05,.04]],T=['4 numbers for each key: several flames burn.','64 numbers: one flame takes all the air.','64 numbers, divided by 8: they all burn again.'];
  st.innerHTML=`<div class="pap d13-p d13-cd"><svg viewBox="0 0 92 46" aria-hidden="true"><rect x="3" y="42" width="86" height="2" rx="1" fill="#8c6f3a"/>${range(10).map(i=>`<g transform="translate(${8+i*8.450} 32)"><rect x="-2.300" width="4.600" height="10" rx=".8" fill="#dbe6f8"/><path d="M0 0v-1.800" stroke="#0b2239" stroke-width=".7"/><path class="d13-sm" d="M0-3q-2-2 0-4t0-4" fill="none" stroke="#8d97a3" stroke-width=".8"/><g class="d13-fl"><path d="M0 0C-4-1-3.500-8 0-24C3.500-8 4-1 0 0z" fill="#ffb81f"/><path d="M0 0C-2-1-1.800-5 0-12C1.800-5 2-1 0 0z" fill="#e8431f"/></g></g>`).join('')}<text class="d13-tp" style="font-size:5px"></text></svg></div><div class="pap d13-n"></div>`;
  const f=$$('.d13-fl',st),s=$$('.d13-sm',st),t=$('.d13-tp',st),n=$('.d13-n',st);
  return states(ctl,['Size 4','Size 64','64, divided'],i=>{const v=V[i],k=v.indexOf(Math.max(...v));f.forEach((e,j)=>{const h=Math.sqrt(v[j]);e.style.transform=`translateY(-1px) scale(${(.35+h*.65).toFixed(2)},${h.toFixed(2)})`;e.style.opacity=v[j]>.02?1:v[j]>=.01?.75:0;s[j].style.opacity=v[j]>=.01?0:1});t.setAttribute('x',8+k*8.450+(k<9?10:-10));t.setAttribute('y',32-24*Math.sqrt(v[k])+5);t.textContent=v[k].toFixed(2);n.textContent=T[i]},2500)};

/* a sheet cut like a staircase hides the later words */
pics.stairs=(st,ctl)=>{
  const{w,s,p}=M13.stairs,T=['Each row asks. Without a mask, words see the future.','The sheet puts −∞ on every later word.','−∞ becomes 0. The rest shares the 1 again.'];
  st.innerHTML=`<div class="pap d13-p"><div class="d13-gr"><span></span>${w.map(x=>`<span>${x}</span>`).join('')}${w.map((x,i)=>`<span class="d13-w">${x}</span>${w.map((_,j)=>`<span class="d13-c" data-i="${i}" data-j="${j}"></span>`).join('')}`).join('')}</div><div class="d13-st"><svg viewBox="0 0 92 45" style="left:0;top:0;width:100%;height:100%" aria-hidden="true"></svg></div></div><div class="pap d13-n"></div>`;
  const c=$$('.d13-c',st),v=$('.d13-st svg',st),n=$('.d13-n',st),cw=(86-14-3.2)/4,x=j=>17.8+j*(cw+.8),y=i=>10.4+i*8.4;
  v.innerHTML=`<path d="M${x(1)-.4} ${y(0)-.4}H92V${y(3)-.4}H${x(3)-.4}V${y(2)-.4}H${x(2)-.4}V${y(1)-.4}H${x(1)-.4}z" fill="#1b3663"/>`+range(4).flatMap(i=>range(4).filter(j=>j>i).map(j=>`<text x="${x(j)+cw/2}" y="${y(i)+5.4}" style="font-size:5px">−∞</text>`)).join('');
  return states(ctl,['Scores','Mask','Shares'],i=>{v.style.transform=i===1?'none':'translateX(82%)';v.style.opacity=i===1?1:0;c.forEach(e=>{const a=+e.dataset.i,b=+e.dataset.j;e.textContent=i<2?(i===1&&b>a?'':mn(s[a][b].toFixed(1))):p[a][b].toFixed(2).replace(/^0\.00$/,b>a?'0':'0.00');e.style.background=i<2?'#efe8d8':b>a?'#e4dfd2':`rgba(255,184,31,${.15+p[a][b]*.85})`;e.style.color=i===2&&b>a?'#5b6577':''});n.textContent=T[i]},2600)};

/* one head of BERT: each word has a score for the asking word, and slides towards the magnet by its share */
pics.magnet=(st,ctl)=>{
  const{w,ask,s,p,T}=M13.magnet,Y=i=>5.800+i*4.800;
  st.innerHTML=`<div class="pap d13-p"><span class="d13-hs" style="left:0;width:13cqw;text-align:right">score</span><span class="d13-hs" style="right:3cqw">asks</span>${w.map((t,i)=>`<b class="d13-sc" style="top:${Y(i)}cqw"></b><u class="d13-ln" style="top:${Y(i)+2.2}cqw"></u><span class="d13-wd" style="top:${Y(i)}cqw">${t}</span>`).join('')}<div class="d13-mg"><svg viewBox="0 0 24 30" aria-hidden="true"><path d="M2 3H12a12 12 0 010 24H2v-7H12a5 5 0 000-10H2z" fill="#2a5296"/><path d="M2 3h5v7H2zM2 20h5v7H2z" fill="#c3cad4"/></svg></div><b class="d13-as"></b></div><div class="pap d13-n"></div>`;
  const W=$$('.d13-wd',st),S=$$('.d13-sc',st),q=$('.d13-as',st),g=$('.d13-mg',st),n=$('.d13-n',st);
  return states(ctl,ask,k=>{const b=p[k].indexOf(Math.max(...p[k]));q.textContent=ask[k];g.style.top=Math.max(7,Math.min(22,Y(b)-7))+'cqw';q.style.top=Math.max(7,Math.min(22,Y(b)-7))+17+'cqw';W.forEach((e,j)=>{e.style.left=15+p[k][j]*36+'cqw';e.innerHTML=w[j]+(p[k][j]>=.03?` <em>${Math.round(p[k][j]*100)}%</em>`:'');e.classList.toggle('d13-top',j===b);S[j].textContent=mn(s[k][j])});n.textContent=T[k]},2700)};

/* the output of our own function and of torch's, 4 words with 8 numbers each */
pics.tracing=(st,ctl)=>{
  const V=[[.16,2.57,-.49,1.43,.3,-.62,-.42,-.06],[.85,1.74,.12,1.02,1.28,.14,-.51,-1.23],[.63,1.35,.03,.79,.42,.31,-.87,-.91],[.21,1.19,-.49,.9,.47,.09,-.57,-.33]],T=['4 words in, 4 rows out. A colour is a number.','torch has its own function for the same job.','They match. Largest difference: 0.0000002.'],cells=V.flat().map(v=>`<i style="background:${tint(v)}"></i>`).join('');
  st.innerHTML=`<div class="pap d13-p"><div class="d13-tr" style="--c:#2a5296;top:7cqw"><b>your lines</b>${cells}</div><div class="d13-tr" style="--c:#e8431f;top:7cqw"><b style="text-align:right">torch</b>${cells}</div></div><div class="pap d13-n"></div>`;const s=$$('.d13-tr',st),n=$('.d13-n',st);
  return states(ctl,['Yours','torch','Lay on top'],i=>{s[0].style.left=(i===2?25.5:3)+'cqw';s[1].style.left=(i===2?25.5:i?48:100)+'cqw';s[1].style.visibility=i?'visible':'hidden';n.textContent=T[i]},2300)};

pics.top=el=>lineChart(el,{title:'Without the division one key wins it all',name:'Size',labels:['4','16','64','256','1024'],series:[{name:'No division',data:[.49,.73,.86,.93,.97]},{name:'Divided by the root',data:[.30,.32,.32,.32,.32]}],source:'Mean share of the largest of 10 keys, random numbers.'});

DAY(13,{pics,src:['Measured on 25 Dec 2026 with torch 2.16.0 and transformers 5.27.1: BERT base uncased (layer 5, head 4, counted from 1) and GPT-2 small (layer 3, head 3, counted from 1) from Hugging Face','Softmax with and without the division: 20,000 draws of one query and 10 keys with random normal numbers (5,000 draws at size 1024), numpy','Query, key, value, the formula, the root and the mask: Vaswani and others 2017, Attention Is All You Need, https://arxiv.org/abs/1706.03762','The head that links pronouns: Clark and others 2019, What Does BERT Look At?, head 5-4, https://arxiv.org/abs/1906.04341','One shared vector for query and key: Kitaev and others 2020, Reformer, https://arxiv.org/abs/2001.04451','torch function: https://docs.pytorch.org/docs/stable/generated/torch.nn.functional.scaled_dot_product_attention.html'],cards:[
 {kind:'cover',pic:'stalls',t:'Ask, match, receive',p:'The note is the query, the sign the key, the goods the value.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'knife',t:'Each word has three tools',p:'With one it asks, by one it is found, with one it gives.',deep:`
  <h3>In plain words</h3><p>You walk through a market with a note: “something hot to drink”. That is the query. Over each stall hangs a sign: “Tea”, “Books”, “Shoes”. Those are the keys. You compare your note with every sign. At the best stall you do not take the sign home. You take the tea. That is the value.</p>
  <h3>Every word plays all three parts</h3><table><thead><tr><th>Name</th><th>Its job</th><th>For “she”, in our words</th></tr></thead><tbody><tr><th>Query</th><td>asks the others</td><td>Who am I in this sentence?</td></tr><tr><th>Key</th><td>lets others find it</td><td>I am a person, already known.</td></tr><tr><th>Value</th><td>is handed over</td><td>What others may take from “she”.</td></tr></tbody></table>
  <p>The sentences are only our translation. For the model, each of the three is a plain list of numbers, 64 of them in BERT and in GPT-2 small. Nobody wrote them; the training found them.</p>
  <h3>What is new since yesterday?</h3><p>Yesterday a word looked at others and mixed them by share. That stays. New is that a word uses one vector to ask, another to be found, and a third to give.</p>
  <h3>You know this from work</h3><p>A search index does the same: the user's query is compared with the key of each page, but the page that comes back is the value. The difference: a search gives you the best few. Attention gives you a mixture of all, weighted by the match.</p>
  <p class="take">Query and key decide how much. Value decides what.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'rod',t:'Looking is not mutual',p:'One vector gives the same score both ways. Two give each its own.',deep:`
  <h3>In plain words</h3><p>A fan knows the singer. The singer does not know the fan. “How well do A and B match?” is one question. “Does A need B?” and “does B need A?” are two.</p>
  <h3>Why one vector is not enough</h3><p>Compare two words by multiplying their vectors (the dot product from day 6). The order does not matter: 2 × 3 is 3 × 2. So “likes” would need “me” exactly as much as “me” needs “likes”.</p>
  <pre><code>import numpy as np
likes = np.array([1, 2])
me = np.array([3, 1])

likes @ me, me @ likes  <i># 5, 5</i></code></pre>
  <p>With two vectors for each word, the question of one meets the key of the other. Now there are two different pairs, and two different scores.</p>
  <h3>The numbers in the picture</h3><p>They come from one real head of BERT and the sentence “my sister called and she was happy”. When “she” asks, “sister” gets a score of 59, and in the end 81% of the look. When “sister” asks, “she” gets 12, and less than 1%. For the rod we compared the two query vectors with each other: 71, in both directions.</p>
  <h3>A second problem</h3><p>With one vector, a word usually fits itself best. It would mostly listen to itself.</p>
  <h3>Is it a law?</h3><p>No. The Reformer paper (2020) used one shared vector for query and key, and did not let words look at themselves. In its tests that was not worse. But nearly all models today keep them apart.</p>
  <p class="take">Two vectors let “I need you” and “you need me” be different numbers.</p>`},

 {lv:'Starter',tone:'ask',lab:'compass',t:'Turn the question',p:'Point the query at a key. The answer moves to its value.',deep:`
  <h3>What you see</h3><p>The sentence is “Mia drinks tea at home”. On the left, each word has a key: a direction on the dial. The red needle is the query. On the right, each word has a value: a place on the map. The red dot is the answer.</p>
  <h3>What happens when you turn</h3><ul><li>The nearer the needle points to a key, the larger the share of that word.</li><li>The answer is the middle of the four places, pulled towards the words with a large share.</li><li>Key and value are independent. A word can be found on the right side and still hand over a place on the left.</li></ul>
  <h3>What the length does</h3><p>A long needle is a loud question: the best key takes nearly all. A short one is a vague question. With no length at all, each word gets 25%, and the answer is a plain average.</p>
  <h3>How real is this?</h3><p>The numbers here are an example, made by hand with 2 numbers for each vector, so that they fit on a page. A real head has 64 numbers or more, and nobody can say what one direction means just by looking. The sum is the same.</p>
  <p class="take">Attention is a soft lookup: not one drawer opens, but all of them, some wider than others.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'shadows',t:'One vector, three shadows',p:'Three learned tables turn the same word vector into three short ones.',deep:`
  <h3>In plain words</h3><p>Hold one toy in front of a lamp. From one side the shadow is a circle, from another a square, from a third a triangle. The toy did not change. Each lamp shows another side of it.</p>
  <h3>The three tables</h3><p>The word vector is x, with 768 numbers. There are three tables of weights, called W<sub>Q</sub>, W<sub>K</sub> and W<sub>V</sub>. Each has 768 rows and 64 columns. Multiply x with a table and 64 numbers come out.</p>
  <pre><code>q = x @ Wq  <i># 768 numbers in, 64 out</i>
k = x @ Wk
v = x @ Wv</code></pre>
  <h3>The first numbers for “she”</h3><table class="r-num"><thead><tr><th>Vector</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody><tr><th>Query</th><td>−0.34</td><td>−0.23</td><td>1.93</td><td>−0.44</td></tr><tr><th>Key</th><td>−0.74</td><td>0.32</td><td>−0.42</td><td>0.18</td></tr><tr><th>Value</th><td>−1.55</td><td>0.38</td><td>0.33</td><td>0.39</td></tr></tbody></table>
  <p>Measured in the same head of BERT (layer 5, head 4), for “she” in “my sister called and she was happy”. Same word, same place, three different lists.</p>
  <h3>What is learned, and what is not</h3><ul><li><b>Learned:</b> the three tables. They are the same for every word and every text.</li><li><b>Not learned:</b> q, k and v themselves. They are calculated again for each text, because x changes with the context.</li></ul>
  <h3>The size of it</h3><p>One table has 768 × 64 = 49,152 weights, so one head has 147,456. GPT-2 small has 144 such heads. That is 21.2 million weights, about 17% of its 124 million. Why it needs many heads is the topic of tomorrow.</p>
  <p class="take">The tables are the knowledge. Queries, keys and values are made fresh for every sentence.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'blocks',t:'Four steps to an answer',p:'Score, divide, share, mix. That is the whole formula.',deep:`
  <h3>The formula</h3><p><b>answer = softmax( Q · K<sup>T</sup> / √d ) · V</b></p><p>It looks hard, but it is four small steps. Our example is “tea is hot”, and “hot” asks. Its query is [2 0 1 0]. The numbers are made up so that you can do the sum in your head.</p>
  <table class="r-num"><thead><tr><th>Step</th><th>tea</th><th>is</th><th>hot</th></tr></thead><tbody><tr><th>Key</th><td>2 1 0 0</td><td>0 2 0 1</td><td>0 1 2 0</td></tr><tr><th>1. Score</th><td>4</td><td>0</td><td>2</td></tr><tr><th>2. Divide by 2</th><td>2</td><td>0</td><td>1</td></tr><tr><th>3. Softmax</th><td>0.67</td><td>0.09</td><td>0.24</td></tr><tr><th>Value</th><td>10 0</td><td>0 10</td><td>5 5</td></tr></tbody></table>
  <h3>Each step in words</h3><ol><li><b>Score.</b> Multiply query and key number by number and add up. For “tea”: 2×2 + 0×1 + 1×0 + 0×0 = 4.</li><li><b>Divide</b> by the square root of the size. A key has 4 numbers, and √4 = 2. The next card shows why.</li><li><b>Share.</b> The softmax from day 8 makes positive shares that add up to 1.</li><li><b>Mix.</b> 0.67 × [10 0] + 0.09 × [0 10] + 0.24 × [5 5] = [7.9 2.1].</li></ol>
  <h3>Check it</h3><pre><code>import numpy as np
q = np.array([2, 0, 1, 0])
K = np.array([[2, 1, 0, 0],
              [0, 2, 0, 1],
              [0, 1, 2, 0]])
V = np.array([[10, 0], [0, 10],
              [5, 5]])

s = K @ q / np.sqrt(4)   <i># 2 0 1</i>
w = np.exp(s) / np.exp(s).sum()
w.round(2)         <i># .67 .09 .24</i>
(w @ V).round(1)   <i># 7.9 2.1</i></code></pre>
  <h3>Why capital letters?</h3><p>Q, K and V are tables with one row for each word. So one multiplication gives the scores of all words at the same time. That is why it runs so well on a GPU.</p>
  <p class="take">Score with keys, share with softmax, mix the values.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'candles',t:'Divide, or one takes all',p:'Long vectors make large scores. The root brings them back.',deep:`
  <h3>In plain words</h3><p>Ten candles share the air in one room. If one pulls too hard, the others go out. Then the word hears only one voice, and the training can hardly change that.</p>
  <h3>Why do the scores grow?</h3><p>A score is a sum with one part for each number in the vector: 64 numbers, 64 parts. If the parts are random, the sum swings by about √64 = 8. We measured it: 8.0 at size 64 and 32.0 at size 1024. Dividing by the root brings the swing back to 1, for every size.</p>
  <h3>What the softmax makes of it</h3><div data-live="top"></div>
  <p>The picture shows a separate random test of the same kind, picked because it is typical. A flame is as high as the root of its share, so that small shares stay visible.</p>
  <h3>Why it hurts</h3><p>The model learns from small changes (day 7). When one share is 0.99 and the rest is zero, a small change of a score changes almost nothing. In our test at size 1024, the shares reacted about 17 times less without the division. So the head would nearly stop learning.</p>
  <h3>And in a trained model?</h3><p>We gave one text of about 70 tokens to two real models and looked at all 144 heads of each. The table shows the largest share in a row, on average.</p><table class="r-num"><thead><tr><th>Model</th><th>Divided</th><th>Not divided</th></tr></thead><tbody><tr><th>BERT</th><td>0.44</td><td>0.90</td></tr><tr><th>GPT-2 small</th><td>0.58</td><td>0.95</td></tr></tbody></table><p>They were trained with the division, so this only shows what the softmax would do with their scores.</p>
  <h3>Where you meet it</h3><p>It is the same idea as temperature (day 20): dividing the scores makes the softmax softer. Here the number is fixed by the size of the key.</p>
  <p class="take">Without the root, attention picks one word. With it, attention can weigh them.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'stairs',t:'A mask hides the future',p:'Minus infinity becomes a share of exactly zero.',deep:`
  <h3>In plain words</h3><p>In a test you put a sheet over the answers. GPT learns to guess the next word, so it must not see that word. Each row may look only at itself and to the left.</p>
  <h3>How it is done</h3><p>Before the softmax, every score of a later word is set to −∞. The softmax calculates e<sup>−∞</sup> = 0, so that word gets a share of exactly 0. The others share the 1 among themselves.</p>
  <h3>Why not simply set the share to 0?</h3><p>If you do that after the softmax, the row no longer adds up to 1. In our example, “runs” would give 78% of its look to “home”, the very word it has to guess. Take that away, and only 22% is left. You would have to share it out again. With −∞ the softmax does it by itself.</p>
  <h3>The numbers in the picture</h3><p>They come from one real head of GPT-2 small (layer 3, head 3), for “The dog runs home”. The scores are shown before the division by 8. The first word can only look at itself, so its share is always 1. GPT-2 never learned with open eyes, so the hidden scores mean little.</p>
  <h3>Which models use it?</h3><table><thead><tr><th>Model</th><th>Sees</th></tr></thead><tbody><tr><th>GPT and other decoders</th><td>only the left side</td></tr><tr><th>BERT and other encoders</th><td>the whole text</td></tr></tbody></table>
  <p>BERT also has a mask, but for another reason: it hides the empty places at the end of short texts in a batch. If you forget it, the padding changes your vectors.</p>
  <h3>A gift for later</h3><p>Because nothing looks ahead, the keys and values of earlier words never change when a new word comes, so they can be stored: that is the KV cache of day 21. (We added three words to a text for GPT-2: change 0. In BERT they do change.)</p>
  <p class="take">The mask does not delete words. It makes their share zero.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'magnet',t:'A real head finds “sister”',p:'In BERT, “she” asks, and “sister” gets 81% of the look.',deep:`
  <h3>What you see</h3><p>One of the 144 heads of BERT reads “my sister called and she was happy”. At the left stands the score of each word for the word that asks. The word slides towards the magnet by its share.</p>
  <h3>When “she” asks</h3><table class="r-num"><thead><tr><th>Word</th><th>Score</th><th>Share</th></tr></thead><tbody><tr><th>sister</th><td>59</td><td>81%</td></tr><tr><th>[SEP], the end mark</th><td>45</td><td>13%</td></tr><tr><th>she</th><td>35</td><td>4%</td></tr><tr><th>[CLS], the start mark</th><td>27</td><td>1%</td></tr><tr><th>all others</th><td>15 or less</td><td>under 1%</td></tr></tbody></table>
  <p>The score of “sister” is only a third higher than that of the end mark. After the softmax it has six times the share. (The start mark is not in the picture.)</p>
  <h3>When “called” asks</h3><p>This head has nothing to say about verbs. A softmax must always give away the full 100%, so the word needs a place to look at “nothing”. BERT uses the end mark for that: 85%.</p>
  <h3>Is this head always right?</h3><p>No. In “the dog barked because it was hungry”, “it” gives “dog” only 9%. Clark and others tested this head in 2019: it picked the right earlier word in 65% of the cases. A program with hand-written rules reached 69%. Nobody had told BERT what a pronoun is.</p>
  <h3>Look for yourself</h3><pre><code>from transformers import (
  AutoTokenizer, AutoModel)

n = "google-bert/bert-base-uncased"
t = AutoTokenizer.from_pretrained(n)
m = AutoModel.from_pretrained(n,
  attn_implementation="eager")
s = ("my sister called "
     "and she was happy")
e = t(s, return_tensors="pt")
o = m(**e, output_attentions=True)
w = o.attentions[4][0, 3]
w[5, 2]  <i># she to sister: 0.81</i></code></pre>
  <p>Python counts from 0, so [4] is layer 5 and [0, 3] is the first text, head 4. Without “eager”, the library uses a faster way that does not keep the shares.</p>
  <p class="take">A large share says where a head looks. It does not prove why the model answers as it does.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'tracing',t:'Write it yourself',p:'A few lines of your own give the same numbers as torch.',deep:`
  <h3>All of it in 15 lines</h3><pre><code>import torch
from torch.nn import functional as F

def attend(q, k, v):
  s = q @ k.T / k.shape[1] ** 0.5
  n = len(s)
  late = torch.ones(n, n).triu(1) &gt; 0
  s = s.masked_fill(late, -torch.inf)
  return s.softmax(-1) @ v

x = torch.randn(5, 768)  <i># 5 words</i>
W = torch.randn(3, 768, 64)
q, k, v = x @ W  <i># three tables</i>
ref = F.scaled_dot_product_attention(
  q, k, v, is_causal=True)
torch.allclose(attend(q, k, v), ref)
<i># True</i></code></pre>
  <h3>Line by line</h3><ul><li><code>q @ k.T</code> gives a square of scores: 5 rows that ask, 5 columns that are asked.</li><li><code>triu(1)</code> is the staircase: everything to the right of the diagonal.</li><li><code>softmax(-1)</code> works along each row, so each row adds up to 1. A classic mistake is the wrong direction; then the columns add up to 1, and nothing warns you.</li></ul>
  <h3>Use torch's version at work</h3><p>It does the same sum, but on a GPU it can pick a faster way that never stores the whole square (day 28). With 5 words the square has 25 numbers. With 8,000 words it has 64 million, for each head.</p>
  <h3>A trap with masks</h3><p>In <code>scaled_dot_product_attention</code>, a mask of true and false means: True = may look. In <code>nn.MultiheadAttention</code> it is the other way round: True = hidden. Test with a small example before you train.</p>
  <h3>What is still missing</h3><ul><li>Many heads side by side: tomorrow.</li><li>The order of the words. Mix up the words and, without a mask, each word gets the same answer as before: day 15.</li></ul>
  <p class="take">If you can write these lines from memory, you understand the heart of every LLM.</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['Why does a word have a query and also a key?',[['To ask and to be found are two jobs',1,'Yes. So “A needs B” and “B needs A” can be different.'],['To keep a spare copy',0,'They are not copies. Two different tables make them.'],['The softmax needs two lists',0,'The softmax gets one list: the scores.']]],
  ['What does the asking word receive in the end?',[['The key that fits best',0,'The key is only the sign on the stall. It stays there.'],['A mixture of the values',1,'Yes. Each value counts as much as its share.'],['The value of the best word only',0,'All words give something, most of them very little.']]],
  ['You forget to divide by the root. What happens?',[['Shares no longer add up to 1',0,'The softmax always takes care of that.'],['Words can see the future',0,'Only the mask prevents that. The root has nothing to do with it.'],['One word takes nearly all',1,'Yes. Large scores make the softmax pick one winner.']]]]},

 {kind:'end',t:'Three small vectors, one idea',p:'The query asks, the key answers, the value travels.'}
]});
}
