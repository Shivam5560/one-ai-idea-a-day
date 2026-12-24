// Hero: a sunrise lake with five glass drops that merge into one and bend the view behind them.
// Two WebGL passes: LAKE draws the landscape into a picture, GLASS reads that picture and adds the drops.
// Without WebGL the same drops are plain CSS circles over the SVG landscape from scenes.js.
{
let cv=$('#gl');
const hero=$('#hero'),tags=$('#tags'),pull=$('#pull');
const NAMES=['Phone','Mail','Letters','Chat','Desk'];
const APART=[[-.21,-.17],[.05,-.235],[.29,-.1],[.2,.16],[-.09,.13]],SIZE=[.105,.095,.115,.1,.108];
tags.innerHTML=NAMES.map(n=>`<span class="tag">${n}</span>`).join('')+'<span class="tag" id="one">One inbox</span>';
const tag=$$('.tag',tags),one=$('#one');
const drops=NAMES.map(()=>({x:0,y:0,vx:0,vy:0}));
let W=1,H=1,cx=.7,cy=.4,k=1,sun=[1,.4,.15],apart=true,day=0,held=-1,ptr=[0,0],vis=true,t0=performance.now(),last=t0,scale=1,slow=0,raf=0,beat=.034; // beat: the shortest frame of this display

const LAKE=`precision highp float;
uniform vec2 R;uniform float T,D,A;uniform vec3 S;
float tri(float x){return abs(fract(x)-.5)*2.;}
float rdg(float x,float s){return .62*tri(x*1.1+s)+.25*tri(x*2.7+s*1.7)+.13*tri(x*6.1+s*2.3);}
float pil(vec2 p,vec2 c,float w,float r){p-=c;p.x-=clamp(p.x,-w,w);return length(p)-r;}
float aa(float d){return smoothstep(.0022,-.0022,d);}
const float HY=.64;
vec3 scene(vec2 p){
 float t=p.y/HY;vec3 c;
 vec3 top=mix(vec3(.60,.78,.85),vec3(.345,.765,.784),D),mid=mix(vec3(.80,.87,.86),vec3(.66,.88,.80),D),hor=mix(vec3(.98,.84,.75),vec3(1.,.905,.627),D);
 c=mix(top,mid,smoothstep(0.,.62,t));c=mix(c,hor,smoothstep(.5,1.,t));
 float ds=length(p-S.xy)-S.z;
 c=mix(c,vec3(1.,.93,.72),.30*aa(ds-S.z*.75)*D);c=mix(c,vec3(1.,.86,.60),.42*aa(ds-S.z*.34)*D);
 c=mix(c,mix(vec3(1.,.50,.36),vec3(1.,.40,.27),clamp((p.y-S.y)/S.z*.5+.5,0.,1.)),aa(ds));
 for(int i=0;i<4;i++){float f=float(i);float x=mod(f*.71+.35+T*(.008+.003*f),A+1.)-.5;float y=.10+.095*f+.02*sin(f*4.);
  float d=min(pil(p,vec2(x,y),.13+.03*f,.013),pil(p,vec2(x+.07,y+.021),.09,.010));c=mix(c,vec3(1.),.40*aa(d));}
 float r1=rdg(p.x*.55,.31),y1=HY-.03-.25*r1;float s1=sign(fract((p.x-(p.y-y1)*.5)*.605+.31)-.5);
 vec3 f1=mix(vec3(.56,.81,.79),vec3(.46,.72,.75),step(0.,s1));
 f1=mix(f1,vec3(.98,.99,.95),step(p.y,HY-.212+.026*tri(p.x*13.)+.012*tri(p.x*31.)));c=mix(c,f1,aa(y1-p.y));
 float r2=rdg(p.x*.8,1.93),y2=HY-.005-.15*r2;float s2=sign(fract((p.x-(p.y-y2)*.6)*.88+1.93)-.5);
 c=mix(c,mix(vec3(.27,.59,.66),vec3(.20,.50,.59),step(0.,s2)),aa(y2-p.y));
 float y3=HY-.028-.034*sin(p.x*2.3+.8)-.012*sin(p.x*7.);c=mix(c,vec3(.114,.388,.47),aa(y3-p.y));
 if(p.y>HY){float w=(p.y-HY)/(1.-HY);c=mix(vec3(.20,.60,.66),vec3(.059,.29,.388),pow(w,.75));
  float rx=p.x+sin(p.y*150.+T*2.)*.004*(1.+6.*w),ry=2.*HY-p.y;
  c=mix(c,vec3(.13,.43,.52),.55*aa((HY-.005-.15*rdg(rx*.8,1.93))-ry));
  for(int i=0;i<9;i++){float f=float(i);float hw=S.z*(1.-f*.085)*(.62+.38*sin(T*1.2+f*2.1));
   c=mix(c,vec3(1.,.86,.64),(.95-f*.09)*mix(.35,1.,D)*aa(pil(p,vec2(S.x+.012*sin(T*.8+f*1.7),HY+.022+f*.033),max(hw,.01),.0062)));}
 }
 vec3 ink=vec3(.043,.165,.235);float q0=.62*min(A,1.6);
 float yb=.80+.17*pow(max(p.x,0.)/q0,1.6)-.012*sin(p.x*9.);
 for(int i=0;i<9;i++){float f=float(i);float px=.02+f*.083*q0+.018*sin(f*5.1);float h=.15+.085*fract(sin(f*12.98)*437.5);
  float base=.82+.17*pow(max(px,0.)/q0,1.6);float q=(p.y-(base-h))/h;
  if(q>0.&&q<1.02){float sw=sin(T*.9+f)*.004*(1.-q);float st=q*4.;float w=h*.23*(floor(st)*.17+fract(st)*.42+.03);
   c=mix(c,mix(ink,vec3(.06,.22,.29),step(p.x,px+sw)),aa(abs(p.x-px-sw)-w));}}
 return mix(c,ink,aa(yb-p.y));}
void main(){gl_FragColor=vec4(scene(vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/R.y),1.);}`;

const GLASS=`precision highp float;
uniform vec2 R;uniform float A,K,F;uniform vec3 B[5];uniform vec4 Q;uniform sampler2D X,Y;
vec3 scene(vec2 p){vec2 u=clamp(vec2(p.x/A,1.-p.y),0.,1.);return mix(texture2D(X,u).rgb,texture2D(Y,u).rgb,F);}
float map(vec2 p){float d=1e3;for(int i=0;i<5;i++){float e=length(p-B[i].xy)-B[i].z;float h=max(K-abs(d-e),0.)/K;d=min(d,e)-h*h*K*.25;}return d;}
void main(){
 vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/R.y;vec3 c=scene(p);
 if(p.x>Q.x&&p.x<Q.z&&p.y>Q.y&&p.y<Q.w){
  float sh=map(p-vec2(.016,.06));c*=1.-.30*smoothstep(.055,-.09,sh);c+=vec3(1.,.8,.5)*.20*smoothstep(-.02,-.15,sh);
  float m=map(p);
  if(m<.004){
   vec2 e=vec2(.0025,0.);vec2 g=vec2(map(p+e.xy)-map(p-e.xy),map(p+e.yx)-map(p-e.yx))/.005;
   float t=clamp(-m/.092,0.,1.),q=1.-t;vec3 n=normalize(vec3(g*q,sqrt(max(1.-q*q,0.))+.02));
   vec2 o=g*(pow(q,2.2)*.21+q*.02);
   vec3 b=vec3(scene(p-o*.86).r,scene(p-o).g,scene(p-o*1.16).b);
   b=mix(b,vec3(1.),.10+.17*t);
   float s=dot(g,vec2(-.552,-.834));
   b*=1.-.26*pow(q,1.8)*max(-s,0.);
   b+=vec3(1.)*(pow(q,18.)*(.36+.55*abs(s))+pow(q,5.)*.34*max(s,0.)+pow(q,4.)*.16*max(-s,0.));
   b+=vec3(.25,.85,.95)*.26*smoothstep(.60,.80,q)*smoothstep(.96,.80,q)*max(-s,0.);
   b+=vec3(1.)*.95*pow(max(dot(n,normalize(vec3(-.42,-.62,.66))),0.),110.);
   c=mix(c,b,smoothstep(.0018,-.0018,m));
  }
 }
 gl_FragColor=vec4(c,1.);}`;

let gl=null,lake,glass,tex=[],fb=[],strip=0,strips=1,full=true,shot=[0,0];
const opt={antialias:false,alpha:false,powerPreference:'high-performance'};
try{gl=cv.getContext('webgl',{...opt,failIfMajorPerformanceCaveat:true});
  // no graphics chip: a smaller picture, and the lake in 16 strips
  if(!gl){const c2=cv.cloneNode();gl=c2.getContext('webgl',opt);if(gl){cv.replaceWith(c2);cv=c2;strips=16;scale=.9}}}catch(e){}
const prog=(src,names)=>{const p=gl.createProgram();
  for(const[ty,s]of[[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,src]]){const x=gl.createShader(ty);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x)||'shader');gl.attachShader(p,x)}
  gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error('link');const u={p};names.forEach(n=>u[n]=gl.getUniformLocation(p,n));return u};
