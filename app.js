// Home screen, reader, saved progress and "Ask Claude". A day file calls DAY(n,{...}); its form is in guide.md.
const DAYS={},DAY=(n,def)=>{DAYS[n]=def};
/* a picture with states: it starts at the first one, walks to the last one once, and stops as soon as the reader presses */
const states=(ctl,names,show,ms=1700)=>{let user=false;const ui=btns(ctl,names,i=>{user=true;show(i)}),end=names.length-1,first=RM.matches?end:0;ui.show(first);show(first);
  return runner(async s=>{if(RM.matches){if(!user){ui.show(end);show(end)}return}for(let i=0;i<=end;i++){if(user)return;ui.show(i);show(i);await s.w(ms)}})};
/* the tile on the phone opens index.html?tile: one card fills it, and the stack moves up and down */
const TILE=new URLSearchParams(location.search).has('tile');root.classList.toggle('tile',TILE);
/* the day by date, on the phone's own calendar. Before START, or without it, the last ready day counts */
const dayNo=(start,now=new Date())=>{const[y,m,d]=start.split('-').map(Number);return Math.floor((Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())-Date.UTC(y,m-1,d))/864e5)+1};
const today=()=>START?Math.max(1,Math.min(READY,dayNo(START))):READY,isOpen=n=>n>=1&&n<=(START?today():READY);
/* how many new days are left. Under five, the nightly task has stopped and the cover says so; not in the first nights, when the lead still grows */
const left=()=>START?READY-dayNo(START):99;
/* a sunflower: the sign for a finished day. 0 = later, 1 = the next one, 2 = done */
const flower=k=>`<svg viewBox="0 0 40 56" aria-hidden="true">${k?`<path d="M20 55V${k>1?22:32}" stroke="#0d4148" stroke-width="3" stroke-linecap="round"/><path d="M20 46q9-1 11-9q-10 0-11 9M20 50q-9-1-11-9q10 0 11 9" fill="#0d4148"/>`:'<path d="M20 55v-7" stroke="#0d4148" stroke-width="2.5" stroke-linecap="round"/><circle cx="20" cy="46" r="3.4" fill="#0d4148"/>'}${k===1?'<g class="h-bud"><path d="M20 36q-9-3-7-14q3 2 4 4q1-5 3-8q2 3 3 8q1-2 4-4q2 11-7 14z" fill="#e8431f"/></g>':''}${k>1?`<g>${range(12).map(i=>`<ellipse cx="20" cy="6.5" rx="3.4" ry="7.5" fill="${i%2?'#ffb81f':'#ffd257'}" transform="rotate(${i*30} 20 18)"/>`).join('')}<circle cx="20" cy="18" r="7" fill="#5a2549"/></g>`:''}</svg>`;

{
const W=WORLD.fields,PAD=n=>String(n).padStart(2,'0');

/* ---------- progress: this browser at once, the artifact's own store when it answers ---------- */
const KEY='one-ai-idea-a-day';let mine={};try{mine=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
let col=null,sure=false,busy=false;const dirty=new Set(),stored={};
const flat=r=>({card:+r.card||0,done:!!r.done,quiz:+r.quiz||0,at:+r.at||0});
const same=(a,b)=>!!a&&!!b&&JSON.stringify(flat(a))===JSON.stringify(flat(b));
const flush=async()=>{if(busy||!col||!sure)return;busy=true;try{while(dirty.size){const n=[...dirty][0];dirty.delete(n);if(same(mine[n],stored[n]))continue;const v=flat(mine[n]);await col.doc('day-'+n).set(v);stored[n]=v}}catch(e){}busy=false};
let wait=0;const save=(n,o)=>{mine[n]={...flat(mine[n]||{}),...o,at:Date.now()};try{localStorage.setItem(KEY,JSON.stringify(mine))}catch(e){}dirty.add(n);clearTimeout(wait);wait=setTimeout(flush,900);home()};
(async()=>{try{if(!window.claude?.use)return;const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]),id=await user?.id();if(!db||!id)return;col=db.collection('data/users/'+id);
  col.onSnapshot(s=>{s.docs.forEach(d=>{const n=+d.id.slice(4),r=flat(d.data()||{}),a=flat(mine[n]||{});if(!COURSE[n-1])return;stored[n]=r;mine[n]={card:r.at>a.at?r.card:a.card,done:a.done||r.done,quiz:Math.max(a.quiz,r.quiz),at:Math.max(a.at,r.at)}});
    if(!s.metadata.fromCache&&!sure){sure=true;Object.keys(mine).forEach(n=>{if(!same(mine[n],stored[n]))dirty.add(+n)});flush()}home()},()=>{col=null})}catch(e){}})();

