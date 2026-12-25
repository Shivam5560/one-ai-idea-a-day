// The gate. `node tools/check.mjs 2` opens every card of day 2, plays it, presses every button and looks for faults.
// `node tools/check.mjs 2 --publish` does the same and, only if nothing is wrong, opens the day: READY in course.js,
// a line in covered.md, and feed.json, which is what the phone downloads. `--feed` only writes feed.json again.
import{createServer}from'node:http';import{createHash}from'node:crypto';import{readFileSync as rd,writeFileSync as wr,readdirSync,mkdirSync,existsSync,rmSync}from'node:fs';import{extname,join}from'node:path';import{fileURLToPath}from'node:url';import vm from'node:vm';
const ROOT=fileURLToPath(new URL('..',import.meta.url)),at=f=>join(ROOT,f),pad=n=>String(n).padStart(2,'0');
const course=()=>vm.runInNewContext(rd(at('course.js'),'utf8')+';({READY,START,PARTS,COURSE})');
const feed=()=>{const{READY,START}=course(),files={};
  for(const f of['index.html','app.css','app.js','kit.css','kit.js','worlds.js','charts.js','course.js','fonts.css',...readdirSync(at('fonts')).filter(f=>f.endsWith('.woff2')).map(f=>'fonts/'+f),...readdirSync(at('lib')).filter(f=>f.endsWith('.js')).map(f=>'lib/'+f),...Array.from({length:READY},(_,i)=>`days/day-${pad(i+1)}.js`)])files[f]=createHash('sha256').update(rd(at(f))).digest('hex');
  wr(at('feed.json'),JSON.stringify({start:START,ready:READY,files},null,1)+'\n')};
if(process.argv.includes('--feed')){feed();process.exit()}
const N=+process.argv[2],publish=process.argv.includes('--publish'),bad=new Set(),note=new Set();
if(!N||!existsSync(at(`days/day-${pad(N)}.js`))){console.error('Usage: node tools/check.mjs <day> [--publish]. The file days/day-NN.js must exist.');process.exit(2)}
const{READY,COURSE}=course();if(!COURSE[N-1])bad.add(`course.js has no topic for day ${N}`);if(publish&&N>READY+1)bad.add(`day ${READY+1} comes first`);

