(()=>{
const $=s=>document.querySelector(s),mk=(n,c,t)=>{const e=document.createElement(n);if(c)e.className=c;if(t!=null)e.textContent=t;return e};
const P=new URLSearchParams(location.search),fixed=+P.get('unit'),picks=QUIZ.map(()=>[]),seen=QUIZ.map(()=>[]);let cur=0;
if(P.has('embed'))document.body.classList.add('embed');
if(fixed>=1&&fixed<=QUIZ.length){cur=fixed-1;if(P.has('embed'))$('.tabs').hidden=true}
QUIZ.forEach((u,n)=>{const b=mk('button','',`${n+1}. ${u.tab}`);b.type='button';b.onclick=()=>{cur=n;draw()};$('.tabs').append(b)});
function score(){const u=QUIZ[cur],p=picks[cur],o=seen[cur],n=u.q.filter((_,i)=>o[i]).length,ok=u.q.filter((x,i)=>o[i]&&p[i]==x[2]).length;
  $('.score').textContent=n?`정답을 확인한 ${n}문제 중 ${ok}문제를 맞혔습니다.`:'보기를 고른 뒤 정답을 확인해 보세요.';$('.again').disabled=!n&&!p.some(Boolean)}
function draw(){const u=QUIZ[cur],box=$('.qs');box.replaceChildren();$('.qt').textContent=u.title;$('.go').href=u.f+'.html';
  [...$('.tabs').children].forEach((b,k)=>b.setAttribute('aria-current',k==cur));const T=$('.tabs'),A=T.children[cur];T.scrollLeft=A.offsetLeft-T.offsetLeft-(T.clientWidth-A.offsetWidth)/2;
  u.q.forEach(([q,opts,ans,why],i)=>{const f=mk('fieldset'),btn=mk('button','reveal'),fb=mk('p','fb');btn.type='button';fb.id='a'+i;btn.setAttribute('aria-controls',fb.id);f.append(mk('legend','',`${i+1}. ${q}`));
    const bs=opts.map((o,k)=>{const b=mk('button','opt');b.type='button';b.append(mk('span','no','①②③'[k]),mk('span','',o),mk('span','mark'));
      b.onclick=()=>{if(seen[cur][i])return;picks[cur][i]=k+1;show();score()};f.append(b);return b});
    // 정답은 버튼을 눌러 펼쳤을 때만 표시한다
    function show(){const p=picks[cur][i],on=!!seen[cur][i];bs.forEach((b,k)=>{const me=k+1==p,right=on&&k+1==ans;
        b.className='opt'+(right?' ok':on&&me?' no-ok':me?' pick':'');b.setAttribute('aria-pressed',me);b.setAttribute('aria-disabled',on);b.querySelector('.mark').textContent=right?(me?'내 선택 · 정답':'정답'):me?'내 선택':''});
      btn.textContent=on?'정답 숨기기':'정답 보기';btn.setAttribute('aria-expanded',on);fb.hidden=!on;
      fb.replaceChildren(mk('b','',(p?(p==ans?'맞았습니다. ':'틀렸습니다. '):'')+`정답은 ${'①②③'[ans-1]}입니다. `),why)}
    btn.onclick=()=>{seen[cur][i]=!seen[cur][i];show();score()};
    f.append(btn,fb);box.append(f);show()});score()}
$('.again').onclick=()=>{picks[cur]=[];seen[cur]=[];draw();$('.qs button').focus()};
draw();
})();