/* ---------- home ---------- */
const hero=$('#hero'),done=n=>!!mine[n]?.done;
/* smaller mills, so that the sky stays free for the title */
const low=k=>({...W,far:(c,w,h,hy,s,o)=>W.far(c,w,h*k,hy,s,o)});
hero.insertAdjacentHTML('afterbegin',land('noon',{w:1440,h:820,seed:3,hy:.6,sun:[880,330,46],from:.53,...low(.55),near:(c,w,h)=>{const y=h*.6;return`<path fill="${c.m}" d="M0 ${h}V${y-14}Q${w*.3} ${y-34} ${w*.55} ${y-8}T${w} ${y-16}V${h}Z"/><path fill="${c.n}" d="M0 ${h}V${y+70}Q${w*.28} ${y+44} ${w*.52} ${y+66}T${w} ${y+50}V${h}Z"/><path fill="#fff" opacity=".07" d="${range(16).map(i=>{const a=(i-8)*230+w/2,t=v=>w/2+(v-w/2)*.45;return`M${t(a)} ${y+72}L${a} ${h}h110L${t(a+110)} ${y+72}Z`}).join('')}"/>`}}));
const list=()=>{$('#levels').innerHTML=PARTS.map((l,i)=>{const D=COURSE.filter(d=>d.lv===i),now=D.some(d=>d.n===today());return`<section class="band ${l.tone}"><details class="in"${now?' open':''}><summary><h2>${l.title}</h2><p>${l.line}</p><span class="h-span">Days ${D[0].n} to ${l.to}</span></summary><div class="pap h-days">${D.map(d=>{const x=`<b>${d.n}</b><span><strong>${d.t}</strong><small>${d.q}</small></span>`;return isOpen(d.n)?`<button class="h-day" data-n="${d.n}">${x}<span class="h-go"></span></button>`:`<div class="h-day">${x}${d.n===today()+1?'<span class="h-next">Next</span>':''}</div>`}).join('')}</div></details></section>`}).join('')};list();
$('#last').insertAdjacentHTML('afterbegin',land('dusk',{w:1440,h:340,seed:9,sun:[1090,150,40],from:.72,...low(.8)}));
const home=()=>{const open=COURSE.filter(d=>isOpen(d.n)),all=COURSE.filter(d=>done(d.n)).length,first=COURSE.find(d=>!done(d.n)),from=Math.floor((today()-1)/36)*36;
  $('#grid').innerHTML=COURSE.slice(from,from+36).map(d=>flower(done(d.n)?2:d===first?1:0)).join('');$('#grid').setAttribute('aria-label',`${all} of ${COURSE.length} days done`);
  $('#count').textContent=all?`${all} of ${COURSE.length} days in bloom`:'Each finished day grows a flower';
  const s=$('#start'),go=START?COURSE[today()-1]:open.find(d=>!done(d.n))||open[open.length-1];s.dataset.n=go.n;s.textContent=START?`Open today, day ${go.n}`:done(go.n)?`Read day ${go.n} again`:mine[go.n]?.card?`Go on with day ${go.n}`:`Start day ${go.n}`;
  $$('button.h-day').forEach(b=>{const n=+b.dataset.n,g=$('.h-go',b);g.textContent=done(n)?'Done':mine[n]?.card?'Go on':'Open';g.classList.toggle('ok',done(n))})};
