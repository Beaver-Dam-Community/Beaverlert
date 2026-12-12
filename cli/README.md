# cli

실습 환경을 생성하고, 공격을 실행하고, 리소스를 삭제하는 `beaverlert` 명령줄 도구입니다. 저장소 루트의 `./beaverlert`가 컨테이너 안에서 도구를 실행하므로 Terraform과 Python을 따로 설치할 필요가 없습니다.

구현 예정인 명령어:

| 명령어 | 기능 |
|---|---|
| `beaverlert apply <scenario>` | `infra/`를 기반으로 실습 인프라 생성 |
| `beaverlert attack <scenario> --pace human\|bot` | 공격자 호스트에서 공격 재생 시작 |
| `beaverlert destroy <scenario>` | 시나리오가 생성한 모든 리소스 삭제 |
