---
order: 2
featured: true
title: Machine Learning-Based Short-Term Suspended Solids Forecasting in the Naerincheon River
shortTitle: Naerincheon Suspended Solids Forecasting
period: ""
status: in-progress
statusNote: 모델 구현 여부와 최종 결과가 아직 확인되지 않음. 아래 모델은 후보·검토 항목이며 완료된 성과가 아님.
role: Research Lead / End-to-End Research Execution
keywords:
  - Suspended Solids (SS)
  - Short-Term Forecasting
  - Machine Learning
  - Rainfall–Runoff
  - Thiessen Weighting
summary: 강원도 인제군 내린천 유역의 강우·수문·수질자료를 활용하여 SS 농도를 단기 예측하는 머신러닝 기반 모델링 연구.
stats:
  - value: "2014–2024"
    label: Primary analysis period
  - value: "3"
    label: Rain gauges reviewed
images: []
materials: []
---

## Research Background

강원도 인제군 내린천 유역(내린천2 측정소, 인근 고사 취수시설)을 대상으로, 강우·수문·수질자료를 활용해 부유물질(SS) 농도를 단기 예측하는 모델링 연구입니다. 대상 자료는 낮은 농도가 빈번하고 고농도 피크가 드문 특성을 가지며, 수질 관측자료가 제한적입니다.

> **TODO:** 고사 취수시설과 연구 목적의 관계(예: 취수 관리 관점의 필요성) 등 배경 설명 확인 후 보완

## Research Questions

- 강우 및 선행 수문조건이 SS 농도 변화에 어떤 영향을 미치는가?
- 제한적인 수질 관측자료로 단기 SS 예측이 가능한가?
- 어떤 머신러닝 모델이 SS 농도의 비선형 변동을 효과적으로 설명하는가?
- 낮은 농도가 빈번하고 고농도 피크가 드문 자료에서 어떤 모델링 전략이 적절한가?

## Research Objectives

- 강우·수문·수질자료를 활용한 SS 농도 단기 예측 모델링
- 강우 및 선행 수문조건과 SS 농도 변화의 관계 분석
- 저농도 우세·고농도 피크 희소 자료에 적합한 모델링 전략 검토

## Study Area & Dataset

| 항목 | 내용 |
| --- | --- |
| Location | Naerincheon River, Inje-gun, Gangwon-do |
| Monitoring Station | Naerincheon 2 |
| Nearby Facility | Gosa Water Intake Facility |
| Primary Analysis Period | 2014–2024 |

**Input Variables**

- Daily Precipitation
- Antecedent Cumulative Precipitation
- Antecedent Dry Days
- River Discharge
- Rainfall Intensity
- Hydrological Conditions
- Water Quality Parameters

> **TODO:** 자료 출처(기관명), 관측 빈도, 최종 사용 변수 확정 여부 확인

## Methodology

> **진행 상태:** 아래 모델과 기법은 후보 또는 검토 항목입니다. 실제 구현 여부와 최종 결과는 아직 확인되지 않았으며, 완료된 연구 성과로 표시하지 않습니다.

**강우의 공간적 대표성 검토** — 다음 관측소를 대상으로 티센(Thiessen) 가중치 적용을 검토했습니다.

- Wontong
- Girin
- Naemyeon

**머신러닝 모델 후보**

| Model | Status |
| --- | --- |
| Random Forest | 후보 (구현 여부 확인 필요) |
| XGBoost | 후보 (구현 여부 확인 필요) |
| Extra Trees | 후보 (구현 여부 확인 필요) |
| Support Vector Regression | 후보 (구현 여부 확인 필요) |
| Generalized Additive Model | 후보 (구현 여부 확인 필요) |

**추가 검토 내용**

- Ensemble Modeling
- Feature Engineering
- Hyperparameter Optimization
- Log-Transformed Target Modeling
- Time-Series Validation
- Peak Concentration Prediction

## Research Findings

> **TODO:** 확인된 결과가 아직 없습니다. 모델 구현 및 평가가 완료되면 결과를 추가하세요. (임의의 수치를 기재하지 않음)

## My Contributions

**Role: Research Lead / End-to-End Research Execution**

- 연구 주제 선정 및 문제 정의
- 대상 유역 및 관측지점 선정
- 수문·기상·수질자료 수집 및 통합
- 강우 대표성 검토 및 관측소 선정
- 예측 인자 설계
- 데이터 전처리 및 분석체계 설계
- 머신러닝 모델링 전략 수립
- 모델 비교 및 평가체계 설계
- 연구 방향 및 진행 과정 총괄

## Limitations

- 제한적인 수질 관측자료
- 낮은 농도가 빈번하고 고농도 피크가 드문 자료 분포

> **TODO:** 연구 진행 후 확인된 한계점 추가

## Future Directions

- 불규칙 관측자료 기반 SS 예측
- 고농도 피크 예측 개선
- 강우 예보자료를 활용한 미래 수질 예측
- 설명가능 AI 기반 주요 수문 인자 분석