home();
addEventListener('click',e=>{const b=e.target.closest('#start,button.h-day');if(b)location.hash='day-'+b.dataset.n});

/* ---------- reader ---------- */
const R=$('#reader'),track=$('#track'),mid=$('#mid'),prev=$('#prev'),next=$('#next');let day=null,at=-1,runs=[];
const loadDay=n=>DAYS[n]?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=`days/day-${PAD(n)}.js`;s.onload=ok;s.onerror=no;document.head.append(s)});
const pic=(sc,fns,seed)=>{sc.insertAdjacentHTML('afterbegin',land(sc.dataset.s,{seed,...W}));sc.insertAdjacentHTML('beforeend','<div class="st"></div><div class="ctl"></div>');return fns[sc.dataset.d]($('.st',sc),$('.ctl',sc),sc)};
const face=(c,i,d)=>{
  if(c.kind==='cover')return`<div class="face"><div class="f-pic"></div><div class="f-t"><h1>${c.t}</h1><p>${c.p}</p>${READY>9&&left()<5?`<p class="low">No new days have arrived, ${Math.max(0,left())} left. Check the internet, then the nightly task in Claude.</p>`:''}</div></div>`;
  if(c.kind==='end')return`<div class="face"><div class="f-pic"></div><div class="f-t"><h1>${c.t}</h1><p>${c.p}</p></div></div>`;
  if(c.kind==='quiz')return`<div class="face ${c.tone}"><div class="pap qz"></div></div>`;
  return`<div class="face ${c.tone}"><div class="lay">${c.lab?'<div class="pap lab"></div>':`<div class="scene" data-d="${c.scene}" data-s="${c.time}"></div>`}<div><h2>${c.t}</h2><p class="say1">${c.p}</p></div></div></div>`};
const quiz=(el,list,n)=>{let q=0,right=0,clean=true;const draw=()=>{const[t,a]=list[q];el.innerHTML=`<small>Question ${q+1} of ${list.length}</small><h3>${t}</h3>${a.map(x=>`<button class="qz-a">${x[0]}<span></span></button>`).join('')}<p class="qz-w" role="status"></p><button class="pill qz-n" hidden></button>`;clean=true;
    const w=$('.qz-w',el),nx=$('.qz-n',el);$$('.qz-a',el).forEach((b,i)=>b.onclick=()=>{const ok=a[i][1];b.classList.add(ok?'yes':'no');$('span',b).textContent=ok?'Right':'Not this';w.textContent=a[i][2];if(!ok){clean=false;return}if(nx.hidden&&clean)right++;nx.hidden=false;nx.textContent=q<list.length-1?'Next question':'See the result'});
    nx.onclick=()=>{if(++q<list.length)draw();else{el.innerHTML=`<small>Result</small><h3>${right} of ${list.length} right at the first try</h3><p>${right===list.length?'You have it. Swipe on.':'Swipe back to the card that was new, or go on.'}</p><p style="margin-top:16px"><button class="pill qz-n">Try again</button></p>`;$('.qz-n',el).onclick=()=>{q=right=0;draw()};save(n,{quiz:right})}}};draw()};

const build=n=>{const d=day=DAYS[n];at=-1;
  track.innerHTML=d.cards.map((c,i)=>`<section class="slide${c.kind==='cover'||c.kind==='end'?' full':''}" aria-label="Card ${i+1} of ${d.cards.length}">${face(c,i,d)}</section>`).join('');
  $('#seg').innerHTML=d.cards.map(()=>'<i></i>').join('');
  runs=$$('.slide',track).map((s,i)=>{const c=d.cards[i],sc=$('.scene',s);
    if(sc)return pic(sc,d.pics,i+1);
    if(c.lab)return d.pics[c.lab]($('.lab',s));
    if(c.kind==='quiz')return quiz($('.qz',s),c.ask,n);
    const p=$('.f-pic',s);if(c.kind==='cover')return d.pics[c.pic](p);
    return grown(p,n)})};
