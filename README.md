# TSummary_2

## 에이전트 팀 꾸리기: 움직이는 그림으로 보기

다섯 단원을 모션그래픽으로 정리했습니다. 그림을 누르면 재생 페이지가 열립니다.

**[전체 목록 열기](https://crystalmoon74.github.io/TSummary_2/)**

### 1. [LangGraph로 에이전트 워크플로 설계하기](https://crystalmoon74.github.io/TSummary_2/01-langgraph.html)

순서를 그래프로 그리는 방법과 다섯 가지 패턴 · [실습 노트북](<./에이전트 팀 꾸리기/LangGraph로 에이전트 워크플로 설계하기>)

[![LangGraph로 에이전트 워크플로 설계하기 흐름](docs/01-langgraph.svg)](https://crystalmoon74.github.io/TSummary_2/01-langgraph.html)

### 2. [고객 응대 에이전트 만들기](https://crystalmoon74.github.io/TSummary_2/02-customer-service.html)

문의를 알맞은 곳으로 보내는 라우팅과 평가 · [실습 노트북](<./에이전트 팀 꾸리기/고객 응대 에이전트 만들기>)

[![고객 응대 에이전트 만들기 흐름](docs/02-customer-service.svg)](https://crystalmoon74.github.io/TSummary_2/02-customer-service.html)

### 3. [뉴스레터 에이전트 만들기](https://crystalmoon74.github.io/TSummary_2/03-newsletter.html)

수집, 선별, 작성, 검수, 발행의 다섯 노드 · [실습 노트북](<./에이전트 팀 꾸리기/뉴스레터 에이전트 만들기>)

[![뉴스레터 에이전트 만들기 흐름](docs/03-newsletter.svg)](https://crystalmoon74.github.io/TSummary_2/03-newsletter.html)

### 4. [영화 추천 에이전트 만들기 (GraphRAG)](https://crystalmoon74.github.io/TSummary_2/04-movie-graphrag.html)

관계를 따라가 답을 찾는 지식 그래프 · [실습 노트북](<./에이전트 팀 꾸리기/영화 추천 에이전트 만들기>)

[![영화 추천 에이전트 만들기 (GraphRAG) 흐름](docs/04-movie-graphrag.svg)](https://crystalmoon74.github.io/TSummary_2/04-movie-graphrag.html)

### 5. [딥리서치 에이전트 만들기](https://crystalmoon74.github.io/TSummary_2/05-deep-research.html)

나눠서 조사하고 출처를 붙여 묶는 팀 · [실습 노트북](<./에이전트 팀 꾸리기/딥리서치 에이전트 만들기>)

[![딥리서치 에이전트 만들기 흐름](docs/05-deep-research.svg)](https://crystalmoon74.github.io/TSummary_2/05-deep-research.html)

### 핵심 내용 퀴즈

학습 목표에 맞춘 문제 63개입니다. 단원마다 11~14문제가 있습니다. 문제 아래의 "정답 보기"를 누르면 정답과 해설이 펼쳐집니다.

**[퀴즈 풀기](https://crystalmoon74.github.io/TSummary_2/quiz.html)** · [1. LangGraph](https://crystalmoon74.github.io/TSummary_2/quiz.html?unit=1) · [2. 고객 응대](https://crystalmoon74.github.io/TSummary_2/quiz.html?unit=2) · [3. 뉴스레터](https://crystalmoon74.github.io/TSummary_2/quiz.html?unit=3) · [4. 영화 추천](https://crystalmoon74.github.io/TSummary_2/quiz.html?unit=4) · [5. 딥리서치](https://crystalmoon74.github.io/TSummary_2/quiz.html?unit=5)

### 노션에 넣기

노션에서 `/임베드`(`/embed`)를 입력하고 아래 주소를 붙여 넣습니다. `?embed=1`을 붙이면 제목과 요약 없이 그림만 나옵니다.

```text
https://crystalmoon74.github.io/TSummary_2/01-langgraph.html?embed=1
https://crystalmoon74.github.io/TSummary_2/02-customer-service.html?embed=1
https://crystalmoon74.github.io/TSummary_2/03-newsletter.html?embed=1
https://crystalmoon74.github.io/TSummary_2/04-movie-graphrag.html?embed=1
https://crystalmoon74.github.io/TSummary_2/05-deep-research.html?embed=1
```

퀴즈는 아래 주소를 씁니다. `unit` 뒤의 숫자(1~5)를 바꾸면 그 단원의 문제만 나옵니다.

```text
https://crystalmoon74.github.io/TSummary_2/quiz.html?embed=1
https://crystalmoon74.github.io/TSummary_2/quiz.html?unit=1&embed=1
```

### 고치기

장면은 `tools/motion/units/`에, 퀴즈는 `tools/motion/quiz.js`에 있습니다. 고친 뒤 아래 명령을 실행하면 `docs/`가 다시 만들어집니다.

```bash
node tools/motion/build.mjs
```
