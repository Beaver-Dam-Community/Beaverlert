# scenarios

시나리오마다 폴더 하나를 사용합니다. 새 시나리오를 만들 때는 `_template/`을 복사하세요.

```
scenarios/<scenario-id>/
├── scenario.yaml   # 메타데이터: 제목, 난이도, 클라우드, 소요 시간, MITRE ATT&CK 기법
├── README.md       # 시나리오 페이지에 표시할 브리핑(정답이나 공격 경로 제외)
├── infra/          # 실습 환경을 생성하는 IaC(Terraform), `beaverlert apply`에서 사용
├── attack/         # 실행 순서와 시간이 정의된 공격 플레이북, `beaverlert attack`에서 사용
└── exam.yaml       # 문제, 정답, 해설이 담긴 시험지, 웹에서 사용
```
