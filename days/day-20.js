// Day 20. Measured on 30 Dec 2026 with Qwen3-1.7B-Base, Qwen3-0.6B and GPT-2 small (torch 2.16.0, transformers 5.27.1): the chances of the next word at different temperatures, how many words top-k and top-p let in, the rare words together, both orders of the steps, repeated and nonsense text, sums and cat names.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d20-cv{position:absolute;left:50%;bottom:140px;translate:-50% 0;width:min(94vw,480px,41vh);aspect-ratio:100/84}.d20-cv svg{width:100%;height:100%;overflow:visible;display:block}.d20-cv text{font:700 5.2px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}
.d20-go{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d20-p{left:4cqw;right:4cqw;top:4cqw;height:45cqw;overflow:hidden}.d20-p svg{width:100%;height:100%;display:block}.d20-p text{font:600 4.4px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d20-p text.b{font-weight:700}.d20-p text.s{text-anchor:start}
.d20-n{left:4cqw;right:4cqw;top:51cqw;height:11.5cqw;padding:1cqw 3cqw;text-align:center;font-weight:600;display:grid;place-items:center;line-height:1.28;text-wrap:balance}
.d20-mv{transition:transform .9s var(--out),opacity .5s}
.d20-lab{display:grid;gap:9px}.d20-bt{display:flex;gap:7px}.d20-bt button{flex:1;min-height:44px;padding:0 4px;border-radius:10px;border:2px solid var(--line);background:#fff;font-weight:700;font-size:15px}.d20-bt button[aria-pressed=true]{border-color:#0b2239;background:#efe8d8}
.d20-sn{font:700 18px/1.3 Figtree,sans-serif}.d20-ba{display:grid;gap:4px;font-weight:600;font-size:15px}.d20-ba p{display:grid;grid-template-columns:5.4em 1fr 3em;gap:8px;align-items:center;transition:opacity .3s}.d20-ba i{display:block;height:15px;border-radius:0 4px 4px 0;background:#2a5296;transition:width .3s}.d20-ba p:last-child i{background:#8d97a3}.d20-ba b{text-align:right;font-variant-numeric:tabular-nums}
.d20-sl{display:grid;grid-template-columns:6.6em 1fr;gap:10px;align-items:center;font-weight:700;font-size:16px;font-variant-numeric:tabular-nums}.d20-sl input{width:100%;min-height:36px;accent-color:#e8431f}
.d20-dr{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:center;min-height:46px;font-weight:600;font-size:15px;line-height:1.3}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
</style>`);
const pics={},A='#e8431f',R='#b8300f',W='#ffd257',N='#1b3663',B='#2a5296',K='#0b2239',P='#fffdf7',G='#1f8a70';
const panel=(svg,bg)=>`<div class="pap d20-p"${bg?` style="background:${bg}"`:''}><svg viewBox="0 0 92 45" aria-hidden="true">${svg}</svg></div>`,note='<div class="pap d20-n"></div>';
/* the buttons and an animation of its own, stopped together */
const both=(run,w)=>{const f=(...a)=>run(...a);f.stop=()=>{w.stop();run.stop()};return f};

/* cover: a wheel with the real chances of Qwen3-1.7B-Base after "I drink my coffee with" */
pics.wheel=p=>{
  const V=[['milk',20.3,W],['a',16.9,'#8fc1ea'],['cream',12.4,P],['sugar',7.2,'#f2a08c'],['all others',43.2,'#9ed8b4']],r=30,pt=(a,q)=>`${(Math.sin(a*Math.PI/50)*q).toFixed(2)} ${(-Math.cos(a*Math.PI/50)*q).toFixed(2)}`;let c=0;const M=V.map(v=>{const a=c;c+=v[1];return[a,a+v[1]]});
  p.innerHTML=land('noon',{w:900,h:1100,seed:20,hy:.6,sun:[690,470,46],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.3,hy,s,o),near:(c,w,h)=>`<path fill="${c.m}" d="M0 ${h}V${h*.64}Q${w*.3} ${h*.62} ${w*.6} ${h*.645}T${w} ${h*.63}V${h}Z"/>`})
   +`<div class="d20-cv"><svg viewBox="0 0 100 84" aria-hidden="true"><path d="M50 36L34 76M50 36L66 76" stroke="#8c6f3a" stroke-width="4" stroke-linecap="round"/><g transform="translate(50 32)"><g class="wh"><circle r="32" fill="${N}"/>${V.map((v,i)=>{const[a,b]=M[i];return`<path d="M0 0L${pt(a,r)}A${r} ${r} 0 0 1 ${pt(b,r)}Z" fill="${v[2]}" stroke="${K}" stroke-width=".6"/>`}).join('')}${range(20).map(i=>`<circle cx="0" cy="-31" r=".7" fill="${W}" transform="rotate(${i*18})"/>`).join('')}</g>${V.map(v=>`<text class="lb" style="font-size:${v[1]<10?4.6:5.2}px">${v[0]}</text>`).join('')}<circle r="3.500" fill="${A}" stroke="${K}" stroke-width=".6"/><path d="M-4-37H4L0-27z" fill="${A}" stroke="${K}" stroke-width=".7" stroke-linejoin="round"/></g><rect x="6" y="69" width="88" height="12" rx="2" fill="${P}" stroke="${K}" stroke-width=".6"/><text class="o" x="50" y="77"></text></svg></div><button class="pill d20-go">Spin again</button>`;
  const w=$('.wh',p),o=$('.o',p),lb=$$('.lb',p),say=t=>o.innerHTML=`I drink my coffee with <tspan fill="${R}">${t}</tspan>`;let at=0,turn=0;const put=a=>{at=a;w.setAttribute('transform',`rotate(${a.toFixed(2)})`);lb.forEach((e,i)=>{const m=((M[i][0]+M[i][1])/2*3.6+a)*Math.PI/180,q=[18.5,18.5,16,24,18][i];e.setAttribute('x',(Math.sin(m)*q).toFixed(2));e.setAttribute('y',(1.8-Math.cos(m)*q).toFixed(2))})};
  put(-36.5);say('milk');
  const run=runner(async s=>{const x=turn++?Math.random()*100:62,i=M.findIndex(([a,b])=>x>=a&&x<b),k=i<0?4:i,a=at%360,to=-(x*3.6)+(RM.matches?0:1080),q=t=>1-(1-t)**3;say('…');const from=a>0?a-360:a;await tween(s,3000,t=>put(from+(to-from)*q(t)));say(k===4?'another word':V[k][0])});
  $('.d20-go',p).onclick=()=>run();return run};

/* Qwen3-0.6B, "Suggest one name for a cat", 100 times: heat 0: 100 x Luna. Heat 1: Luna 27, Daisy 3, Felix 2, 65 different answers */
pics.cats=(st,ctl)=>{
  const V=[['Luna','Luna','Luna'],['Luna','Daisy','Felix']],T=['It takes the top word each time: 100 of 100 cats are Luna.','Now it draws: 65 different answers in 100 tries.'],C=[['#f0a04b','#c97a2b'],['#8d97a3','#66707c'],['#5b4636','#3b2c20']];
  st.innerHTML=panel(`<rect y="37" width="92" height="8" fill="#d9b98a"/>${C.map(([a,b],i)=>`<g transform="translate(${16+i*30} 38)"><path class="d20-mv tl" d="M8-2q9 0 6-10" fill="none" stroke="${b}" stroke-width="2.600" stroke-linecap="round"/><path d="M-9 0Q-10-15 0-15T9 0z" fill="${a}"/><path d="M-9-31l1.500 9h5zM9-31l-1.500 9h-5z" fill="${b}"/><ellipse cy="-21.500" rx="9.500" ry="8" fill="${a}"/><circle cx="-3.500" cy="-22.500" r="1.500" fill="${W}"/><circle cx="3.500" cy="-22.500" r="1.500" fill="${W}"/><circle cx="-3.500" cy="-22.500" r=".7" fill="${K}"/><circle cx="3.500" cy="-22.500" r=".7" fill="${K}"/><path d="M-1.200-19.500h2.400L0-18.300z" fill="#f7c3b5"/><path d="M-5-18.500l-7-1M-5-17.500l-7 1M5-18.500l7-1M5-17.500l7 1" stroke="${K}" stroke-width=".35"/><path d="M-6.500-14.200q6.500 3 13 0" fill="none" stroke="${A}" stroke-width="1.600"/><g class="tg"><rect x="-9" y="-11.500" width="18" height="8" rx="2" fill="${P}" stroke="${K}" stroke-width=".5"/><text class="b" y="-5.800" style="font-size:5px"></text></g></g>`).join('')}`,'#dbeaf6')+note;
  const g=$$('.tg',st),t=$$('.tg text',st),n=$('.d20-n',st);g.forEach(e=>{e.style.transformBox='fill-box';e.style.transformOrigin='50% 0'});
  return states(ctl,['Take the top','Draw'],i=>{t.forEach((e,j)=>{e.textContent=V[i][j];e.style.fill=i&&j?R:K;go(g[j],[{transform:'scaleY(0)'},{transform:'scaleY(1)'}],{duration:420,delay:j*220,fill:'backwards'})});n.textContent=T[i]},3000)};

/* scores after "I drink my coffee with": milk 30.41, sugar 29.37, water 27.03. The gaps are drawn to scale */
pics.squeeze=(st,ctl)=>{
  const H=[.5,1,2],Q=['871 : 1','29.5 : 1','5.4 : 1'],T=['Half the heat doubles the gaps. Water has no chance.','The scores as the model gives them.','Double heat halves the gaps. Water gets its turn.'],g=[0,1.04,3.38],s=9.8,z=range(13),fold=a=>`M0 ${a}${z.slice(1).map(i=>`L${i/12} ${i%2?a+(a<0?3:-3):a}`).join('')}`;
  st.innerHTML=panel(`<g class="d20-mv be" style="transform-origin:0 0"><path d="${fold(-9)}L1 9${z.slice(1).reverse().map(i=>`L${(i-1)/12} ${(i-1)%2?6:9}`).join('')}Z" fill="${A}"/>${z.map(i=>`<path d="M${i/12} ${i%2?-6:-9}V${i%2?6:9}" stroke="${i%2?'#8f220a':'#ff8a6b'}" stroke-width=".6" vector-effect="non-scaling-stroke" style="stroke-width:2px"/>`).join('')}</g>${[['milk',13.500,-2],['sugar',7,0],['water',13.500,2]].map(([w,y,o],i)=>`<g class="d20-mv fl">${i===1?`<path d="M0 ${y+.5}V19" stroke="${K}" stroke-width=".6"/>`:''}<text class="b" x="${o}" y="${y-.5}" style="font-size:5px">${w}</text></g>`).join('')}${[0,1].map(i=>`<g class="d20-mv en"><rect x="${i?0:-7}" y="15" width="7" height="22" rx="1.800" fill="${N}" stroke="${K}" stroke-width=".5"/>${range(4).map(j=>`<circle cx="${i?3.500:-3.500}" cy="${18.500+j*5}" r="1.200" fill="${P}"/>`).join('')}</g>`).join('')}<text class="b v" x="46" y="43.300" style="font-size:5px"></text>`,'#fbe9cf')+note;
  const be=$('.be',st),fl=$$('.fl',st),en=$$('.en',st),v=$('.v',st),n=$('.d20-n',st);
  return states(ctl,['Heat 0.5','Heat 1','Heat 2'],i=>{const w=g[2]/H[i]*s,x=46-w/2;be.style.transform=`translate(${x}px,26px) scaleX(${w})`;fl.forEach((e,j)=>e.style.transform=`translateX(${x+g[j]/H[i]*s}px)`);en.forEach((e,j)=>e.style.transform=`translateX(${j?x+w:x}px)`);v.innerHTML=`milk against water: <tspan fill="${R}">${Q[i]}</tspan>`;n.textContent=T[i]},2800)};

/* lab: the scores of Qwen3-1.7B-Base for three texts. [text, the 30 best with their score, then steps of 0.5 downwards from the first number: how many words have this score, and some real words of that height] */
const LAB=[['My favourite animal is the',[['panda',29.27],['elephant',28.98],['dolphin',28.41],['tiger',28.38],['cat',28.19],['dog',28.07],['lion',28.0],['gir…',27.95],['whale',27.88],['ko…',27.83],['p…',27.68],['kang…',27.47],['bear',27.46],['polar',27.38],['sea',27.19],['monkey',27.14],['butterfly',27.13],['dragon',27.11],['red',26.89],['rabbit',26.81],['wolf',26.8],['blue',26.78],['eagle',26.74],['fish',26.73],['horse',26.66],['fox',26.65],['owl',26.6],['bird',26.59],['deer',26.57],['turtle',26.47]],26.25,[10,23,33,45,46,75,97,110,164,234,258,380,470,640,778,1000,1254,1601,1769,2075,2431,2790,2896,3254,3472,3834,3918,4260,4596,4895,5358,5912,6292,6896,7404,7777,7657,7969,7685,7183,6629,5847,5092,4220,5512,2307,1623,1125,730,454,267,147,74,38,15,11,1,5,1],[[25,['squirrel','seal','hippo']],[24,['grey','unicorn','dolphins']],[23,['swallow','domestic','three']],[22,['kite','astronaut','English']],[20,['pilot','cod','lake','door']],[18,['chimney','burning','broad']],[16,['lip','sesame','essence']],[13,['sadness','masks','Treaty']],[9,['obligations','climbs','Paid']],[0,['throughput','initialize','getMessage']]]],['I drink my coffee with',[['milk',30.41],['a',30.23],['cream',29.92],['sugar',29.37],['(space)',28.86],['the',28.72],['my',28.43],['two',28.2],['half',27.88],['lots',27.6],['an',27.45],['three',27.39],['ice',27.3],['whole',27.21],['one',27.09],['water',27.03],['hot',26.76],['plenty',26.73],['just',26.7],['whipped',26.65],['extra',26.57],['skim',26.52],['about',26.51],['ste…',26.47],['full',26.4],['soy',26.27],['almond',26.22],['everything',26.15],['some',26.15],['honey',26.08]],25.75,[9,18,33,41,72,80,128,148,218,307,397,559,721,940,1249,1584,1946,2356,2724,3001,3421,3584,3801,4098,4154,4383,4939,5219,5771,6289,7040,7610,8203,8519,8611,8461,7863,7159,6332,7434,4154,2865,1955,1291,869,492,291,156,64,45,18,8,5,2,1,1],[[25,['cold','cinnamon','eggs']],[24,['crushed','blue','red']],[23,['pepper','dry','soap']],[22,['rose','house','juice']],[20,['garlic','skill','floating']],[18,['often','unnatural','Bob']],[16,['laughing','monarch','pests']],[13,['redirects','Sailor','Rockets']],[9,['busiest','attacker','encode']],[0,['baseURL','renderItem','TextStyle']]]],['The Eiffel',[['Tower',32.48],['tower',28.34],['Bridge',26.66],['Towers',26.42],['Tr…',25.83],['Statue',25.41],['Building',25.19],['de',24.88],['Ferr…',24.78],['Iron',24.55],['Fountain',24.51],['House',24.38],['towers',24.36],['Fer…',24.32],['Monument',24.3],['Tour',24.3],['Train',24.27],['Tower',24.2],['Project',24.18],['L…',24.17],['ferr…',24.13],['Museum',24.08],['statue',24.03],['tower',24.02],['Pyramid',24.0],['Telescope',23.99],['Company',23.93],['T…',23.84],[',',23.82],['-',23.75]],23.75,[6,22,32,63,68,114,173,268,335,526,703,911,1090,1430,1742,2231,2493,2904,3167,3558,3980,4317,4598,5084,5236,5597,5922,6601,7140,7662,8142,8352,8554,8281,7796,7036,6032,5002,3925,3095,4383,1294,801,437,235,157,86,32,19,5,2],[[25,['structure','Ship','Platform']],[24,['structure','Ship','ladder']],[23,['monument','Free','ladder']],[22,['Cup','Trail','Pavilion']],[20,['jacket','Factory','Loop']],[18,['rocket','Lounge','frames']],[16,['Money','Philosophy','tableau']],[13,['sofa','Fancy','telemetry']],[9,['economists','stamped','worry']],[0,['queryString','goto','dataTable']]]]];
pics.heat=el=>{
  let q=1,cut=0,heat=1,out=[];
  el.innerHTML='<div class="d20-lab"><div class="d20-bt" role="group" aria-label="Text">'+['Animal','Coffee','Eiffel'].map(t=>`<button>${t}</button>`).join('')+'</div><p class="d20-sn"></p><div class="d20-ba"></div><div class="d20-sl"><label for="d20-t"></label><input id="d20-t" type="range" min="0.2" max="2" step="0.1" value="1"></div><div class="d20-bt" role="group" aria-label="Who may join the draw">'+['All words','Top-k 5','Top-p 0.9'].map(t=>`<button>${t}</button>`).join('')+'</div><div class="d20-dr"><button class="pill">Draw a word</button><span role="status"></span></div></div>';
  const[qb,cb]=$$('.d20-bt',el),Qb=$$('button',qb),Cb=$$('button',cb),sn=$('.d20-sn',el),ba=$('.d20-ba',el),lb=$('label',el),sl=$('input',el),dr=$('.d20-dr button',el),say=$('.d20-dr span',el);let L=[];
  /* the list after the heat and the cut: [word or level, share, how many words] */
  const calc=()=>{const[,top,hi,cnt]=LAB[q],w=v=>Math.exp((v-top[0][1])/heat);let a=[...top.map(([t,v])=>[t,w(v),1]),...cnt.map((c,i)=>[hi-i/2,c*w(hi-i/2),c])],z=a.reduce((s,x)=>s+x[1],0);
    if(cut===1)a=a.slice(0,5);if(cut===2){const o=[];let s=0;for(const x of a){if(s>=.9*z)break;const need=Math.min(1,Math.max(1/x[2],Math.ceil((.9*z-s)/x[1]*x[2])/x[2]));o.push([x[0],x[1]*need,Math.round(x[2]*need)]);s+=x[1]*need}a=o}
    z=a.reduce((s,x)=>s+x[1],0);return a.map(x=>[x[0],x[1]/z,x[2]])};
  const pct=v=>v&&v<.01?'< 1%':Math.round(v*100)+'%',cnt=n=>n>200?'about '+(+n.toPrecision(2)).toLocaleString('en-US'):n;
  const draw=()=>{L=calc();const top=LAB[q][1].slice(0,4).map(([t],i)=>[t,L[i]?L[i][1]:0]),n=L.reduce((s,x)=>s+x[2],0)-L.slice(0,4).length,rest=Math.max(0,1-top.reduce((s,x)=>s+x[1],0));sn.textContent=LAB[q][0]+' …';
    ba.innerHTML=[...top,['the others',rest]].map(([t,v])=>`<p style="opacity:${v?1:.35}"><span>${t}</span><i style="width:${Math.max(v?1:0,v*100)}%"></i><b>${pct(v)}</b></p>`).join('');lb.textContent='Heat '+heat.toFixed(1);Qb.forEach((e,i)=>e.setAttribute('aria-pressed',i===q));Cb.forEach((e,i)=>e.setAttribute('aria-pressed',i===cut));
    say.textContent=out.length?out.join(', '):`${cnt(n+L.slice(0,4).length)} ${n+L.slice(0,4).length===1?'word':'words'} in the draw`};
  const pull=()=>{let x=Math.random(),k=0;while(k<L.length-1&&x>L[k][1])x-=L[k++][1];const t=L[k][0];if(typeof t==='string')return t;const w=LAB[q][4].find(([v])=>t>=v)||LAB[q][4].at(-1);return w[1][Math.floor(Math.random()*w[1].length)]};
  Qb.forEach((e,i)=>e.onclick=()=>{q=i;out=[];draw()});Cb.forEach((e,i)=>e.onclick=()=>{cut=i;out=[];draw()});sl.oninput=()=>{heat=+sl.value;out=[];draw()};dr.onclick=()=>{out=[...out,pull()].slice(-5);draw()};draw();return null};

/* the area of a fish is the share: milk against the 151,616 words that have less than 0.1% each at heat 1 */
pics.shoal=(st,ctl)=>{
  const V=[[20.3,13.4],[5.4,61.2],[1.3,86.3]],T=['Each small fish is nearly nothing. Together: 13%.','A little heat, and rare words win most draws.','Now almost every draw is a rare word.'],body='M-24 0Q-12-13 6-11Q20-9 25 0Q20 9 6 11Q-12 13-24 0z',inn=(x,y)=>{const h=x<6?12*Math.sin((x+24)/30*1.57):11*Math.sqrt(Math.max(0,1-((x-6)/19)**2));return Math.abs(y)<h-.6},tail=(x,y)=>x<-21&&x>-32&&Math.abs(y)<(-20-x)*.8+.8;
  const F=[];for(let y=-12;y<=12;y+=2.65)for(let x=-31;x<=25;x+=4.3){const X=x+(Math.round((y+12)/2.65)%2)*2.1;if(inn(X,y)||tail(X,y))F.push([X,y])}
  st.innerHTML=panel(`<path d="M0 0h92v45H0z" fill="#1d6fa0"/><path d="M0 45V40q23-4 46 0t46-1v6z" fill="#e2c98f"/>${range(7).map(i=>`<circle cx="${6+i*13}" cy="${5+rnd(i,2)*6}" r="${.5+rnd(i,4)*.6}" fill="#9fd8ee"/>`).join('')}<g transform="translate(17 18)"><g class="d20-mv m"><path d="M-20 0L-32-10V10z" fill="#f2b51d"/><path d="${body}" fill="${W}"/><circle cx="16" cy="-3" r="1.600" fill="${K}"/><path d="M2-3q-6 3 0 7" fill="none" stroke="#c78a12" stroke-width="1.200"/></g></g><g transform="translate(61 18)"><g class="d20-mv l">${F.map(([x,y],i)=>`<path d="M${(x-1.7).toFixed(1)} ${y.toFixed(1)}l-1.200-.9v1.800zM${(x-1.9).toFixed(1)} ${y.toFixed(1)}q1.900-1.700 3.600 0q-1.700 1.700-3.600 0z" fill="${i%4?'#ff9c80':'#ffc2ae'}"/>`).join('')}</g></g><text class="b a" x="17" y="43.500" style="font-size:5px"></text><text class="b z" x="61" y="43.500" style="font-size:5px"></text>`)+note;
  const m=$('.m',st),l=$('.l',st),a=$('.a',st),z=$('.z',st),n=$('.d20-n',st),s=v=>Math.sqrt(v)*.107;
  return states(ctl,['Heat 1','Heat 1.5','Heat 2'],i=>{m.style.transform=`scale(${s(V[i][0])})`;l.style.transform=`scale(${s(V[i][1])})`;a.textContent=`milk ${Math.round(V[i][0])}%`;z.textContent=`151,616 rare words ${Math.round(V[i][1])}%`;n.textContent=T[i]},2900)};

/* top-k 5 for two texts. The five best hold 97.6% and 28.5% */
pics.cabin=(st,ctl)=>{
  const V=[[['Tower','tower','Bridge','Towers','Tr…'],2],[['panda','elephant','dolphin','tiger','cat'],72]],T=['“The Eiffel …”: one word is enough. Four poor ones ride along.','“My favourite animal is the …”: 72% of the chance stays behind.'],C=['#5b86c9',W,'#f2a08c','#9ed8b4','#b58be0'];
  st.innerHTML=panel(`<path d="M0 45V37q20-5 46-1t46-3v12z" fill="#8fbf7a"/><path d="M0 3L92 1" stroke="${K}" stroke-width=".7"/><g class="d20-mv cb"><path d="M46 2v4" stroke="${K}" stroke-width="1.200"/><rect x="42" y="1" width="8" height="2.400" rx="1.200" fill="${K}"/><rect x="4" y="6" width="84" height="23" rx="4" fill="${A}" stroke="${K}" stroke-width=".6"/><rect x="7" y="8.500" width="78" height="18" rx="2" fill="#eaf4fb"/>${range(5).map(i=>`<g transform="translate(${15+i*15.500} 0)"><circle cy="19.500" r="2.300" fill="#f0c49a" stroke="${K}" stroke-width=".4"/><path d="M-3.800 26.500q0-5 3.800-5t3.800 5z" fill="${C[i]}" stroke="${K}" stroke-width=".4"/><text class="b w" y="${i%2?15.800:12.800}" style="font-size:4.200px"></text></g>`).join('')}</g><g class="cr">${range(72).map(i=>`<circle class="d20-mv" cx="${(8+i%24*3.3+(i/24|0)%2*1.6).toFixed(1)}" cy="${32.5+(i/24|0)*2.6}" r="1.150" fill="${C[i%5]}" stroke="${K}" stroke-width=".25"/>`).join('')}</g><text class="b v" x="46" y="43.300" style="font-size:4.500px"></text>`,'#cfe8f5')+note;
  const w=$$('.w',st),cr=$$('.cr circle',st),v=$('.v',st),n=$('.d20-n',st),cb=$('.cb',st);
  return states(ctl,['One clear word','Many good words'],i=>{w.forEach((e,j)=>{e.textContent=V[i][0][j];e.style.fill=!i&&j?R:K});cr.forEach((e,j)=>e.style.opacity=j<V[i][1]?1:0);v.textContent=`left behind: ${V[i][1]}% of the chance`;go(cb,[{transform:'translateX(-95px)'},{transform:'none'}],{duration:900});n.textContent=T[i]},3300)};

/* top-p 0.9 at heat 1: one person = one word that may join: 1, 104, 278 */
pics.shade=(st,ctl)=>{
  const V=[1,104,278],T=['“The Eiffel …”: “Tower” alone has 95%.','“I drink my coffee with …”: many words are fine.','“My favourite animal is the …”: still wider.'],cols=[1,18,36],C=['#5b86c9',W,'#f2a08c','#9ed8b4','#b58be0'];
  st.innerHTML=panel(`<path d="M0 45V28h92v17z" fill="#f0dcae"/><path d="M0 25h92v4H0z" fill="#5fb7cf"/><circle cx="86" cy="5.500" r="3.500" fill="${W}"/><path d="M46 16V${43}" stroke="#8c6f3a" stroke-width="1.100"/><g transform="translate(46 17)"><g class="d20-mv um"><path d="M-10 0Q-9-13 0-13T10 0z" fill="${A}"/><path d="M-6 0Q-5.500-13 0-13Q-2-8-2 0zM6 0Q5.500-13 0-13Q2-8 2 0z" fill="${P}"/></g></g>${V.map((v,k)=>`<g class="d20-mv gr">${range(v).map(i=>{const c=cols[k],row=i/c|0,m=Math.min(c,v-row*c);return k?`<circle cx="${(46+(i%c-(m-1)/2)*2.25).toFixed(2)}" cy="${23+row*2.5}" r=".95" fill="${C[(i*7+row)%5]}" stroke="${K}" stroke-width=".2"/>`:`<circle cx="50.500" cy="28" r="2.300" fill="#f0c49a" stroke="${K}" stroke-width=".4"/><path d="M46.700 37q0-7 3.800-7t3.800 7z" fill="${C[0]}" stroke="${K}" stroke-width=".4"/>`}).join('')}</g>`).join('')}<text class="b s v" x="4" y="6" style="font-size:5px;fill:${R}"></text>`,'#d5edf7')+note;
  const u=$('.um',st),g=$$('.gr',st),v=$('.v',st),n=$('.d20-n',st);
  return states(ctl,['Eiffel','Coffee','Animal'],i=>{u.style.transform=`scale(${[1.05,2.25,4.15][i]},.8)`;g.forEach((e,k)=>{e.style.opacity=k===i?1:0;e.style.transform=k===i?'none':'translateY(4px)'});v.textContent=V[i]+(i?' words':' word');n.textContent=T[i]},2700)};

/* coffee at heat 1.5 with top-p 0.9: heat first 7,755 words, cut first 104. The area of the last circle is to scale */
pics.belt=(st,ctl)=>{
  const Z=[[4,13,10.4],[4,1.2,1.2]],T=['The heat spreads the dough. The cutter then keeps 7,755 words.','The cutter keeps 104 words. The heat only mixes these.'],N2=['7,755 words','104 words'];
  st.innerHTML=panel(`<rect x="0" y="9" width="92" height="27" fill="#aab4c0"/>${range(24).map(i=>`<path d="M${i*4} 9v27" stroke="#97a2af" stroke-width=".6"/>`).join('')}<path d="M0 9h92M0 36h92" stroke="${K}" stroke-width=".8"/><g class="do" fill="#f3d79c" stroke="#c79a4b" stroke-width=".6"><circle r="1"  vector-effect="non-scaling-stroke"/></g>${[['heat 1.5',A,'#fff'],['top-p 0.9',N,'#fff']].map(([t,c,f],i)=>`<g class="d20-mv ma"><rect x="-13" y="5" width="26" height="35" rx="2.500" fill="${c}" opacity=".93" stroke="${K}" stroke-width=".5"/>${i?'<circle cy="25" r="6" fill="none" stroke="#fff" stroke-width="1.300" stroke-dasharray="2.300 1.450"/>':'<path d="M0 32q-6-3-4-8 2 1 2.500 2 0-6 4-9 0 4 2.500 7 2 5-5 8z" fill="#ffd257"/>'}<text class="b" y="12.500" style="font-size:4.600px;fill:${f}">${t}</text></g>`).join('')}<text class="b v" x="76.500" y="42.700" style="font-size:4.500px;fill:${R}"></text>`,'#eef0f4')+note;
  const c=$('.do circle',st),m=$$('.ma',st),v=$('.v',st),n=$('.d20-n',st),put=(x,r)=>{c.setAttribute('r',r);c.setAttribute('cx',x);c.setAttribute('cy',22.5)};put(4,4);
  const w=runner(async(s,i)=>{const[a,b,d]=Z[i];v.textContent='';if(RM.matches){put(79.5,d);v.textContent=N2[i];return}put(-5,a);await s.w(700);await tween(s,900,t=>put(-5+24*t,a));put(19,b);await tween(s,800,t=>put(19+32*t,b));put(51,d);await tween(s,900,t=>put(51+28.5*ease(t),d));v.textContent=N2[i]});
  return both(states(ctl,['Heat, then cut','Cut, then heat'],i=>{m[0].style.transform=`translateX(${i?51:19}px)`;m[1].style.transform=`translateX(${i?19:51}px)`;n.textContent=T[i];w(i)},4600),w)};

/* GPT-2 small, eight beginnings with 100 tokens each: share of repeated runs of 4 tokens 56%, 2%, 0% at heat 0.3, 0.7 and 1.6 */
pics.drive=(st,ctl)=>{
  const T=['“… the train stopped in the middle of the night. And the train stopped …”','“… when the security guard came to the train station …”','“… feast dental grants heritage branded Hero Bowie …”'],D=['M-6 28.500H24A9 9 0 0 0 42 28.500A9 9 0 0 0 24 28.500A9 9 0 0 0 42 28.500A9 9 0 0 0 24 28.500A9 9 0 0 0 33 37.500','M-6 28.500H24A9 9 0 0 0 42 28.500H78','M-6 28.500H24A9 9 0 0 0 42 28.500Q56 28 62 17Q66 11 74 12'];
  st.innerHTML=panel(`<path d="M0 0h92v45H0z" fill="#22384f"/>${range(12).map(i=>`<circle cx="${rnd(i,1)*92}" cy="${rnd(i,2)*7}" r=".35" fill="#fff"/>`).join('')}<path d="M0 10q23-4 46 0t46-2v37H0z" fill="#2f6b52"/><g fill="none" stroke="#59636f" stroke-width="7.500"><path d="M-6 29H25"/><circle cx="33" cy="28.500" r="9"/><path d="M41 29H98"/></g><path d="M-6 29H22M44 29H98" stroke="${W}" stroke-width=".6" stroke-dasharray="3 2.200"/><circle cx="33" cy="28" r="5" fill="#3f8a68"/><path d="M33 31v-3" stroke="#8c6f3a" stroke-width="1.200"/><circle cx="33" cy="26" r="3" fill="#9ed8b4"/>${[[60,14],[68,18],[80,16],[74,9],[86,11]].map(([x,y])=>`<path d="M${x-3.500} ${y+3}q-1-4 2-4 1-3 3.500-1 3-1 3 2 2 1 0 3z" fill="#7cc46b" stroke="${K}" stroke-width=".4"/>`).join('')}<path class="tr" fill="none" stroke="${A}" stroke-width="1.200" stroke-linecap="round" opacity=".85"/><g class="ca"><rect x="-5" y="-2.700" width="10" height="5.400" rx="1.700" fill="${W}" stroke="${K}" stroke-width=".5"/><rect x="-1" y="-2" width="3.400" height="4" rx=".8" fill="${N}"/><circle cx="4.700" cy="-1.600" r=".7" fill="#fff"/><circle cx="4.700" cy="1.600" r=".7" fill="#fff"/></g><text class="b v" x="69" y="41" style="font-size:4.800px;fill:#fff"></text>`)+note;
  const p=$('.tr',st),c=$('.ca',st),v=$('.v',st),n=$('.d20-n',st),X=['said twice: 56%','said twice: 2%','word salad'],put=t=>{const l=p.getTotalLength(),a=p.getPointAtLength(l*t),b=p.getPointAtLength(Math.max(0,l*t-.6));c.setAttribute('transform',`translate(${a.x.toFixed(2)} ${a.y.toFixed(2)}) rotate(${(Math.atan2(a.y-b.y,a.x-b.x)*57.3).toFixed(1)})`);p.setAttribute('stroke-dasharray',`${l*t} ${l}`)};
  const w=runner(async(s,i)=>{p.setAttribute('d',D[i]);put(RM.matches?1:.02);if(RM.matches)return;await tween(s,i?2200:3400,t=>put(Math.max(.02,t)))});
  return both(states(ctl,['Heat 0.3','Heat 0.7','Heat 1.6'],i=>{v.textContent=X[i];n.textContent=T[i];w(i)},4300),w)};

/* Qwen3-0.6B: 40 sums with 4 tries each (one try at heat 0), and 100 cat names */
pics.gauge=(st,ctl)=>{
  const V=[[100,1,0],[96,65,1],[43,100,2]],T=['No heat: every sum is right, and every cat is Luna.','Heat 1: a few sums fail. Many names, most of them fine.','Heat 2: sums fail, and names turn into nonsense.'],tags=[1,9,14],nm=['Luna','Daisy','Felix'];
  st.innerHTML=panel(`<rect x="3" y="5" width="34" height="25" rx="1.500" fill="#1f5a48" stroke="#8c6f3a" stroke-width="1.600"/><text class="b" x="20" y="13" style="fill:#fff;font-size:4.800px">41 + 86 = 127</text>${range(10).map(i=>`<path class="ck" d="M${8+i%5*5.3} ${18.5+(i/5|0)*5.5}l1.200 1.500 2.300-3" fill="none" stroke="${W}" stroke-width=".9"/><path class="cx" d="M${8+i%5*5.3} ${17+(i/5|0)*5.5}l3 3m0-3l-3 3" stroke="#ff9c80" stroke-width=".9"/>`).join('')}<text x="20" y="36.500">sums right</text><text class="b a" x="20" y="43" style="font-size:6px;fill:${R}"></text><rect x="43" y="4" width="6" height="32" rx="3" fill="${P}" stroke="${K}" stroke-width=".6"/><circle cx="46" cy="37.500" r="4.600" fill="${A}" stroke="${K}" stroke-width=".6"/><g clip-path="url(#d20-th)"><rect class="d20-mv me" x="44.200" y="6" width="3.600" height="30" fill="${A}"/></g><clipPath id="d20-th"><rect x="44.200" y="5" width="3.600" height="32" rx="1.800"/></clipPath>${range(14).map(i=>{const x=59+i%3*11,y=6.500+(i/3|0)*4.900;return`<g class="d20-mv tg" transform="rotate(${((rnd(i,3)-.5)*14).toFixed(1)} ${x+4.5} ${y})"><rect x="${x}" y="${y-2.600}" width="10" height="4.600" rx="1" fill="${['#ffe39a','#cfe0f7','#f8c9bb','#bfe6cf'][i%4]}" stroke="${K}" stroke-width=".35"/><path d="M${x+1.500} ${y-.3}h7" stroke="${K}" stroke-width=".6" class="ln"/></g>`}).join('')}<text x="74" y="36.500">different names</text><text class="b z" x="74" y="43" style="font-size:6px;fill:${R}"></text>`,'#f1ece0')+note;
  const ck=$$('.ck',st),cx=$$('.cx',st),a=$('.a',st),z=$('.z',st),me=$('.me',st),tg=$$('.tg',st),n=$('.d20-n',st);
  return states(ctl,['Heat 0','Heat 1','Heat 2'],i=>{const ok=Math.round(V[i][0]/10);ck.forEach((e,j)=>{e.style.opacity=j<ok?1:0;cx[j].style.opacity=j<ok?0:1});a.textContent=V[i][0]+'%';z.textContent=V[i][1]+' of 100';me.style.transform=`translateY(${29-i*13.5}px)`;tg.forEach((e,j)=>{e.style.opacity=j<tags[i]?1:0;$('.ln',e).setAttribute('d',i>1?$('.ln',e).getAttribute('d').replace(/h7.*/,'l1-1 1 2 1.500-2 1 2 1-2 1 1.500'):$('.ln',e).getAttribute('d').replace(/l1-1.*/,'h7'))});n.textContent=T[i]},2900)};

pics.rare=el=>lineChart(el,{title:'More heat, more rare words',name:'Heat',unit:'%',labels:['0.5','1','1.5','2'],series:[{name:'Coffee',data:[0,13,61,86]},{name:'Animal',data:[0,18,56,80]}],source:'Share of the words that have less than 0.1% each at heat 1. Qwen3-1.7B-Base.'});
pics.jobs=el=>lineChart(el,{title:'Sums stay right for a while, then they fall',name:'Heat',unit:'%',labels:['0','0.5','1','1.5','2'],series:[{name:'Sums right',data:[100,99,96,84,43]}],source:'Qwen3-0.6B, 40 sums, 160 tries for each heat above 0, no top-k and no top-p.'});

DAY(20,{pics,src:['Measured on 30 Dec 2026 with torch 2.16.0 and transformers 5.27.1. Chances, top-k, top-p and rare words: Qwen3-1.7B-Base (https://huggingface.co/Qwen/Qwen3-1.7B-Base), three short texts, and 2,166 places in 12 paragraphs of the test part of WikiText-2 (Salesforce/wikitext on Hugging Face)','Cat names and 40 sums: Qwen3-0.6B without thinking (https://huggingface.co/Qwen/Qwen3-0.6B), 100 names and 160 tries of the sums for each heat above 0','Repeated text: GPT-2 small (https://huggingface.co/openai-community/gpt2) and Qwen3-1.7B-Base, eight beginnings, 100 tokens each','Top-p and text that repeats: Holtzman and others 2019, The Curious Case of Neural Text Degeneration, https://arxiv.org/abs/1904.09751. Top-k for stories: Fan and others 2018, https://arxiv.org/abs/1805.04833','Order of the steps and default values: the source code of transformers 5.27.1 and https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md. Advice and settings for Qwen3: its model card and generation_config.json','Claude without the knobs: https://platform.claude.com/docs/en/about-claude/models/whats-new-claude-4-7 and https://platform.claude.com/docs/en/api/migration-2026-10-21. Gemini 3: https://ai.google.dev/gemini-api/docs/gemini-3'],cards:[
 {kind:'cover',pic:'wheel',t:'The next word is drawn',p:'The model gives each word a chance. Then a wheel is spun.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'cats',t:'Same question, another answer',p:'The chances are the same each time. The draw is not.',deep:`
  <h3>In plain words</h3><p>A weather report says: 70% sun, 30% rain. The report is the same for everybody. But on ten such days, some will be wet. The model writes the report. The next word is the day.</p>
  <h3>Two steps, not one</h3><ol><li><b>The model</b> reads the text and gives every word a chance. This step has no luck in it.</li><li><b>The program around it</b> picks one word. Here is the luck.</li></ol>
  <p>Yesterday we always took the likeliest word. This is called greedy. Chat models usually draw, which is called sampling. A word with 20% then comes in one of five cases.</p>
  <h3>What we asked</h3><p>“Suggest one name for a cat”, 100 times, with a small chat model (Qwen3-0.6B).</p>
  <table class="r-num"><thead><tr><th></th><th>Luna</th><th>Different answers</th></tr></thead><tbody><tr><th>Always the top word</th><td>100</td><td>1</td></tr><tr><th>Drawn</th><td>27</td><td>65</td></tr></tbody></table>
  <h3>One early word changes the rest</h3><p>Each drawn word joins the text. So if the first word is another one, all later chances change too. Two answers can start alike and end in different places.</p>
  <h3>Try it</h3><pre><code>import torch
from transformers import (
  AutoTokenizer as T,
  AutoModelForCausalLM as M)

n = "openai-community/gpt2"
tok = T.from_pretrained(n)
model = M.from_pretrained(n)

x = tok("I drink my coffee with",
  return_tensors="pt")
for i in range(3):
  torch.manual_seed(i)
  y = model.generate(**x,
    do_sample=True, temperature=0.8,
    top_p=0.9, max_new_tokens=8,
    pad_token_id=50256)
  print(tok.decode(y[0, 5:]))
<i># a certain amount of pride ...</i>
<i># a spoon. It's not just for</i>
<i># a spoon."</i></code></pre>
  <p>The seed starts the random numbers. The same seed on the same computer gives the same draw.</p>
  <p class="take">Another answer does not mean that the model changed its mind. It means that the wheel was spun again.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'squeeze',t:'Heat shrinks the gaps',p:'All scores are divided by one number. That is the temperature.',deep:`
  <h3>In plain words</h3><p>Think of an accordion. Pull it, and milk and water are far apart. Press it, and they come close. Their order never changes. Only the distance does.</p>
  <h3>How it works</h3><p>Before softmax (day 8), each score is divided by the temperature T. Softmax looks only at the gaps between scores. One point more means 2.7 times the chance.</p>
  <table class="r-num"><thead><tr><th>T</th><th>Gap milk to water</th><th>Milk against water</th></tr></thead><tbody><tr><th>0.5</th><td>6.77</td><td>871 : 1</td></tr><tr><th>1</th><td>3.38</td><td>29.5 : 1</td></tr><tr><th>2</th><td>1.69</td><td>5.4 : 1</td></tr></tbody></table>
  <h3>Three words, three heats</h3><pre><code>import torch

<i># milk, cream, water</i>
s = torch.tensor(
  [30.41, 29.92, 27.03])

for T in (0.5, 1.0, 2.0):
  p = (s / T).softmax(-1)
  print(T, [round(v, 3)
    for v in p.tolist()])
<i># 0.5 [0.726, 0.273, 0.001]</i>
<i># 1.0 [0.607, 0.372, 0.021]</i>
<i># 2.0 [0.508, 0.398, 0.094]</i></code></pre>
  <h3>The two ends</h3><ul><li><b>T near 0:</b> the best word gets everything. Dividing by 0 is not possible, so programs treat 0 as “take the top word”.</li><li><b>T very high:</b> all words get nearly the same chance, also the silly ones.</li></ul>
  <h3>Why this name?</h3><p>The formula comes from physics. In a cold gas, almost all particles sit in the lowest state. In a hot gas they spread over many.</p>
  <h3>What it does not do</h3><p>It adds no knowledge and no ideas. At any heat the model knows the same. The heat only decides how often a lower word gets its turn.</p>
  <p class="take">T = 1 leaves the chances as they are. Below 1, the strong get stronger. Above 1, the weak get a turn.</p>`},

 {lv:'Starter',tone:'ask',lab:'heat',t:'Turn the heat yourself',p:'Move the heat, limit the words, and draw a few.',deep:`
  <h3>What you see</h3><p>These are the real scores of Qwen3-1.7B-Base for three texts. The page works out the chances on your phone. For the 30 best words it uses each score. The other 151,000 are put together in small groups, and a drawn rare word is an example from its group.</p>
  <h3>Three things to try</h3><ol><li><b>Eiffel, heat 1, then 2.</b> “Tower” falls from 95% to 7%. So even a sure word can be lost.</li><li><b>Coffee, all words, heat 2.</b> Draw ten times. You get words like “monarch” or “redirects”.</li><li><b>The same with Top-k 5.</b> The strange words are gone, whatever the heat is.</li></ol>
  <h3>Where the heat hurts first</h3><table class="r-num"><thead><tr><th>Top word at heat</th><th>0.5</th><th>1</th><th>1.5</th><th>2</th></tr></thead><tbody><tr><th>Eiffel: Tower</th><td>100%</td><td>95%</td><td>43%</td><td>7%</td></tr><tr><th>Coffee: milk</th><td>43%</td><td>20%</td><td>5%</td><td>1%</td></tr><tr><th>Animal: panda</th><td>37%</td><td>10%</td><td>3%</td><td>1%</td></tr></tbody></table>
  <p>At 1.5 the sure word has lost more than half of its share. Good text is full of such sure words: ends of names, small grammar words, brackets in code. A name or a line of code breaks there first.</p>
  <h3>Three knobs, two kinds</h3><ul><li><b>Temperature</b> changes the chances of all words.</li><li><b>Top-k and top-p</b> remove words from the list. The rest shares the 100% again.</li></ul>
  <p class="take">Temperature shapes the list. Top-k and top-p cut it.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'shoal',t:'Small chances add up',p:'One rare word is harmless. 151,616 of them are a big fish.',deep:`
  <h3>In plain words</h3><p>One lottery ticket almost never wins. But somebody wins nearly every week, because so many people play. Rare words are like this.</p>
  <h3>Measured after “I drink my coffee with”</h3><p>We took all words that have less than 0.1% each: 151,616 of them. Among them are good ones, like “organic”, and nonsense, like “monarch”.</p>
  <div data-live="rare"></div>
  <h3>Now think of a whole answer</h3><p>In real text (2,166 places in Wikipedia articles) these rare words hold 9.6% of the chance on average. So with a plain draw, about one word in ten comes from there. An answer of 100 words has about ten of them.</p>
  <pre><code>p = 0.0957   <i># rare, one step</i>
print(round(1 - (1 - p) ** 10, 2))
<i># 0.63</i></code></pre>
  <p>In only ten words, the chance of at least one is 63%.</p>
  <h3>Why the end of the list is poor</h3><p>A word that hardly ever follows was hardly ever seen in training. So the model has little to go on, and its small numbers are not exact. In 2019, Holtzman and others showed that text drawn from the full list loses its thread. Their cure is top-p, two cards from here.</p>
  <h3>Where it bites</h3><p>One strange word stays in the text. The model reads it again at each step and tries to make sense of it. So one bad draw can pull the whole answer away.</p>
  <p class="take">Do not ask how likely a bad word is. Ask how likely a bad word is in the next 500.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'cabin',t:'Top-k counts heads',p:'Always the same number of seats. That is its weakness.',deep:`
  <h3>In plain words</h3><p>A cabin has five seats and always leaves full. If only one good passenger waits, four others get in as well. If a hundred good ones wait, most stay behind.</p>
  <h3>The rule</h3><p>Sort the words by chance. Keep the k best. Set all others to zero. Let the rest share the 100% again.</p>
  <pre><code>import torch

def top_k(s, k):
  low = s.topk(k).values[-1]
  return s.masked_fill(
    s < low, float("-inf"))

s = torch.tensor([3., 2., 1., 0.])
print(top_k(s, 2).softmax(-1))
<i># tensor([0.7311, 0.2689,</i>
<i>#         0.0000, 0.0000])</i></code></pre>
  <p>The word is set to minus infinity before softmax, so its chance is exactly zero. You know this trick from the mask on day 13.</p>
  <h3>The same five seats, measured</h3><table class="r-num"><thead><tr><th>Text</th><th>The best five hold</th></tr></thead><tbody><tr><th>The Eiffel …</th><td>97.6%</td></tr><tr><th>I drink my coffee with …</th><td>61.0%</td></tr><tr><th>My favourite animal is the …</th><td>28.5%</td></tr></tbody></table>
  <h3>And with a larger k?</h3><p>With k = 50 the cut is softer, but the problem stays. In our 2,166 places, the best 50 left out more than 10% of the chance in 37% of the cases. And in 14% of the cases, one single word already held 90%.</p>
  <h3>Where you meet it</h3><p>As a cheap first filter. llama.cpp keeps 40 words by default. The makers of Qwen3 advise 20. Fan and others used it in 2018 to write stories, with k = 10.</p>
  <p class="take">Top-k = 1 is greedy. Top-k = 0 usually means: the filter is off.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'shade',t:'Top-p opens as needed',p:'It lets words in until they hold 90% of the chance.',deep:`
  <h3>In plain words</h3><p>An umbrella that opens as wide as the group is large. For one person it stays small. For a big family it opens wide. The rule is not “five people”, but “cover 90%”.</p>
  <h3>The rule</h3><ol><li>Sort the words by chance.</li><li>Add the chances from the top.</li><li>Stop as soon as the sum reaches p, for example 0.9.</li><li>Draw only from these words.</li></ol>
  <p>This small group is called the nucleus. So top-p has a second name: nucleus sampling (Holtzman and others, 2019).</p>
  <pre><code>import torch

def top_p(s, p):
  v, i = s.sort(descending=True)
  c = v.softmax(-1)
  before = c.cumsum(-1) - c
  v[before >= p] = float("-inf")
  return torch.empty_like(
    s).scatter(-1, i, v)

s = torch.tensor([.5, .3, .15, .05])
s = top_p(s.log(), 0.9)
print(s.softmax(-1))
<i># tensor([0.5263, 0.3158,</i>
<i>#         0.1579, 0.0000])</i></code></pre>
  <p>Look at <code>before</code>: a word stays if the sum before it is still under p. So the word that crosses the line stays in, and at least one word is always left. If you compare the sum with the word itself, a sure word like “Tower” would throw itself out. This is a common mistake.</p>
  <h3>How wide does it open?</h3><p>At 2,166 places in real text, with p = 0.9:</p>
  <table class="r-num"><thead><tr><th>Words let in</th><th>Share of places</th></tr></thead><tbody><tr><th>1</th><td>14%</td></tr><tr><th>2 to 10</th><td>27%</td></tr><tr><th>11 to 50</th><td>22%</td></tr><tr><th>more than 50</th><td>37%</td></tr></tbody></table>
  <p>The middle value is 17 words, the largest 4,030.</p>
  <h3>Its weak side</h3><p>When the list is flat, it opens very wide, and poor words get in. Newer rules look at the distance to the best word instead, for example min-p (day 84).</p>
  <p class="take">Top-k asks: how many? Top-p asks: how much?</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'belt',t:'The order changes the crowd',p:'Same knobs, same numbers: 7,755 words or 104.',deep:`
  <h3>What happens</h3><p>Heat 1.5 makes the list flat. If top-p comes after that, it must go far down to collect 90%. If top-p comes first, it cuts the original list, and the heat only mixes what is left.</p>
  <table class="r-num"><thead><tr><th>Words left, heat 1.5, top-p 0.9</th><th>Heat first</th><th>Cut first</th></tr></thead><tbody><tr><th>The Eiffel …</th><td>6,844</td><td>1</td></tr><tr><th>I drink my coffee with …</th><td>7,755</td><td>104</td></tr><tr><th>My favourite animal is the …</th><td>5,343</td><td>278</td></tr></tbody></table>
  <p>In the coffee case with heat first, half of the draws are words that the other order does not allow at all.</p>
  <h3>Below 1 it turns around</h3><p>With heat 0.7, heat first leaves 7 words, cut first 104. A cold list is steep, so a few words fill the 90%.</p>
  <h3>Who does what</h3><ul><li><b>transformers:</b> temperature, then top-k, then top-p.</li><li><b>llama.cpp:</b> top-k, top-p, min-p, and temperature at the very end. You can change the order with <code>--samplers</code>.</li></ul>
  <h3>See it yourself</h3><pre><code>import torch
from transformers import (
  LogitsProcessorList as L,
  TemperatureLogitsWarper as Heat,
  TopPLogitsWarper as TopP)

torch.manual_seed(0)
s = torch.randn(1, 50_000) * 3
heat, cut = Heat(1.5), TopP(0.9)

for order in ([heat, cut],
              [cut, heat]):
  out = L(order)(None, s.clone())
  print(out.isfinite().sum().item())
<i># 11661</i>
<i># 1823</i></code></pre>
  <h3>Where it bites</h3><p>You move a model from one server to another, copy all settings, and the texts feel different. Above 1 or below 1, look at the order first. At heat 1 the order makes no difference.</p>
  <p class="take">Settings are not only numbers. They are steps, and steps have an order.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'drive',t:'Too cold circles, too hot crashes',p:'Little heat repeats itself. Much heat leaves the road.',deep:`
  <h3>What we did</h3><p>Two raw models went on with eight beginnings, 100 tokens each, with no top-k and no top-p. Then we counted two things. How many runs of four tokens had come before in the same text? And how often was a word drawn that the model itself gave less than 0.1%?</p>
  <table class="r-num"><thead><tr><th>Heat</th><th>Repeated, GPT-2</th><th>Repeated, Qwen3-1.7B</th><th>Rare words, Qwen3-1.7B</th></tr></thead><tbody><tr><th>0</th><td>55%</td><td>19%</td><td>0%</td></tr><tr><th>0.3</th><td>56%</td><td>18%</td><td>0%</td></tr><tr><th>0.7</th><td>2%</td><td>1%</td><td>1%</td></tr><tr><th>1</th><td>1%</td><td>3%</td><td>9%</td></tr><tr><th>1.3</th><td>0%</td><td>0%</td><td>55%</td></tr><tr><th>1.6</th><td>0%</td><td>0%</td><td>88%</td></tr></tbody></table>
  <p>Eight texts are a small test. The direction is clear, the exact numbers are not.</p>
  <h3>Why cold text circles</h3><p>A sentence that stands in the text already is a strong hint to write it again. With each round the hint gets stronger. At low heat nothing pushes the model out of the circle. A draw at normal heat does.</p>
  <h3>Why hot text crashes</h3><p>Look at the step from 1 to 1.3: rare words jump from 9% to 55%. The first strange words make the text strange. Then the model is less sure at the next place, and more strange words come in. So the fall is not slow, it is sudden.</p>
  <h3>Is the likeliest text the best text?</h3><p>No. People do not write the likeliest word each time. Text that is always likely sounds flat, and it circles. Holtzman and others showed this in 2019: even a search for the likeliest whole sentence gives dull, repeated text.</p>
  <h3>Where it bites</h3><p>The makers of Qwen3 write about its thinking mode: do not use greedy decoding, it can lead to endless repetitions. So “temperature 0 to be safe” is not always safe.</p>
  <p class="take">If it repeats, it is often too cold. If it talks nonsense, it is often too hot.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'gauge',t:'Sums cold, names warm',p:'One right answer needs no luck. Many good ones do.',deep:`
  <h3>Measured with one small model</h3><div data-live="jobs"></div>
  <p>These were 40 sums such as 41 + 86. Then we asked 100 times for the name of a cat:</p>
  <table class="r-num"><thead><tr><th>Heat</th><th>0</th><th>0.5</th><th>1</th><th>1.5</th><th>2</th></tr></thead><tbody><tr><th>Different answers</th><td>1</td><td>10</td><td>65</td><td>98</td><td>100</td></tr></tbody></table>
  <p>At heat 2, all 100 answers are different, but most are not names any more.</p>
  <h3>Which setting for which job?</h3><table><thead><tr><th>Job</th><th>A good start</th></tr></thead><tbody><tr><th>Take data out of a text, sort, SQL</th><td>0 to 0.3</td></tr><tr><th>Chat, answers from documents</th><td>what the maker advises</td></tr><tr><th>Names, slogans, many ideas</th><td>0.8 to 1, with top-p 0.9 to 0.95</td></tr></tbody></table>
  <p>These are rules of thumb, not laws. Change one knob at a time and test it on your own examples.</p>
  <h3>The makers’ own settings</h3><p>Many open models bring a file with the name <code>generation_config.json</code>. For Qwen3-0.6B it says temperature 0.6, top-k 20, top-p 0.95. If you load the model with transformers, <code>generate</code> uses these numbers, even if you did not ask for them.</p>
  <h3>Some new models have no knob</h3><ul><li><b>Claude:</b> from Opus 4.7 on, a value other than the default gives an error. In the API version of October 2026, sending temperature, top-p or top-k gives an error at any value.</li><li><b>Gemini 3:</b> Google strongly advises to leave the temperature at 1. Lower values may lead to loops or weaker answers.</li></ul>
  <p>There you steer with words: “give me ten very different names”, or “answer with the number only”.</p>
  <h3>Two false friends</h3><ul><li><b>Temperature 0 is not the truth.</b> If the top word is wrong, you get the same wrong word each time. GPT-2 said yesterday that the capital of Australia is Sydney. At 0 it says so always.</li><li><b>Temperature 0 is not a promise.</b> On a busy server, two calls can still differ a little. Why, is the topic of day 88.</li></ul>
  <p class="take">First ask: how many good answers are there? One: cold. Many: warm.</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['You ask twice and get two different answers. What happened?',[['The model learned something in between',0,'Its weights stay the same while you chat. Nothing was learned.'],['The chances were the same, the draw was not',1,'Yes. The model gives chances. The program draws a word.'],['It forgot the first answer and guessed again',0,'It gave the same chances both times. Only the drawn word differs.']]],
  ['You set the temperature to 0. Is the answer now true?',[['Yes, it takes the surest word',0,'Sure is not the same as true. A wrong top word stays wrong.'],['No, it is only the likeliest',1,'Yes. If the likeliest is wrong, you get it wrong each time.'],['Only with top-p 0.9 as well',0,'At 0 there is only one word left. Top-p has nothing to cut.']]],
  ['One word has 95%. How many words does top-p 0.9 keep?',[['One',1,'Yes. This word alone already holds more than 90%.'],['None, because 95 is more than 90',0,'The word that crosses the line always stays in.'],['Nine of ten words',0,'The 0.9 is a sum of chances, not a number of words.']]]]},

 {kind:'end',t:'First the chances, then the draw',p:'Heat shapes the list. Top-k and top-p cut it. Luck does the rest.'}
]});
}