if(gl){try{
  lake=prog(LAKE,['R','T','D','A','S']);glass=prog(GLASS,['R','A','K','F','B','Q','X','Y']);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  for(let i=0;i<3;i++){tex.push(gl.createTexture());fb.push(gl.createFramebuffer())}
}catch(e){console.warn('hero shader:',e.message);gl=null}}
const alloc=()=>{tex.forEach((t,i)=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,cv.width,cv.height,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
    gl.bindFramebuffer(gl.FRAMEBUFFER,fb[i]);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0)});full=true;strip=0};
const drawLake=(t,n,i)=>{gl.useProgram(lake.p);gl.bindFramebuffer(gl.FRAMEBUFFER,fb[2]);const y0=Math.floor(cv.height*i/n),y1=Math.floor(cv.height*(i+1)/n);gl.enable(gl.SCISSOR_TEST);gl.scissor(0,y0,cv.width,y1-y0);
  if(!i)shot=[t,day];gl.uniform2f(lake.R,cv.width,cv.height);gl.uniform1f(lake.T,shot[0]);gl.uniform1f(lake.D,shot[1]);gl.uniform1f(lake.A,W/H);gl.uniform3f(lake.S,sun[0],sun[1]+(1-shot[1])*(.72-sun[1]),sun[2]);gl.drawArrays(gl.TRIANGLES,0,3);gl.disable(gl.SCISSOR_TEST)};
