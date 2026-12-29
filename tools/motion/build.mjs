// 실행: node tools/motion/build.mjs  →  docs/ 의 HTML과 README용 SVG를 다시 만든다
import fs from 'node:fs';import path from 'node:path';import{fileURLToPath}from'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)),out=path.join(here,'../../docs');
const rd=f=>fs.readFileSync(path.join(here,f),'utf8');
const files=fs.readdirSync(path.join(here,'units')).filter(f=>f.endsWith('.js')).sort();
const units=files.map(f=>{const src=rd('units/'+f);return{f:f.replace('.js',''),src,u:new Function(src+';return UNIT')()}});
const qz=rd('quiz.js'),Q=new Function(qz+';return QUIZ')();
const QN=Q.reduce((a,u)=>a+u.q.length,0);
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const css=rd('style.css'),eng=rd('engine.js'),ul=a=>'<ul>'+a.map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>';
const legend=`<ul class="legend page"><li class="llm"><i></i>LLM이 판단</li><li class="code"><i></i>코드가 처리</li><li class="human"><i></i>사람</li><li class="data"><i></i>자료와 결과</li></ul>`;
const shell=(title,desc,body)=>`<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="icon" href="data:,"><style>
${css}</style></head><body>
${body}
</body></html>
`;
fs.mkdirSync(out,{recursive:true});
units.forEach(({f,src,u},n)=>{
  const P=units[n-1],N=units[n+1];
  fs.writeFileSync(path.join(out,f+'.html'),shell(u.title,u.lead,`<main>
<div class="page"><a href="index.html">에이전트 팀 꾸리기</a><h1>${esc(u.title)}</h1><p class="lead">${esc(u.lead)}</p></div>
${legend}
<section class="player" aria-label="움직이는 그림">
<div class="tabs"></div>
<svg class="stage" viewBox="0 0 480 300" role="img"></svg>
<div class="cap"><b></b><p></p></div>
<div class="ctl"><button type="button" class="play">재생</button><button type="button" class="prev">이전</button><button type="button" class="next">다음</button><input type="range" min="0" max="1000" value="0" aria-label="장면 안에서 이동"></div>
</section>
<div class="page"><h2>이것만 기억하세요</h2><div class="sum"><div class="llm"><h3>LLM에게 맡긴 일</h3>${ul(u.llm)}</div><div class="code"><h3>코드로 정한 일</h3>${ul(u.code)}</div><div class="warn"><h3>주의할 점</h3>${ul(u.warn)}</div></div>
<details><summary>장면 설명을 글로 읽기</summary><ol>${u.scenes.map(s=>`<li><b>${esc(s.title)}</b><br>${esc(s.caps.map(c=>c[1]).join(' '))}</li>`).join('')}</ol></details>
<p><a href="quiz.html?unit=${n+1}">이 단원 퀴즈 풀기 (${Q[n].q.length}문제)</a></p>
<nav class="units"><span>${P?`이전 단원: <a href="${P.f}.html">${esc(P.u.title)}</a>`:''}</span><span>${N?`다음 단원: <a href="${N.f}.html">${esc(N.u.title)}</a>`:''}</span></nav></div>
</main>
<script>
${src}
${eng}</script>`));
  // README용 움직이는 그림. GitHub README에서는 스크립트가 돌지 않아 SVG 자체 애니메이션을 쓴다
  const C={llm:'#c2410c',code:'#0b6b87',human:'#7a5c00',data:'#566274'},k=u.flow.length,W=760,w=(W-20-(k-1)*26)/k,D=k*1.1+.8;
  let g='';u.flow.forEach(([t,kd],i)=>{const x=10+i*(w+26),c=C[kd],a=(i*1.1+.2)/D,b=(i*1.1+1.1)/D;
    g+=`<rect x="${x}" y="18" width="${w}" height="54" rx="${kd=='llm'?22:kd=='human'?9:3}" fill="${c}" fill-opacity=".1" stroke="${c}" stroke-width="2"${kd=='data'?' stroke-dasharray="5 3"':''}><animate attributeName="fill-opacity" dur="${D}s" repeatCount="indefinite" values=".1;.1;.34;.34;.1;.1" keyTimes="0;${a.toFixed(3)};${(a+.03).toFixed(3)};${b.toFixed(3)};${(b+.03).toFixed(3)};1"/></rect><text x="${x+w/2}" y="50" text-anchor="middle" font-size="15" font-weight="700" fill="#1c2430">${esc(t)}</text>`;
    if(i<k-1)g+=`<path d="M${x+w+3} 45h15" stroke="#5a6675" stroke-width="2"/><path d="M${x+w+24} 45l-8-5v10z" fill="#5a6675"/>`});
  g+=`<circle cy="80" r="5" fill="#1c2430"><animate attributeName="cx" dur="${D}s" repeatCount="indefinite" values="${[...u.flow.keys()].flatMap(i=>{const x=(10+i*(w+26)+w/2).toFixed(1);return[x,x]}).join(';')};${(10+(k-1)*(w+26)+w/2).toFixed(1)}" keyTimes="${[...u.flow.keys()].flatMap(i=>[(i?i*1.1+.2:0)/D,(i*1.1+.9)/D].map(v=>v.toFixed(3))).join(';')};1"/></circle>`;
  fs.writeFileSync(path.join(out,f+'.svg'),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 92" role="img" aria-label="${esc(u.flow.map(x=>x[0]).join(' → '))}" font-family="'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif"><rect width="${W}" height="92" rx="8" fill="#fff"/>${g}</svg>\n`);
});
fs.writeFileSync(path.join(out,'index.html'),shell('에이전트 팀 꾸리기','다섯 단원을 움직이는 그림으로 정리한 학습 페이지',`<main><h1>에이전트 팀 꾸리기</h1><p class="lead">다섯 단원을 움직이는 그림으로 정리했습니다. 단원마다 LLM에게 맡긴 일과 코드로 정한 일을 색과 모양으로 구분합니다.</p>${legend}<ol class="list">${units.map(({f,u},n)=>`<li><a href="${f}.html">${n+1}. ${esc(u.title)}</a><p>${esc(u.lead)}</p><img src="${f}.svg" alt="${esc(u.flow.map(x=>x[0]).join(' → '))}"></li>`).join('')}</ol><p><a href="quiz.html">핵심 내용 퀴즈 풀기 (${QN}문제)</a></p></main>`));
// 퀴즈 페이지
Q.forEach((u,n)=>{if(u.f!=units[n].f||u.q.length<5||u.q.some(x=>x[1].length!=3||![1,2,3].includes(x[2])))throw Error('퀴즈 형식 확인: '+u.f)});
fs.writeFileSync(path.join(out,'quiz.html'),shell('에이전트 팀 꾸리기 퀴즈',`다섯 단원의 핵심 내용을 확인하는 ${QN}문제`,`<main>
<div class="page"><a href="index.html">에이전트 팀 꾸리기</a><h1>핵심 내용 퀴즈</h1><p class="lead">다섯 단원, 모두 ${QN}문제입니다. 문제 아래의 정답 보기를 누르면 정답과 해설이 펼쳐집니다.</p></div>
<section class="player"><div class="tabs"></div><div class="quiz"><h2 class="qt"></h2><div class="qs"></div>
<div class="qend"><span class="score" role="status"></span><a class="go" target="_blank" rel="noopener">그림으로 복습하기</a><button type="button" class="again">다시 풀기</button></div></div></section>
</main>
<script>
${qz}
${rd('quiz-ui.js')}</script>`));
fs.writeFileSync(path.join(out,'.nojekyll'),'');
console.log(units.map(x=>`${x.f}: 장면 ${x.u.scenes.length}개`).join('\n'));