/* the last card: the flower of the day grows when the day is finished */
const grown=(p,n)=>{p.innerHTML=land('morning',{w:900,h:1100,seed:n+4,hy:.7,sun:[610,560,60],...low(.5),near:(c,w,h)=>`<path fill="${c.n}" d="M0 ${h}V${h*.74}Q${w*.3} ${h*.7} ${w*.55} ${h*.73}T${w} ${h*.71}V${h}Z"/><path fill="${c.k}" d="M0 ${h}V${h*.9}Q${w*.4} ${h*.86} ${w} ${h*.91}V${h}Z"/>`})+`<div class="g-f" style="position:absolute;left:50%;bottom:15%;width:min(34vw,190px,24vh);translate:-50% 0;transform-origin:50% 100%"></div>`;
  const f=$('.g-f',p),show=()=>{f.innerHTML=flower(done(n)?2:1)};show();f.grow=()=>{show();go(f,[{transform:'scale(.35)'},{transform:'scale(1.15)',offset:.65},{transform:'none'}],{duration:900})};return null};

const arrive=i=>{if(i===at||!day)return;at=i;const c=day.cards[i],S=$$('.slide',track);
  S.forEach((s,j)=>{s.inert=j!==i;const x=$('.scene',s)||$('.f-pic',s);x&&x.classList.toggle('on',j===i)});runs.forEach((r,j)=>j!==i&&r?.stop?.());
  $$('#seg i').forEach((e,j)=>e.classList.toggle('f',j<=i));$('#where').textContent=c.lv?`${c.lv}, ${i+1} of ${S.length}`:`${i+1} of ${S.length}`;
  prev.disabled=!i;next.disabled=i===S.length-1;label();const n=+R.dataset.n;if(i&&mine[n]?.card!==i)save(n,{card:i});
  const r=runs[i];if(r&&!r.did){r.did=1;setTimeout(()=>at===i&&r(),250)}};
const label=()=>{const c=day.cards[at],n=+R.dataset.n;mid.hidden=!(c.deep||c.kind==='cover'||c.kind==='end');mid.textContent=c.deep?'Go deeper':c.kind==='cover'?'Swipe to begin':done(n)?'Back to all days':'Finish day '+n;mid.classList.toggle('hot',c.kind==='end')};
const size=()=>TILE?track.clientHeight:track.clientWidth,place=()=>TILE?track.scrollTop:track.scrollLeft,move=(i,behavior)=>track.scrollTo({[TILE?'top':'left']:i*size(),behavior});
const to=i=>move(i,RM.matches?'instant':'smooth');
let raf=0;track.addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;arrive(Math.round(place()/size()))})},{passive:true});
let wide=0;new ResizeObserver(()=>{const w=size();if(day&&w&&wide&&w!==wide&&at>=0)move(at,'instant');wide=w}).observe(track);
prev.onclick=()=>to(at-1);next.onclick=()=>to(at+1);$('#close').onclick=()=>{location.hash=''};
mid.onclick=()=>{const c=day.cards[at],n=+R.dataset.n;if(c.deep)return deeper(c);if(c.kind==='cover')return to(1);if(done(n)){location.hash='';return}save(n,{done:true,card:0});$('.g-f',$$('.slide',track)[at]).grow();label()};
addEventListener('keydown',e=>{if(R.hidden||$('#deep').open||e.target.closest('input,textarea'))return;const d={ArrowRight:1,ArrowDown:TILE?1:0,ArrowLeft:-1,ArrowUp:TILE?-1:0,PageDown:1,PageUp:-1}[e.key];if(d){e.preventDefault();to(Math.max(0,Math.min(day.cards.length-1,at+d)))}else if(e.key==='Escape')location.hash=''});

const route=async()=>{const m=/^#day-(\d+)$/.exec(location.hash),n=m&&+m[1];
  if(!n||!isOpen(n)){if($('#deep').open)$('#deep').close();if(!R.hidden){R.hidden=true;$('#home').hidden=false;day=null;track.innerHTML='';home();$('#start').focus({preventScroll:true})}return}
  try{await loadDay(n)}catch(e){location.hash='';return}
  R.dataset.n=n;R.hidden=false;$('#home').hidden=true;build(n);const i=Math.min(day.cards.length-1,done(n)?0:mine[n]?.card||0);wide=size();move(i,'instant');arrive(i);track.focus({preventScroll:true})};