const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2'};
const server=createServer((q,s)=>{const p=decodeURIComponent(q.url.split('?')[0]).slice(1)||'index.html';if(p.includes('..')||!existsSync(at(p))){s.writeHead(404).end();return}
  let b=rd(at(p));if(p==='course.js')b=String(b).replace(/const READY=\d+,START='[^']*'/,`const READY=${Math.max(N,READY)},START=''`);s.writeHead(200,{'content-type':MIME[extname(p)]||'text/plain'}).end(b)});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base=`http://127.0.0.1:${server.address().port}/`;
const{chromium}=await import('playwright-core');
const own=existsSync(at('.chrome'))?rd(at('.chrome'),'utf8').trim():'';/* written by tools/setup.sh */
const browser=await chromium.launch(own?{executablePath:own}:{channel:'chrome'});

/* runs in the page: every visible text of card i must be large enough, inside its frame, and not on top of another */
const look=i=>{const out=[],slide=document.querySelectorAll('.slide')[i],face=slide.querySelector('.face'),T=[];
  const w=document.createTreeWalker(face,NodeFilter.SHOW_TEXT);
  for(let n;n=w.nextNode();){const t=n.data.trim(),e=n.parentElement;if(!t||e.closest('style,script'))continue;
    let o=1;for(let p=e;p&&p!==slide;p=p.parentElement){const c=getComputedStyle(p);o*=+c.opacity;if(c.visibility==='hidden'||c.display==='none')o=0}if(o<.2)continue;
    const g=document.createRange();g.selectNodeContents(n);const r=g.getBoundingClientRect();if(r.width<1)continue;
    /* text that is scrolled out of sight inside a list is not on the screen */
    let gone=false;for(let p=e;p&&p!==face;p=p.parentElement){const c=getComputedStyle(p),q=p.getBoundingClientRect();if(/auto|scroll/.test(c.overflowY)&&(r.bottom>q.bottom+2||r.top<q.top-2))gone=true}if(gone)continue;
    const fs=parseFloat(getComputedStyle(e).fontSize)*(e.ownerSVGElement?e.getScreenCTM().a:1);if(fs<11.9)out.push(`text of ${fs.toFixed(1)}px: "${t.slice(0,40)}"`);
    for(let p=e;p&&p!==slide.parentElement;p=p.parentElement){const c=getComputedStyle(p),q=p.getBoundingClientRect(),hid=v=>v==='hidden'||v==='clip';
      if(hid(c.overflowX)&&(r.left<q.left-1.5||r.right>q.right+1.5)||hid(c.overflowY)&&(r.top<q.top-3||r.bottom>q.bottom+3)){out.push(`cut off: "${t.slice(0,40)}"`);break}}
    if(r.left<-1||r.right>innerWidth+1)out.push(`outside the screen: "${t.slice(0,40)}"`);
    T.push([t,r,e])}
  for(let a=0;a<T.length;a++)for(let b=a+1;b<T.length;b++){const[s,p,e]=T[a],[t,q,f]=T[b];if(e.contains(f)||f.contains(e))continue;
    const x=Math.min(p.right,q.right)-Math.max(p.left,q.left),y=Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top);
    if(x>3&&y>4&&x*y>.2*Math.min(p.width*p.height,q.width*q.height))out.push(`on top of each other: "${s.slice(0,30)}" and "${t.slice(0,30)}"`)}
  if(face.scrollHeight>face.clientHeight+2)out.push('SCROLL');return out};
/* the picture has come to rest when nothing in it changes for a while */
const rest=(page,i,quiet)=>page.evaluate(([i,quiet])=>new Promise(ok=>{const el=document.querySelectorAll('.slide')[i];let t=setTimeout(done,quiet);const cap=setTimeout(done,14000),m=new MutationObserver(()=>{clearTimeout(t);t=setTimeout(done,quiet)});m.observe(el,{subtree:true,childList:true,characterData:true,attributes:true});function done(){m.disconnect();clearTimeout(cap);clearTimeout(t);ok()}}),[i,quiet]);

const shots=at(`shots/day-${pad(N)}`);rmSync(shots,{recursive:true,force:true});mkdirSync(shots,{recursive:true});
async function open(size,tile,still){const ctx=await browser.newContext({viewport:size,deviceScaleFactor:still?1:1.5,reducedMotion:still?'reduce':'no-preference',hasTouch:tile}),page=await ctx.newPage(),tag=`${size.width}x${size.height}`;
  await page.route('**',r=>{if(r.request().url().startsWith(base))return r.continue();bad.add(`${tag}: asks the network for ${r.request().url().slice(0,90)}`);r.abort()});
  page.on('pageerror',e=>bad.add(`${tag}: script error: ${e.message}`));page.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|404/.test(m.text()))bad.add(`${tag}: console: ${m.text().slice(0,160)}`)});
  await page.goto(`${base}index.html${tile?'?tile':''}#day-${N}`);await page.evaluate(()=>document.fonts.ready);
  if(!await page.locator('.slide').count())throw Error('The day does not open. Is DAY(n,{pics,cards}) called with the right number?');return{page,tag,ctx}}
