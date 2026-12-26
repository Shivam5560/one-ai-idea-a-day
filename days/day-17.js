// Day 17. Measured on 27 Dec 2026 with opus-mt-en-de (6 + 6 layers, 512 numbers for each token, 8 heads: the plan of 2017), torch 2.16.0, transformers 5.27.1: what it writes with covered words, without notes and with swapped notes; losses; times. Whisper: sizes from the config files, times of its layers.
{
document.head.insertAdjacentHTML('beforeend',`<style>
.d17-cv{position:absolute;left:50%;bottom:140px;translate:-50% 0;width:min(96vw,480px,52vh);aspect-ratio:100/72}.d17-cv svg{width:100%;height:100%;overflow:visible;display:block}.d17-cv text{font:700 5px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}
.d17-go{position:absolute;left:50%;bottom:84px;translate:-50% 0;z-index:3}
.d17-p{left:4cqw;right:4cqw;top:4cqw;height:45cqw;overflow:hidden}.d17-p svg{width:100%;height:100%;display:block}.d17-p text{font:600 4.4px Figtree,sans-serif;fill:#0b2239;text-anchor:middle}.d17-p text.b{font-weight:700}
.d17-n{left:4cqw;right:4cqw;top:51cqw;height:11.5cqw;padding:1cqw 3cqw;text-align:center;font-weight:600;display:grid;place-items:center;line-height:1.28;text-wrap:balance}
.d17-mv{transition:transform .9s var(--out),opacity .5s}
.d17-ty{left:14cqw;right:14cqw;top:5.500cqw;height:25cqw;padding:2cqw 3cqw;font:600 max(13px,4.100cqw)/1.35 ui-monospace,Menlo,Consolas,monospace;overflow:hidden;overflow-wrap:anywhere;color:#0b2239}
.d17-wr{left:8cqw;right:8cqw;top:28cqw;height:19cqw;display:flex;flex-wrap:wrap;gap:1cqw 2cqw;align-content:center;justify-content:center;font:700 max(15px,5.200cqw)/1.25 Figtree,sans-serif}.d17-wr span{border-bottom:.9cqw solid var(--c);color:#0b2239}
.d17-lab{display:grid;gap:12px}.d17-ch{display:flex;flex-wrap:wrap;gap:7px}.d17-ch button{position:relative;min-height:46px;padding:0 13px;border-radius:10px;border:2px solid var(--line);background:#fff;font-weight:700;font-size:18px;overflow:hidden}.d17-ch button::after{content:"";position:absolute;inset:0;background:#0b2239;transform:translateY(-101%);transition:transform .4s var(--out)}.d17-ch button[aria-pressed=true]::after{transform:none}
.d17-de{padding:12px 14px;border-radius:12px;background:#ffd257;font:700 20px/1.3 Figtree,sans-serif;min-height:4.200em;display:grid;align-content:center}.d17-de small{display:block;font:600 16px/1.35 Figtree,sans-serif;margin-top:4px}.d17-sy{font-weight:600;font-size:15px;line-height:1.35;min-height:2.700em}.lab :focus-visible{outline-color:var(--navy);box-shadow:none}
</style>`);
const pics={},A='#e8431f',W='#ffd257',N='#1b3663',B='#2a5296',K='#0b2239';
const panel=(svg,bg)=>`<div class="pap d17-p"${bg?` style="background:${bg}"`:''}><svg viewBox="0 0 92 45" aria-hidden="true">${svg}</svg></div>`,note='<div class="pap d17-n"></div>';
/* an arrow from one point to another */
const arr=(x,y,X,Y,c,w)=>{const a=Math.atan2(Y-y,X-x),h=w*3.4,p=t=>`${(X-h*Math.cos(a+t)).toFixed(2)} ${(Y-h*Math.sin(a+t)).toFixed(2)}`;return`<path d="M${x.toFixed(2)} ${y.toFixed(2)}L${(X-w*2*Math.cos(a)).toFixed(2)} ${(Y-w*2*Math.sin(a)).toFixed(2)}" stroke="${c}" stroke-width="${w}"/><path d="M${X.toFixed(2)} ${Y.toFixed(2)}L${p(.45)}L${p(-.45)}z" fill="${c}"/>`};

/* cover: two houses, one bridge. The notes cross it once, then the answer is written word by word */
pics.bridge=p=>{
  const G=['Ich','liebe','dich'],house=(x,c,t)=>`<path d="M${x-13} 64V36h26v28z" fill="#fffdf7" stroke="${K}" stroke-width=".6"/><path d="M${x-16} 37L${x} 25l16 12z" fill="${c}" stroke="${K}" stroke-width=".6"/><rect x="${x-9}" y="51" width="18" height="8" rx="1" fill="${W}" stroke="${K}" stroke-width=".5"/><text x="${x}" y="46.500">${t}</text>`,sign=x=>`<path d="M${x} 16v12" stroke="#8c6f3a" stroke-width="1.600"/><rect x="${x-19}" y="4" width="38" height="13" rx="2" fill="#fffdf7" stroke="${K}" stroke-width=".6"/>`;
  p.innerHTML=land('noon',{w:900,h:1100,seed:41,hy:.6,sun:[450,470,46],from:.9,...WORLD.fields,far:(c,w,h,hy,s,o)=>WORLD.fields.far(c,w,h*.3,hy,s,o),near:(c,w,h)=>`<path fill="${c.m}" d="M0 ${h}V${h*.62}Q${w*.3} ${h*.605} ${w*.6} ${h*.625}T${w} ${h*.615}V${h}Z"/><path fill="${c.n}" d="M0 ${h}V${h*.76}Q${w*.35} ${h*.745} ${w*.6} ${h*.765}T${w} ${h*.75}V${h}Z"/>`})
   +`<div class="d17-cv"><svg viewBox="0 0 100 72" aria-hidden="true">${sign(21)}${sign(79)}<path d="M33 66Q50 50 67 66" fill="none" stroke="#8c6f3a" stroke-width="3"/><path d="M31 61h38" stroke="${K}" stroke-width="1.600"/>${house(21,B,'Reader')}${house(79,A,'Writer')}<text x="21" y="12.400">I love you</text>${G.map((w,i)=>`<text class="g" x="${[66,76.700,89.500][i]}" y="12.400">${w}</text>`).join('')}${range(3).map(()=>`<g class="k"><rect x="-3" y="-3.600" width="6" height="7.200" rx=".7" fill="${W}" stroke="${K}" stroke-width=".5"/><path d="M-1.800-1.500h3.600M-1.800.3h3.600M-1.800 2.100h2.200" stroke="${K}" stroke-width=".5"/></g>`).join('')}</svg></div><button class="pill d17-go">Translate again</button>`;
  const g=$$('.g',p),k=$$('.k',p),put=(i,x)=>k[i].setAttribute('transform',`translate(${x} ${56-Math.sin(Math.max(0,Math.min(1,(x-36)/28))*Math.PI)*3})`),rest=()=>{k.forEach((_,i)=>put(i,42+i*8));g.forEach(e=>e.setAttribute('opacity',1))};rest();
  const run=runner(async s=>{if(RM.matches)return rest();g.forEach(e=>e.setAttribute('opacity',0));k.forEach((e,i)=>{put(i,21);e.setAttribute('opacity',0)});await s.w(400);await tween(s,1500,t=>k.forEach((e,i)=>{e.setAttribute('opacity',1);put(i,21+(21+i*8)*ease(t))}));for(const e of g){await s.w(550);e.setAttribute('opacity',1);go(e,[{opacity:0},{opacity:1}],{duration:300})}});
  $('.d17-go',p).onclick=()=>run();return run};

/* two stacks of six layers, as in the paper; the translation is that of opus-mt-en-de */
pics.stacks=(st,ctl)=>{
  const E=['I','love','you'],G=['Ich','liebe','dich'],T=['Six layers read the whole sentence at once.','For each token, one list of 512 numbers: the notes.','Six layers write. One word, then the next.'],tower=(x,c)=>range(6).map(i=>`<rect class="${c}" x="${x}" y="${33-i*5}" width="25" height="4.300" rx=".8" fill="#d9d3c4"/>`).join('');
  st.innerHTML=panel(`<text class="b" x="16.500" y="5.700">Reader</text>${tower(4,'e')}${E.map((w,i)=>`<text x="${[7,15,25][i]}" y="42.500">${w}</text>`).join('')}<path d="M35 32h22" stroke="#8c6f3a" stroke-width="1.600"/>${range(3).map(()=>`<g class="d17-mv k"><rect x="-3" y="-11" width="6" height="11" rx=".8" fill="${W}" stroke="${K}" stroke-width=".5"/>${range(4).map(i=>`<path d="M-1.700 ${-9+i*2.300}h3.400" stroke="${K}" stroke-width=".6"/>`).join('')}</g>`).join('')}<text class="s" x="46" y="38.500">notes</text>${tower(63,'d')}<text class="b" x="75.500" y="42.500">Writer</text>${G.map((w,i)=>`<text class="b g" x="${[65,74.300,84.600][i]}" y="5.700" style="fill:#b8300f">${w}</text>`).join('')}`)+note;
  const e=$$('.e',st),d=$$('.d',st),k=$$('.k',st),g=$$('.g',st),n=$('.d17-n',st),lit=(q,c)=>q.forEach((x,i)=>{x.setAttribute('fill',c||'#d9d3c4');if(c)go(x,[{fill:'#d9d3c4'},{fill:c}],{duration:250,delay:i*130,fill:'backwards'})});
  const wr=runner(async(s,i)=>{g.forEach(x=>x.style.opacity=0);if(i<2)return;for(const x of g){lit(d,A);await s.w(750);x.style.opacity=1}});
  const run=states(ctl,['Read','Hand over','Write'],i=>{lit(e,i?B:B);if(i)e.forEach(x=>x.getAnimations().forEach(a=>a.finish()));if(i<2)lit(d);k.forEach((x,j)=>{x.style.transform=i?`translate(${38+j*8}px,31px)`:`translate(${8+j*8.500}px,31px)`;x.style.opacity=i?1:0;x.style.transitionDelay=i===1?j*160+'ms':'0ms'});$('.s',st).style.opacity=i?1:0;n.textContent=T[i];wr(i)},2700);const f=(...a)=>run(...a);f.stop=()=>{wr.stop();run.stop()};return f};

/* one word hidden from reader and writer; all eight answers are what the model wrote */
pics.cover=el=>{
  const S=['My','brother','drinks','cold','milk','every','morning'],R=[['Bruder trinkt jeden Morgen kalte Milch.','Brother drinks cold milk every morning.','Nobody says whose brother it is.'],['Meine Getränke kalte Milch jeden Morgen.','My drinks cold milk every morning.','Now it takes “drinks” for a thing: my beverages.'],['Mein Bruder, kalte Milch jeden Morgen.','My brother, cold milk every morning.','No verb in the notes, so no verb in the answer.'],['Mein Bruder trinkt jeden Morgen Milch.','My brother drinks milk every morning.','A clean sentence. You would not see that a word is missing.'],['Mein Bruder trinkt jeden Morgen kalt.','My brother drinks cold every morning.','It does not guess “milk”. It leaves a hole.'],['Mein Bruder trinkt morgens kalte Milch.','My brother drinks cold milk in the morning.','A new word, “morgens”, says it in another way.'],['Mein Bruder trinkt kalte Milch.','My brother drinks cold milk.','“every” alone made no sense, so it went as well.']],full=['Mein Bruder trinkt jeden Morgen kalte Milch.','My brother drinks cold milk every morning.','Nothing is covered. Press a word.'];let at=-1;
  el.innerHTML=`<div class="d17-lab"><div class="d17-ch" role="group" aria-label="Words to cover">${S.map(w=>`<button aria-pressed="false" aria-label="Cover ${w}">${w}</button>`).join('')}</div><div class="d17-de" role="status"></div><p class="d17-sy"></p></div>`;
  const b=$$('.d17-ch button',el),o=$('.d17-de',el),y=$('.d17-sy',el),draw=()=>{const r=at<0?full:R[at];b.forEach((e,i)=>e.setAttribute('aria-pressed',i===at));o.innerHTML=`<span>${r[0]}</span><small>In English: ${r[1]}</small>`;y.textContent=r[2]};
  b.forEach((e,i)=>e.onclick=()=>{at=at===i?-1:i;draw()});draw();return null};

/* the look at the notes is set to zero in all six layers of the writer */
pics.typist=(st,ctl)=>{
  const T=[['Mein Bruder trinkt jeden Morgen kalte Milch.','“My brother drinks cold milk every morning.” All correct.'],['Die Kommission hat dies in ihrem Bericht über die Anwendung der Richtlinie …','“The Commission has set this out in its report on the application of the directive …”'],['Mein Bruder, der sich in der Nähe befindet, ist ein guter Freund.','“My brother, who is nearby, is a good friend.”']];
  st.innerHTML=panel(`<rect x="2" y="24" width="88" height="5" rx="2.500" fill="#46527e"/><rect x="0" y="23" width="5" height="7" rx="1.500" fill="${K}"/><rect x="87" y="23" width="5" height="7" rx="1.500" fill="${K}"/><path d="M12 29h68l7 16H5z" fill="${N}"/>${range(3).map(r=>range(9).map(i=>`<circle cx="${20+i*6.500-r*1.200+(r*2.400*i/8)}" cy="${33+r*4.300}" r="1.600" fill="#fffdf7"/>`).join('')).join('')}`,'#dfe9ee')+'<div class="pap d17-ty" style="border-radius:3px 3px 0 0"></div>'+note;
  const y=$('.d17-ty',st),n=$('.d17-n',st),k=$$('circle',st),w=runner(async(s,i)=>{const t=T[i][0];if(RM.matches){y.textContent=t;return}for(let j=1;j<=t.length;j+=2){y.textContent=t.slice(0,j+1);const c=k[(t.charCodeAt(j)||0)%27];go(c,[{fill:A},{fill:'#fffdf7'}],{duration:200});await s.w(34)}});
  const run=states(ctl,['With notes','No notes','2 words given'],i=>{n.textContent=T[i][1];w(i)},3600);const f=(...a)=>run(...a);f.stop=()=>{w.stop();run.stop()};return f};

/* who may look at whom. The writer's first seat is the start sign */
pics.tables=(st,ctl)=>{
  const L=[[28,8],[20,22],[28,36]],R=[[64,8],[72,22],[64,36]],T=['The reader: every word looks at every word.','The writer: each word looks only at earlier ones.','The bridge: the writer looks at all the notes.'],to=(p,q,c,w)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]),k=(d-2.6)/d;return arr(...p,p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k,c,w)},back=(p,q)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]),k=2.6/d;return to([p[0]+(q[0]-p[0])*k*1.8,p[1]+(q[1]-p[1])*k*1.8],q,B,1.1)};
  let a='',b='',c='';L.forEach((p,i)=>L.forEach((q,j)=>{if(i!==j)a+=back(p,q)}));R.forEach((p,i)=>R.forEach((q,j)=>{if(j<i)b+=to(p,q,A,1.1)}));R.forEach((p,i)=>L.forEach(q=>c+=i===2?to(p,q,A,1.1):`<path d="M${p}L${q}" stroke="#b07a12" stroke-width=".45"/>`));
  st.innerHTML=panel(`<path d="M32 3A19 19 0 0032 41z" fill="#dbe6f8"/><path d="M60 3A19 19 0 0160 41z" fill="#fbdccf"/><g fill="none"><g class="d17-mv w0">${a}</g><g class="d17-mv w1">${b}</g><g class="d17-mv w2">${c}</g></g>${[...L.map(p=>[p,B]),...R.map(p=>[p,A])].map(([p,f])=>`<circle cx="${p[0]}" cy="${p[1]}" r="2.100" fill="${f}" stroke="#fffdf7" stroke-width=".6"/>`).join('')}${['I','love','you'].map((t,i)=>`<text class="b" x="${L[i][0]-(i===1?8:12)}" y="${L[i][1]+1.500}" style="text-anchor:end">${t}</text>`).join('')}${['start','Ich','liebe'].map((t,i)=>`<text class="b" x="${R[i][0]+(i===1?8:12)}" y="${R[i][1]+1.500}" style="text-anchor:start">${t}</text>`).join('')}`)+note;
  const w=range(3).map(i=>$('.w'+i,st)),n=$('.d17-n',st);
  return states(ctl,['Reader','Writer','Bridge'],i=>{w.forEach((e,j)=>{e.style.opacity=j===i?1:0;if(j===i)[...e.children].forEach((x,k)=>go(x,[{opacity:0},{opacity:x.getAttribute('opacity')||1}],{duration:300,delay:k*55,fill:'backwards'}))});n.textContent=T[i]},2700)};

