# 탱글 · Tangle

광고 없이 피부·성형·치과 병원 정보와 규격별 공개 시술 가격, 탱글 AI 상담 도구를 제공하는 Next.js 웹·앱 서비스입니다.

## 주요 화면

- `/`: 시술 가격 검색, 진료 분야별 병원 탐색, 상담 가이드, 탱글 AI 바로가기
- `/clinics`: 피부·성형·치과 39개 분야별 병원 정보, 검색·필터, 기기 저장, 공유 링크
- `/verified`, `/verified/apply`: 8가지 서류 검증 기준 안내 및 원장님 검증 신청
- `/specialists`: 수도권·비수도권 지역별 명의 및 병원 공식 안내
- `/prices`, `/prices/[treatment]`: 서울 병원 공개 시술 가격(규격·샷 수·용량·회차별) 비교 및 원문 확인
- `/guide/skin`, `/guide/dental`, `/guide/surgery`, `/guide/breast`: 분야별 상담 가이드 및 가슴성형 보형물 비교·체크리스트
- `/ai`: AI 상담 도우미, 상담 질문지, 가짜 후기 필터(글·사진), AI 병원 번역
- `/global`: 외국인 환자 방문 가이드(한·영·중·일·태) 및 직원 제시용 한국어 카드
- `/privacy`, `/terms`, `/support`: 개인정보처리방침, 이용약관, 고객지원 (`hwaranguk@gmail.com`)

## 모바일 앱 (`mobile/`)

- **앱 ID:** `kr.tangle.app`
- **지원 플랫폼:** Android (Google Play) · iOS (App Store) — Capacitor 기반
- **클라우드 빌드:** 루트의 `codemagic.yaml`을 Codemagic에 연결하면 Mac 없이도 Android `.aab`와 iOS `.ipa`를 자동 빌드할 수 있습니다.
- 상세 출시 절차는 `docs/앱출시-준비.md`를 참고하세요.

## 개발·검증

Node.js 20.9 이상이 필요합니다.

```powershell
npm ci
npm run dev
npm run check
npm run build
```

## 파트너 표기

`lib/파트너.ts`에서 파트너 브랜드(`탱글 × 닥터에이디`) 문구와 배너를 관리하며, 병원 정보 및 추천과 독립적으로 운영됩니다.