// picture 0 fades to picture 1 while picture 2 is drawn strip by strip; then they change places
const turn=()=>{tex.push(tex.shift());fb.push(fb.shift())};
const paint=t=>{
  if(full||strips===1){drawLake(t,1,0);turn();if(full){drawLake(t,1,0);turn()}full=false;strip=0}
  else{drawLake(t,strips,strip);if(++strip>=strips){turn();strip=0}}
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.useProgram(glass.p);[0,1].forEach(i=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tex[i])});gl.activeTexture(gl.TEXTURE0);
  gl.uniform1i(glass.X,0);gl.uniform1i(glass.Y,1);gl.uniform1f(glass.F,strips===1?1:strip/strips);gl.uniform2f(glass.R,cv.width,cv.height);gl.uniform1f(glass.A,W/H);gl.uniform1f(glass.K,.105*k);
  gl.uniform3fv(glass.B,drops.flatMap((d,i)=>[d.x,d.y,SIZE[i]*k]));
  const xs=drops.map(d=>d.x),ys=drops.map(d=>d.y),m=.2*k+.04;gl.uniform4f(glass.Q,Math.min(...xs)-m,Math.min(...ys)-m,Math.max(...xs)+m,Math.max(...ys)+m+.06);gl.drawArrays(gl.TRIANGLES,0,3)};
const flat=()=>{gl=null;cv.style.opacity=0;hero.classList.add('flat');if(!$('.land',hero)){hero.insertAdjacentHTML('afterbegin',land('morning',{w:1400,h:720,sun:[880,250,100]}));cv.style.zIndex=1;$('.in',hero).style.zIndex=2}};
if(!gl)flat();
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();flat()});

