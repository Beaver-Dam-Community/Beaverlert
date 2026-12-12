# Beaverlert
<img width="1372" height="453" alt="Beaverlert" src="https://github.com/user-attachments/assets/7236215f-3e70-4327-aae9-872ed2cefea1" />

<br>
<br>

![beaverlert](https://img.shields.io/badge/beaverlert-incident%20response%20%7C%20lab-c0392b?style=flat-square)
![terraform](https://img.shields.io/badge/terraform-IaC-7B42BC?style=flat-square&logo=terraform&logoColor=white)
![docker](https://img.shields.io/badge/docker-compose-2496ED?style=flat-square&logo=docker&logoColor=white)
![aws](https://img.shields.io/badge/cloud-AWS-FF9900?style=flat-square&logo=amazonwebservices&logoColor=white)
![license](https://img.shields.io/badge/license-Apache%202.0-blue?style=flat-square)
![PRs](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)

**한국어** | [English](README.en.md)

**클라우드 침해사고 대응 실습 환경: 취약한 인프라를 배포하고, 실제 공격을 재현한 뒤, 공격자의 침투 경로를 재구성하세요.**

Beaverlert는 침해사고 대응(IR) 실습용 오픈소스입니다.  내 환경에서 이미 무언가가 일어났고, 정확히 무슨 일이 있었는지 밝혀내는 것이 여러분의 임무입니다.

> 🚧 **현재 상태: 초기 개발 중.** 첫 번째 시나리오를 만들고 있습니다. 아직 실행할 수 있는 단계는 아닙니다.

## 어떤 목적의 오픈소스인가요?

대부분의 탐지 실습은 "알림을 잡았는가?"에서 끝납니다. 실제 침해사고 대응은 훨씬 더 많은 것을 묻습니다.

- 공격자는 어떻게 들어왔는가?
- 어떤 계정, 호스트, 클라우드 리소스를 건드렸는가?
- 어떤 순서로, 어떻게 이동했는가?
- 무엇을 가져가거나 바꿨는가?

Beaverlert는 알림 하나가 아니라 **공격의 전체 흐름**을 재구성했는지로 채점합니다.

## 사용 방법

준비물: Docker, 실습 전용 AWS 계정

```
git clone https://github.com/Beaver-Dam-Community/Beaverlert
cd Beaverlert
docker compose up -d # 웹 실행: http://localhost:8080
```

1. **시나리오 선택**: 웹에서 시나리오를 고르면 브리핑과 실행할 명령어가 나옵니다.
2. **인프라 생성과 공격 실행**: 공격을 시작하기 전에 탐지 환경을 먼저 준비하세요.
   ```
    ./beaverlert apply <시나리오> # 인프라 생성
    ./beaverlert attack <시나리오> # 공격 실행
   ```
3. **탐지와 대응**: 로그를 분석하고 위협에 대응합니다.
4. **시험 보기**: 시나리오 페이지의 **정답 채점** 버튼을 누르면 시험지가 열립니다. 객관식, 주관식, 공격 순서 맞추기 문제를 풉니다.
5. **결과 확인**: 점수와 문항별 해설을 확인합니다.
6. **리소스 삭제**
   ```
    ./beaverlert destroy <시나리오>
   ```

자세한 내용은 [docs/usage-flow.md](docs/usage-flow.md)를 참고하세요.

## 저장소 구조

```
Beaverlert/
├── scenarios/        # 시나리오별 폴더 (인프라, 공격 플레이북, 시험지)
│   └── _template/    # 새 시나리오를 만들 때 복사해서 사용
├── engine/           # 공격 재생 엔진
├── cli/              # beaverlert 명령: apply, attack, destroy
├── web/              # 로컬 웹 (Docker): 시나리오 페이지, 시험지, 채점
└── docs/             # 설계 문서, 시나리오 작성 가이드, 채점 방식
```

시나리오 하나의 구조는 [scenarios/README.md](scenarios/README.md)를 참고하세요.

## ⚠️ 주의사항

- Beaverlert는 **의도적으로 취약한** 인프라를 배포합니다. 운영 계정이 아닌 실습 전용 계정을 사용하세요.
- 실습 중에는 실제 클라우드 리소스가 생성되어 **비용이 발생**합니다. 실습이 끝나면 반드시 리소스를 삭제하세요.
- 직접 배포한 실습 환경에만 공격을 실행하세요.

## 기여하기

이제 막 시작한 프로젝트입니다. 시나리오 아이디어나 피드백은 [Issues](https://github.com/Beaver-Dam-Community/Beaverlert/issues)에 남겨 주세요.

## 라이선스

Apache-2.0

---

Made by the [Beaver Dam Community](https://github.com/Beaver-Dam-Community) 🦫
