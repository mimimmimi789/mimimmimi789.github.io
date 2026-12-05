# Kim Minju — Academic Research Portfolio (v0.1)

환경공학 석사과정 지원용 개인 연구 포트폴리오 웹사이트입니다.
Next.js(App Router) + TypeScript + Tailwind CSS, Markdown 기반 콘텐츠, 정적 사이트(Static Export)로 구성되어 있으며 DB·로그인·서버 API가 없습니다.

## 1. 실행 방법

Node.js 20 이상이 필요합니다.

```bash
npm install      # 최초 1회
npm run dev      # 개발 서버 → http://localhost:3000
npm run build    # 정적 빌드 → out/ 폴더 생성
npm start        # 빌드 결과(out/) 미리보기 (npx serve 사용)
npm run lint     # 타입 검사
```

## 2. 페이지 구성

| 경로 | 내용 |
| --- | --- |
| `/` | Home — 이름, 연구 정체성, 소개, 대표 연구 질문, 키워드, 대표 프로젝트 3개 |
| `/about/` | About — 한국어 소개, 기본 정보, 연구 관심 분야 |
| `/research/` | 연구 프로젝트 목록 (자동 생성) |
| `/research/<slug>/` | 프로젝트 상세 — 탭: Overview · Data & Methods · Findings · My Contributions · Limitations & Future · Materials (`#findings`처럼 해시로 특정 탭 바로 열기) |
| `/skills/` | Research Skills — "연구 적용 / 검토" 구분 |
| `/interests/` | Future Research Interests |
| `/cv/` | Academic CV (미확인 항목은 TODO 표시) |

## 3. 폴더 구조

```
src/
  app/                 페이지 (page.tsx, about/, research/, research/[slug]/, skills/, interests/, cv/)
  components/          공통 UI 컴포넌트
  content/
    profile/           profile.json, about.md, interests.md, skills.json, cv.json
    projects/ko/       프로젝트별 Markdown (파일 1개 = 프로젝트 1개)
    projects/_templates/project-template.md   새 프로젝트 템플릿
  lib/                 콘텐츠 로더, Markdown 변환
  types/               콘텐츠 타입 정의
public/
  images/projects/     프로젝트 이미지
  documents/           PDF 등 연구자료, CV PDF
```

## 4. 콘텐츠 수정 방법

모든 텍스트는 `src/content/` 아래 파일에 있으며 컴포넌트를 수정할 필요가 없습니다.

- **기본 정보·홈 소개·키워드·연락처**: `src/content/profile/profile.json`
- **About 본문**: `src/content/profile/about.md`
- **향후 연구 관심**: `src/content/profile/interests.md` (frontmatter `topics` = 번호 목록)
- **기술 역량**: `src/content/profile/skills.json`
  - `usage`: `applied`(연구에 적용) / `reviewed`(검토만 함) / `unconfirmed`(미분류, 배지 없음)
  - `evidence`: 근거 프로젝트의 slug 목록
- **CV**: `src/content/profile/cv.json` — 논문·발표·수상·자격증·영어성적 배열에 확인된 항목만 문자열로 추가
- **TODO 표시 끄기**: 최종 공유 전 `profile.json` → `site.showTodoNotes`를 `false`로 바꾸면 사이트의 TODO 박스가 모두 숨겨집니다. (`TODO.md`의 항목을 먼저 정리하세요.)

### Markdown 작성 규칙
- `## 제목`(h2) 단위로 나뉘어 상세 페이지 탭에 배치됩니다(탭 구성: `src/lib/tabs.ts`). 10개 항목 순서를 유지하세요:
  Research Background → Research Questions → Research Objectives → Study Area & Dataset → Methodology → Research Findings → My Contributions → Limitations → Future Directions (Research Materials는 frontmatter의 `materials`로 자동 생성)
- `> **TODO:** 내용` → 노란 TODO 박스
- `> **진행 상태:** 내용` → 파란 상태 안내 박스
- 표는 GitHub 스타일 Markdown 표를 사용합니다.

## 5. 프로젝트 추가 방법

1. `src/content/projects/_templates/project-template.md`를 `src/content/projects/ko/<slug>.md`로 복사합니다. (예: `hydrology-rainfall-runoff.md`) 파일명이 URL이 됩니다.
2. frontmatter를 채웁니다. `order`로 목록 순서를, `featured: true`로 홈 노출 여부를 정합니다. (홈에는 `featured` 중 상위 3개)
3. `status`는 실제 상태에 맞게 선택합니다: `results-obtained`(주요 결과 도출) · `in-progress`(진행 중·결과 미확정) · `planning`(기획·모델 검토) · `completed`(완료)
4. 저장하면 목록·상세 페이지·CV 링크가 자동 생성됩니다. (CV의 Research Experience는 `cv.json`에도 한 줄 추가)

