// Day 1. All numbers were measured on 24 Dec 2026: GPT-2 small, BERT base uncased and T5 small from Hugging Face, and the tokenizers cl100k_base and o200k_base.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.a-gate{position:absolute;bottom:176px;width:clamp(84px,17vw,190px);translate:-50% 0}.a-gate svg{display:block;width:100%;overflow:visible}.a-gate b{position:absolute;left:50%;top:calc(100% + 6px);translate:-50% 0;color:#fff;font-size:clamp(14px,2vw,18px)}
.a-tile{position:absolute;bottom:calc(196px + clamp(84px,17vw,190px));translate:-50% 0;min-width:74px;min-height:46px;padding:8px 14px;display:grid;place-items:center;font-weight:700;font-size:20px;transition:left 1.1s cubic-bezier(.5,0,.3,1);z-index:2}
.a-strip{display:grid;grid-template-columns:repeat(4,15px);gap:3px}.a-strip i{height:13px;border-radius:3px}
.a-send{position:absolute;left:50%;bottom:92px;translate:-50% 0;z-index:3;min-height:44px}
.a-cols{left:5cqw;right:5cqw;top:6cqw;height:53cqw;display:grid;grid-template-columns:repeat(3,1fr);gap:3cqw}
.a-col{display:grid;align-content:center;justify-items:center;gap:1.4cqw;font-weight:600;text-align:center}.a-col>b{font:700 7cqw/1.1 Figtree,sans-serif}.a-col .w{color:var(--grey)}.a-col .v{font-variant-numeric:tabular-nums;font-weight:700;line-height:1.4;font-size:max(13px,4cqw)}
.a-word{left:3cqw;right:3cqw;top:12cqw;display:flex;justify-content:center}.a-word i{font:800 7.4cqw/1 Gabarito,sans-serif;width:6.5cqw;padding:3.4cqw 0 3cqw;text-align:center;background:var(--paper);border-bottom:1.3cqw solid var(--c);transition:margin .6s var(--spring),border-color .3s;margin-left:0}.a-word i.n{margin-left:var(--gap);border-radius:2cqw 0 0 0}
.a-facts{left:5cqw;right:5cqw;top:37cqw;padding:3cqw 1cqw;display:grid;grid-template-columns:repeat(3,1fr);text-align:center;gap:0}.a-facts b{display:block;font:700 5.6cqw/1.25 Figtree,sans-serif}.a-facts span{font-weight:500;color:var(--grey)}
.a-lanes{left:4cqw;right:4cqw;top:5cqw;height:55cqw;padding:2.6cqw 3.4cqw;display:grid;grid-template-rows:auto repeat(4,1fr);align-items:center}.a-lanes>p{font-weight:600;color:var(--grey)}
.a-ln{display:grid;grid-template-columns:3.6em minmax(0,1fr) 3.5em;gap:2cqw;align-items:center;font-weight:700}.a-ln u{position:relative;height:1px;background:#cfc8b7;text-decoration:none}.a-ln u i{position:absolute;top:50%;width:4.4cqw;height:4.4cqw;margin:-2.2cqw;border-radius:50%;background:var(--navy);transition:left 1s var(--spring),background .3s}.a-ln em{font-style:normal;text-align:right;font-variant-numeric:tabular-nums}.a-ln.hot{color:#b8300f}.a-ln.hot i{background:var(--pop)}.a-ln.me i{background:#ffb81f;box-shadow:0 0 0 2px var(--ink)}
.a-tab{left:4cqw;right:4cqw;top:3cqw;padding:1.6cqw 2.6cqw .8cqw;display:grid;gap:.4cqw}.a-r{display:grid;grid-template-columns:2.7em 5.2em repeat(9,1fr);gap:.8cqw;align-items:center;font-size:12px;line-height:1.15;height:4.3cqw;transition:transform .5s var(--spring),opacity .3s;font-weight:600;opacity:.5}.a-r i{height:78%;border-radius:2px}.a-r span:first-child{color:var(--grey);text-align:right;font-variant-numeric:tabular-nums}.a-r.hot{opacity:1;transform:scale(1.035);background:#ffe9a8;border-radius:5px}.a-r:nth-child(3n){margin-bottom:1cqw}
.a-out{left:4cqw;right:4cqw;top:52.6cqw;padding:1.6cqw 3cqw;font-weight:700;white-space:nowrap;overflow:hidden;font-variant-numeric:tabular-nums}
.a-map{left:4cqw;right:4cqw;top:5cqw;height:55cqw}.a-map svg{display:block;width:100%;height:100%}.a-map text{font:600 4.3px Figtree,sans-serif;fill:#0b2239;transition:opacity .4s}.a-map g{transition:transform 1.1s var(--spring)}.a-map .one{font-weight:700;font-size:5px}
.a-arcs{left:5cqw;top:4cqw;width:90cqw;height:25cqw;overflow:visible}.a-arcs path{fill:none;stroke:#fffdf7;stroke-width:.9;stroke-linecap:round}.a-arcs .ar{fill:#fffdf7;stroke:none}
.a-ws{left:5cqw;right:5cqw;top:30cqw;display:grid;grid-template-columns:repeat(4,1fr);gap:1.6cqw}.a-ws button{min-height:44px;font-weight:700;font-size:max(14px,4.6cqw);transition:opacity .3s,background .3s}.a-ws .dim{background:#46527e;color:#c9d0e6;box-shadow:none}.a-ws .me{background:#ffd257}
.a-line{left:5cqw;right:5cqw;top:47cqw;padding:2.2cqw 3cqw;text-align:center;font-weight:600}
.a-sen{left:5cqw;right:5cqw;padding:2.2cqw 3.6cqw;font-weight:600;font-size:max(13px,4.1cqw);white-space:nowrap}.a-sen b{background:#ffd257;border-radius:4px;padding:.1em .3em}.a-sen span{transition:opacity .4s}.a-sen.cut span{opacity:.3}
.a-big{left:5cqw;right:5cqw;top:29cqw;padding:2.6cqw 4cqw;display:grid;grid-template-columns:auto 1fr;gap:4cqw;align-items:center;font-weight:600;line-height:1.3;min-height:29cqw}.a-big b{font:700 13cqw/1 Figtree,sans-serif}
.a-two{left:5cqw;right:5cqw;top:20cqw;display:grid;grid-template-columns:1fr 1fr;gap:4cqw}.a-two div{height:15cqw;border-radius:14px;display:grid;place-items:center;font:700 5.4cqw Gabarito,sans-serif;background:#ffd257;color:#0b2239;transition:.4s;transition-property:opacity,background}.a-two .off{background:none;box-shadow:inset 0 0 0 2px rgba(255,255,255,.4);color:#fff;opacity:.55}
.a-in{left:5cqw;right:5cqw;top:5cqw;padding:2.2cqw 3.6cqw;font-weight:600}.a-res{left:5cqw;right:5cqw;top:39.5cqw;padding:2.4cqw 3.6cqw;font-weight:700;min-height:19cqw}.a-res b{font:700 6cqw/1.25 Figtree,sans-serif;display:block}
.c-p{display:flex;gap:7px}.c-p .pill{padding-inline:8px;font-size:14px;flex:1;background:#efe8d8;color:var(--ink)}.c-p .pill[aria-pressed=true]{background:var(--ink);color:#fff}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
.c-i{width:100%;min-height:48px;border:1px solid #b9b09c;border-radius:12px;padding:0 14px;font:600 17px Figtree,system-ui,sans-serif;background:#fff;color:var(--ink)}
.c-t{display:grid;grid-template-columns:1fr 1fr;gap:10px}.c-t button{text-align:left;padding:8px 14px;border-radius:12px;border:2px solid var(--line);line-height:1.25}.c-t button[aria-pressed=true]{border-color:var(--ink)}.c-t b{display:block;font:700 34px/1.1 Figtree,sans-serif}.c-t small{font-size:14px;color:var(--grey);font-weight:500}
.c-c{display:flex;flex-wrap:wrap;gap:5px;align-content:start;min-height:70px;max-height:108px;overflow-y:auto}.c-c span{padding:3px 8px;border-radius:7px;font-weight:600;white-space:pre;background:var(--c);line-height:1.5}.c-c small{color:var(--grey);font-size:13px;margin-left:4px}.c-s{font-size:14px;color:var(--grey);min-height:1.4em}
.m-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px 28px;margin:12px 0}.m-g table{table-layout:fixed;max-width:330px}.m-g td,.m-g th{text-align:center!important;padding:7px 2px!important;font-size:14px}.m-g .y{background:#2a5296;border:2px solid var(--paper);border-radius:7px}.m-g .n{background:#ece6d8;border:2px solid var(--paper);border-radius:7px}
</style>`);

/* first nine numbers of real rows of GPT-2's embedding table */
const ROW={463:['ud',[-.2,.18,.11,-.13,.02,.21,-.32,-.06,.02]],464:['The',[-.07,-.02,.06,-.06,-.11,-.06,-.22,-.03,0]],465:['his',[-.04,-.01,.06,-.03,.01,-.09,-.27,.01,-.03]],3289:['inally',[-.11,-.18,.2,-.04,.18,.14,-.4,-.15,.2]],3290:['dog',[.09,-.08,.03,-.04,-.09,.09,-.35,-.06,.02]],3291:['mitted',[-.01,-.11,.27,.09,-.07,.19,-.34,-.13,-.12]],4538:['draft',[-.18,-.02,.16,-.07,.03,-.12,-.32,-.23,0]],4539:['runs',[.17,-.08,.08,-.18,.07,.02,-.31,0,.13]],4540:['candidate',[-.01,-.06,.12,-.16,.01,-.1,-.42,-.13,-.02]]};
const IDS=[464,3290,4539],f2=v=>v.toFixed(2).replace('-','−'),n0=v=>v.toLocaleString('en-US');
const tint=v=>{const a=Math.min(1,.12+Math.abs(v)/.32);return v<0?`rgba(214,60,26,${a})`:`rgba(42,82,150,${a})`};
const hop=e=>{e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop')};
const pics={};

/* cover: one word goes through the three jobs */
pics.gates=p=>{
  const house=[`<path d="M12 100V52L50 24l38 28v48z" fill="#fffdf7"/><path d="M66 36l22 16v48H66z" fill="#d9d3c4"/><path d="M4 56L50 20l46 36-6 7-40-32-40 32z" fill="#1b3663"/><path d="M36 100V68h28v32z" fill="#1b3663"/><path d="M36 68l28 32M64 68L36 100" stroke="#fffdf7" stroke-width="3"/>`,
   `<path d="M18 100V34a16 12 0 0132 0v66z" fill="#fffdf7"/><path d="M38 24q12 2 12 10v66H38z" fill="#d9d3c4"/><path d="M52 100V48a15 11 0 0130 0v52z" fill="#fffdf7"/><path d="M71 39q11 2 11 9v52H71z" fill="#d9d3c4"/><path d="M18 34a16 14 0 0132 0zM52 48a15 13 0 0130 0z" fill="#1b3663"/><path d="M18 56h32M18 76h32M52 66h30M52 84h30" stroke="#1b3663" stroke-width="2.5"/>`,
   `<path d="M36 100l6-62h16l6 62z" fill="#fffdf7"/><path d="M52 38h6l6 62H52z" fill="#d9d3c4"/><path d="M39 40q11-20 22 0z" fill="#1b3663"/><path d="M44 100V82h12v18z" fill="#1b3663"/><g transform="translate(50 36)"><g class="w-spin">${range(4).map(i=>`<path transform="rotate(${i*90})" d="M-2 0V-40h13V-10L2 0z" fill="#fffdf7" stroke="#1b3663" stroke-width="2"/>`).join('')}</g><circle r="4" fill="#e8431f"/></g>`];
  const X=[19,50,81],L=['Tokenizer','Embedding','Encoder'];
  p.innerHTML=land('noon',{w:900,h:1100,seed:5,hy:.62,sun:[600,480,50],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.36,hy,s,o),near:(c,w,h)=>`<path fill="${c.m}" d="M0 ${h}V${h*.63}Q${w*.3} ${h*.6} ${w*.6} ${h*.635}T${w} ${h*.62}V${h}Z"/><path fill="${c.n}" d="M0 ${h}V${h*.735}Q${w*.35} ${h*.715} ${w*.6} ${h*.735}T${w} ${h*.73}V${h}Z"/>`})
   +X.map((x,i)=>`<div class="a-gate" style="left:${x}%"><svg viewBox="0 0 100 100" aria-hidden="true">${house[i]}</svg><b>${L[i]}</b></div>`).join('')+'<div class="pap a-tile" role="status"></div><button class="pill a-send">Send a word</button>';
  const t=$('.a-tile',p),strip=(r,k)=>`<span class="a-strip">${r.slice(0,8).map((v,i)=>`<i style="background:${tint(k?v*.5+Math.sin(i*2.1+k)*.24:v)}"></i>`).join('')}</span>`;let turn=1;
  const at=x=>t.style.left=x+'%',put=h=>{t.innerHTML=h;hop(t)};
  const run=runner(async s=>{const id=IDS[turn++%3],[w,r]=ROW[id];t.style.transition='none';at(X[0]);put(w);void t.offsetWidth;t.style.transition='';await s.w(1300);put(id);await s.w(1100);at(X[1]);await s.w(1300);put(strip(r));await s.w(1100);at(X[2]);await s.w(1300);put(strip(r,id))});
  at(X[2]);t.innerHTML=strip(ROW[3290][1],1);$('.a-send',p).onclick=()=>run();return run};

pics.road=(st,ctl)=>{
  st.innerHTML=`<div class="a-cols">${IDS.map(()=>'<div class="pap a-col"></div>').join('')}</div>`;const c=$$('.a-col',st);
  return states(ctl,['Text','Ids','Vectors'],i=>c.forEach((e,j)=>{const[w,r]=ROW[IDS[j]];e.innerHTML=i===0?`<b>${w}</b>`:i===1?`<span class="w">${w}</span><b>${IDS[j]}</b>`:`<span class="w">${w}</span><span class="v">${r.slice(0,4).map(f2).join('<br>')}</span><span class="w">to 768</span>`;hop(e)}),1900)};

pics.cut=(st,ctl)=>{
  const w='unbelievably',C=[[0],range(12),[0,2,7]],F=[['1','Endless','Lost'],['12','Tiny','Fits'],['3','100,000','Fits']],H=['Pieces','Dictionary','New word'];
  st.innerHTML=`<div class="a-word">${[...w].map(l=>`<i>${l}</i>`).join('')}</div><div class="pap a-facts">${H.map(h=>`<div><b></b><span>${h}</span></div>`).join('')}</div>`;const l=$$('.a-word i',st),b=$$('.a-facts b',st);
  return states(ctl,['Words','Letters','Subwords'],i=>{let k=-1;l.forEach((e,j)=>{const n=C[i].includes(j);if(n)k++;e.classList.toggle('n',n&&j>0);e.style.setProperty('--gap',i===1?'.9cqw':'3cqw');e.style.setProperty('--c',SERIES[k%5])});b.forEach((e,j)=>{e.textContent=F[i][j];e.style.color=F[i][j]==='Lost'?'#a32209':''})},2000)};

/* the live tokenizer. Samples are stored, so they work before the two real tokenizers are loaded */
const SAMPLE=[['English','How are you today?',[['How',1],[' are',1],[' you',1],[' today',1],['?',1]],[['How',1],[' are',1],[' you',1],[' today',1],['?',1]]],
 ['Hindi','आज आप कैसे हैं?',[['आ',2],['ज',2],[' आ',2],['प',1],[' क',1],['ै',2],['स',1],['े',1],[' ह',1],['ै',2],['ं',1],['?',1]],[['आज',1],[' आप',1],[' कैसे',1],[' हैं',1],['?',1]]],
 ['Bengali','আজ আপনি কেমন আছেন?',[['আ',2],['জ',2],[' আ',2],['প',2],['ন',1],['ি',1],[' ক',2],['ে',1],['ম',2],['ন',1],[' আ',2],['ছ',2],['ে',1],['ন',1],['?',1]],[['আজ',1],[' আপনি',1],[' ক',1],['েমন',1],[' আ',1],['ছেন',1],['?',1]]],
 ['Ticket','Fix PROJ-273 before release',[['Fix',1],[' PRO',1],['J',1],['-',1],['273',1],[' before',1],[' release',1]],[['Fix',1],[' PRO',1],['J',1],['-',1],['273',1],[' before',1],[' release',1]]]];
const TINT=['#dbe6f8','#fbdccf','#d2efe3','#f8e6bd','#e8dcf5'],sum=a=>a.reduce((n,x)=>n+x[1],0);
let kits=null;const tools=()=>kits||(kits=Promise.all(['cl100k_base','o200k_base'].map(n=>import(`https://cdn.jsdelivr.net/npm/gpt-tokenizer@4.1.2/esm/encoding/${n}.js`))).catch(e=>{kits=null;throw e}));
/* a letter can need two or three tokens: join tokens until they read as text */
const group=(k,t)=>{const o=[];let b=[];for(const i of k.encode(t)){b.push(i);const s=k.decode(b);if(!s.includes('\ufffd')){o.push([s,b.length]);b=[]}}if(b.length)o.push([k.decode(b),b.length]);return o};
pics.count=el=>{
  el.innerHTML=`<div class="c-p" role="group" aria-label="Samples"></div><input class="c-i" id="count-text" maxlength="160" autocomplete="off" aria-label="Text to count"><div class="c-t">${[['2022','cl100k_base'],['2024','o200k_base']].map(([a,b])=>`<button><b></b><small>${a}, ${b}</small></button>`).join('')}</div><div class="c-c"></div><p class="c-s" role="status"></p>`;
  const inp=$('.c-i',el),T=$$('.c-t button',el),chips=$('.c-c',el),say=$('.c-s',el);let both=null,which=0,turn=0;
  const draw=()=>{T.forEach((b,i)=>{$('b',b).textContent=sum(both[i]);b.setAttribute('aria-pressed',i===which)});chips.replaceChildren(...both[which].map(([t,n],i)=>{const s=document.createElement('span');s.style.setProperty('--c',TINT[i%5]);s.textContent=t.replace(/^ /,'·');if(n>1){const m=document.createElement('small');m.textContent=n+' tokens';s.append(m)}return s}))};
  const ui=btns($('.c-p',el),SAMPLE.map(s=>s[0]),i=>{turn++;inp.value=SAMPLE[i][1];both=SAMPLE[i].slice(2);say.textContent='Now type your own text.';draw()});
  const own=async()=>{const me=++turn;ui.show(-1);try{if(!kits)say.textContent='Loading the two real tokenizers';const k=await tools();if(me!==turn)return;both=k.map(x=>group(x,inp.value));say.textContent='Counted live, by the real tokenizers.';draw()}catch(e){if(me===turn)say.textContent='The tokenizers did not load. The four samples still work.'}};
  inp.oninput=own;T.forEach((b,i)=>b.onclick=()=>{which=i;draw()});ui.b[1].click();return null};

pics.seat=(st,ctl)=>{
  const A=[['dog',3290,1],['Friday',3217,.24],['car',1097,.42],['puppy',26188,.62]],V=50257;
  st.innerHTML=`<div class="pap a-lanes"><p></p>${A.map((a,i)=>`<div class="a-ln${i?'':' me'}"><span>${a[0]}</span><u><i></i></u><em></em></div>`).join('')}</div>`;const p=$('p',st),R=$$('.a-ln',st);
  return states(ctl,['By id','By vector'],i=>{const far=A.map(a=>i?1-a[2]:Math.abs(a[1]-A[0][1])),near=Math.min(...far.slice(1));p.textContent=i?'Likeness of the vectors, 1 is the same':'Seat numbers, from 0 to 50,256';
    R.forEach((r,j)=>{$('i',r).style.left=(i?far[j]:A[j][1]/V)*100+'%';$('em',r).textContent=j?(i?A[j][2].toFixed(2):n0(far[j])):i?'1.00':'0';r.classList.toggle('hot',j>0&&far[j]===near)})},2600)};

pics.table=(st,ctl)=>{
  const K=Object.keys(ROW).map(Number);
  st.innerHTML=`<div class="pap a-tab">${K.map(k=>`<div class="a-r"><span>${k}</span><span>${ROW[k][0]}</span>${ROW[k][1].map(v=>`<i style="background:${tint(v)}"></i>`).join('')}</div>`).join('')}</div><div class="pap a-out"></div>`;const r=$$('.a-r',st),o=$('.a-out',st);
  return states(ctl,['The','dog','runs'],i=>{r.forEach((e,j)=>e.classList.toggle('hot',K[j]===IDS[i]));o.textContent=`${ROW[IDS[i]][0]} = ${ROW[IDS[i]][1].slice(0,4).map(f2).join(', ')} … 768 numbers`},1500)};

pics.bank=(st,ctl)=>{
  /* places: the last layer of BERT for "bank" in four sentences, laid flat (PCA) */
  const P=[[-.369,.348,'steep and muddy','start',4,1.5],[-.525,-.296,'by the stream','start',4,1.5],[.427,.064,'closed on Sunday','end',3,-4.5],[.467,-.117,'raised its rates','end',1,8]];
  st.innerHTML=`<div class="pap a-map"><svg viewBox="0 0 92 55" aria-hidden="true">${P.map((q,i)=>`<g><circle r="2.7" fill="${i<2?'#1f8a70':'#d63c1a'}"/><text x="${q[4]}" y="${q[5]}" text-anchor="${q[3]}">${q[2]}</text></g>`).join('')}<text class="one" x="46" y="38" text-anchor="middle">“bank” in four sentences</text></svg></div>`;const g=$$('g',st),o=$('.one',st);
  return states(ctl,['After the lookup','After BERT'],i=>{g.forEach((e,j)=>{e.style.transform=i?`translate(${46+P[j][0]*68}px,${27-P[j][1]*44}px)`:'translate(46px,27px)';$('text',e).style.opacity=i?1:0});o.style.opacity=i?0:1},2100)};

pics.look=(st,ctl)=>{
  const S=['the','bank','was','steep'];let me=1,dec=false;
  st.innerHTML=`<svg class="a-arcs" viewBox="0 0 90 25" aria-hidden="true"></svg><div class="a-ws">${S.map(w=>`<button class="pap">${w}</button>`).join('')}</div><div class="pap a-line" role="status"></div>`;const a=$('.a-arcs',st),b=$$('.a-ws button',st),t=$('.a-line',st),x=i=>11.25+i*22.5;
  const draw=()=>{const see=S.map((_,j)=>!dec||j<=me);b.forEach((e,j)=>{e.classList.toggle('dim',!see[j]);e.classList.toggle('me',j===me);e.setAttribute('aria-pressed',j===me)});
    a.innerHTML=S.map((_,j)=>j===me||!see[j]?'':`<path d="M${x(me)} 24Q${(x(me)+x(j))/2} ${24-Math.abs(me-j)*14-5} ${x(j)} 23"/><path class="ar" d="M${x(j)} 25.4l-2.3-4.6h4.6z"/>`).join('');$$('path',a).forEach(e=>go(e,[{opacity:0},{opacity:1}],{duration:350}));
    t.textContent=`“${S[me]}” may read: ${S.filter((_,j)=>see[j]).join(', ')}`};
  const run=states(ctl,['Encoder','Decoder'],i=>{dec=!!i;draw()},2300);b.forEach((e,j)=>e.onclick=()=>{run.stop();me=j;draw()});return run};

pics.late=(st,ctl)=>{
  st.innerHTML=`<div class="pap a-sen" style="top:4.5cqw">the <b>bank</b><span> was steep and muddy</span></div><div class="pap a-sen" style="top:16cqw">the <b>bank</b><span> was closed on Sunday</span></div><div class="pap a-big"><b></b><span></span></div>`;const s=$$('.a-sen',st),n=$('.a-big b',st),t=$('.a-big span',st);
  return states(ctl,['BERT','GPT-2'],i=>{s.forEach(e=>e.classList.toggle('cut',!!i));n.textContent=i?'1.00':'0.58';t.textContent=i?'The two “banks” are the same. GPT-2 has not read on.':'The two “banks” differ. BERT has read the whole line.';hop(n)},2800)};

pics.fam=(st,ctl)=>{
  const M=[['The dog ▢ the ball.',1,0,'caught','fills the gap, 18% sure'],['To French: The dog chased the ball.',1,1,'Le chien a chassé la balle.','reads it all, then writes'],['She put her money in the',0,1,'bank','the next word, 58% sure']];
  st.innerHTML='<div class="pap a-in"></div><div class="a-two"><div>Encoder</div><div>Decoder</div></div><div class="pap a-res"></div>';const q=$('.a-in',st),d=$$('.a-two div',st),r=$('.a-res',st);
  return states(ctl,['BERT','T5','GPT-2'],i=>{const m=M[i];q.textContent=m[0];d.forEach((e,j)=>e.classList.toggle('off',!m[j+1]));r.innerHTML=`<b>${m[3]}</b><small class="sm">${m[4]}</small>`;hop(r)},2300)};

pics.layers=el=>lineChart(el,{title:'BERT pulls the two “banks” apart, GPT-2 cannot',name:'Layer',labels:range(13).map(String),series:[{name:'BERT',data:[1,.87,.79,.74,.69,.65,.69,.68,.67,.63,.62,.66,.58]},{name:'GPT-2',data:Array(13).fill(1)}],source:'Likeness (cosine) of “bank” in the two sentences, after each layer.'});

const grid=dec=>{const S=['the','bank','was','steep'];return`<table><thead><tr><th></th>${S.map(w=>`<th scope="col">${w}</th>`).join('')}</tr></thead><tbody>${S.map((w,i)=>`<tr><th scope="row">${w}</th>${S.map((_,j)=>{const y=!dec||j<=i;return`<td class="${y?'y':'n'}" aria-label="${y?'may read':'hidden'}"></td>`}).join('')}</tr>`).join('')}</tbody></table>`};

DAY(1,{pics,src:['Measured on 24 Dec 2026 with GPT-2 small, BERT base uncased and T5 small from Hugging Face, and the tokenizers cl100k_base and o200k_base'],cards:[
 {kind:'cover',pic:'gates',t:'Encoding turns words into numbers',p:'One word, three different jobs. Today you see all three.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'road',t:'A model never sees words',p:'Each word becomes an id, and each id becomes a list of numbers.',deep:`
  <h3>In plain words</h3><p>Think of a cloakroom. You hand in a coat (the word) and get ticket 3290 (the id). The ticket says nothing about the coat. On hook 3290 hangs a card that describes it in 768 numbers (the vector). The model reads only the cards.</p>
  <h3>The shapes</h3><table><thead><tr><th>Stage</th><th>Shape</th><th>What it is</th></tr></thead><tbody><tr><th>Text</th><td>1 string</td><td>The dog runs</td></tr><tr><th>Ids</th><td>[1, 3]</td><td>464, 3290, 4539</td></tr><tr><th>Vectors</th><td>[1, 3, 768]</td><td>3 lists of 768 numbers</td></tr></tbody></table>
  <h3>See it yourself</h3><pre><code>from transformers import AutoTokenizer, GPT2Model

name = "openai-community/gpt2"
tok = AutoTokenizer.from_pretrained(name)
model = GPT2Model.from_pretrained(name)

ids = tok("The dog runs", return_tensors="pt").input_ids
<i># tensor([[ 464, 3290, 4539]])</i>
vec = model.wte(ids)
<i># vec.shape is [1, 3, 768]</i></code></pre>
  <p class="take">At the end the road runs backwards: the last vector gets a score for each of the 50,257 ids, and one of them becomes the next word.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'cut',t:'Subwords win the middle',p:'Whole words miss new ones. Letters make long lists. Pieces do both jobs.',deep:`
  <h3>In plain words</h3><p>It is like Lego. You do not keep a finished model of every house, and you do not mould each brick from dust. You keep the parts that come up often.</p>
  <h3>How the pieces are found (BPE)</h3><ol><li>Start with single bytes.</li><li>Find the pair of neighbours that is most common in a huge pile of text.</li><li>Glue that pair into one new piece.</li><li>Repeat until the dictionary is full, for example at 100,000 pieces.</li></ol>
  <p>So “un · belie · vably” is not grammar. It is what the counting left behind.</p>
  <h3>Three families</h3><table><thead><tr><th>Method</th><th>Used by</th></tr></thead><tbody><tr><th>BPE</th><td>GPT models, Llama 3</td></tr><tr><th>WordPiece</th><td>BERT</td></tr><tr><th>Unigram</th><td>T5</td></tr></tbody></table>
  <h3>Where it bites</h3><p>“strawberry” at the start of a text is cut into str · aw · berry. The model gets three ids, not ten letters. That is one reason why counting the r’s is hard for it.</p>
  <p class="take">A token is a string that was common, not a unit of meaning. Tomorrow you build such a dictionary by hand.</p>`},

 {lv:'Starter',tone:'ask',lab:'count',t:'Same question, different price',p:'Older tokenizers cut Hindi and Bengali into crumbs. Press a sample.',deep:`
  <h3>Why the crumbs?</h3><p>The pieces come from counting text, and that text was mostly English. In UTF-8 a Hindi letter takes three bytes. If a letter was rare in the count, it stays in two or three byte pieces.</p>
  <h3>“How are you today?”</h3><table class="r-num"><thead><tr><th>Language</th><th>cl100k (2022)</th><th>o200k (2024)</th></tr></thead><tbody><tr><th>English</th><td>5</td><td>5</td></tr><tr><th>Hindi</th><td>17</td><td>5</td></tr><tr><th>Bengali</th><td>23</td><td>7</td></tr></tbody></table>
  <p>The newer dictionary is twice as large (about 200,000 pieces) and has room for whole Hindi words.</p>
  <h3>What it means for a RAG system</h3><ul><li>Price and context size are counted in tokens. The same page can cost three times more in another language.</li><li>Measure a chunk with the tokenizer of the model that reads it. OpenAI’s text-embedding-3-small uses cl100k_base. GPT-4o and GPT-5 use o200k_base.</li><li>PROJ-273 becomes PRO · J · - · 273. An embedding has little to hold on to there. Keyword search finds such keys better, if its own tokenizer keeps them whole.</li></ul>
  <pre><code>import tiktoken
enc = tiktoken.get_encoding("cl100k_base")
len(enc.encode("PROJ-273"))   <i># 4</i></code></pre>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'seat',t:'An id is only a seat number',p:'By id, “Friday” sits next to “dog”. By vector, “puppy” does.',deep:`
  <h3>In plain words</h3><p>Seat 12 and seat 13 in a cinema are close. That does not make the two people friends. Ids are given out by the tokenizer, not by meaning.</p>
  <h3>Why not feed the id to the network?</h3><p>A network adds and multiplies. For it, puppy (26,188) would be eight times dog (3,290). That is nonsense, so the id is used only to look something up.</p>
  <h3>The old way: one-hot</h3><p>Give each word a list of 50,257 zeros with a single 1 at its own place. Now nothing is falsely close, but nothing is truly close either: every pair is √2 apart.</p>
  <h3>The way now: a learned vector</h3><table class="r-num"><thead><tr><th>Like “dog” in GPT-2</th><th>Cosine</th></tr></thead><tbody><tr><th>dogs</th><td>0.80</td></tr><tr><th>canine</th><td>0.65</td></tr><tr><th>puppy</th><td>0.62</td></tr><tr><th>cat</th><td>0.55</td></tr><tr><th>car</th><td>0.42</td></tr><tr><th>Friday</th><td>0.24</td></tr></tbody></table>
  <p>Nobody typed these in. They came out of guessing the next word, again and again.</p>
  <p class="take">Compare cosines with each other, not with zero. In GPT-2 even strangers get 0.2 or more.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'table',t:'An embedding is a table row',p:'The id picks the row. No thinking happens here.',deep:`
  <h3>How large is the table?</h3><p>GPT-2 small has 50,257 rows with 768 numbers each. That is 38.6 million numbers, or 31% of the whole model (124.4 million).</p>
  <h3>Lookup and matrix product are the same thing</h3><p>A one-hot list times the table gives exactly one row. Picking the row directly is the quick way to do it.</p>
  <pre><code>import torch, torch.nn.functional as F

emb = torch.nn.Embedding(50257, 768)
id = torch.tensor(3290)

a = emb(id)                               <i># the quick way</i>
b = F.one_hot(id, 50257).float() @ emb.weight
torch.allclose(a, b)                      <i># True</i></code></pre>
  <h3>How the rows learn</h3><p>They start as random numbers. In the lookup, only the rows of the words in the batch get a correction. GPT-2 uses the same table once more at its end, to score the next word (weight tying). There, every row learns.</p>
  <h3>Mind the word</h3><p>This table is the “embedding layer”. An “embedding model” such as text-embedding-3-small is something else: a whole network that gives one vector for a full text.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'bank',t:'Context moves the word',p:'The table gives one “bank” for all. An encoder splits river from money.',deep:`
  <h3>In plain words</h3><p>“Bank” alone could be either. Read the rest of the line and you know. An encoder does that for every word at once.</p>
  <h3>How it works</h3><p>In each layer, every word looks at the others and takes a little of their vectors: much from the ones that matter, almost nothing from the rest. BERT base does this 12 times. (That is attention, days 12 to 14.)</p>
  <h3>The four sentences, measured</h3><table class="r-num"><thead><tr><th>Cosine of “bank”</th><th>steep</th><th>stream</th><th>closed</th><th>rates</th></tr></thead><tbody><tr><th>steep and muddy</th><td>1.00</td><td>0.77</td><td>0.58</td><td>0.53</td></tr><tr><th>by the stream</th><td>0.77</td><td>1.00</td><td>0.46</td><td>0.45</td></tr><tr><th>closed on Sunday</th><td>0.58</td><td>0.46</td><td>1.00</td><td>0.85</td></tr><tr><th>raised its rates</th><td>0.53</td><td>0.45</td><td>0.85</td><td>1.00</td></tr></tbody></table>
  <p>The map in the picture is this data laid flat. It keeps 88% of the spread.</p>
  <h3>The honest part</h3><p>Context is not only meaning. In the same test, “we sat on the river bank” came closer to “she put money in the bank” (0.67) than to “the bank was steep and muddy” (0.49). The place in the sentence leaves a mark too. This is why embedding models get extra training (day 23).</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'look',t:'An encoder reads both ways',p:'A decoder reads only backwards. Press a word to see.',deep:`
  <h3>One small mask is the difference</h3><p>Each row is a word that reads. Blue means it may look there.</p>
  <div class="m-g"><div><b>Encoder</b>${grid(0)}</div><div><b>Decoder</b>${grid(1)}</div></div>
  <pre><code>scores = q @ k.transpose(-2, -1) / d_k ** 0.5

<i># these two lines make it a decoder</i>
mask = torch.tril(torch.ones(T, T))
scores = scores.masked_fill(mask == 0, float("-inf"))

weights = scores.softmax(dim=-1)</code></pre>
  <h3>Why hide the future?</h3><p>A GPT learns by guessing the next word, at every place in the text at the same time. If “bank” could see “was”, it would copy the answer and learn nothing.</p>
  <h3>The proper names</h3><p>Reading both ways is “bidirectional” attention. Reading only backwards is “causal” or “masked” attention. The rest of the block is nearly the same.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'late',t:'The clue came too late',p:'“Bank” stands before the clue. BERT reads on, <span class="nb">GPT-2</span> cannot.',deep:`
  <h3>Layer by layer</h3><div data-live="layers"></div>
  <p>For GPT-2 the two vectors are equal to the last bit, in all 12 layers. When it worked out “bank”, it had seen only “the bank” both times.</p>
  <h3>So is GPT-2 blind to it?</h3><p>No. “steep” looks back at “bank”, and the meaning is stored there. The last token has seen everything.</p>
  <h3>Two things follow from this</h3><ul><li><b>Which vector stands for the text?</b> With an encoder you take the first token or the average. With a decoder you take the last token.</li><li><b>Why the KV cache works.</b> Old words never change when new ones arrive, so a decoder can store them and reuse them (day 21). An encoder would have to start again for each new word.</li></ul>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'fam',t:'Most LLMs are decoders',p:'They write the next word and see only what came before.',deep:`
  <h3>So why do people say “encoder”?</h3><ul><li><code>tokenizer.encode()</code> only makes ids. No encoder is involved.</li><li>The first transformer (2017) had both halves: an encoder to read, a decoder to write.</li><li>Embedding models and rerankers, the other models in a RAG system, are often encoders.</li></ul>
  <h3>The three families</h3><table><thead><tr><th>Family</th><th>Reads</th><th>Good at</th></tr></thead><tbody><tr><th>Encoder<br>BERT, RoBERTa</th><td>Both ways</td><td>Search vectors, reranking, labels, finding names</td></tr><tr><th>Both<br>T5, BART</th><td>Input both ways, output backwards</td><td>Translation, summaries</td></tr><tr><th>Decoder<br>GPT-2, Llama, Mistral, Qwen</th><td>Backwards</td><td>Chat, code, anything that writes</td></tr></tbody></table>
  <h3>Why decoders won for chat</h3><ul><li>One simple task: guess the next word. Any text is training data, with no labels.</li><li>Question and answer are one stream, so one stack is enough.</li><li>The KV cache makes writing cheap.</li></ul>
  <h3>Two careful notes</h3><p>Some newer embedding models are built from decoder LLMs, so “embedding model” no longer always means “encoder”. And makers of closed models do not always publish their design.</p>
  <p class="take">In one line: an LLM uses an encoding step (text to ids to vectors), but it is usually not an encoder model.</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['Is GPT-2 an encoder model?',[['Yes, it encodes the text first',0,'That step only makes ids. An encoder is a stack of layers that reads both ways.'],['No, it is a decoder',1,'Yes. Each word sees only what came before it.'],['It is half of each',0,'That is T5: an encoder that reads and a decoder that writes.']]],
  ['Token 3290 is “dog”. Which id is close to it in meaning?',[['3291, the next one',0,'3291 is “mitted”. Ids are seat numbers.'],['The ids cannot tell you',1,'Yes. Only the vectors can. By vector, “puppy” is near.'],['Any other low number',0,'Order in the dictionary is not order in meaning.']]],
  ['“bank” stands in two different sentences. Where do its numbers first differ?',[['In the id',0,'The same word gets the same id each time.'],['In the row from the table',0,'The same id picks the same row each time.'],['In the layers that mix in context',1,'Yes. In GPT-2, only words that come before can do that.']]]]},

 {kind:'end',t:'Three jobs, one word',p:'Ids name the word. Vectors place it. An encoder mixes in the context.'}
]});
}
