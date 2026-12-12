# Cursor 개발 실행 계획 — Premium Dark Developer Portfolio

## 0. 프로젝트 목표

**목표:** Upwork 고객이 실제로 방문해 서비스, 기술 역량, 프로젝트 증거를 확인하고 연락할 수 있는 개인 개발자 포트폴리오를 제작한다.

**포지셔닝**
- Full-Stack Web Development
- AI Integration & Automation
- Sports Data / Betting Analytics
- Custom Bot Development
- IT Systems & Technical Solutions

**중요한 신뢰 원칙**
- 실제 완료한 프로젝트와 데모/컨셉 프로젝트를 명확히 구분한다.
- 검증하지 않은 고객사, 매출, 성과 수치, 실시간 데이터, 경력 연수를 만들지 않는다.
- 베팅 분석은 통계·데이터 분석 도구로 설명한다. 수익 보장, 무위험 수익, 적중 보장 표현을 사용하지 않는다.
- 실제 구현하지 않은 기능을 화면에 작동하는 것처럼 표시하지 않는다.

## 1. 기술 스택

- React + TypeScript + Vite
- Tailwind CSS
- Lucide React 아이콘
- Framer Motion은 필요한 미세 애니메이션에만 사용
- 배포: Vercel 또는 정적 호스팅
- 연락: 이메일 `mailto:` 링크 우선. 폼 백엔드는 별도 설정 전까지 성공 메시지를 가장하지 않는다.

**기본 원칙:** 처음에는 프론트엔드 중심의 빠르고 안정적인 포트폴리오를 만든다. 데이터베이스, 로그인, CMS는 실제 필요가 확인되기 전까지 추가하지 않는다.

## 2. 사이트맵

1. Home / Hero
2. About
3. Services
4. Skills & Tools
5. Featured Projects
6. Project detail (모달 또는 상세 페이지)
7. Contact
8. Footer

## 3. 디자인 시스템

- 배경: 거의 검정에 가까운 네이비
- 표면: 어두운 블루/슬레이트 카드
- 강조색: Electric Blue, 보조 Cyan
- 텍스트: 고대비 흰색, 보조 회청색
- 스타일: 절제된 프리미엄 테크, 과도한 글로우/그라디언트 금지
- 레이아웃: 넓은 여백, 명확한 타이포그래피, 일관된 카드 간격
- 반응형: 모바일 우선, 태블릿/데스크톱에서 그리드 확장
- 접근성: 시맨틱 HTML, 키보드 포커스, 충분한 색 대비, 이미지 alt

## 4. 권장 폴더 구조

```text
portfolio/
├─ .cursor/
│  └─ rules/
│     └─ portfolio.mdc
├─ public/
│  ├─ images/
│  └─ favicon.svg
├─ src/
│  ├─ components/
│  │  ├─ layout/        # Navbar, Footer, Container
│  │  ├─ sections/      # Hero, About, Services, Skills, Projects, Contact
│  │  └─ ui/            # Button, Badge, SectionHeading, ProjectCard
│  ├─ data/
│  │  ├─ profile.ts
│  │  ├─ services.ts
│  │  ├─ skills.ts
│  │  └─ projects.ts
│  ├─ types/
│  │  └─ portfolio.ts
│  ├─ App.tsx
│  ├─ main.tsx
│  └─ index.css
├─ docs/
│  ├─ CURSOR-PLAN.md
│  └─ CONTENT-CHECKLIST.md
├─ index.html
├─ package.json
└─ README.md
```

## 5. 데이터 모델

프로필과 프로젝트 콘텐츠는 컴포넌트에 하드코딩하지 않고 `src/data/`에서 관리한다.

프로젝트 필수 필드:
- `title`
- `category`
- `type`: `real` 또는 `demo`
- `summary`
- `problem`
- `solution`
- `features`
- `techStack`
- `role`
- `links` (선택)
- `coverImage`
- `disclaimer` (데모/샘플이면 표시)

실제 프로젝트의 성과 수치는 증거가 있을 때만 추가한다.

## 6. Cursor에서 진행할 개발 단계