async function card(page,tag,i,still){
  const say=(w,l)=>l.forEach(m=>{if(m!=='SCROLL')bad.add(`${tag}, card ${i+1}, ${w}: ${m}`);else(tag==='422x741'&&kinds[i]==='pic'?bad:note).add(`${tag}, card ${i+1}: does not fit, it scrolls`)});
  await page.evaluate(i=>{const t=document.querySelector('#track');t.scrollTo({top:i*t.clientHeight,left:i*t.clientWidth,behavior:'instant'})},i);
  await page.waitForFunction(i=>!document.querySelectorAll('.slide')[i].inert,i);
  await rest(page,i,still?80:3300);say('at rest',await page.evaluate(look,i));
  if(!still)await page.screenshot({path:join(shots,pad(i+1)+'.png')});
  const S=page.locator('.slide').nth(i);
  if(kinds[i]==='quiz'){for(let q=0;q<deck.quiz.length;q++){const a=deck.quiz[q];await S.locator('.qz-a').nth(a.findIndex(x=>!x)).click();say('wrong answer',await page.evaluate(look,i));await S.locator('.qz-a').nth(a.findIndex(x=>x)).click();await S.locator('.qz-n').click()}say('result',await page.evaluate(look,i));return}
  const B=S.locator('.face button:visible:not([disabled])'),n=kinds[i]==='pic'?await B.count():0;
  for(let b=0;b<n;b++){await B.nth(b).click();await page.waitForTimeout(still?40:1300);say(`button ${b+1}`,await page.evaluate(look,i));
    if(!still&&b<n-1)await page.screenshot({path:join(shots,`${pad(i+1)}-${b+1}.png`)})}
  const I=S.locator('input:visible:not([type=range])'),fields=await I.count();
  for(let b=0;b<fields;b++){await I.nth(b).fill('Hello नमस्ते 🦜 unbelievable');await page.waitForTimeout(still?500:1500);say('own text',await page.evaluate(look,i));if(!still)await page.screenshot({path:join(shots,`${pad(i+1)}-own.png`)})}
  if(await page.locator('#mid').textContent()==='Go deeper'&&await page.locator('#mid').isVisible()){await page.locator('#mid').click();await page.waitForTimeout(still?40:600);
    (await page.evaluate(()=>{const b=document.querySelector('#deep-b'),o=[];if(b.scrollWidth>b.clientWidth+1)o.push('wider than the sheet');
      /* in the tile a sideways swipe turns the Home page */
      if(document.documentElement.classList.contains('tile'))b.querySelectorAll('*').forEach(e=>{if(e.scrollWidth>e.clientWidth+1&&/auto|scroll/.test(getComputedStyle(e).overflowX))o.push(`scrolls sideways, make it narrower: "${e.textContent.trim().slice(0,40)}"`)});b.querySelectorAll('p,li,td,th,h3').forEach(e=>{if(e.getBoundingClientRect().right>b.getBoundingClientRect().right+1)o.push(`cut off: "${e.textContent.slice(0,40)}"`)});b.querySelectorAll('[data-live]').forEach(e=>{if(!e.childElementCount)o.push(`the chart "${e.dataset.live}" is empty`)});return o})).forEach(m=>bad.add(`${tag}, card ${i+1}, Go deeper: ${m}`));
    if(!still)await page.screenshot({path:join(shots,`${pad(i+1)}-deep.png`)});await page.locator('#deep-x').click()}}

