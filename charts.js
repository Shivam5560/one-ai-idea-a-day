// Numbers for "Living pictures": KPI tiles, lines, bars and before/after pairs.
// Every chart stands on paper, states its finding as the title, and has its numbers in a table below.
// Changes and totals are calculated from the data here, so the text cannot disagree with the picture.
const SERIES=['#2a5296','#d63c1a','#1f8a70','#b07a12','#7a4fb0'],OLD='#8d97a3'; // fixed order, passed validate_palette.js on #fffdf7; OLD = the comparison
const esc=v=>String(v).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const num=(v,unit='')=>v.toLocaleString('en-US',{maximumFractionDigits:2})+(unit==='%'?'%':unit?' '+unit:'');
const key=a=>a.length<2?'':`<p class="key">${a.map(([n,c])=>`<span><i style="background:${c}"></i>${esc(n)}</span>`).join('')}</p>`;
const table=(head,rows)=>`<details><summary>Show the numbers</summary><div class="scroll"><table><thead><tr>${head.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${esc(c)}</td>`:`<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div></details>`;
const sheet=(el,o,legend,head,rows)=>{el.classList.add('pap','chart');el.innerHTML=`<h3>${esc(o.title)}</h3>${key(legend)}<div class="plot"></div>${table(head,rows)}${o.source?`<small>${esc(o.source)}</small>`:''}`;return el.querySelector('.plot')};

/* kpiRow(el,[{label,value,unit,was,when,better:'up'|'down'}]): the change is value - was */
const kpiRow=(el,list)=>{el.classList.add('kpis');el.innerHTML=list.map(k=>{
  const d=k.was==null?0:k.value-k.was,ok=(d>0)===(k.better==='up');
  return`<div class="pap kpi"><span>${esc(k.label)}</span><b>${num(k.value,k.unit==='%'?'%':'')}${k.unit&&k.unit!=='%'?`<em>${esc(k.unit)}</em>`:''}</b>${k.was==null?'':d?`<small class="${ok?'ok':'bad'}"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="${d>0?'M6 1l5 9H1z':'M6 11L1 2h10z'}"/></svg>${num(Math.abs(d))}${k.unit==='%'?' points':''}${ok?'':', worse'}<i>was ${num(k.was,k.unit==='%'?'%':'')}${k.when?' '+esc(k.when):''}</i></small>`:'<small><i>No change</i></small>'}</div>`}).join('')};

/* rankChart(el,{title,rows:[[name,value]],unit,hot,source}): sorted, one colour, the row "hot" in coral */
const rankChart=(el,o)=>{const rows=[...o.rows].sort((a,b)=>b[1]-a[1]),top=Math.max(...rows.map(r=>r[1]))||1;
  sheet(el,o,[],[o.name||'Name',o.unit||'Value'],rows.map(r=>[r[0],num(r[1])])).innerHTML=`<div class="rows">${rows.map(r=>`<span>${esc(r[0])}</span><div><i style="width:${r[1]/top*100}%;background:${r[0]===o.hot?SERIES[1]:SERIES[0]}"></i><b>${num(r[1],o.unit==='%'?'%':'')}</b></div>`).join('')}</div>`};

/* pairChart(el,{title,rows:[[name,before,now]],names:['Before','Now'],unit,source}): one scale for all rows */
const pairChart=(el,o)=>{const n=o.names||['Before','Now'],top=Math.max(...o.rows.flatMap(r=>r.slice(1)))||1;
  sheet(el,o,[[n[0],OLD],[n[1],SERIES[0]]],[o.name||'Step',...n.map(x=>x+(o.unit?', '+o.unit:''))],o.rows.map(r=>[r[0],num(r[1]),num(r[2])])).innerHTML=`<div class="rows two">${o.rows.map(r=>`<span>${esc(r[0])}</span><div>${[1,2].map(j=>`<p><i style="width:${r[j]/top*100}%;background:${j>1?SERIES[0]:OLD}"></i><b>${num(r[j],o.unit)}</b></p>`).join('')}</div>`).join('')}</div>`};

