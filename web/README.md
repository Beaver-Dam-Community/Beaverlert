# web

`docker compose up -d`로 실행하는 Beaverlert 로컬 웹입니다(http://localhost:8080).

- **시나리오 페이지**: 브리핑, 실습 환경 상태, 실행할 `beaverlert apply / attack` 명령어
- **시험지**: **정답 채점** 버튼으로 열며, 시나리오의 `exam.yaml`에 정의된 객관식, 주관식, 공격 순서 맞추기 문제 제공
- **결과 페이지**: 점수, 문항별 해설, `beaverlert destroy` 명령어
