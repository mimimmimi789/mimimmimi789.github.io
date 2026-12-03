---
order: 6
featured: false
title: Design of a Partial Nitritation/Anammox (PN/A) Process for Nitrogen Removal from Livestock Manure and Economic Comparison with Nitrification–Denitrification
shortTitle: PN/A Process Design for Livestock Wastewater
period: "2026.06 (final presentation)"
status: completed
statusNote: 캡스톤디자인 Ⅰ 팀 설계 프로젝트(명지대학교 환경시스템공학전공 C조, 지도 장덕진 교수, 2026.06.12 발표). 문헌값과 설계 가정에 기반한 공정 설계·계산이며, 실험이나 실증 운전은 포함하지 않음.
role: 5인 팀 설계 프로젝트 (C조)
keywords:
  - Wastewater Treatment
  - Partial Nitritation/Anammox
  - Livestock Manure Digestate
  - Process Design
  - MBBR
  - Economic Analysis
summary: 고농도 질소를 포함한 가축분뇨 탈리액을 대상으로 PN조(CSTR)–침전조–Anammox·탈질 MBBR 2단 공정을 설계하고, 기존 질산화–탈질 공정과 산소·송풍량·외부탄소원 요구량을 비교한 설계 프로젝트.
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

가축분뇨는 생활하수 대비 COD 약 150배, T-N 약 95배, T-P 약 140배의 고농도 오염물질을 포함합니다(환경부, 2024년 가축분뇨 공공처리시설 운영현황). 특히 혐기소화·탈수 이후의 탈리액은 유기물 농도는 낮지만 NH₄⁺-N이 수천 mg/L에 달해 고효율 질소 제거 공정이 필요합니다.

| 공정 | 장점 | 단점 |
| --- | --- | --- |
| 질산화–탈질 | 검증된 공정으로 안정적 운전 | 폭기비, 탄소원, 슬러지 부담이 큼 |
| PN/A | 산소, 탄소원, 슬러지 절감 | 운전 제어 난이도가 높음 |

이에 PN – Anammox/탈질 2단(2-Stage) 공정을 제안했습니다.

## Research Questions

- 고농도 가축분뇨 탈리액의 질소를 처리하기 위한 PN/A 공정을 어떻게 설계할 수 있는가?
- 설계 PN/A 공정은 기존 질산화–탈질 공정 대비 산소·송풍량·외부탄소원을 얼마나 절감하는가?
- 설계 공정의 처리효율과 적용 범위(한계)는 어디까지인가?

> **TODO:** 위 연구 질문은 발표 자료의 목차·결론을 바탕으로 정리한 것입니다. 표현을 검토하세요.

## Research Objectives

- 설계 대상 유입수 특성과 부하 산정
- PN조(CSTR), PN 침전조, Anammox–탈질 MBBR 반응조 설계
- 외부탄소원 선정과 경제성(산소·송풍량·탄소원 절감률) 분석

## Study Area & Dataset

**설계 대상 유입수** — 파주 음식물 및 축분혼합시설 자료(이동우 외, 2017)를 바탕으로 하고, 김해·밀양시 통합바이오 처리시설 공정을 참고했습니다.

| 항목 | 설계값 | 항목 | 설계값 |
| --- | --- | --- | --- |
| 유량 | 100 m³/d | NH₄⁺-N | 2,300 mg/L |
| 온도 | 25℃ | NO₃⁻-N | 20 mg/L |
| pH | 8.25 | T-P | 150 mg/L |
| TCOD | 3,500 mg/L | PO₄³⁻-P | 40 mg/L |
| sCOD | 3,400 mg/L | TSS | 700 mg/L |
| T-N | 3,000 mg/L | VSS | 500 mg/L |

## Methodology

**공정 구성:** 탈리액 유입 → PN조(CSTR) → PN 침전조 → Anammox–탈질 MBBR → 하수처리장 연계

| 단위 공정 | 주요 설계 내용 |
| --- | --- |
| PN조 (CSTR) | 완전혼합으로 부하 변동 완화, DO·pH 제어 용이. 온도 25℃, SRT 400.3d, MLSS 5,000 mg/L, 반송유량 100 m³/d(반송률 100%), DO 0.3–0.5 mg/L, pH 7.2–7.6, 목표 NO₂⁻-N/NH₄⁺-N = 1.32 |
| PN 침전조 (원형) | 고액분리, 슬러지 반송(SRT 유지), 폐슬러지 인발, 후단 MBBR 보호(담체 막힘·SS 과부하 방지), DO 완충 |
| Anammox–탈질 MBBR | 담체 생물막으로 느린 Anammox 균 보유, 담체 충진율 30%. 잔류 NH₄⁺-N과 생성 NO₂⁻-N을 Anammox로 제거하고, 부산물 NO₃⁻-N은 잔류 bCOD와 외부탄소원 기반 탈질로 추가 제거 |
| 외부탄소원 | Methanol, Acetic acid, Sodium acetate(무수·3수화물) 비교 |

**설계 결과:** 유효 NH₄⁺-N 2,504 mg/L 중 56.9%를 NO₂⁻-N으로 전환하도록 설계했고, 최종 용적은 PN조 240 m³, Anammox–탈질 MBBR 1,100 m³입니다.

## Research Findings

| 항목 | 기존 질산화–탈질 | 설계 PN/A | 절감률 |
| --- | --- | --- | --- |
| 산소요구량 | 1,097.7 kgO₂/d | 483.6 kgO₂/d | 55.9% |
| 송풍량 | 50.0 m³/min | 22.1 m³/min (설계 24–25 m³/min) | 55.8% |
| 외부탄소원 요구량 | 791.4 kgCOD/d | 66.7 kgCOD/d | 91.6% |

- **처리효율:** T-N 약 3,000 mg/L → 496 mg/L, 전체 질소 제거율 약 83.5%
- **경제성:** 부분아질산화 적용으로 산소요구량이 줄어 기존 질산화–탈질 대비 폭기 에너지와 외부탄소원을 절감할 수 있음. 단, NO₃⁻-N polishing을 위해 sodium acetate 기준 약 90.6 kg/d 필요
- **결론:** 단독 최종방류 공정으로는 한계가 있지만, 고농도 탈리액의 질소부하를 효과적으로 저감하는 전처리 공정으로 적합함

## My Contributions

**Role: 5인 팀 설계 프로젝트 (C조)**

> **TODO:** 이 프로젝트에서 본인이 맡은 역할 추가

## Limitations

- 가축분뇨처리시설 방류수질 기준(T-N 60 mg/L 이하)은 이 공정 단독으로 충족 불가
- 정량 설계가 질소 제거 중심이라 T-P, SS 등은 산정하지 않음 (PN 침전조로 일부 SS·입자성 유기물 저감 가능)
- 용존성 인은 본 공정만으로 충분한 제거가 어려움

## Future Directions

- 최종 방류를 위한 별도의 인 제거, 고도처리 또는 하수처리장 연계 검토