/* the upper strip is what the writer gets, the lower one what it must guess */
pics.rule=(st,ctl)=>{
  const G=['Mein','Bruder','trinkt','jeden','Morgen'],w=17,X=i=>3.500+i*w,T=['Under each other, it would only have to copy.','Push by one: it sees “Mein” and must guess “Bruder”.','All places learn in one go. Nobody waits.'],cell=(i,t,c,f)=>`<g class="d17-mv"><rect x="${X(i)}" y="0" width="${w-.8}" height="9.500" rx="1.200" fill="${c}"/><text class="b" x="${X(i)+w/2-.4}" y="6.400" style="font-size:4.200px;fill:${f||K}">${t}</text></g>`;
  st.innerHTML=panel(`<text x="3.500" y="6" style="text-anchor:start">It gets</text><g transform="translate(0 8.500)"><g class="d17-mv up">${cell(-1,'start',K,'#fff')}${G.map((g,i)=>cell(i,g,W)).join('')}</g></g><g class="d17-mv dn">${range(5).map(i=>`<path d="M${X(i)+w/2-.4} 19.500v5.500m-1.700-1.800l1.700 2 1.700-2" fill="none" stroke="${A}" stroke-width="1.200" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g><g transform="translate(0 27)">${G.map((g,i)=>cell(i,g,'#dbe6f8')).join('')}</g><text x="3.500" y="42.500" style="text-anchor:start">It must guess</text>`)+note;
  const u=$('.up',st),d=$('.dn',st),n=$('.d17-n',st);
  return states(ctl,['The answer','Push by one','All at once'],i=>{u.style.transform=i?`translateX(${w}px)`:'none';u.firstElementChild.style.opacity=i?1:0;u.lastElementChild.style.opacity=i?0:1;d.style.opacity=i>1?1:0;if(i>1)[...d.children].forEach(e=>go(e,[{transform:'translateY(-5px)',opacity:0},{transform:'none',opacity:1}],{duration:500}));n.textContent=T[i]},2700)};

/* the notes were changed after 2 or 3 words; the ink shows which notes were open */
pics.ink=(st,ctl)=>{
  const M=[[['Mein','Bruder','trinkt','jeden','Morgen','kalte','Milch.'],7,'My brother drinks cold milk every morning.'],[['Mein','Bruder','liest','ein','langes','Buch.'],2,'My brother reads a long book.'],[['Mein','Bruder','trinkt','ein','langes','Buch.'],3,'My brother drinks a long book.']],pot=(x,c,t)=>`<path d="M${x-7} 20v-8q0-2 3-2.500V7h8v2.500q3 .5 3 2.500v8z" fill="#eaf2fb" stroke="${K}" stroke-width=".6"/><path d="M${x-6.300} 19.400v-6h12.600v6z" fill="${c}"/><text class="b" x="${x+10}" y="12.600" style="text-anchor:start">${t[0]}</text><text x="${x+10}" y="18.200" style="text-anchor:start">${t[1]}</text>`;
  st.innerHTML=panel(`${pot(11,B,['Notes A','cold milk'])}${pot(57,A,['Notes B','long book'])}<g class="d17-mv pn"><path d="M0 0L2.500-6L8-14l2.500 1.700L5-4.300z" fill="${W}" stroke="${K}" stroke-width=".6"/><path d="M0 0L2.500-6L5-4.300z" fill="${K}"/></g>`)+'<div class="d17-wr"></div>'+note;
  const p=$('.pn',st),o=$('.d17-wr',st),n=$('.d17-n',st),at=x=>p.style.transform=`translate(${x}px,16px)`;at(11);
  const w=runner(async(s,i)=>{const[t,c]=M[i];o.innerHTML=t.map((x,j)=>`<span style="--c:${j<c?B:A};opacity:0">${x}</span>`).join('');n.textContent='In English: '+M[i][2];const S=$$('span',o);at(11);await s.w(350);for(let j=0;j<S.length;j++){if(j===c){at(57);await s.w(750)}S[j].style.opacity=1;await s.w(170)}});
  const run=states(ctl,['Notes A','Swap after 2','After 3'],i=>void w(i),3700);const f=(...a)=>run(...a);f.stop=()=>{w.stop();run.stop()};return f};

/* Whisper: one stripe for each layer. Seconds: 30 seconds of sound, 100 tokens, four processor cores */
pics.hedge=(st,ctl)=>{
  const h=.88,G=['#1f8a70','#2f9d80'],hed=x=>range(32).map(i=>`<rect x="${x}" y="${36-(i+1)*h}" width="19" height="${h+.05}" fill="${G[i%2]}"/>`).join(''),T=['Large-v3: 32 layers read, 32 layers write.','Turbo: only 4 layers write. Half the time.'],s=1.35;
  st.innerHTML=panel(`${[4,31].map(x=>`<rect x="${x-1}" y="36" width="21" height="3" rx=".8" fill="#b07a12"/>`).join('')}${hed(4)}${range(32).map(i=>i).length?`<g class="lo">${range(4).map(i=>`<rect x="31" y="${36-(i+1)*h}" width="19" height="${h+.05}" fill="${G[i%2]}"/>`).join('')}</g><g class="d17-mv hi">${range(28).map(i=>`<rect x="31" y="${36-(i+5)*h}" width="19" height="${h+.05}" fill="${G[i%2]}"/>`).join('')}</g>`:''}<g class="d17-mv sc" stroke="${K}" stroke-width="1.200" fill="none"><path d="M0 0L-13-2.500M0 0L-13 2.500" stroke="#8d97a3" stroke-width="1.700"/><circle cx="4" cy="-2.600" r="2.200" stroke="${A}"/><circle cx="4" cy="2.600" r="2.200" stroke="${A}"/></g><text class="b" x="13.500" y="43.700">reads</text><text class="b" x="40.500" y="43.700">writes</text><rect x="66" y="${39-9.4*s}" width="8" height="${9.4*s}" fill="${B}"/><rect class="tb" x="66" width="8" fill="${A}" style="transition:y .8s,height .8s"/><text x="76" y="${39-9.4*s/2+1.600}" style="text-anchor:start">9.4 s</text><text class="b t2" x="76" style="text-anchor:start;fill:#b8300f"></text><text x="70" y="43.700">time</text>`)+note;
  const hi=$('.hi',st),sc=$('.sc',st),tb=$('.tb',st),t=$('.t2',st),n=$('.d17-n',st);let was=0;
  return states(ctl,['Large-v3','Turbo'],i=>{const v=i?2.6:14.5,y=39-(9.4+v)*s;hi.style.transform=i?'translate(24px,-52px) rotate(20deg)':'none';hi.style.opacity=i?0:1;sc.style.transform=`translate(${i?52:60}px,${36-4*h}px)`;sc.style.opacity=i?1:0;tb.setAttribute('y',y);tb.setAttribute('height',v*s);t.setAttribute('y',i?y+1:y+v*s/2+1.6);t.textContent=v.toFixed(1)+' s';n.textContent=T[i];was=i},3000)};

/* 4 words of the text and 4 of the answer. A coloured field: the word of this row may look there */
pics.quilt=(st,ctl)=>{
  const c=4.500,X=31,Y=6.500,T=['Three pieces: reader, bridge, writer.','GPT: one large triangle. All rows look back.','A mix: one stack, but the text is read both ways.'],kind=(r,q)=>r<4&&q<4?0:r>3&&q<4?1:r>3&&q<=r?2:3,F=[B,'#d69a00',A,'#efe8d8'];
  st.innerHTML=panel(`${range(3).map(k=>`<g class="d17-mv q${k}">${range(64).map(i=>[i>>3,i%8]).filter(([r,q])=>kind(r,q)===k).map(([r,q])=>`<rect class="d17-mv${k===0&&q>r?' fu':''}" x="${X+q*c}" y="${Y+r*c}" width="${c-.4}" height="${c-.4}" rx=".6" fill="${F[k]}"/>`).join('')}</g>`).join('')}<text x="15" y="16.600">text</text><text x="15" y="35.500">answer</text><text class="b" x="80" y="21" style="font-size:9px"></text><text x="80" y="27">looks</text>`)+note;
  const q=range(3).map(i=>$('.q'+i,st)),fu=$$('.fu',st),b=$('text.b',st),n=$('.d17-n',st),ap=['translate(-2px,-3px)','translate(-2px,.8px)','translate(2px,.8px)'];
  return states(ctl,['Two stacks','One stack','A mix'],i=>{q.forEach((e,k)=>e.style.transform=i?'none':ap[k]);fu.forEach((e,k)=>{e.style.opacity=i===1?0:1;e.style.transform=i===1?'translate(3px,-3px)':'none'});b.textContent=i===1?36:42;n.textContent=T[i]},2900)};

/* the two halves go their own ways */
pics.isles=(st,ctl)=>{
  const isle=(c,t,x)=>`<path d="M-17 4Q-15-3-7-3H8Q15-3 17 4Q9 8.500 0 8.500T-17 4z" fill="#e6c98a" stroke="#b07a12" stroke-width=".6"/><path d="M-10-3v-13h20v13z" fill="#fffdf7" stroke="${K}" stroke-width=".5"/><path d="M-12.500-15.500L0-24l12.500 8.500z" fill="${c}" stroke="${K}" stroke-width=".5"/><text class="b" x="0" y="-7.500">${t}</text>`,T=['2017: both halves, built to translate.','GPT, 2018: the writer alone. It guesses the next word.','BERT, 2018: the reader alone. It fills gaps.','T5, 2019: both again, for any text task.'],E=[[22,1],[-24,0],[46,1],[22,1]],D=[[70,1],[46,1],[116,0],[70,1]];
  st.innerHTML=panel(`<path d="M0 34q6-2 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0V45H0z" fill="#1d93b5"/><path d="M4 41q3-1.500 6 0t6 0M60 42q3-1.500 6 0t6 0M34 40.500q3-1.500 6 0t6 0" stroke="#d3f1ee" stroke-width=".7" fill="none"/><path class="d17-mv br" d="M34 29Q46 20 58 29M34 30.500h24" fill="none" stroke="#8c6f3a" stroke-width="1.700"/><g class="d17-mv ie" style="transition-duration:1.300s">${isle(B,'Reader')}</g><g class="d17-mv id" style="transition-duration:1.300s">${isle(A,'Writer')}</g>`,'#cfe6f3')+note;
  const e=$('.ie',st),d=$('.id',st),b=$('.br',st),n=$('.d17-n',st);
  return states(ctl,['2017','GPT','BERT','T5'],i=>{[[e,E],[d,D]].forEach(([x,m])=>{x.style.transform=`translate(${m[i][0]}px,31px)`;x.style.opacity=m[i][1]});b.style.opacity=i%3?0:1;n.textContent=T[i]},2500)};

DAY(17,{pics,src:['Measured on 27 Dec 2026 with opus-mt-en-de (https://huggingface.co/Helsinki-NLP/opus-mt-en-de), torch 2.16.0, transformers 5.27.1, always taking the likeliest word. Losses: 400 sentence pairs with 8 to 60 tokens on each side (7,824 German tokens) from the test part of OPUS-100 (Helsinki-NLP/opus-100 on Hugging Face). Times: four processor cores, middle of 5 to 15 runs','Whisper: the config.json files of openai/whisper-large-v3 and openai/whisper-large-v3-turbo, https://huggingface.co/openai/whisper-large-v3-turbo. Times: the same layers with made-up weights on four processor cores, which changes the words but not the work','The first transformer, its layers, its three kinds of attention and the push by one place: Vaswani and others 2017, Attention Is All You Need, https://arxiv.org/abs/1706.03762','A deep reader with a one-layer writer: Kasai and others 2020, https://arxiv.org/abs/2006.10369','One stack or two, compared: Wang and others 2022, https://arxiv.org/abs/2204.05832','One stack that reads the text both ways: PaliGemma, https://huggingface.co/blog/paligemma','GPT: Radford and others 2018, https://openai.com/index/language-unsupervised/. BERT: Devlin and others 2018, https://arxiv.org/abs/1810.04805. T5: Raffel and others 2019, https://arxiv.org/abs/1910.10683','New models with both halves: T5Gemma 2, December 2025, https://blog.google/technology/developers/t5gemma-2/, and Cohere Transcribe, March 2026, https://huggingface.co/blog/CohereLabs/cohere-transcribe-03-2026-release'],cards:[
 {kind:'cover',pic:'bridge',t:'One reads, one writes',p:'The first transformer had two halves, and a bridge between them.'},

 {lv:'Starter',tone:'ask',time:'noon',scene:'stacks',t:'Two halves, one job',p:'The reader makes notes. The writer turns them into a new text.',deep:`
  <h3>In plain words</h3><p>Two people translate a letter. The first one knows English. She reads the whole letter and writes a note for each word: what it means here, and what it belongs to. The second one writes the German letter. He never sees the English letter, only the notes.</p>
  <h3>The proper names</h3><table><thead><tr><th>Here</th><th>In the paper</th></tr></thead><tbody><tr><th>Reader</th><td>Encoder, 6 layers</td></tr><tr><th>Writer</th><td>Decoder, 6 layers</td></tr><tr><th>Notes</th><td>Output of the encoder: 512 numbers for each token</td></tr></tbody></table>
  <p>The paper is “Attention Is All You Need” (2017). Its large version trained for 3.5 days on 8 GPUs and set a record for English to German.</p>
  <h3>A model with the same plan</h3><p>We use a small open model for English to German. It has the same 6 + 6 layers, 512 numbers and 8 heads as the base model of 2017.</p>
  <table class="r-num"><thead><tr><th>Part</th><th>Weights</th></tr></thead><tbody><tr><th>Word table</th><td>29.7 million</td></tr><tr><th>Reader</th><td>18.9 million</td></tr><tr><th>Writer</th><td>25.2 million</td></tr></tbody></table>
  <p>The writer is heavier, because each of its layers has one more part: the bridge to the notes.</p>
  <h3>Try it</h3><pre><code><i># pip install sentencepiece</i>
from transformers import (
  AutoTokenizer as T,
  AutoModelForSeq2SeqLM as M)

n = "Helsinki-NLP/opus-mt-en-de"
<i># the weights in a new file format</i>
r = {"revision": "refs/pr/5"}
tok = T.from_pretrained(n, **r)
model = M.from_pretrained(n, **r)

x = tok("I love you.",
  return_tensors="pt")
y = model.generate(**x)
tok.decode(y[0],
  skip_special_tokens=True)
<i># Ich liebe dich.</i></code></pre>
  <p class="take">Encoder: reads all, writes nothing. Decoder: writes, and looks at the notes.</p>`},

 {lv:'Starter',tone:'ask',lab:'cover',t:'Cover a word, and see',p:'The writer knows only the notes. What is covered is lost.',deep:`
  <h3>What you see</h3><p>The covered word is hidden from both halves. All eight answers are what the model really wrote. The English line is our own translation back, word by word, so that you see the mistakes.</p>
  <h3>Three things to notice</h3><ul><li><b>The order changes.</b> “every morning” stands at the end in English. In German it comes before the milk. The writer does not copy from left to right. It takes the note that it needs next.</li><li><b>One note depends on the others.</b> Cover “brother”, and “drinks” turns from a verb into a thing. The reader reads both ways, so each note knows its neighbours.</li><li><b>Some losses are silent.</b> Cover “cold”, and the answer is perfect German. Nothing tells you that a word is missing.</li></ul>
  <h3>Where it bites</h3><p>The same happens when a text is cut at a length limit before it reaches the model. The answer is smooth and sure, and the lost part is not mentioned. So check the length of the input, not only the look of the output.</p>
  <h3>How the covering works</h3><p>The tokenizer gives a mask with one number for each token: 1 means “may be looked at”. We set one of them to 0.</p>
  <pre><code><i># model and tok from the last card</i>
s = ("My brother drinks cold "
     "milk every morning.")
x = tok(s, return_tensors="pt")
x["attention_mask"][0, 1] = 0
<i># "brother" is hidden now</i>
y = model.generate(**x, num_beams=1)</code></pre>
  <p class="take">The writer cannot know more than the notes say.</p>`},

 {lv:'Starter',tone:'ask',time:'noon',scene:'typist',t:'Without notes it invents',p:'We cut the bridge. The German stays good, but it is about nothing.',deep:`
  <h3>In plain words</h3><p>Take the notes away from a trained writer and say “write”. He knows the language, so he writes a nice sentence. It just has nothing to do with the letter.</p>
  <h3>What happened</h3><p>We set the look at the notes to zero in all six layers of the writer. The input was still the sentence about the cold milk. The answer was a sentence from an office: “The Commission has set this out in its report on the application of the directive on the safety of motor vehicles …”.</p>
  <p>Why a Commission? The writer falls back on what it has seen in training. Its training texts come from a large open collection of translations, and papers of the European Union are a well-known part of it.</p>
  <h3>With a first word</h3><table><thead><tr><th>We gave</th><th>It wrote on (in English)</th></tr></thead><tbody><tr><th>Mein Bruder</th><td>My brother, who is nearby, is a good friend.</td></tr><tr><th>Die Katze</th><td>The cat is a small man who is near the place.</td></tr></tbody></table>
  <p>So the writer alone is a small language model. It guesses the next word from its own words. This is exactly the idea of GPT (day 19).</p>
  <h3>Where it bites</h3><p>In a RAG system the found pages are the notes. If the search finds nothing useful, the model can still write a good-looking answer. Good language is no proof of a good source (day 97).</p>
  <p class="take">The writer gives the language. The notes give the content.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'tables',t:'Three kinds of looking',p:'Inside the reader, inside the writer, and across the bridge.',deep:`
  <h3>One formula, three places</h3><p>All three are the same attention as on day 13. Only the owners of the query, the key and the value change.</p>
  <table><thead><tr><th>Where</th><th>Query</th><th>Key, value</th></tr></thead><tbody><tr><th>Reader</th><td>text</td><td>text, both ways</td></tr><tr><th>Writer</th><td>answer</td><td>answer, only backwards</td></tr><tr><th>Bridge</th><td>answer</td><td>the notes, all of them</td></tr></tbody></table>
  <p>The proper names: self-attention, masked self-attention and cross-attention. In the picture, the word “liebe” asks across the bridge. The thin lines show that the others do the same. Each word also looks at itself; we left that out.</p>
  <h3>Why no mask on the bridge?</h3><p>The mask hides the future of the answer. The English text is no secret: it is complete before the first German word is written.</p>
  <h3>One layer of each half</h3><pre><code><i># norms left out</i>
def reader_layer(x):
  x = x + look(x, x)
  return x + wide(x)

def writer_layer(y, notes):
  y = y + look(y, y, mask=True)
  y = y + look(y, notes)  <i># bridge</i>
  return y + wide(y)</code></pre>
  <p>This is a sketch: look(a, b) means that a asks and b answers. The “y +” is the skip line from yesterday.</p>
  <h3>Worked out once</h3><p>The notes do not change while the writer works. So their keys and values are made once and kept for all steps (day 21).</p>
  <p class="take">Self-attention: who are my neighbours? Cross-attention: what does the other text say?</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'rule',t:'It learns one step behind',p:'In training it gets the right answer, pushed by one place.',deep:`
  <h3>In plain words</h3><p>A teacher covers a poem with a card and moves it word by word. You say the next word, then you see the right one, and go on from there. Even if you were wrong, you go on with the right text.</p>
  <h3>How it works</h3><p>The writer gets the right German sentence with a start sign in front. So at each place it sees everything up to the word before, and must guess the next one. The mask hides the rest. This is called teacher forcing.</p>
  <pre><code><i># model and tok from card 2</i>
b = tok(text_target=
  "Mein Bruder trinkt.",
  return_tensors="pt").input_ids

f = (model.
  prepare_decoder_input_ids_from_labels)
a = f(b)
tok.convert_ids_to_tokens(a[0])
<i># &lt;pad&gt; ▁Mein ▁Bruder ▁trinkt .</i>
tok.convert_ids_to_tokens(b[0])
<i># ▁Mein ▁Bruder ▁trinkt . &lt;/s&gt;</i></code></pre>
  <p>This model uses its “pad” token as the start sign. The last token means “the end”.</p>
  <h3>Why it is fast</h3><p>In training all places are known, so all guesses are made in one pass. When the model really writes, each word has to wait for the one before.</p>
  <table class="r-num"><thead><tr><th>32 tokens</th><th>Time</th></tr></thead><tbody><tr><th>As in training, one pass</th><td>39 ms</td></tr><tr><th>Really writing, 32 steps</th><td>364 ms</td></tr></tbody></table>
  <p>And one long sentence gives 32 lessons, not one.</p>
  <h3>The weak side</h3><p>In training the writer never has to live with its own mistakes. In real use it does: one wrong word becomes part of what it reads next. The next card shows how strong that is.</p>
  <p class="take">GPT learns in the same way. Only the notes are missing.</p>`},

 {lv:'Intermediate',tone:'make',time:'morning',scene:'ink',t:'It listens to two voices',p:'We swapped the notes halfway. Its own words still counted.',deep:`
  <h3>In plain words</h3><p>You are in the middle of a sentence, and somebody gives you a new paper to read from. You finish the sentence so that it still sounds right. The start no longer fits, but you have said it already.</p>
  <h3>What we did</h3><p>Notes A: “My brother drinks cold milk every morning.” Notes B: “The old teacher reads a long book.” After two or three German words we took A away and gave B.</p>
  <ul><li><b>After 2 words:</b> it had written “Mein Bruder” and went on with “reads a long book”. The brother stayed, the teacher never came.</li><li><b>After 3 words:</b> it had already written “drinks”. So the brother drinks a long book.</li></ul>
  <h3>How much does each voice count?</h3><p>We let the model guess the next German token in 400 real sentence pairs, and took one voice away.</p>
  <table class="r-num"><thead><tr><th>It has</th><th>Loss</th><th>First guess right</th></tr></thead><tbody><tr><th>Both voices</th><td>1.93</td><td>64.5%</td></tr><tr><th>Notes, but no look at its own words</th><td>3.85</td><td>35.7%</td></tr><tr><th>Own words, no notes</th><td>4.71</td><td>25.4%</td></tr><tr><th>Own words, notes of another sentence</th><td>5.08</td><td>23.7%</td></tr></tbody></table>
  <p>Lower loss is better (day 8). Look at the last two rows: wrong notes are worse than no notes. (In the second row, each place still knows the one word before it, because that word is its input.)</p>
  <h3>Do it yourself</h3><pre><code><i># model and tok from card 2</i>
enc = model.get_encoder()
def read(s):
  return enc(**tok(s,
    return_tensors="pt"))

a = read("My brother drinks cold "
         "milk every morning.")
b = read("The old teacher reads "
         "a long book.")

y = model.generate(
  encoder_outputs=a, num_beams=1,
  max_new_tokens=4)
y = y[:, :-1]  <i># drop the end sign</i>
y = model.generate(
  encoder_outputs=b, num_beams=1,
  decoder_input_ids=y)
tok.decode(y[0],
  skip_special_tokens=True)
<i># Mein Bruder trinkt ein</i>
<i># langes Buch.</i></code></pre>
  <p class="take">What a model has written, it treats as true. This holds for chat models too.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'hedge',t:'Big reader, small writer',p:'The reader works once. The writer works again for every token.',deep:`
  <h3>In plain words</h3><p>In a restaurant you plan the menu once a day, but you wash plates after each guest. To save time, look at the plates.</p>
  <h3>Measured on our translator</h3><table class="r-num"><thead><tr><th>English tokens</th><th>Read all</th><th>Write one token</th></tr></thead><tbody><tr><th>9</th><td>8 ms</td><td>11 ms</td></tr><tr><th>33</th><td>14 ms</td><td>11 ms</td></tr><tr><th>97</th><td>25 ms</td><td>11 ms</td></tr></tbody></table>
  <p>Reading 97 tokens took 25 ms, writing 96 took more than a second.</p>
  <h3>Whisper used this</h3><p>Whisper turns speech into text. Its reader hears 30 seconds of sound at once, its writer writes the words. For the version “turbo”, OpenAI cut the writer from 32 layers to 4 and trained it a little more. The card of the model says: much faster, with a small loss in quality.</p>
  <table class="r-num"><thead><tr><th></th><th>Large-v3</th><th>Turbo</th></tr></thead><tbody><tr><th>Reader layers</th><td>32</td><td>32</td></tr><tr><th>Writer layers</th><td>32</td><td>4</td></tr><tr><th>All weights</th><td>1,543 million</td><td>809 million</td></tr><tr><th>Read once</th><td>9.4 s</td><td>9.4 s</td></tr><tr><th>Write one token</th><td>145 ms</td><td>26 ms</td></tr></tbody></table>
  <p>The picture shows 100 tokens: 9.4 + 14.5 seconds against 9.4 + 2.6. These are times on four processor cores. On a GPU the reading takes a much smaller part, so there you gain more.</p>
  <pre><code>from transformers import AutoConfig

for v in ("large-v3",
          "large-v3-turbo"):
  c = AutoConfig.from_pretrained(
    "openai/whisper-" + v)
  print(c.encoder_layers,
        c.decoder_layers)
<i># 32 32</i>
<i># 32 4</i></code></pre>
  <h3>Not the only one</h3><ul><li>Kasai and others (2020) translated with 12 reader layers and a single writer layer. It stayed about as good as 6 + 6, and was much faster.</li><li>Cohere Transcribe (March 2026) puts more than 90% of its 2 billion weights into the reader.</li></ul>
  <p class="take">Ask of every part: does it run once, or once for each token?</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'quilt',t:'One stack can do both',p:'Put text and answer in one row, and the bridge comes for free.',deep:`
  <h3>How to read it</h3><p>Four words of text, four words of answer. Each row is a word that looks. A coloured field means: it may look there. Blue is the reader, yellow the bridge, red the writer.</p>
  <h3>The idea of GPT</h3><p>Write the text and the answer one after the other in one stream. The answer looks back, and there stands the text. So the yellow piece, the bridge, is now a part of normal self-attention. No second stack, no extra part in the layer.</p>
  <h3>What is lost</h3><p>Only the upper half of the blue square. The words of the text can no longer look ahead. Day 1 showed what that means: “bank” is worked out before the clue has come.</p>
  <h3>Count the looks</h3><pre><code>import torch

def looks(s, t, one_stack):
  m = torch.ones(s+t, s+t).tril()
  if not one_stack:
    m[:s, :s] = 1
  return int(m.sum())

looks(4, 4, False)      <i># 42</i>
looks(4, 4, True)       <i># 36</i>
looks(100, 100, False)  <i># 25050</i>
looks(100, 100, True)   <i># 20100</i></code></pre>
  <p>This is for one head in one layer. A real library often works out the whole square and hides a part of it.</p>
  <h3>The mix</h3><p>You can keep one stack and still open the upper half of the blue square. PaliGemma, a model for pictures, does this: picture and question are read both ways, the answer only backwards. The name is “prefix LM”.</p>
  <h3>Which is better?</h3><p>Wang and others (2022) trained large models of these kinds and compared them on tasks they had not practised. Straight after the first training, the one-stack model was best. After extra training on many tasks, models that read the input both ways were best. So there is no winner for all cases.</p>
  <h3>Why chat models took one stack</h3><p>In a chat, question and answer take turns. With one stream, everything that was read stays valid, and a new message is just added at the end. An encoder would have to read the longer text again.</p>
  <p class="take">A decoder-only model did not lose the bridge. It has moved into self-attention.</p>`},

 {lv:'Advanced',tone:'cc',time:'night',scene:'isles',t:'The halves went separate ways',p:'GPT kept the writer, BERT the reader. T5 kept both.',deep:`
  <h3>One plan, three families</h3><table><thead><tr><th>Model</th><th>Half</th><th>Learns by</th></tr></thead><tbody><tr><th>GPT, June 2018</th><td>Writer, without the bridge</td><td>guessing the next word (day 19)</td></tr><tr><th>BERT, October 2018</th><td>Reader</td><td>filling gaps (day 18)</td></tr><tr><th>T5, October 2019</th><td>Both</td><td>writing out what was cut from a text</td></tr></tbody></table>
  <h3>When would you choose which?</h3><table><thead><tr><th>Your job</th><th>A good first try</th></tr></thead><tbody><tr><th>Labels, search vectors, reranking</th><td>Reader only: one pass and done</td></tr><tr><th>Chat, code, many different tasks</th><td>Writer only</td></tr><tr><th>Speech to text, translation</th><td>Both: a complete input goes in, another text comes out</td></tr></tbody></table>
  <h3>Is “both” out of date?</h3><p>No, but it is rare for chat. In December 2025 Google brought out T5Gemma 2. It was not trained from zero: a finished one-stack model, Gemma 3, was turned into a reader and a writer. Google sees the gain in long texts, because a separate reader handles them. In speech, new models with two halves still appear, as the card before the last one shows.</p>
  <h3>Do not mix up the words</h3><ul><li><b>Encoder</b> is a network that reads both ways. The <code>encode()</code> of a tokenizer only makes ids (day 1).</li><li><b>Decoder</b> is the stack that writes. The <code>decode()</code> of a tokenizer only turns ids back into text.</li><li><b>Cross-encoder</b> has no bridge. It is a reader that gets two texts at once (day 162).</li></ul>
  <p class="take">Two questions sort any transformer: may its words look ahead? Does it look at a second text?</p>`},

 {kind:'quiz',tone:'chg',ask:[
  ['What does the reader hand to the writer?',[['One vector for the whole text',0,'That was the old way, before attention. Here each token has its own note.'],['A finished translation',0,'The reader writes no words. It only makes lists of numbers.'],['One list of numbers for each token',1,'Yes. The writer looks at all of them, for every word it writes.']]],
  ['The writer gets no notes at all. What happens?',[['It writes good language about something else',1,'Yes. Our model wrote about a Commission and its report.'],['It stops',0,'It still has its own words and its habits from training. That is enough to go on.'],['It writes random letters',0,'The language stayed clean. Only the content was invented.']]],
  ['GPT has no encoder. How can it use the text you give it?',[['A hidden encoder reads it first',0,'There is only one stack of layers.'],['The text stands in the same row, and the answer looks back at it',1,'Yes. The bridge has become a part of self-attention.'],['It cannot, it only knows its training',0,'It can. Your text is part of what it reads at each step.']]]]},

 {kind:'end',t:'Read, bridge, write',p:'The notes bring the content. The writer brings the language.'}
]});
}
