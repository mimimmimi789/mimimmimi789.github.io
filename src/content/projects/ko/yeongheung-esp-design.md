---
order: 7
featured: false
title: Design of an Electrostatic Precipitator for Fly Ash Control at Yeongheung Coal-Fired Power Plant Unit 6
shortTitle: Electrostatic Precipitator Design for a Coal Power Plant
period: "2026"
status: completed
statusNote: ""
role: 5인 팀 (대기오염제어공학 설계) · 전기집진기 설계 참여
keywords:
  - Air Pollution Control
  - Electrostatic Precipitator (ESP)
  - Fly Ash
  - Combustion Calculation
  - Process Design
  - Cost Estimation
summary: 영흥화력발전소 6호기의 유연탄 연소 배출가스를 대상으로 필요 총괄 집진효율을 산정하고, 건식 전기집진기(ESP)의 집진면적·본체 구조·전력을 설계한 뒤 초기 투자비와 운영비를 추정한 설계 프로젝트.
stats:
  - value: "99.95%"
    label: Required overall collection efficiency
  - value: "99.953%"
    label: Designed collection efficiency
  - value: "81,600 m²"
    label: Total collection area (3 ESPs)
  - value: "364.7억 원"
    label: Total installed cost (estimate)
images: []
materials: []
charts:
  - id: p7-capex
    tab: findings
    type: bar
    title: 초기 투자비(TIC) 구성
    unit: 억 원
    max: 180
    items:
      - { label: "장치인도가격 (DEC)", value: 164.3, highlight: true }
      - { label: "구조물 및 철골비", value: 82.1 }
      - { label: "기술감독비", value: 32.9 }
      - { label: "건설·현장비용", value: 32.9 }
      - { label: "건설비", value: 16.4 }
      - { label: "전기공사", value: 13.1 }
      - { label: "배관·단열·도색", value: 8.2 }
      - { label: "기초공사 및 지지대", value: 6.6 }
      - { label: "준비금", value: 4.9 }
      - { label: "가동 및 성능평가비", value: 3.3 }
    caption: 합계 364.7억 원. 건식 ESP 평균가격인자(Neveril 외, 1978)와 환율 1,500원/USD 가정 기반 개략 추정.
  - id: p7-opex
    tab: findings
    type: bar
    title: 연간 운영비(OPEX) 구성
    unit: 억 원/yr
    max: 18
    items:
      - { label: "인건비 (20인 가정)", value: 16 }
      - { label: "전력비 (1,795 kW, 100원/kWh 가정)", value: 14.36, highlight: true }
      - { label: "유지보수비 (TIC의 2%)", value: 7.3 }
    caption: 합계 37.66억 원/yr. 개략 경제성 평가 단계의 가정값 기반.
---

## Research Background

석탄화력발전소의 유연탄 연소 시 발생하는 비산재를 배출허용기준 이하로 줄이기 위해 집진설비가 필요합니다. 이 프로젝트는 영흥화력발전소 6호기를 대상으로 배출가스량과 유입 먼지농도를 직접 산정하고, 이를 처리할 집진공정을 선정·설계했습니다.

## Research Questions

- 목표 배출농도를 맞추려면 필요한 총괄 집진효율은 얼마인가?
- 대용량 배출가스를 처리하기에 적합한 집진공정은 무엇인가?
- 설계한 전기집진기는 문헌의 설계인자 범위를 만족하는가?

## Research Objectives

- 연소 계산으로 배출가스 유량과 유입 먼지농도 산정
- 필요 총괄 집진효율 산정과 집진공정 선정
- 전기집진기 집진면적, 본체 구조, 전력 소비량 설계
- 초기 투자비(TIC)와 운영비(OPEX) 개략 추정

## Study Area & Dataset