### Phase 1 — 프로젝트 초기화
**작업**
- Vite React TypeScript 프로젝트 생성
- Tailwind CSS 설치 및 설정
- Lucide React 설치
- 기본 폴더 구조 생성
- 개발 서버 실행 및 기본 화면 확인

**완료 기준**
- `npm run dev` 정상 실행
- TypeScript 오류 없음
- 기본 반응형 레이아웃 표시

### Phase 2 — 디자인 시스템 및 공통 레이아웃
**작업**
- 색상 토큰, 폰트 크기, 간격, radius 정의
- Navbar, Footer, Container, Button, Badge 구현
- 모바일 메뉴 및 스크롤 동작 구현

**완료 기준**
- 모든 섹션에서 디자인 일관성 유지
- 모바일 메뉴 키보드/터치 사용 가능

### Phase 3 — Hero / About / Services
**작업**
- Hero 헤드라인과 CTA
- About 소개
- 4개 서비스 카드
- 실제 기술만 표시하는 Skills 영역

**완료 기준**
- 첫 화면에서 전문 분야가 즉시 이해됨
- CTA가 올바른 섹션/링크로 이동
- 임의의 경력·성과 문구 없음

### Phase 4 — Projects & Case Studies
**작업**
- 프로젝트 카드 그리드
- 카테고리 필터
- 프로젝트 상세 모달 또는 상세 화면
- `REAL PROJECT`와 `DEMO CONCEPT` 라벨
- 스크린샷, GitHub, Live Demo 링크(실제 존재하는 경우만)

**완료 기준**
- 필터가 정상 작동
- 프로젝트 상세 내용이 구체적임
- 데모를 실제 고객 작업으로 오인하지 않음
- 빈 링크/가짜 버튼 없음

### Phase 5 — Contact & SEO
**작업**
- 이메일 CTA 및 실제 소셜 링크
- 페이지 title, description, Open Graph 메타 태그
- favicon
- 404 또는 기본 오류 처리(라우팅을 추가한 경우)

**완료 기준**
- 연락 링크 테스트 통과
- 검색/공유 메타데이터 존재
- 연락처 placeholder가 남아 있지 않음

### Phase 6 — 품질 검증
**작업**
- 모바일 375px, 태블릿 768px, 데스크톱 1440px 확인
- Chrome/Firefox/Safari 가능한 범위에서 확인
- 키보드 탐색 및 포커스 확인
- 이미지 최적화 및 레이아웃 시프트 점검
- `npm run build` 실행

**완료 기준**
- 빌드 성공
- 콘솔 오류 없음
- 가로 스크롤 없음
- 모든 CTA/필터/메뉴 정상 작동

### Phase 7 — 배포 및 Upwork 등록 자료
**작업**
- GitHub 저장소 생성 및 README 작성
- Vercel 배포
- 공개 URL 확인
- 데스크톱/모바일 스크린샷 3~5장 제작
- Upwork 프로젝트 제목, 역할, 설명, 최대 5개 스킬 입력

**완료 기준**
- 공개 URL에서 사이트 접근 가능
- 스크린샷이 실제 배포 화면과 일치
- Upwork 설명이 실제 구현 내용만 주장

## 7. Cursor 작업 방식

한 번에 전체 사이트를 생성하라고 하지 않는다. 아래 순서로 한 단계씩 진행한다.

1. Agent에게 현재 프로젝트 파일을 먼저 검사하게 한다.
2. 한 Phase만 요청한다.
3. 수정한 파일과 변경 이유를 요약하게 한다.
4. 개발 서버/빌드를 실행한다.
5. 오류를 해결한 후 다음 Phase로 넘어간다.
6. 사용자 정보와 실제 프로젝트 자료는 placeholder로 유지한다.

## 8. 완료 전 사용자에게 필요한 실제 정보

- 공개할 이름 또는 브랜드명
- 업무용 이메일
- GitHub / LinkedIn / Upwork URL
- 실제로 사용할 수 있는 기술 목록
- 실제 프로젝트 1~3개의 설명, 스크린샷, 저장소 또는 데모 URL
- 프로젝트 공개가 가능한지 여부

정보가 없는 항목은 임의로 채우지 말고 `TODO`로 표시한다.
