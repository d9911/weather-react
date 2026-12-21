<div align="center">
  <img src="../apps/web/public/favicon.svg" width="104" height="104" alt="Glasscast 로고">

  # Glasscast

  **유리 아래의 날씨.**

  살아 있는 3D 하늘, 반투명 유리 인터페이스, 작은 타입 기반 API. 4개 언어 지원.

  [English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md) · [한국어](README.ko.md)

  [![로컬 실행](https://img.shields.io/badge/%EB%A1%9C%EC%BB%AC%20%EC%8B%A4%ED%96%89-make%20dev-5b6cff?style=for-the-badge)](#빠른-시작)
  [![CI](https://github.com/d9911/weather-react/actions/workflows/ci.yml/badge.svg)](https://github.com/d9911/weather-react/actions/workflows/ci.yml)
  [![MIT](https://img.shields.io/badge/License-MIT-c9513e)](../LICENSE)

  ![React](https://img.shields.io/badge/React%2019-149ECA?logo=react&logoColor=white)
  ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
  ![three.js](https://img.shields.io/badge/three.js-000000?logo=threedotjs&logoColor=white)
  ![Sass](https://img.shields.io/badge/SCSS%20modules-CC6699?logo=sass&logoColor=white)
  ![Express](https://img.shields.io/badge/Express%205-222222?logo=express&logoColor=white)
  ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
  ![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
  ![FSD](https://img.shields.io/badge/Feature--Sliced%20Design-6C5CE7)

</div>

![브라우저에서 본 Glasscast, 다크 테마](images/desktop-en-dark.jpg)

<p align="center">
  <img src="images/phone-ru-light.jpg" width="220" alt="휴대폰, 러시아어 라이트 테마">
  <img src="images/phone-ko-dark.jpg" width="220" alt="휴대폰, 한국어 다크 테마">
</p>

## 주요 기능

| 날씨 | 할 일 | 애니메이션 |
| --- | --- | --- |
| 모든 도시의 현재, 24시간, 7일 예보. | PostgreSQL에 저장되는 간단한 목록. | AniList 인기작과 검색. |

- 예보에 맞춘 3D 하늘: 해 또는 달과 별, 유리 구름, 비, 눈, 안개, 번개.
- 배경색이 날씨와 시간대에 따라 바뀝니다.
- 영어, 러시아어, 스페인어, 한국어. 날짜와 시간은 선택한 언어 형식을 따릅니다.
- 라이트·다크 테마, °C·°F, 최근 도시. 모든 설정은 브라우저에 저장됩니다.
- 휴대폰, 키보드, 스크린 리더에서 사용할 수 있습니다.
- 앱(PWA)으로 설치할 수 있고, 오프라인에서도 마지막 예보를 보여 줍니다.

API 키가 필요 없습니다. 모든 데이터 소스가 공개되어 있습니다.

<p align="center">
  <img src="images/desktop-ru-light.jpg" width="49%" alt="러시아어 라이트 테마">
  <img src="images/anime-ko.jpg" width="49%" alt="한국어 애니메이션 페이지">
</p>

## 빠른 시작

Node.js 24 이상, Docker, `make`가 필요합니다.

```bash
make install
make dev
```

http://localhost:5173 을 여세요. `make dev`는 Docker에서 PostgreSQL을 띄우고 API와 웹 앱을 핫 리로드로 실행합니다.

서버처럼 전체 스택을 컨테이너로 실행하려면:

```bash
make up      # http://localhost:8080
make down
```

| 명령 | 설명 |
| --- | --- |
| `make dev` | Docker의 PostgreSQL, 핫 리로드 API와 웹 |
| `make up` / `make down` | Docker 전체 스택: nginx, API, PostgreSQL |
| `make check` | 타입, ESLint, Prettier, FSD 규칙, 단위 테스트 (CI와 동일) |
| `make format` | Prettier와 ESLint 자동 수정 |
| `make build` | 프로덕션 빌드 |
| `make deploy-vercel` | 웹 앱을 Vercel에 배포 |
| `make purge` | node_modules, 빌드, Docker 컨테이너·이미지, 데이터베이스 볼륨 삭제 |

인자 없이 `make`를 실행하면 전체 목록이 나옵니다.

## API

API는 공개 서비스를 프록시하고, 모든 데이터를 zod로 검증하며, 응답을 캐시합니다.

| 엔드포인트 | 소스 | 캐시 |
| --- | --- | --- |
| `GET /api/weather?lat&lon` | [Open-Meteo](https://open-meteo.com) 예보 | 10분 |
| `GET /api/geo/search?q&lang` | Open-Meteo 지오코딩 | 24시간 |
| `GET /api/anime?q&page` | [AniList](https://anilist.co) GraphQL | 30분 |
| `GET POST PATCH DELETE /api/todos` | PostgreSQL | 없음 |
| `GET /api/health` | 상태 확인 | 없음 |

```bash
curl "localhost:3003/api/geo/search?q=seoul&lang=ko"
curl "localhost:3003/api/weather?lat=37.57&lon=126.98"
curl -X POST localhost:3003/api/todos -H 'content-type: application/json' -d '{"title":"우산 사기"}'
```

잘못된 입력에는 상세 내용과 함께 400을 반환합니다. 외부 서비스가 느리거나 실패하면 8초 후 502를 반환하며, 요청이 멈춰 있지 않습니다. 데이터베이스가 없어도 API는 동작하고, `/api/todos`만 503을 반환합니다.

## 기능 프로필

변수 하나로 코드를 지우지 않고 기능 전체를 켜고 끌 수 있습니다.

```bash
VITE_FEATURE_PROFILE=production    # 기본값
VITE_FEATURE_PROFILE=development   # apps/web/.env.development에 설정됨
```

표는 `apps/web/src/shared/config/features.ts`에 있습니다. 개발 모드에서는 `/?sky=snow&night`로 원하는 하늘을 미리 볼 수 있습니다.

## 배포

이미지는 어떤 컨테이너 호스트나 Kubernetes에서도 바로 쓸 수 있습니다. 웹 이미지는 빌드 결과를 제공하고 `/api`를 프록시하는 nginx입니다. API 이미지는 root가 아닌 사용자로 실행되며 헬스 체크가 있습니다.

Vercel에 배포하려면 `VITE_API_URL`에 공개 API 주소를 지정하고 `make deploy-vercel`을 실행하세요. Vercel은 프런트엔드만 호스팅합니다.

## 개발

| 코드 | 역할 |
| --- | --- |
| `apps/web/src/app/` | 라우터, 레이아웃, 프로바이더, 디자인 토큰 |
| `apps/web/src/pages/` | 날씨, 할 일, 애니메이션, 404 |
| `apps/web/src/widgets/` | 헤더, 3D 히어로, 예보, 상세 정보, 할 일 보드, 애니메이션 그리드 |
| `apps/web/src/features/` | 도시 검색, 위치, 언어, 단위, 테마, 할 일·애니메이션 동작 |
| `apps/web/src/entities/` | 날씨, 도시, 할 일, 애니메이션: 타입, 쿼리, 작은 UI |
| `apps/web/src/shared/` | HTTP 클라이언트, 설정, i18n, UI 키트, SCSS 믹스인 |
| `apps/api/src/modules/` | 리소스별 라우터 |
| `apps/api/src/lib/` | 캐시, 외부 요청, 오류, 요청 로그 |
| `deploy/` | 전체 스택용 Docker Compose |

웹 앱은 [Feature-Sliced Design](https://feature-sliced.design)을 따릅니다. import는 레이어 아래 방향으로만 가고, 다른 슬라이스는 `index.ts`를 통해서만 접근합니다. ESLint가 깊은 import를 막고 [Steiger](https://github.com/feature-sliced/steiger)가 구조를 검사합니다.

스타일은 컴포넌트 옆의 SCSS 모듈이며 공통 토큰과 믹스인을 사용합니다. three.js는 지연 로드됩니다. 첫 화면은 gzip 기준 약 125 kB이고, 3D 장면은 숫자가 표시된 뒤에 나타납니다.

변경 사항은 [CHANGELOG.md](CHANGELOG.md)에 있습니다.

## 데이터

날씨와 지오코딩: [Open-Meteo](https://open-meteo.com) (CC BY 4.0). 애니메이션 데이터: [AniList](https://anilist.co).

## 라이선스

[MIT](../LICENSE) · Copyright © 2022–2026 d9911.
