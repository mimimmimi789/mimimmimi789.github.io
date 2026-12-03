# TODO — 확인이 필요한 정보 및 보완 사항 (v0.1)

> 2026-12-03: 사이트의 TODO 박스는 숨김 처리함(`profile.json` → `site.showTodoNotes: false`). 미확인 항목은 사이트에서 공백으로 표시됩니다. 다시 보려면 `true`로 바꾸세요.

> 원칙: 아래 항목은 확인되기 전까지 사이트에 임의로 채우지 않습니다. 확인 후 해당 파일을 수정하세요.

## A. 기본 정보 / CV (`src/content/profile/`)
- [ ] 학부 재학 기간, 졸업(예정) 시기, 학위명 정식 표기 (`cv.json` → education)
- [ ] 전공 영문 표기 확인: 현재 주전공 Civil and Environmental Engineering(건설환경공학), 복수전공 Environmental Systems Engineering(환경시스템공학)으로 기재. 학교 공식 영문명과 같은지 확인
- [ ] GPA 기재 여부
- [ ] 공개할 연락처: 이메일, GitHub, ORCID 등 (`profile.json` → contact)
- [ ] 논문 (Publications) — 있으면 추가, 없으면 섹션 유지/삭제 결정
- [x] (참고) 학술발표 2건 반영 (2025.10 발표대회, 2025.12 심화과정)
- [ ] 2025.10.16 발표대회의 발표 제목 확인 (현재 제목 없이 기재)
- [x] 수상 2건 반영 (대한토목학회 대상 2025.10.16, 대한토목학회·WISET 우수상 2025.12.1)
- [ ] 수상 프로그램의 영문 명칭 확인, 수상 과제(T-N·T-P 농도 산정)가 Project 01과 같은 연구인지 확인 → 같다면 프로젝트 페이지에 연결
- [ ] 자격증 (Certifications)
- [ ] 공인 영어성적 (English Proficiency)
- [ ] CV PDF 준비 → `public/documents/cv.pdf` + `cv.json`의 `pdf`
- [ ] 각 연구의 소속(연구실·과제·수업·공모전 등)과 지도교수 표기 여부

## B. 연구 프로젝트 공통
- [ ] Project 01–03 **연구 기간(period)** 미기재 → 확인 후 frontmatter `period`에 입력
- [ ] 공개 가능한 그림·발표자료·코드 링크 (`images`, `materials`)
- [ ] 01–03 연구 기간 미기재 (04는 2026년 11월로 기재)

## C. Project 01 — Han River TP Time-Series Reconstruction (2026-12-03 TP 연구 자료로 갱신)
- [ ] 연구 기간(period) 미기재
- [ ] 세부 Research Questions는 방법·결과 서술을 바탕으로 정리한 것 → 표현 검토
- [ ] 이전 지시서의 내용(관측소 AUTO 23·WQ 264곳, M3·M4 하천망 모델, 항목별 결과(WT·DO 등), 2016–2021/2022–2023/2024–2025 분할)은 새 자료와 범위가 달라 페이지에서 뺐습니다. 초기 탐색 결과로 다시 넣을지 결정
- [ ] 대표 그림(대응 지점 지도, 모델별 RMSE 비교, 지점별 성능) 추가
- [ ] 최종 산출물(논문·학회 발표 등) 여부

## D. Project 02 — Naerincheon SS Forecasting (2026-12-03 캡스톤 자료로 갱신, 완료)
- [ ] 팀원(주재영, 윤채민) 역할 추가
- [ ] 최종 보고서·발표 자료 PDF → `public/documents/naerincheon-ss-forecasting/` + `materials`
- [ ] 지도교수 영문 표기 확인 (현재 CV: Prof. 이창희)
- [ ] 세부 연구 질문 표현 검토
- [ ] 대시보드 캡처 이미지 추가

## E. Project 03 — Vision-Based Water Region Segmentation
- [ ] Research Questions (미제공)
- [ ] 데이터셋: 영상 수, 촬영 조건, 라벨링 규모
- [ ] 실제 학습·성능 검증 여부 (현재 "기획 · 모델 검토 단계", 모델은 "검토 대상")
- [ ] Research Background, Limitations, Future Directions (미제공)

## E-2. Project 04 — Yongin Heavy-Rain Hazard Route Dashboard (수문학 수업 팀 프로젝트)
- [ ] 웹사이트 첫 화면, 우회 지도 경로 비교 화면, 3D 지형 대시보드 캡처를 `public/images/projects/yongin-heavy-rain-route-dashboard/`에 넣고 frontmatter `images`에 추가 (자료에서 권장)
- [ ] Research Questions는 배경·목표 서술을 바탕으로 정리한 것 → 표현 검토
- [ ] AI 코딩 도구 활용 사실을 기여 항목에 밝힐지 결정 (사실일 경우에만)
- [ ] 홈 대표 프로젝트(현재 01–03)에 04를 넣을지 결정 (`featured`)
- [ ] 영문 제목 표현 검토 (현재: Rainfall-Runoff Analysis and Heavy-Rain Hazard Route Dashboard for Yongin City)

## E-3. Project 05 — 탄천 녹조 발생 가능성 (2026-12-03 추가)
- [x] 본인 역할: 연구 전반 주도 (사용자 확인)
- [ ] 연구·발표 시기, 발표한 학술발표회 이름
- [ ] 연구 질문 표현 검토, 그래프 이미지(시계열·상관 히트맵) 추가 여부

## E-4. Project 06 — PN/A 공정 설계 캡스톤 (2026-12-03 추가)
- [x] 본인 역할: 보고서 회의록 기준 (설계 계획 발표, 설계·공정 계산 정리)
- [x] 기간: 2026.03–2026.06 (2026-1학기)
- [ ] 보고서 내 경제성 수치 불일치 확인 (요약 1,097.7→483.6 kgO₂/d vs 결론 1,144.3→503.6 kgO₂/d, 외부 COD 66.7 vs 70.7 kgCOD/d)
- [ ] 지도교수 영문 표기

## E-5. Project 07 — 영흥화력 전기집진기 설계 (2026-12-03 추가)
- [ ] 수업 학기 (현재 "2026"만 표기)
- [ ] 발표 자료 내 ESP 제작비 불일치 확인 (계산 슬라이드 139.2억 원 vs 총정리표 134.4억 원; 사이트에는 TIC 364.7억 원만 표기)

## F. Research Skills (`skills.json`)
현재 Project 01·04에서 근거가 확인되는 항목만 "연구 적용", Project 02에서 검토 항목으로 언급된 Feature Engineering만 "검토"로 표시했습니다. 아래는 배지 없이 이름만 표시 중이므로 `applied` / `reviewed` 분류가 필요합니다.
- [ ] VS Code, Jupyter Notebook / Google Colab (Python·QGIS·GDAL·JavaScript 등은 Project 04 근거로 "연구 적용" 처리함)
- [ ] Regression Analysis, Machine Learning, Uncertainty Quantification
- [ ] Water Quality Prediction, Environmental Monitoring Systems

## G. 공유 전 최종 점검
- [ ] 위 항목 정리 후 `profile.json` → `site.showTodoNotes: false`
- [ ] 특정 대학원·연구실 소속으로 오해될 표현이 없는지 확인 (현재 사이트에는 특정 학교·연구실명을 넣지 않음)
- [ ] 영어 표현 교정
