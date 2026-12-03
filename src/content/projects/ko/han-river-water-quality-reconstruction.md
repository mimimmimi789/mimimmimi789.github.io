---
order: 1
featured: true
title: Reconstruction of Total Phosphorus (TP) Time Series by Linking Water Quality Monitoring Networks in the Han River Basin
shortTitle: Han River TP Time-Series Reconstruction
period: ""
status: results-obtained
statusNote: 핵심 모델 비교와 후속 기간 검증까지 수행함. 지점별 성능 편차 원인 분석은 후속 과제로 남음.
role: 연구 기획 · 데이터 구축 · 모델 설계·구현 · 검증
keywords:
  - Total Phosphorus (TP)
  - Time-Series Reconstruction
  - Heterogeneous Monitoring Networks
  - SVD
  - River Network (KRF)
  - Masking Validation
summary: 한강권역 자동측정망(AUTO)의 고빈도 다변량 수질자료로 국가수질측정망(WQ)의 총인(TP) 관측 공백을 복원하는 연구. AUTO 수질변수를 SVD로 요약해 WQ 자체 시간보간 대비 추가 효과를 검증함.
stats:
  - value: "17"
    label: AUTO–WQ station pairs
  - value: "2016–2025"
    label: Observation period
  - value: "26.3%"
    label: RMSE reduction (development period)
  - value: "~19.6%"
    label: RMSE reduction (2024–2025)
images: []
materials: []
charts:
  - id: p1-rmse
    tab: findings
    type: bar
    title: 모델별 총인(TP) 복원 오차 — 개발기간(2019–2023) 동일 평가 표본, 통합 RMSE
    unit: mg/L
    max: 0.032
    items:
      - { label: "M1 · WQ 자체 시간보간", value: 0.02648 }
      - { label: "M2 · AUTO-TP 단일 연계", value: 0.02862 }
      - { label: "M2-SVD · AUTO 다변량 연계", value: 0.01952, highlight: true }
    caption: 낮을수록 좋음. M2-SVD는 M1 대비 26.3% 감소. M2-SVD의 지점별 RMSE 동일 가중 평균은 0.01891 mg/L이며, 17개 지점 중 8개(47.1%)에서 세 모델 중 최저 RMSE를 기록.
  - id: p1-improvement
    tab: findings
    type: bar
    title: 기간·비교 기준별 M2-SVD의 RMSE 감소율
    unit: "%"
    max: 35
    items:
      - { label: "M1 대비 · 2019–2023 · 17개 지점", value: 26.3, highlight: true }
      - { label: "M1 대비 · 2024–2025 · 시간적 재검증", value: 19.6, highlight: true }
      - { label: "M2 대비 · 2019–2023 · 17개 지점", value: 31.8 }
      - { label: "M2 대비 · 2019–2023 · 영향 큰 2개 지점 제외", value: 1.1 }
    caption: M2 대비 개선은 영향이 큰 2개 지점을 빼면 1.1%로 줄어 지점 구성에 민감함. 2024–2025년은 연구 과정에서 이미 검토한 자료를 사용한 재검증이며, 이 기간에 M2 대비 우위는 재현되지 않음.
  - id: p1-availability
    tab: data-methods
    type: grouped-bar
    title: 자동측정망(AUTO) 항목별 자료 가용률 — 분모 정의에 따른 차이
    unit: "%"
    max: 100
    series: ["해당 항목 측정 지점 기준", "전체 AUTO 관측망 기준"]
    groups:
      - { label: "Chl-a", values: [76.8, 43.4] }
      - { label: "TN", values: [70.7, 52.3] }
      - { label: "TP", values: [65.7, 48.6] }
    caption: 관측망 자료 구축 단계의 집계. 과거 관측 연결 시 AUTO 자료의 경과시간은 중앙값 30분, 95백분위 55분이며, 60분 초과 3.62%, 180분 초과 1.45%.
  - id: p1-svd
    tab: data-methods
    type: heatmap
    title: SVD 성분별 수질변수 로딩 (PC1–PC3)
    columns: ["PC1", "PC2", "PC3"]
    rows:
      - { label: "WT", values: [0.49, 0.10, -0.03] }
      - { label: "pH", values: [0.16, 0.53, 0.10] }
      - { label: "DO", values: [-0.46, 0.07, 0.12] }
      - { label: "EC", values: [-0.22, 0.39, 0.13] }
      - { label: "TOC", values: [0.26, 0.17, 0.25] }
      - { label: "TN", values: [-0.12, -0.01, 0.33] }
      - { label: "TP", values: [0.15, -0.18, 0.21] }
      - { label: "Chl-a", values: [0.15, 0.37, 0.13] }
    caption: 수치는 기존 연구 그림을 해석한 기록의 근삿값. 로딩은 각 성분에서 변수의 상대적인 방향(파랑 음, 주황 양)과 크기를 나타냄.
---

## Research Background

