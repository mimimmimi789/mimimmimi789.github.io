---
order: 6
featured: false
title: Design of a Partial Nitritation/Anammox (PN/A) Process for Nitrogen Removal from Livestock Manure and Economic Comparison with Nitrification–Denitrification
shortTitle: PN/A Process Design for Livestock Wastewater
period: "2026.06 (final presentation)"
status: completed
statusNote: 캡스톤디자인 Ⅰ 팀 설계 프로젝트(지도 장덕진 교수, 2026.06.12 발표). 문헌값과 설계 가정에 기반한 계산이며 실험·실증 운전은 포함하지 않음.
role: 4인 팀 (캡스톤디자인 Ⅰ C조)
keywords:
  - Wastewater Treatment
  - Partial Nitritation/Anammox
  - Livestock Manure Digestate
  - Process Design
  - MBBR
  - Economic Analysis
summary: 고농도 가축분뇨 탈리액을 대상으로 PN조–침전조–Anammox·탈질 MBBR 2단 공정을 설계하고, 기존 질산화–탈질 공정과 산소·송풍량·외부탄소원 요구량을 비교한 설계 프로젝트.
stats:
  - value: "83.5%"
    label: Total nitrogen removal (design)
  - value: "55.9%"
    label: Oxygen demand saving
  - value: "55.8%"
    label: Aeration air saving
  - value: "91.6%"
    label: External carbon saving
images: []
materials: []
charts:
  - id: p6-savings
    tab: findings
    type: bar
    title: 기존 질산화–탈질 공정 대비 설계 PN/A 공정의 절감률
    unit: "%"
    max: 100
    items:
      - { label: "산소요구량 (1,097.7 → 483.6 kgO₂/d)", value: 55.9, highlight: true }
      - { label: "송풍량 (50.0 → 22.1 m³/min)", value: 55.8, highlight: true }
      - { label: "외부탄소원 (791.4 → 66.7 kgCOD/d)", value: 91.6, highlight: true }
    caption: 설계 계산값. 송풍량은 산소전달 보정계수 CF=0.364, 산소전달효율 OTE=15%, 공기 중 산소량 0.279 kgO₂/m³-air 가정. 설계 송풍량은 24–25 m³/min으로 선정.
  - id: p6-tn
    tab: findings
    type: bar
    title: 총질소(T-N) 농도 — 유입 vs 처리 후 (설계값)
    unit: mg/L
    max: 3300
    items:
      - { label: "유입", value: 3000 }
      - { label: "처리 후", value: 496, highlight: true }
      - { label: "방류수질 기준", value: 60 }
    caption: 전체 질소 제거율 약 83.5%. 가축분뇨처리시설 방류수질 기준(T-N 60 mg/L 이하)은 이 공정만으로는 충족하지 못함.
---

## Research Background

가축분뇨는 생활하수보다 COD 약 150배, T-N 약 95배, T-P 약 140배 높은 고농도 오염물질을 포함합니다. 특히 혐기소화 후 탈리액은 NH₄⁺-N이 수천 mg/L에 달해 고효율 질소 제거 공정이 필요합니다.

| 공정 | 장점 | 단점 |
| --- | --- | --- |
| 질산화–탈질 | 검증된 공정, 안정적 운전 | 폭기비, 탄소원, 슬러지 부담 |
| PN/A | 산소, 탄소원, 슬러지 절감 | 운전 제어가 어려움 |

## Research Questions

- 고농도 가축분뇨 탈리액의 질소 제거를 위한 PN/A 공정을 어떻게 설계할 수 있는가?
- 설계 공정은 기존 질산화–탈질 대비 산소·송풍량·외부탄소원을 얼마나 절감하는가?
- 설계 공정의 처리효율과 적용 범위는 어디까지인가?

## Research Objectives

- 설계 유입수 특성과 부하 산정
- PN조, PN 침전조, Anammox–탈질 MBBR 설계
- 외부탄소원 선정과 경제성 비교

## Study Area & Dataset

**설계 유입수** — 파주 음식물 및 축분혼합시설 자료를 기준으로 했습니다.

| 항목 | 설계값 | 항목 | 설계값 |
| --- | --- | --- | --- |
| 유량 | 100 m³/d | NH₄⁺-N | 2,300 mg/L |
| 온도 | 25℃ | NO₃⁻-N | 20 mg/L |
| pH | 8.25 | T-P | 150 mg/L |
| TCOD | 3,500 mg/L | PO₄³⁻-P | 40 mg/L |
| sCOD | 3,400 mg/L | TSS | 700 mg/L |
| T-N | 3,000 mg/L | VSS | 500 mg/L |

## Methodology

**공정 구성:** 탈리액 → PN조 (CSTR) → PN 침전조 → Anammox–탈질 MBBR → 하수처리장 연계

| 단위 공정 | 주요 설계 내용 |
| --- | --- |
| PN조 (CSTR) | MLSS 5,000 mg/L, SRT 400.3d, 반송률 100%, DO 0.3–0.5 mg/L, pH 7.2–7.6, 목표 NO₂⁻-N/NH₄⁺-N 1.32 |
| PN 침전조 | 고액분리, 슬러지 반송, 후단 MBBR 보호 |
| Anammox–탈질 MBBR | 담체 충진율 30%. Anammox로 질소 제거 후 잔류 NO₃⁻-N은 외부탄소원으로 탈질 |
| 외부탄소원 | Methanol, Acetic acid, Sodium acetate 비교 |

유효 NH₄⁺-N 2,504 mg/L 중 56.9%를 NO₂⁻-N으로 전환하도록 설계했고, 최종 용적은 PN조 240 m³, MBBR 1,100 m³입니다.

## Research Findings

| 항목 | 기존 질산화–탈질 | 설계 PN/A | 절감률 |
| --- | --- | --- | --- |
| 산소요구량 | 1,097.7 kgO₂/d | 483.6 kgO₂/d | 55.9% |
| 송풍량 | 50.0 m³/min | 22.1 m³/min | 55.8% |
| 외부탄소원 | 791.4 kgCOD/d | 66.7 kgCOD/d | 91.6% |

- T-N 약 3,000 mg/L에서 496 mg/L로, 전체 질소 제거율 약 83.5%
- NO₃⁻-N 처리에 sodium acetate 약 90.6 kg/d 필요
- 단독 방류 공정으로는 한계가 있지만, 고농도 탈리액의 질소부하를 줄이는 전처리 공정으로 적합함

## My Contributions

> **TODO:** 본인이 맡은 역할 추가

## Limitations

- 방류수질 기준(T-N 60 mg/L 이하)은 이 공정 단독으로 충족할 수 없음
- 질소 제거 중심 설계로 T-P, SS는 산정하지 않음
- 용존성 인은 본 공정만으로 제거가 어려움

## Future Directions

- 최종 방류를 위한 인 제거, 고도처리 또는 하수처리장 연계 검토