- **대상:** 영흥화력발전소 6호기, 유연탄 사용량 210,243 ton/month (4,709.74 kg/min)
- **목표 배출농도:** 먼지 5 mg/Sm³ (한국남동발전 영흥 #5–6호기 배출기준)

| 유연탄 원소 조성 (dry basis) | C | H | O | N | S | Ash |
| --- | --- | --- | --- | --- | --- | --- |
| 비율 (%) | 70.98 | 5.58 | 8.0 | 1.6 | 0.88 | 12.96 |

**배출가스와 먼지농도 산정**

- 원소별 몰유량으로 이론 산소량 324.07 kmol/min, 과잉공기비 1.2를 적용해 실제 공기량 1,851.85 kmol/min 산정
- 표준상태 배출가스 43,307.99 Nm³/min, 배출가스 온도 150℃ 기준 실제 유량 67,090.52 m³/min
- 비산재 비율 85%를 적용해 비산재 437.96 kg/min, 유입 먼지농도 6,527.88 mg/m³
- 수분 6.42%, 건식 산소농도 3.58%를 반영해 O₂ 6% 보정 농도 9,306.32 mg/Sm³로 환산

## Methodology

**필요 집진효율:** (9,306.32 − 5) / 9,306.32 → 99.95%

**집진공정 선정**

| 대안 | 검토 결과 |
| --- | --- |
| 멀티사이클론 | 시행착오법으로 검토한 결과, 일반 튜브 직경 기준 약 9,000개가 필요해 부적합 |
| 건식 전기집진기 (ESP) | 대용량 처리에 적합하고 미세입자를 고효율로 제거하며, 호퍼로 비산재 회수 가능. 석탄화력발전소의 일반적인 주처리 방식 |

**전기집진기 설계**

| 단계 | 내용 |
| --- | --- |
| 유효표류속도 | 황함량 0.88%에서 비산재 비저항 3×10¹⁰ Ω·cm, 문헌 그래프로 유효표류속도 6.3 m/min 결정 |
| 필요 집진면적 | Deutsch–Anderson 식으로 80,913.4 m², SCA 1.206 m²/(m³/min) |
| 본체 구조 | 높이 12.5 m, 집진판 길이 4 m, 채널 폭 0.3 m, 기계구역 4개. 설계인자 범위를 만족하는 최소 대수로 ESP 3대 병렬 배치 |
| 1대당 설계 | 처리유량 22,363.51 m³/min, 단면부 68개, 집진판 69개, 집진면적 27,200 m² |
| 전체 규격 | 길이 18.5 m, 전체 높이 25 m, 종횡비 1.48, 가스유속 1.46 m/s |
| 전력 | 비저항 기준 전력밀도 22 W/m², 소비전력 약 1,795 kW |

**경제성 분석:** 집진면적 기반 제작비 식(P = aAᵇ)과 건식 ESP 평균가격인자(Neveril 외, 1978)로 TIC를 추정하고, 전력비·유지보수비·인건비로 OPEX를 산정했습니다.

## Research Findings

- 필요 집진면적 80,913 m²에 대해 ESP 3대 병렬로 81,600 m²를 확보해 필요 총괄 집진효율 99.95%를 만족함
- SCA, 가스유속, 종횡비, 기계구역 수 등 대부분의 설계인자가 문헌 권장 범위를 만족함
- 코로나 전력비만 권장 범위를 넘음 (한계 참고)

## Conclusion

영흥화력발전소 6호기 배출가스에 필요한 총괄 집진효율 99.95%를 산정하고, 건식 전기집진기 3대 병렬(총 집진면적 81,600 m²)로 이를 만족하는 설계를 도출했습니다. 초기 투자비는 약 364.7억 원으로 개략 추정했습니다.

대부분의 설계인자가 문헌 권장 범위를 만족했지만 코로나 전력비가 범위를 넘어, 집진면적·대수 조정이나 전극 조건 최적화가 추가로 필요합니다.

## My Contributions

- **전기집진기 설계:** 유효표류속도 결정, 필요 집진면적과 SCA 산정, ESP 본체 구조·대수·전력 설계에 참여

## Limitations

- 코로나 전력비가 권장 범위를 초과함. 집진면적이나 ESP 대수를 늘려 단위 유량당 전력을 낮추거나, 전극 간격·방전극 형상·인가 전압 조건의 최적화가 필요함
- 경제성은 문헌 가격인자와 가정값(전력단가, 인원 등)에 기반한 개략 추정임

## Future Directions

- 코로나 전력비를 범위 안으로 낮추는 대안 설계 비교
- 세부 항목과 실제 단가를 반영한 경제성 평가
