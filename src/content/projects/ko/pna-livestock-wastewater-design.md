---
order: 6
featured: false
title: Design of a Partial Nitritation/Anammox (PN/A) Process for Nitrogen Removal from Livestock Manure and Economic Comparison with Nitrification–Denitrification
shortTitle: PN/A Process Design for Livestock Wastewater
period: "2026.03–2026.06"
status: completed
statusNote: ""
role: 4인 팀 · 설계 계산, 설계 인자 조사, 발표 자료·보고서 공동 수행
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

가축분뇨는 생활하수보다 COD 약 150배, T-N 약 95배, T-P 약 140배 높은 고농도 폐수입니다. 특히 혐기소화·탈수 후 발생하는 탈리액은 유기물은 적지만 NH₄⁺-N이 수천 mg/L에 달해, 기존 질산화–탈질 공정으로는 폭기 에너지와 외부탄소원 부담이 큽니다.

| 공정 | 장점 | 단점 |
| --- | --- | --- |
| 질산화–탈질 | 검증된 공정, 안정적 운전 | 폭기비, 탄소원, 슬러지 부담 |
| PN/A | 산소, 탄소원, 슬러지 절감 | 운전 제어가 어렵고 Anammox 균 증식이 느림 |

- 국내외에서 AMX, ANAMMOX, DEMON 등 PN/A 기술이 상용화되어 있으며, 국내에서는 홍천 친환경에너지타운이 가축분뇨·음식물 폐수에 적용함
- 이에 PN조와 Anammox–탈질 MBBR을 분리한 2-stage 공정을 제안함

## Research Questions

- 고농도 가축분뇨 탈리액의 질소 제거를 위한 PN/A 공정을 어떻게 설계할 수 있는가?
- 설계 공정은 기존 질산화–탈질 대비 산소·송풍량·외부탄소원을 얼마나 절감하는가?
- 설계 공정의 처리효율과 적용 범위는 어디까지인가?

## Research Objectives

- 가축분뇨 혐기소화 탈리액의 수질 특성 분석과 설계 기준 수질 선정
- PN조(CSTR)와 Anammox–탈질 MBBR로 구성된 2-stage 공정의 설계 인자 도출과 반응조 설계
- 기존 질산화–탈질 공정과의 경제성 비교

## Study Area & Dataset

**설계 유입수 선정**

공공데이터포털과 지자체 자료 요청으로 7개 가축분뇨 처리시설(익산, 무주, 홍천, 군위, 고창, 진천, 당진)의 수질자료를 수집했습니다. 시설 간 편차가 커서(T-N은 수십 배 차이) 단순 평균을 설계값으로 쓰기 어려웠고, 성상 분석이 상세한 파주 음식물 및 축분혼합처리시설의 혐기소화 탈리액 평균값을 설계 기준으로 정했습니다.

| 항목 | 설계값 | 항목 | 설계값 |
| --- | --- | --- | --- |
| 유량 | 100 m³/d | NH₄⁺-N | 2,300 mg/L |
| 온도 | 25℃ | NO₃⁻-N | 20 mg/L |
| pH | 8.25 | T-P | 150 mg/L |
| TCOD | 3,500 mg/L | PO₄³⁻-P | 40 mg/L |
| sCOD | 3,400 mg/L | TSS | 700 mg/L |
| T-N | 3,000 mg/L | VSS | 500 mg/L |

**설계 기준 보정**

- **COD fraction:** 문헌의 혐기소화 상등액 COD 분율을 적용해 생분해 가능 COD를 14.1%(약 493.5 mg/L)로 산정. 내부 COD만으로는 탈질이 부족해 외부탄소원이 필요함
- **유효 암모니아성 질소:** Organic N(680 mg/L)의 30%가 암모니아화된다고 보고, 유효 NH₄⁺-N을 2,504 mg/L(250.4 kgN/d)로 설정

## Methodology

**공정 구성:** 탈리액 → 유량조정·pH 조절 → PN조 (반송류 CSTR) → PN 침전조 → Anammox–탈질 MBBR → 외부탄소원 탈질 → 하수처리장 연계