let kinds=[],deck={quiz:[]};
try{
  const first=await open({width:422,height:741},true,false);
  deck=await first.page.evaluate(n=>{const d=DAYS[n],words=s=>s.replace(/<[^>]+>/g,'').trim().split(/\s+/).length,o=[],c=d.cards,add=(b,m)=>b&&o.push(m);
    add(c.length<9||c.length>12,`${c.length} cards, 9 to 12 are allowed`);add(c[0].kind!=='cover','the first card is not a cover');add(c.at(-1).kind!=='end','the last card is not the end');
    add(c.filter(x=>x.kind==='quiz').length!==1||c.at(-2).kind!=='quiz','the card before the end must be the only quiz');
    const L=['Starter','Intermediate','Advanced'],lv=c.filter(x=>!x.kind).map(x=>L.indexOf(x.lv));add(lv.some(x=>x<0)||lv.some((x,i)=>x<lv[i-1])||new Set(lv).size<3,'the picture cards must go Starter, Intermediate, Advanced');
    c.forEach((x,i)=>{if(x.kind==='quiz')return;add(words(x.t)>7,`card ${i+1}: the title has ${words(x.t)} words, up to 5 is right`);add(words(x.p)>16,`card ${i+1}: the line has ${words(x.p)} words, up to 14 is right`);if(!x.kind){add(!x.deep,`card ${i+1}: no "deep"`);add(!d.pics[x.scene||x.lab],`card ${i+1}: no picture "${x.scene||x.lab}"`)}});
    const q=c.find(x=>x.kind==='quiz')?.ask||[];add(q.length!==3,'the quiz needs 3 questions');q.forEach((x,i)=>add(x[1].filter(a=>a[1]).length!==1||x[1].some(a=>!a[2]),`question ${i+1}: exactly one right answer, and a reason for each`));
    add(!d.src?.length,'no "src": say where the numbers and facts come from');
    /* the calendar: first day, last day of a year, first day of the next one */
    const D=(y,m,k)=>dayNo('2026-12-28',new Date(y,m-1,k,0,5));add(D(2026,12,28)!==1||D(2026,12,29)!==2||D(2027,12,27)!==365||D(2027,12,28)!==366||D(2026,12,27)!==0,'dayNo() counts the days wrong');
    return{bad:o,kinds:c.map(x=>x.kind||'pic'),quiz:q.map(x=>x[1].map(a=>a[1])),src:d.src,ideas:c.filter(x=>!x.kind).map(x=>x.t)}},N);
  deck.bad.forEach(m=>bad.add(m));kinds=deck.kinds;const all=kinds.map((_,i)=>i),jobs=[];
  /* real speed at the tile's size, shared by six pages; then the finished pictures at two more sizes */
  const lanes=[first,...await Promise.all(Array.from({length:5},()=>open({width:422,height:741},true,false)))];const queue=[...all];
  lanes.forEach(l=>jobs.push((async()=>{for(let i;(i=queue.shift())!==undefined;)await card(l.page,l.tag,i,false)})()));
  for(const[s,t]of[[{width:360,height:640},true],[{width:390,height:720},false],[{width:1280,height:800},false]])jobs.push((async()=>{const l=await open(s,t,true);for(const i of all)await card(l.page,l.tag,i,true)})());
  const R=await Promise.allSettled(jobs);R.forEach(r=>r.status==='rejected'&&bad.add('stopped: '+r.reason.message.split('\n')[0]));
  /* one picture with all cards, to look at */
  const files=readdirSync(shots).filter(f=>/^\d+(-\d)?\.png$/.test(f)).sort(),p=await browser.newPage({viewport:{width:1480,height:400}});
  await p.setContent(`<body style="margin:8px;display:grid;grid-template-columns:repeat(8,1fr);gap:8px;background:#444;font:12px sans-serif;color:#fff">${files.map(f=>`<div>${f.slice(0,-4)}<img style="width:100%;display:block" src="data:image/png;base64,${rd(join(shots,f)).toString('base64')}"></div>`).join('')}`);
  await p.screenshot({path:at(`shots/day-${pad(N)}.png`),fullPage:true});
}catch(e){bad.add('stopped: '+e.message.split('\n')[0])}
// everything is tested by now; closing the browser can hang, so it gets five seconds
await Promise.race([browser.close(),new Promise(r=>setTimeout(r,5e3))]);server.close();
// a wrong "day 55" is easy to write: the topic of each day that the text names stands here
const REF=[...new Set([...rd(at(`days/day-${pad(N)}.js`),'utf8').matchAll(/\bdays? (\d+)(?:(?: and| to|,) (\d+))?/gi)].flatMap(m=>[+m[1],+m[2]||0]).filter(n=>n&&n!==N))].sort((a,b)=>a-b);
if(/\b(TODO|XXX)\b|(?<!\w)\(X\)|<p>x<\/p>|<i># x<\/i>/.test(rd(at(`days/day-${pad(N)}.js`),'utf8')))bad.add('a placeholder is left in the text (TODO, XXX, (X) or a lone x)');
if(REF.length)console.log('refers to '+REF.map(n=>`day ${n} (${COURSE[n-1]?.t||'NO SUCH DAY'})`).join(', '));
note.forEach(m=>console.log('note  '+m));bad.forEach(m=>console.log('FAULT '+m));
if(bad.size){console.log(`\nDay ${N}: ${bad.size} faults. Nothing was published.`);process.exit(1)}
console.log(`Day ${N}: no faults. Now look at shots/day-${pad(N)}.png, and at shots/day-${pad(N)}/ for single cards.`);
if(publish){
  if(N>READY)wr(at('course.js'),rd(at('course.js'),'utf8').replace(/const READY=\d+/,`const READY=${N}`));
  const c=at('covered.md'),old=existsSync(c)?rd(c,'utf8'):'# Covered so far\n\nWritten by tools/check.mjs. Read it before you choose or write a topic: nothing is taught twice.\n',row=`\n## Day ${N}: ${COURSE[N-1].t}`,date=new Date().toLocaleDateString('sv',{timeZone:'Asia/Kolkata'});
  const keep=old.split(/(?=\n## Day )/).filter(s=>!s.startsWith(row+'\n'));wr(c,keep.join('').trimEnd()+`\n${row}\nMade ${date}. Ideas: ${deck.ideas.join('; ')}.\nSources: ${deck.src.join('; ')}\n`);
  feed();console.log(`Day ${N} is open.`)}
process.exit();