`_`로 시작하는 파일은 목록에서 제외됩니다.

## 5-1. 성과 그래프 추가 방법

프로젝트 frontmatter의 `charts`에 수치를 넣으면 지정한 탭(`tab`)에 그래프가 그려집니다. 지원 형식: `bar`(막대), `grouped-bar`(2개 계열 비교), `heatmap`(양·음 값). 예시는 `han-river-water-quality-reconstruction.md` 참고. 각 그래프에는 "표로 보기"가 자동으로 붙습니다. 제공·확인된 수치만 넣으세요.

## 6. 이미지 및 PDF 추가 방법

1. 이미지: `public/images/projects/<slug>/figure1.png`에 넣고, 프로젝트 frontmatter에 추가
   ```yaml
   images:
     - src: /images/projects/<slug>/figure1.png
       alt: 그림 설명 (접근성용)
       caption: Figure 1. 캡션
   ```
2. PDF/자료: `public/documents/<slug>/poster.pdf`에 넣고
   ```yaml
   materials:
     - label: 학회 포스터
       href: /documents/<slug>/poster.pdf
       type: pdf   # pdf | slides | code | link | dataset
   ```
   외부 링크는 `href`에 `https://...`를 그대로 적습니다.
3. CV PDF: `public/documents/cv.pdf`에 넣고 `cv.json`의 `"pdf": "/documents/cv.pdf"`로 지정하면 다운로드 버튼이 나타납니다. (`null`이면 숨김)

이미지가 없으면 이미지 영역은 표시되지 않습니다. 비공개 원자료·미공개 연구자료는 올리지 마세요.

## 7. 배포 방법

### Vercel (가장 간단)
GitHub 저장소를 Vercel에 Import → 기본 설정 그대로 Deploy. (환경 변수 불필요)

### GitHub Pages
1. 저장소를 GitHub에 push (기본 브랜치 `main`)
2. 저장소 Settings → Pages → Source를 **GitHub Actions**로 설정
3. `.github/workflows/deploy.yml`이 자동으로 빌드·배포합니다.
   - 저장소 이름이 `<id>.github.io`이면 주소는 `https://<id>.github.io/`
   - 그 외 이름이면 `https://<id>.github.io/<repo>/` (경로는 workflow가 자동 설정)

## 8. 영어 콘텐츠 확장

프로젝트 로더는 언어(`ko` | `en`)를 인자로 받습니다. 영어 버전은 `src/content/projects/en/<slug>.md`를 같은 slug로 추가하고, 이후 `/en/...` 경로 페이지를 추가하는 방식으로 확장할 수 있습니다. (v0.1에서는 한국어 프로젝트 본문만 사용)

## 9. 향후 개선 사항

- `TODO.md`의 미확인 정보 확정 후 `showTodoNotes: false`로 공유본 정리
- 프로젝트별 대표 그림(연구 지역도, 모델 구조도, 결과 그래프) 추가
- 평가지표·수치 결과 확정 시 Findings에 반영
- 영어 버전 페이지(`/en`) 추가
- CV PDF 및 인쇄용 스타일
- Open Graph 이미지, sitemap.xml

## 언어 (English / 한국어)

- 기본 주소(`/`, `/research/...`)는 **영어**, `/ko/` 아래는 **한국어**입니다. 상단의 `EN | 한국어` 버튼으로 같은 페이지의 다른 언어로 이동합니다.
- 프로젝트 본문: 영어 `src/content/projects/en/<slug>.md`, 한국어 `src/content/projects/ko/<slug>.md` (두 파일의 slug가 같아야 합니다. 수치를 고치면 두 언어 모두 고치세요.)
- 소개 글: `about.en.md` / `about.md`, `interests.en.md` / `interests.md`
- 홈·About의 한국어 문장: `profile.json`의 `ko`, `identity.json`의 `*Ko` / `*En` 필드
- 화면 문구(메뉴, 버튼 등): `src/lib/i18n.ts`
- 페이지 화면은 `src/views/`에 있고, `src/app/`(영어)과 `src/app/ko/`(한국어)는 언어만 넘겨 줍니다.
- 홈 개념도: `src/components/ResearchMap.tsx`
