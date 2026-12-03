---
order: 2
featured: true
title: Short-Term Suspended Solids (SS) Forecasting Dashboard for the Naerincheon River Based on Hydrologic Pre-Forecasting and Transfer Learning
shortTitle: Naerincheon Suspended Solids Forecasting
period: "Fall 2026"
status: completed
statusNote: 캡스톤디자인 2 팀 프로젝트(2026년 2학기, 지도 이창희 교수)로 완료함. 대시보드는 매일 07:30 자동 갱신 중이며, 평가는 주 1회 채수일 기준임.
role: 3인 팀 · 자료 수집, 모델, 대시보드, 보고서 주도
keywords:
  - Suspended Solids (SS)
  - Short-Term Forecasting
  - Transfer Learning
  - XGBoost
  - Hydrologic Pre-Forecasting
  - Automated Dashboard
summary: 주 1회만 측정되는 내린천 부유물질(SS)을 강우·수위 자료로 매일 추정하고 1·3일 앞을 예측해, 취수장 담당자용 자동 갱신 대시보드로 만든 프로젝트.
stats:
  - value: "0.36 → 0.82"
    label: 1-day forecast R² (257 days)
  - value: "0.86"
    label: R² on locked test set (2024–2026, n=106)
  - value: "493"
    label: SS observations (2014–2026)
  - value: "07:30"
    label: Daily auto-update
images: []
materials:
  - label: 내린천 SS 단기 예측 대시보드
    href: https://mimimmimi789.github.io/naerincheon-ss-dashboard/
    type: link
  - label: GitHub 저장소
    href: https://github.com/mimimmimi789/naerincheon-ss-dashboard
    type: code
charts:
  - id: p2-r2
    tab: findings
    type: grouped-bar
    title: 내일 SS 예측 성능 — 최종 모델 vs 처음 모델 (동일 257일, 실제 기상청 예보 사용일)
    max: 1
    series: ["최종 (수문 선예측 + 전이 모델)", "처음 모델"]
    groups:
      - { label: "R²", values: [0.823, 0.355] }
      - { label: "로그 R²", values: [0.794, 0.762] }
    caption: 높을수록 좋음. 평가는 주 1회 채수일 기준.
  - id: p2-r2-all
    tab: findings
    type: bar
    title: 평가 구분별 R²
    max: 1
    items:
      - { label: "1일 예측 · 최종 (257일)", value: 0.823, highlight: true }
      - { label: "1일 예측 · 처음 모델 (257일)", value: 0.355 }
      - { label: "일별 추정 · 전진검증 (295건)", value: 0.77, highlight: true }
      - { label: "일별 추정 · 잠금평가 2024–2026 (106건)", value: 0.86, highlight: true }
    caption: 수문·수질 모델 평가 지침(Moriasi 외 2015, Pandit 외 2025)의 일 단위 '매우 좋음' 기준은 R²·NSE 0.65 이상. 3일 예측은 아직 이 수준에 못 미침.
  - id: p2-mae
    tab: findings
    type: bar
    title: 평가 구분별 MAE
    unit: mg/L
    max: 3.2
    items:
      - { label: "1일 예측 · 최종 (257일)", value: 2.36, highlight: true }
      - { label: "1일 예측 · 처음 모델 (257일)", value: 2.86 }
      - { label: "일별 추정 · 전진검증 (295건)", value: 2.53, highlight: true }
      - { label: "일별 추정 · 잠금평가 2024–2026 (106건)", value: 1.55, highlight: true }
    caption: 낮을수록 좋음.
---

## Research Background

비가 많이 오면 하천 부유물질(SS)이 급격히 올라가고, 하류 취수장은 약품 주입과 여과 운영을 바로 조정해야 합니다. 그러나 내린천2 총량측정망은 SS를 주 1회 정도만 측정해, 고농도가 주로 생기는 비 오는 날의 값을 알 수 없습니다.

## Research Questions

- 주 1회 측정되는 SS를 매일 받을 수 있는 강우·수위 자료로 추정할 수 있는가?
- 고농도 실측이 적을 때(18건) 다른 지점 사례를 빌리는 전이학습이 도움이 되는가?
- 내일 SS 예측의 주된 오차는 예보 강우와 내일의 유량·수위 중 어디에서 오는가?

## Research Objectives