/* lineChart(el,{title,labels,series:[{name,data,old}],unit,source}): one axis from zero, point or arrow keys to read a month */
const lineChart=(el,o)=>{const col=o.series.map((s,i)=>s.old?OLD:SERIES[o.series.slice(0,i).filter(x=>!x.old).length]);
  const plot=sheet(el,o,o.series.map((s,i)=>[s.name,col[i]]),[o.name||'Month',...o.series.map(s=>s.name)],o.labels.map((l,i)=>[l,...o.series.map(s=>num(s.data[i],o.unit))]));
  const max=Math.max(...o.series.flatMap(s=>s.data)),raw=max/4,mag=10**Math.floor(Math.log10(raw)),step=[1,2,2.5,5,10].map(m=>m*mag).find(m=>m>=raw),top=Math.ceil(max/step)*step,H=250,n=o.labels.length;let at=-1;
  const draw=()=>{const W=plot.clientWidth,l=14+Math.max(...Array.from({length:Math.round(top/step)+1},(_,i)=>num(i*step,o.unit==='%'?'%':'').length))*8,r=46,x=i=>l+(W-l-r)*(n<2?.5:i/(n-1)),y=v=>12+(H-42)*(1-v/top),every=Math.ceil(n/Math.max(2,Math.floor((W-l-r)/54))),ends=[];
    const text=(tx,ty,v,a='middle',b='')=>`<text x="${tx}" y="${ty}" text-anchor="${a}" ${b}>${esc(v)}</text>`;
    plot.innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" tabindex="0" role="img" aria-label="${esc(o.title)}. Arrow keys read each point.">${Array.from({length:Math.round(top/step)+1},(_,i)=>i*step).map(v=>`<path class="g" d="M${l} ${y(v)}H${W-r}"/>${text(l-8,y(v)+4,num(v,o.unit==='%'?'%':''),'end')}`).join('')}${o.labels.map((t,i)=>(n-1-i)%every?'':text(x(i),H-6,t)).join('')}
${at<0?'':`<path class="h" d="M${x(at)} 12V${y(0)}"/>`}${o.series.map((s,i)=>{const e=y(s.data[n-1]),free=ends.every(q=>Math.abs(q-e)>16);if(free)ends.push(e);return`<path class="l" stroke="${col[i]}" d="M${s.data.map((v,j)=>x(j)+' '+y(v)).join('L')}"/>${[...new Set([n-1,at])].filter(j=>j>=0).map(j=>`<circle cx="${x(j)}" cy="${y(s.data[j])}" r="4.5" fill="${col[i]}"/>`).join('')}${free?text(x(n-1)+10,e+5,num(s.data[n-1],o.unit==='%'?'%':''),'start','class="e"'):''}`}).join('')}</svg>${at<0?'':`<div class="tip" role="status" style="${x(at)>W/2?`right:${W-x(at)+12}px`:`left:${x(at)+12}px`}"><b>${esc(o.labels[at])}</b>${o.series.map((s,i)=>`<span><i style="background:${col[i]}"></i>${esc(s.name)}<b>${num(s.data[at],o.unit)}</b></span>`).join('')}</div>`}`;
    const svg=plot.firstElementChild,to=i=>{const f=document.activeElement===svg;at=i;draw();if(f)plot.firstElementChild.focus()};
    svg.onpointermove=svg.onpointerdown=e=>{const i=Math.max(0,Math.min(n-1,Math.round((e.clientX-svg.getBoundingClientRect().left-l)/(W-l-r)*(n-1))));if(i!==at)to(i)};
    svg.onpointerleave=()=>{if(at>=0)to(-1)};
    svg.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();to(at<0?(d>0?0:n-1):Math.max(0,Math.min(n-1,at+d)))}else if(e.key==='Escape')to(-1)}};
  let w=0;const ro=new ResizeObserver(()=>{if(plot.clientWidth!==w){w=plot.clientWidth;draw()}});ro.observe(plot);w=plot.clientWidth;draw()};