수질측정망(WQ)은 채수 간격이 길어 총인(TP)의 시간 변화를 연속적으로 파악하기 어렵습니다. 자동측정망(AUTO)은 더 자주 관측하지만 측정 지점과 관측체계가 다릅니다. 이 연구는 대응 지점의 AUTO 시간변동 정보로 WQ 실측 사이의 공백을 보완할 수 있는지 살펴봤습니다.

- 초기에는 8개 수질항목과 여러 AUTO 지점 연계 방식을 탐색함
- 항목별 성능 차이를 확인한 뒤, TP를 대상으로 단일 항목과 다변량 정보의 효과를 비교하도록 범위를 좁힘

## Research Questions

- 대응 AUTO 지점의 다변량 수질정보로 WQ의 TP 관측 공백을 얼마나 보완할 수 있는가?
- AUTO-TP 단일 항목과 다변량 정보의 복원 효과는 어떻게 다른가?
- 개선 효과는 후속 기간과 개별 지점에서도 유지되는가?

## Research Objectives

- 하천망 기반 AUTO–WQ 대응 지점 선정과 관측시각 정렬 데이터베이스 구축
- WQ 자체 시간보간(M1) 대비 AUTO 단일 항목(M2)·다변량(M2-SVD) 정보의 추가 효과 검증
- 관측값 마스킹, 동일 표본 비교, 후속 기간 검증으로 개선 폭 평가

## Study Area & Dataset

- **대상:** 한강권역 AUTO–WQ 대응 지점 17쌍
- **기간:** 2016–2025

| 자료 | 활용 |
| --- | --- |
| 국가수질측정망 (WQ) | TP 실측값을 복원 대상과 검증 기준으로 사용 |
| 국가수질자동측정망 (AUTO) | 대응 지점의 고빈도 TP·다변량 수질을 입력으로 사용 |
| 하천망 공간자료 (KRF) | 관측소 연결, 상·하류 방향, 하천경로거리 확인 |

**전처리**

두 관측망의 관측시각을 정렬하고, 연결된 AUTO 관측의 경과시간과 항목별 자료 가용률을 점검했습니다. 가용률은 분모 정의에 따라 크게 달라 두 기준으로 따로 산정했습니다.

## Methodology

| 모델 | 입력과 역할 |
| --- | --- |
| M1 | WQ 전후 실측값의 시간보간 (기준선) |
| M2 | 대응 AUTO 지점의 TP 단일 항목 연계 |
| M2-SVD | 대응 AUTO 지점의 다변량 수질에서 SVD로 공동변동 패턴을 추출해 연계 (핵심 모델) |
| M2-SVD-noTP | AUTO-TP를 제외한 진단 실험 |

**검증**

- WQ-TP 실측값 일부를 가린 뒤 복원값과 비교 (관측값 마스킹)
- 세 모델 모두 평가 가능한 동일 표본에서 대표 성능 산정
- 2024–2025 자료로 후속 기간 개선 유지 여부 확인

## Research Findings

| 검증 항목 | 결과 |
| --- | --- |
| 통합 RMSE (2019–2023) | M1 0.02648, M2 0.02862, M2-SVD 0.01952 mg/L |
| M1 대비 개선 | 개발기간 26.3%, 후속 기간(2024–2025) 약 19.6% 감소 |
| 지점별 성능 | 17개 지점 중 8개(47.1%)에서 M2-SVD가 최저 RMSE |
| M2 대비 민감도 | 전체 31.8% 감소, 영향 큰 2개 지점 제외 시 1.1%. 후속 기간에는 우위가 재현되지 않음 |
| AUTO-TP 제거 실험 | 제거 후에도 M1 대비 개선이 남아, 다른 수질변수의 공동변동에도 정보가 있음을 시사 |

AUTO 다변량 정보를 결합하면 WQ 자체 시간보간의 오차를 줄일 수 있었습니다. 다만 개선 폭은 지점마다 달라, 적용 범위를 판단하려면 지점별 하천 연결과 관측 조건을 함께 봐야 합니다.

## My Contributions

- **연구 기획:** 관측 빈도가 다른 두 관측망을 연결하는 연구를 기획하고 TP 중심으로 범위를 조정함
- **데이터 구축:** 하천망 기반 대응 관계 검토, 관측시각 정렬, 가용률·경과시간 점검
- **모델 설계·구현:** M1, M2, M2-SVD 비교와 AUTO-TP 제거 실험 설계
- **검증·해석:** 마스킹, 동일 표본 비교, 후속 기간 검증으로 개선 폭을 평가하고 발표 자료 정리

## Limitations

- 실제 미관측 시간에는 실측값이 없어, 기존 실측값을 가려 성능을 평가함
- 2024–2025 자료는 연구 과정에서 검토한 이력이 있어 완전한 독립 검증이 아님
- 지점별 성능 편차의 원인이 아직 규명되지 않음

## Future Directions

- 하천경로거리, 상·하류 관계, 자료 가용률, TP 농도 범위와 지점별 오차의 관계 분석
- 이후 확보되는 자료로 독립 검증
- 하천 네트워크와 시계열 딥러닝을 결합한 수질 가상 센서로 확장
