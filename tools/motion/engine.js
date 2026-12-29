(()=>{
const NS='http://www.w3.org/2000/svg',$=s=>document.querySelector(s);
const cl=v=>Math.max(0,Math.min(1,v)),ez=p=>1-Math.pow(1-cl(p),3),io=p=>{p=cl(p);return p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2};
const svg=$('svg.stage');
function el(n,a,p){const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);(p||svg).append(e);return e}
// 장면은 시간 t(초)만으로 화면이 정해진다. 그래서 멈춤, 되감기, 끌어 옮기기가 모두 같은 함수로 된다
function Stage(){
  const fx=[],B={},E={};
  const gE=el('g',{}),gB=el('g',{}),gT=el('g',{});
  const vis=(e,o)=>fx.push(t=>e.setAttribute('opacity',(ez((t-(o.at||0))/.45)*(o.until==null?1:1-cl((t-o.until)/.35))).toFixed(3)));
  const lines=(p,x,y,s,z,w)=>{const a=String(s).split('\n'),h=z*1.3;a.forEach((l,i)=>{const n=el('text',{x,y:y+(i-(a.length-1)/2)*h+z*.35,'text-anchor':'middle','font-size':z,'font-weight':w||400},p);n.textContent=l});};
  const S={
    box(id,x,y,w,h,label,kind,o={}){
      const g=el('g',{class:kind},gB),rx=kind=='llm'?Math.min(h/2,20):kind=='human'?8:3;
      el('rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx,fill:'var(--bg)'},g);
      const r=el('rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx,fill:'var(--c)',stroke:'var(--c)'},g);
      if(kind=='data')r.setAttribute('stroke-dasharray','5 3');
      if(kind=='human')el('rect',{x:x-w/2+4,y:y-h/2+4,width:w-8,height:h-8,rx:5,fill:'none',stroke:'var(--c)','stroke-width':1},g);
      const n=String(label).split('\n').length;
      lines(g,x,o.sub?y-(8+(String(o.sub).split('\n').length-1)*6):y,label,o.z||15,700);
      if(o.sub)lines(g,x,y+n*7+4,o.sub,12);
      const b=B[id]={x,y,w,h,lit:[],dim:[]};
      fx.push(t=>{const a=ez((t-(o.at||0))/.45),out=o.until==null?1:1-cl((t-o.until)/.35);let l=0,d=1;
        for(const[s,e]of b.lit)l=Math.max(l,cl((t-s)/.25)*(e==null?1:1-cl((t-e)/.25)));
        for(const s of b.dim)d=Math.min(d,1-.72*cl((t-s)/.4));
        g.setAttribute('opacity',(a*out*d).toFixed(3));g.setAttribute('transform',`translate(0 ${((1-a)*8).toFixed(2)})`);
        r.setAttribute('fill-opacity',(.09+.2*l).toFixed(3));r.setAttribute('stroke-width',(1.6+2.2*l).toFixed(2))});
      return S},
    lit(id,a,b){B[id].lit.push([a,b]);return S},
    dim(id,a){B[id].dim.push(a);return S},
    edge(a,b,o={}){
      const p=B[a],q=B[b],mx=(p.x+q.x)/2,my=(p.y+q.y)/2,dx=q.x-p.x,dy=q.y-p.y,L=Math.hypot(dx,dy)||1,k=o.bend||0;
      const c=[mx-dy/L*k*2,my+dx/L*k*2];
      const hit=(r,u,v,m)=>{const ex=u-r.x,ey=v-r.y,s=Math.min((r.w/2+m)/Math.abs(ex||1e-6),(r.h/2+m)/Math.abs(ey||1e-6));return[r.x+ex*s,r.y+ey*s]};
      const s=hit(p,c[0],c[1],1),e=hit(q,c[0],c[1],7);
      const g=el('g',{},gE),P=el('path',{d:`M${s}Q${c} ${e}`,fill:'none',stroke:'var(--mute)','stroke-width':1.8},g),n=P.getTotalLength();
      const u=P.getPointAtLength(n-2),an=Math.atan2(e[1]-u.y,e[0]-u.x)*180/Math.PI;
      const A=el('path',{d:'M6 0L-4 -5L-4 5Z',fill:'var(--mute)',transform:`translate(${e}) rotate(${an})`},g);
      if(o.dash)P.setAttribute('stroke-dasharray','4 4');
      if(o.label){const m=P.getPointAtLength(n*(o.pos||.5));lines(g,m.x+(o.lx||0),m.y+(o.ly==null?-10:o.ly),o.label,12)}
      const at=o.at||0;
      fx.push(t=>{const r=ez((t-at)/.5),d=(o.dim==null?1:1-.75*cl((t-o.dim)/.4))*(o.until==null?1:1-cl((t-o.until)/.35));
        if(o.dash){g.setAttribute('opacity',r*d)}else{g.setAttribute('opacity',(r>0?1:0)*d);P.setAttribute('stroke-dasharray',`${n*r} ${n}`)}
        A.setAttribute('opacity',r>.9?1:0)});
      E[a+'>'+b]={P,n};return S},
    // 선을 따라 움직이는 꼬리표
    send(a,b,o={}){
      const{P,n}=E[a+'>'+b]||E[b+'>'+a],rev=!E[a+'>'+b],g=el('g',{class:o.k||'data'},gT),at=o.at||0,d=o.dur||.9;
      if(o.t){const w=o.w||Math.max(26,[...o.t].reduce((s,c)=>s+(c.charCodeAt(0)>255?12.5:7.4),0)+14);el('rect',{x:-w/2,y:-11,width:w,height:22,rx:11,fill:'var(--c)'},g);
        const x=el('text',{y:4.4,'text-anchor':'middle','font-size':12.5,'font-weight':700,style:'fill:var(--bg)'},g);x.textContent=o.t}
      else el('circle',{r:6,fill:'var(--c)'},g);
      fx.push(t=>{const p=(t-at)/d;if(p<0||p>1.12){g.setAttribute('opacity',0);return}
        const q=io(p),m=P.getPointAtLength(n*(rev?1-q:q));g.setAttribute('transform',`translate(${m.x.toFixed(1)} ${m.y.toFixed(1)})`);g.setAttribute('opacity',p>1?1-(p-1)/.12:Math.min(1,p*8+.2))});
      return S},
    note(x,y,s,o={}){const g=el('g',{class:o.k||''},gT);lines(g,x,y,s,o.z||13,o.w||400);if(o.k)g.querySelectorAll('text').forEach(n=>n.style.fill='var(--c)');vis(g,o);return S},
    bar(x,y,w,h,f,label,val,k,o={}){const g=el('g',{class:k},gB);const T=(xx,yy,s,a,b)=>{const n=el('text',{x:xx,y:yy,'text-anchor':a,'font-size':14,'font-weight':b},g);n.textContent=s;return n};
      T(x,y-8,label,'start',700);const v=T(x+w,y-8,val,'end',700);el('rect',{x,y,width:w,height:h,fill:'var(--soft)',stroke:'var(--line)'},g);const r=el('rect',{x,y,width:0,height:h,fill:'var(--c)'},g);
      vis(g,o);fx.push(t=>{const p=io((t-(o.at||0)-.3)/1.2);r.setAttribute('width',(w*f*p).toFixed(1));v.setAttribute('opacity',p>.98?1:0)});return S},
    // 점 하나의 이동 경로: [[시각,x,y,투명도,종류?],...]
    dot(keys,r=5){const c=el('circle',{r,fill:'var(--c)',class:'data'},gT);
      fx.push(t=>{let i=0;while(i<keys.length-1&&t>=keys[i+1][0])i++;const a=keys[Math.max(0,i-1)],b=keys[i],p=i?io((t-b[0])/.7):1;
        c.setAttribute('cx',(a[1]+(b[1]-a[1])*p).toFixed(1));c.setAttribute('cy',(a[2]+(b[2]-a[2])*p).toFixed(1));c.setAttribute('opacity',t<keys[0][0]?0:(a[3]+(b[3]-a[3])*p).toFixed(2));
        const k=b[4]||'data';if(c.getAttribute('class')!=k)c.setAttribute('class',k)});return S},
    render(t){fx.forEach(f=>f(t))}};
  return S}
const U=UNIT,tabs=$('.tabs'),play=$('.play'),seek=$('.ctl input'),capB=$('.cap b'),capP=$('.cap p');
let i=0,t=0,on=false,last=0,st;
U.scenes.forEach((s,n)=>{const b=document.createElement('button');b.type='button';b.textContent=`${n+1}. ${s.tab}`;b.onclick=()=>{open(n);go(true)};tabs.append(b)});
function draw(){st.render(t);const s=U.scenes[i];let c=s.caps[0];for(const x of s.caps)if(t>=x[0])c=x;if(capP.textContent!=c[1])capP.textContent=c[1];seek.value=t/s.dur*1000}
function open(n){i=n;t=0;svg.replaceChildren();st=Stage();const s=U.scenes[i];s.draw(st);capB.textContent=s.title;svg.setAttribute('aria-label',s.title+'. '+s.caps.map(c=>c[1]).join(' '));
  [...tabs.children].forEach((b,k)=>b.setAttribute('aria-current',k==i));const b=tabs.children[i];tabs.scrollLeft=b.offsetLeft-tabs.offsetLeft-tabs.clientWidth/2+b.offsetWidth/2;
  $('.prev').disabled=!i;$('.next').disabled=i==U.scenes.length-1;draw()}
function go(v){on=v;last=0;label();if(v)requestAnimationFrame(tick)}
function label(){play.textContent=on?'멈춤':t>=U.scenes[i].dur?'다시 보기':'재생'}
function tick(n){if(!on)return;if(last)t+=Math.min(.1,(n-last)/1000);last=n;const s=U.scenes[i];
  if(t>=s.dur+1.6&&i<U.scenes.length-1){open(i+1)}else if(t>=s.dur&&i==U.scenes.length-1){t=s.dur;draw();go(false);return}
  draw();requestAnimationFrame(tick)}
play.onclick=()=>{if(!on&&t>=U.scenes[i].dur)t=0;go(!on)};
$('.prev').onclick=()=>{open(i-1);go(true)};$('.next').onclick=()=>{open(i+1);go(true)};
seek.oninput=()=>{on=false;t=seek.value/1000*U.scenes[i].dur;draw();label()};
if(new URLSearchParams(location.search).has('embed'))document.body.classList.add('embed');
window.motion={count:U.scenes.length,show(n,f){on=false;open(n);t=U.scenes[n].dur*f;draw();label()}};
open(0);
if(matchMedia('(prefers-reduced-motion: reduce)').matches){t=U.scenes[0].dur;draw();label()}else go(true);
})();
