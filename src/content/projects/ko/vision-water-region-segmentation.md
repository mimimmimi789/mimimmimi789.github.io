---
order: 3
featured: true
title: Water Region Segmentation for Vision-Based Water Level Measurement
shortTitle: Vision-Based Water Region Segmentation
period: ""
status: planning
statusNote: 연구 기획과 모델 검토 단계. 학습과 성능 검증은 아직 수행하지 않음.
role: 연구 기획 · 기술 방향 설정
keywords:
  - Computer Vision
  - Semantic Segmentation
  - Water Level Measurement
  - Few-Label Learning
summary: 투명한 원통형 수조 영상에서 물 영역을 분할해 영상 기반 수위 측정에 활용하는 컴퓨터 비전 연구.
stats:
  - value: "4"
    label: Models considered
images: []
materials: []
---

## Research Background

투명한 원통형 수조 영상에서 물이 차지하는 영역을 탐지하고, 이를 영상 기반 수위 측정에 활용하는 방법을 검토하는 연구입니다.

## Research Objectives

- 영상 내 수체 영역 분할과 수면 경계 탐지
- 적은 라벨링 자료로 학습 가능한 모델 적용
- 분할 결과를 이용한 수위 산정 가능성 검토

## Study Area & Dataset

- **대상:** 투명한 원통형 수조 영상

> **TODO:** 영상 데이터 수, 촬영 조건, 라벨링 규모 확인 필요

## Methodology

> **진행 상태:** 아래 모델은 검토 대상이며, 실제 학습과 성능 검증은 아직 수행되지 않았습니다.

| 모델 | 상태 |
| --- | --- |
| SegFormer | 검토 대상 |
| PSPNet | 검토 대상 |
| TransUNet | 검토 대상 |
| SAM2 | 검토 대상 |

## My Contributions

- **연구 기획:** 연구 목적과 기술적 요구사항 정의
- **모델 검토:** 영상 분할 모델 비교와 선정 기준 수립
- **라벨링 전략:** 적은 라벨로 학습하는 방안 검토
- **프레임워크:** 수체 탐지에서 수위 산정까지의 연구 흐름 설계
