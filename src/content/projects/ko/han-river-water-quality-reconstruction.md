---
order: 1
featured: true
title: Spatiotemporal Reconstruction of River Water Quality Using Heterogeneous Monitoring Networks
shortTitle: Han River Water Quality Reconstruction
period: ""
status: results-obtained
statusNote: 주요 분석 결과 도출. 최종 산출물(논문·보고서 등) 여부는 확인 필요.
role: Research Lead / End-to-End Research Execution
keywords:
  - Water Quality Reconstruction
  - Heterogeneous Monitoring Networks
  - River Network (KRF)
  - Spatiotemporal Analysis
  - Time-Series Validation
summary: 한강권역의 고빈도 자동수질측정망(AUTO)과 저빈도 일반 수질측정망(WQ)을 통합하여, 저빈도 수질 관측자료의 시간적 공백을 재구성하는 연구.
stats:
  - value: "23"
    label: AUTO stations
  - value: "264"
    label: WQ stations
  - value: "2016–2025"
    label: Data period
  - value: "8"
    label: Parameters
images: []
materials: []
---

## Research Background

한강권역의 고빈도 자동수질측정망(AUTO)과 저빈도 일반 수질측정망(WQ)은 측정 주기와 관측 위치가 서로 다릅니다. 저빈도 관측망의 자료에는 시간적 공백이 존재하며, 이러한 관측망 간 차이는 수질의 시공간적 변화를 해석하는 데 제약으로 작용합니다. 본 연구는 두 관측망을 통합하여 저빈도 수질 관측자료의 시간적 공백을 재구성하는 것을 목표로 합니다.

> **TODO:** 연구 배경에 인용할 선행연구·정책적 배경이 있다면 추가

## Research Questions

- 서로 다른 관측 주기를 가진 수질자료를 어떻게 통합할 수 있는가?
- 인근 자동수질측정망의 관측정보가 저빈도 수질자료의 재구성에 도움이 되는가?
- 하천 네트워크의 연결성과 거리를 고려하면 재구성 성능이 개선되는가?
- 수질 항목에 따라 적합한 재구성 방법이 달라지는가?

## Research Objectives

- 고빈도 AUTO 자료와 저빈도 WQ 자료의 통합
- 저빈도 수질 관측자료의 시간적 공백 재구성
- 하천 네트워크 기반 접근을 포함한 재구성 방법(M1–M4)의 비교
- 수질 항목별로 적합한 재구성 방법의 확인

## Study Area & Dataset

| 항목 | 내용 |
| --- | --- |
| Study Area | Han River Basin, South Korea |
| Period | 2016–2025 |
| AUTO Monitoring Stations | 23 |
| WQ Monitoring Stations | 264 |
| Parameters | WT, pH, DO, EC, TOC, TN, TP, Chl-a |

## Methodology

하천 네트워크(KRF)를 활용해 관측지점의 연결 관계와 하천경로거리를 분석했습니다. 고빈도 AUTO와 저빈도 WQ 자료를 시간적으로 매칭하고, 다음 네 가지 접근을 비교했습니다.

| Model | Approach |
| --- | --- |
| M1 | WQ-based Linear Interpolation |
| M2 | Local AUTO-based Reconstruction with Distance Effects |
| M3 | River Network-Based Reconstruction |
| M4 | Distance-Weighted River Network Reconstruction |

시간적 일반화 성능을 평가하기 위해 자료를 다음과 같이 분리했습니다.

- **Training:** 2016–2021
- **Validation:** 2022–2023
- **Test:** 2024–2025

> **TODO:** 사용한 평가지표(예: RMSE, NSE 등)와 지표별 수치는 확인 후 추가. 현재 페이지에는 수치를 기재하지 않음.

## Research Findings

수질 항목의 특성에 따라 적합한 재구성 모델이 달랐습니다.

- **WT:** Local AUTO 기반 접근의 활용 가능성 확인
- **DO:** 일부 하천 네트워크 기반 접근의 유효성 확인
- **TOC, TN, TP, Chl-a:** WQ 기반 보간이 상대적으로 유리한 경우 확인

단순히 더 많은 관측자료를 활용하거나 모델을 복잡하게 만든다고 재구성 성능이 반드시 향상되지는 않았습니다.

> **TODO:** pH, EC 항목의 결과 요약이 있다면 추가

## My Contributions

**Role: Research Lead / End-to-End Research Execution** — 연구 전반의 기획과 수행을 직접 주도했습니다.

- 연구 문제 정의 및 연구 설계
- 수질 관측자료 수집 및 데이터베이스 구성
- 데이터 전처리 및 품질관리
- AUTO–WQ 관측지점 매칭
- 하천 네트워크 및 공간적 관계 분석
- 재구성 모델 설계 및 구현
- 모델별 성능 비교
- 시계열 검증체계 설계
- 연구 결과 해석 및 시각화
- 연구 전반의 일정 및 방향 총괄

## Limitations

- 관측지점 간 공간적 이질성
- 하천 연결성과 실제 수질 변동 간 관계의 복잡성
- 수질 항목별 상이한 재구성 성능
- 새로운 유역으로의 일반화 가능성

## Future Directions

- 하천 네트워크와 시계열 딥러닝을 결합한 수질 가상 센서 연구로 확장