- 강우·수위 자료로 오늘 SS를 추정하고 1·3일 앞을 예측하는 모델 개발
- 취수장 담당자가 매일 아침 확인할 수 있는 자동 갱신 대시보드 구축

## Study Area & Dataset

- **대상:** 내린천2 총량측정망 (고사 취수장 상류)
- **기간:** 2014–2026, 다섯 종의 공공 자료를 일별 표로 통합

| 자료 | 출처 | 규모 |
| --- | --- | --- |
| SS 실측 (내린천2) | 물환경정보시스템 | 493건 |
| 강우 (3개 관측소) | 기상청 API허브 | 4,591일 |
| 수위·유량 (원대교) | WAMIS | 약 11만 시간 |
| 강수 예보 | 기상청 | 매일 |
| 주변 12개 측정망 SS | 물환경정보시스템 | 4,656건 (전이학습용) |

**전처리**

강우 이상값과 결빙기 0값을 정리하고, 채수 시각에 맞춰 4시간 전 수위를 사용했습니다. 원대교 유량은 유역 면적비로 측정 지점에 맞게 보정했습니다.

## Methodology

내일의 유량·수위를 먼저 예측한 뒤(수문 선예측), 그 값을 SS 모델(전이 모델)에 넣어 내일 SS를 예측하는 2단계 구조입니다.

1. **전이 모델:** 주변 측정망 자료로 사전학습한 뒤 내린천2 자료로 미세조정. 40개 변수, XGBoost와 Ridge 결합
2. **수문 선예측:** 기상청 강수 예보와 당일 새벽 수위·강우로 내일의 유량·수위 변수 25개 예측
3. **3일 예측:** 직접 예측 모델과 1일 예측 연결 모델의 평균

**검증**

- 해마다 이전 자료로만 학습하는 전진검증 (2019–2026)
- 모델 선택에 쓰지 않은 2024–2026 자료 106건으로 마지막에 한 번만 평가 (잠금평가)

## Research Findings

동일한 257일(실제 기상청 예보 사용일) 기준으로 내일 SS 예측의 R²가 0.36에서 0.82로 향상됐습니다.

| 구분 | 평가 건수 | 로그 R² | R² | MAE (mg/L) |
| --- | --- | --- | --- | --- |
| 1일 예측, 최종 모델 | 257일 | 0.794 | 0.823 | 2.36 |
| 1일 예측, 처음 모델 | 257일 | 0.762 | 0.355 | 2.86 |
| 일별 추정, 전진검증 | 295건 | 0.780 | 0.770 | 2.53 |
| 일별 추정, 잠금평가 | 106건 | 0.795 | 0.860 | 1.55 |

- 세 성능 지표 모두 일 단위 '매우 좋음' 기준(R² 0.65 이상, Moriasi 외 2015)을 넘음
- 오차 분해 결과, 예보 강우보다 내일의 유량·수위를 모르는 것이 더 큰 병목이었음
- 전이학습은 가까운 지점으로 사전학습 대상을 바꾼 뒤 효과가 나타남
- 7일·5일 예측, PINN 등은 개선이 없어 최종 결과에서 제외함

**대시보드**

매일 07:30 기상청·WAMIS 자료를 받아 예측을 갱신하고 GitHub Pages에 게시합니다. 오늘·내일·모레 SS와 80% 범위, 2단계 주의 표시, 급상승 알림, 탁도 환산과 약품 참고표를 제공합니다.

## My Contributions

- **자료:** 세 기관 자료를 수집해 일별 표로 통합하고 이상값·결측 처리
- **모델:** 40개 입력변수 구성, 전이 모델과 수문 선예측 2단계 구조 설계, 전진검증·잠금평가 설계
- **대시보드:** 화면 설계와 매일 자동 갱신 구축·운영
- **보고서·발표:** 연구 보고서, 사용설명서, 발표 자료 작성

> **TODO:** 팀원(주재영, 윤채민)이 맡은 부분 추가

## Limitations

- 평가는 주 1회 채수일 기준이며, 채수하지 않은 날은 실측으로 확인할 수 없음
- 3일 예측은 1일 예측 수준에 아직 못 미침
- 대시보드 단계 기준은 취수장 자체 기준을 구하지 못해 임시값
- 고사 취수장 원수를 내린천2 수질과 같다고 가정함

## Future Directions

- 고농도 피크 예측 개선
- 불규칙 관측자료 기반 SS 예측
- 설명가능 AI 기반 주요 수문 인자 분석