const size=()=>{const r=hero.getBoundingClientRect();W=r.width;H=r.height;const a=W/H,wide=W>820;
  cx=wide?a*.735:a*.5;cy=wide?.40:.68;k=wide?Math.min(1,a*.62):Math.min(.72,a*1.05);sun=wide?[a*.575,.36,.15]:[a*.74,.53,.09];
  if(gl){const dpr=Math.min(devicePixelRatio||1,1.5)*scale;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);gl.viewport(0,0,cv.width,cv.height);alloc()}
  pull.style.transform=`translate(${cx*H}px,${(wide?.745:.925)*H}px) translate(-50%,0)`};
const home=(i,t)=>{const p=APART[i];if(apart)return[cx+(p[0]+.008*Math.sin(t*.9+i))*k,cy+(p[1]+.010*Math.cos(t*.8+i*2))*k];
  const a=i*1.2566+t*.22;return[cx+Math.cos(a)*.088*k,cy+Math.sin(a)*.078*k]};
const frame=now=>{
  raf=0;const real=(now-last)/1000,dt=Math.min(.033,real);last=now;if(real>.004)beat=Math.min(beat,real);const t=(now-t0)/1000;
  day+=((apart?0:1)-day)*Math.min(1,dt*1.15);
  let far=0;
  for(let i=0;i<5;i++){const d=drops[i],g=held===i?ptr:home(i,t),K1=held===i?260:(apart?62:46),C=held===i?26:7.5;
    for(let j=0;j<4;j++){const h=dt/4;d.vx+=((g[0]-d.x)*K1-d.vx*C)*h;d.vy+=((g[1]-d.y)*K1-d.vy*C)*h;d.x+=d.vx*h;d.y+=d.vy*h}
    const s=Math.hypot(d.x-cx,d.y-cy)/k,o=Math.max(0,Math.min(1,(s-.115)/.045));far=Math.max(far,o);
    tag[i].style.transform=`translate(${d.x*H}px,${d.y*H}px) translate(-50%,-50%)`;tag[i].style.opacity=o;
    if(!gl){tag[i].style.setProperty('--d',SIZE[i]*k*2*H+'px');tag[i].style.opacity=1}}
  one.style.transform=`translate(${cx*H}px,${cy*H}px) translate(-50%,-50%)`;one.style.opacity=Math.max(0,1-far*2.4);
  if(gl){paint(t);
    // a slow computer gets the lake in more strips first, then fewer pixels
    if(real>beat*1.6)slow++;else slow=Math.max(0,slow-1);if(slow>20){slow=0;if(strips<16)strips*=4;else if(scale>.45){scale*=.8;size()}}}
  if(vis&&!document.hidden&&!RM.matches)raf=requestAnimationFrame(frame)};
const kick=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}};
const settle=()=>{for(let i=0;i<5;i++){const h=home(i,0);drops[i]={x:h[0],y:h[1],vx:0,vy:0}}if(RM.matches)day=apart?0:1};
const set=v=>{apart=v;pull.textContent=v?'Put them together':'Pull them apart';if(RM.matches){full=true;settle()}kick()};
size();
let touched=false;
const intro=()=>{if(RM.matches)return set(false);apart=true;day=0;full=true;settle();pull.textContent='Put them together';kick();touched=false;setTimeout(()=>{if(!touched)set(false)},1600)};
intro();addEventListener('motion',intro);
pull.onclick=()=>{touched=true;set(!apart)};
const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/H,(e.clientY-r.top)/H]};
cv.onpointerdown=e=>{const p=at(e);let b=-1,bd=1e9;drops.forEach((d,i)=>{const q=Math.hypot(d.x-p[0],d.y-p[1])/SIZE[i]/k;if(q<bd){bd=q;b=i}});
  if(bd<1.35){touched=true;held=b;ptr=p;cv.setPointerCapture(e.pointerId);cv.classList.add('held');kick()}};
cv.onpointermove=e=>{if(held>=0)ptr=at(e)};
cv.onpointerup=cv.onpointercancel=()=>{held=-1;cv.classList.remove('held')};
cv.addEventListener('touchmove',e=>{if(held>=0)e.preventDefault()},{passive:false});
const heroRO=new ResizeObserver(()=>{size();kick()});heroRO.observe(hero);
const heroIO=new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)kick()});heroIO.observe(hero);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)kick()});
}