addEventListener('hashchange',route);

/* ---------- go deeper, and ask Claude ---------- */
const D2=$('#deep'),box=$('#ask'),out=$('#ask-o');let sample=null,stop=null,card=null;
const deeper=c=>{card=c;$('#deep-t').textContent=c.t;$('#deep-c').innerHTML=c.deep;out.textContent='';stop?.abort();D2.showModal();$('#deep-b').scrollTop=0;$$('[data-live]',D2).forEach(e=>day.pics[e.dataset.live](e));ready()};
const ready=async()=>{if(sample||!window.claude?.use)return;try{sample=await claude.use('sample')}catch(e){}box.hidden=!sample};
$('#deep-x').onclick=()=>D2.close();D2.onclick=e=>{if(e.target===D2)D2.close()};D2.onclose=()=>stop?.abort();
const ask=async t=>{if(!sample||!card)return;stop?.abort();const me=stop=new AbortController();out.textContent='Thinking...';
  const words=$('#deep-c').innerText.slice(0,5000);
  try{const r=await sample(`You help a software engineer who is learning how language models work and wants the ideas in simple words.\n\nToday's topic: ${COURSE[+R.dataset.n-1].t}. The card: "${card.t}. ${card.p.replace(/<[^>]+>/g,'')}"\n\nThe card's longer text:\n${words}\n\nThe request: ${t}\n\nAnswer in under 130 words. Short sentences, plain text only: no markdown, no headings, no asterisks. Use one concrete example. If the question rests on a wrong idea, say so first.`,{signal:me.signal,cache:false,modelTier:'default',onText:({text})=>{if(stop===me)out.textContent=text}});if(stop===me)out.textContent=r.text}
  catch(e){if(stop!==me||me.signal.aborted)return;if(e?.code==='not_granted'){box.hidden=true;sample=null;return}out.textContent=e?.text||(e?.code==='rate_limited'?'Your Claude limit is reached for now. Try again later.':'No answer came. Try again.')}};
[['Simpler, please','Explain this card again in much simpler words, with an everyday comparison.'],['In Hinglish','Explain this card in casual Hinglish (Hindi in Latin letters, with the technical terms in English).'],['Test me','Ask me one short question that checks whether I understood this card. Do not give the answer.']].forEach(([n,t])=>{const b=document.createElement('button');b.className='pill';b.textContent=n;b.onclick=()=>ask(t);$('#ask-c').append(b)});
$('#ask-f').onsubmit=e=>{e.preventDefault();const v=$('#ask-i').value.trim();if(v){ask(v);$('#ask-i').value=''}};

/* less motion: the reader decides */
const mv=[$('#move'),$('#move2')],tell=()=>{R.classList.toggle('rm',RM.matches);mv.forEach((b,i)=>{b.hidden=!mq.matches||(i&&!RM.matches);b.textContent=RM.matches?'Play the animations':'Stop the animations'})};tell();mq.addEventListener('change',tell);
mv.forEach(b=>b.onclick=()=>{const on=root.classList.toggle('move');try{localStorage.setItem('move',on?'1':'0')}catch(e){}tell();runs.forEach(r=>r&&(r.did=0));runs[at]?.()});
addEventListener('click',e=>{if(e.target.closest('.scene button'))root.classList.add('knows')});
/* the tile starts at today's card, and turns to the new day at midnight or when the phone comes back */
if(TILE){$('#close').setAttribute('aria-label','Earlier days');$('#close').innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  let shown=today();if(!location.hash)history.replaceState(null,'','#day-'+shown);
  const turn=()=>{if(!document.hidden&&today()!==shown){shown=today();list();home();location.hash='day-'+shown}};setInterval(turn,20000);document.addEventListener('visibilitychange',turn)}
route();
}
