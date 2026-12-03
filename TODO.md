# TODO — 확인이 필요한 정보 및 보완 사항 (v0.1)

> 원칙: 아래 항목은 확인되기 전까지 사이트에 임의로 채우지 않습니다. 확인 후 해당 파일을 수정하세요.

## A. 기본 정보 / CV (`src/content/profile/`)
- [ ] 학부 재학 기간, 졸업(예정) 시기, 학위명 정식 표기 (`cv.json` → education)
- [ ] GPA 기재 여부
- [ ] 공개할 연락처: 이메일, GitHub, ORCID 등 (`profile.json` → contact)
- [ ] 논문 (Publications) — 있으면 추가, 없으면 섹션 유지/삭제 결정
- [ ] 학회 발표 (Conference Presentations)
- [ ] 수상 (Awards)
- [ ] 자격증 (Certifications)
- [ ] 공인 영어성적 (English Proficiency)
- [ ] CV PDF 준비 → `public/documents/cv.pdf` + `cv.json`의 `pdf`
- [ ] 각 연구의 소속(연구실·과제·수업·공모전 등)과 지도교수 표기 여부

## B. 연구 프로젝트 공통
- [ ] 세 프로젝트 모두 **연구 기간(period)** 미기재 → 확인 후 frontmatter `period`에 입력
- [ ] 공개 가능한 그림·발표자료·코드 링크 (`images`, `materials`)
- [ ] 수문학 관련 프로젝트 추가 요청 건: 별도(4번째) 프로젝트인지, 기존 프로젝트(01/02)의 수문 내용 보강인지 확인 필요. 별도 프로젝트라면 제목·개요·연구질문·자료·방법·기여·상태 정보를 받아 템플릿으로 추가

## C. Project 01 — Han River Water Quality Reconstruction
- [ ] 진행 상태 확정: 현재 "주요 결과 도출"로 표시. 논문/보고서 등 최종 산출물 여부
- [ ] 평가지표(RMSE, NSE 등)와 수치 — 현재 미기재
- [ ] pH, EC 항목의 결과 요약
- [ ] Research Background에 인용할 선행연구·정책 배경 (현재 개요 기반으로만 작성)
- [ ] Research Objectives는 개요·연구질문을 바탕으로 정리한 것 → 표현 검토

## D. Project 02 — Naerincheon SS Forecasting
- [ ] 실제 구현한 모델 확인 (RF, XGBoost, Extra Trees, SVR, GAM) — 현재 모두 "후보(구현 여부 확인 필요)"
- [ ] 추가 검토 항목(앙상블, 하이퍼파라미터 최적화, 로그 변환, 시계열 검증, 피크 예측)의 실제 수행 여부
- [ ] 티센 가중치 실제 적용 여부 (현재 "적용을 검토"로 표기)
- [ ] 연구 결과 (Research Findings 비어 있음)
- [ ] 자료 출처 기관, 관측 빈도, 최종 입력 변수
- [ ] 고사 취수시설과 연구 목적의 관계
- [ ] 진행 상태 확정 (현재 "진행 중 · 결과 미확정")

## E. Project 03 — Vision-Based Water Region Segmentation
- [ ] Research Questions (미제공)
- [ ] 데이터셋: 영상 수, 촬영 조건, 라벨링 규모
- [ ] 실제 학습·성능 검증 여부 (현재 "기획 · 모델 검토 단계", 모델은 "검토 대상")
- [ ] Research Background, Limitations, Future Directions (미제공)

## F. Research Skills (`skills.json`)
현재 Project 01에서 근거가 확인되는 항목만 "연구 적용", Project 02에서 검토 항목으로 언급된 Feature Engineering만 "검토"로 표시했습니다. 아래는 배지 없이 이름만 표시 중이므로 `applied` / `reviewed` 분류가 필요합니다.
- [ ] Python, VS Code, Jupyter Notebook / Google Colab, QGIS
- [ ] Regression Analysis, Machine Learning, Uncertainty Quantification
- [ ] Hydrological Data Analysis, Water Quality Prediction, Environmental Monitoring Systems

## G. 공유 전 최종 점검
- [ ] 위 항목 정리 후 `profile.json` → `site.showTodoNotes: false`
- [ ] 특정 대학원·연구실 소속으로 오해될 표현이 없는지 확인 (현재 사이트에는 특정 학교·연구실명을 넣지 않음)
- [ ] 영어 표현 교정