| 단위 공정 | 주요 설계 내용 |
| --- | --- |
| PN조 (반송류 CSTR) | 대표 미생물 Nitrosomonas spp.(AOB). NLR 1.0 kgN/m³·d 기준 용적 240 m³, HRT 2.4 d, MLSS 5,000 mg/L, 반송률 100%. 목표 산화율 56.9%로 NO₂⁻-N/NH₄⁺-N 1.32 형성 |
| NOB 억제 | 짧은 SRT로 NOB를 씻어내는 방식 대신 DO 0.3–0.5 mg/L, pH 7.2–7.6, FA/FNA 모니터링으로 억제 |
| PN 침전조 | 원형, 면적 20 m², 직경 5.1 m, 용적 60 m³. AOB 슬러지 반송과 후단 MBBR 보호 |
| 산소·알칼리도 | SOTR 57.6 kgO₂/h, 설계 송풍량 24–25 m³/min, 알칼리도 1,017.5 kg as CaCO₃/d |
| Anammox–탈질 MBBR | 대표 미생물 Candidatus Brocadia. HDPE 담체(800 m²/m³) 충진율 30%. NRR 0.22 kgN/m³·d 기준 용적 1,100 m³, HRT 11 d |
| 외부탄소원 탈질 | Anammox 부산물 NO₃⁻-N 약 300.6 mg/L 제거. 안전성과 취급성을 고려해 sodium acetate(무수 기준 약 90.6 kg/d) 선정, methanol은 대안으로 비교 |

## Research Findings

- T-N 약 3,000 mg/L에서 496 mg/L로, 전체 질소 제거율 약 83.5%
- Anammox는 독립영양 반응이라 종속영양 탈질 중심 공정보다 잉여슬러지가 적을 것으로 판단함
- 고농도 탈리액의 질소부하를 줄이는 sidestream 전처리 공정으로 적합함

## Conclusion

고농도 가축분뇨 탈리액에 PN조–침전조–Anammox·탈질 MBBR 2단 공정을 적용하면, 설계 계산상 전체 질소를 약 83.5% 제거하면서 기존 질산화–탈질 대비 산소요구량 55.9%, 송풍량 55.8%, 외부탄소원 91.6%를 줄일 수 있었습니다.

다만 방류수질 기준(T-N 60 mg/L 이하)은 이 공정 단독으로 충족하지 못해, 고농도 탈리액의 질소부하를 줄이는 sidestream 전처리 공정으로 활용하는 것이 적합하다고 판단했습니다.

## My Contributions

팀원 4명이 설계 계산, 설계 인자 조사, 발표 자료와 보고서 작성을 함께 나눠 수행했습니다.

- **설계 계산:** PN조·침전조·MBBR 용적, 산소·송풍량, 외부탄소원 요구량 산정
- **설계 인자 조사:** 문헌 기반 운전 인자와 동역학적 계수 조사
- **발표 자료·보고서:** 발표 자료와 최종 보고서 작성
- **발표:** 2026.04.03 설계 계획 발표

## Limitations

- 방류수질 기준(T-N 60 mg/L 이하)은 이 공정 단독으로 충족할 수 없음
- 질소 제거 중심 설계로 T-P, SS는 산정하지 않았고, 용존성 인은 제거가 어려움
- 탈리액의 알칼리도와 sulfate 실측값이 없어 알칼리제 주입량과 Anammox 저해 여부를 확정하지 못함
- 경제성은 산소·송풍량·탄소원 요구량 비교이며, 단가 기반 LCC 분석은 수행하지 않음
- Anammox 균은 증식이 느려 초기 운전 안정화 기간이 필요함

## Future Directions

- 알칼리도와 sulfate 실측을 포함한 실시설계 검토
- 인 제거, 고도처리 또는 하수처리장 연계 공정 검토
- 설비비·약품비·전력비를 반영한 LCC 기반 경제성 평가
