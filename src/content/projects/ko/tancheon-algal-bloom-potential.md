---
order: 5
featured: false
title: Analysis of Algal Bloom Potential under Changing Hydrological and Water Quality Conditions at Tancheon 5 Station
shortTitle: Tancheon Algal Bloom Potential Analysis
period: ""
status: completed
statusNote: ""
role: 팀 연구 (명지대학교 워터넷 C조) · 연구 전반 주도
keywords:
  - Algal Bloom Potential
  - Urban River (Tancheon)
  - Hydrology–Water Quality Coupling
  - Correlation Analysis
  - Random Forest
  - Condition-Based Index
summary: 탄천5 지점의 수위·강수·수온·영양염류 조건으로 녹조가 발생하기 쉬운 환경을 0–4점으로 점수화하고, 상관분석과 랜덤포레스트로 주요 인자를 분석한 연구.
stats:
  - value: "177"
    label: Paired samples (2021–2025)
  - value: "7.3%"
    label: High-risk grade (13 of 177)
  - value: "38.2%"
    label: RF importance — water temperature
  - value: "0.583"
    label: TN–TP correlation (r)
images: []
materials: []
charts:
  - id: p5-importance
    tab: findings
    type: bar
    title: 랜덤포레스트 변수 기여도 (녹조 가능성 점수 예측)
    unit: "%"
    max: 45
    items:
      - { label: "수온", value: 38.2, highlight: true }
      - { label: "평균수위", value: 29.5, highlight: true }
      - { label: "총질소 (TN)", value: 18.1 }
      - { label: "총인 (TP)", value: 8.4 }
      - { label: "일평균강수량", value: 5.8 }
    caption: 기여도는 모델의 예측 기여도이며, 해당 변수가 생물학적 인과관계를 단독으로 결정함을 뜻하지 않음.
  - id: p5-season
    tab: findings
    type: bar
    title: 계절별 '높음' 등급(3–4점) 발생 비율
    unit: "%"
    max: 15
    items:
      - { label: "봄 (3–5월)", value: 12.9, highlight: true }
      - { label: "여름", value: 8.2, highlight: true }
    caption: 봄 8건, 여름 4건. 가을·겨울은 수온 하강으로 '높음' 등급이 매우 드물거나 없음. 전체 177건 중 '높음' 13건(7.3%).
---

## Research Background

탄천은 용인에서 발원해 성남·서울을 거쳐 한강으로 유입되는 도시하천입니다(35.6km, 유역면적 302km²). 불투수면이 넓어 갈수기 수위가 급감하고, 수량이 줄어 체류시간이 길어진 상태에서 고수온과 영양염 축적이 겹치면 녹조가 발생하기 쉽습니다.

## Research Questions

- 저수위·저강수·고수온·고영양염류 조건은 언제, 얼마나 자주 겹치는가?
- 수문·수질 인자 사이에는 어떤 상관관계가 있는가?
- 녹조 가능성 점수에 가장 크게 기여하는 인자는 무엇인가?

## Research Objectives

- 클로로필-a 자료가 없는 조건에서 녹조가 발생하기 쉬운 환경을 점수화한 간접 지표 개발
- 상관분석과 랜덤포레스트로 주요 인자 분석

## Study Area & Dataset

- **대상:** 탄천 최하류 탄천5 지점
- **기간:** 2021.01–2025.12

| 자료 | 출처 | 항목 |
| --- | --- | --- |
| 수질 (약 10일 간격) | 물환경정보시스템 (WEIS) | 수온, DO, BOD, TN, TP |
| 수문 | 국가수자원관리종합정보시스템 (WAMIS) | 일평균 수위, 일강수량 |

**전처리**

수질 측정일 기준으로 직전 측정 이후의 수위는 평균, 강수는 합산해 연결했습니다. 측정 간격이 15일을 넘는 구간은 제외해 최종 177건을 사용했습니다(원본 191건).

## Methodology

**녹조 발생 가능성 점수 (0–4점)** — 네 조건을 충족할 때마다 1점을 부여하고, 0–1점 낮음, 2점 보통, 3–4점 높음으로 구분했습니다.

| 조건 | 기준 |
| --- | --- |
| 저수위 | 평균수위 ≤ 1.801m (하위 25%) |
| 저강수 | 일평균강수량 ≤ 0.125mm/day (하위 25%) |
| 고수온 | 수온 ≥ 25.2°C (상위 25%) |
| 고영양염류 | TN ≥ 6.654mg/L 또는 TP ≥ 0.120mg/L (상위 25%) |

**분석**

- 피어슨 상관분석과 유의성 검정
- 점수의 계절·시계열 분석
- Random Forest Regressor 변수 기여도 분석

## Research Findings

| 변수 쌍 | r | p-value |
| --- | --- | --- |
| TN ↔ TP | 0.583 | < 0.001 |
| 수온 ↔ DO | -0.516 | < 0.001 |
| 일강수량 ↔ TN | -0.303 | < 0.001 |
| 평균수위 ↔ 수온 | 0.202 | 0.007 |

- 강수–TN 음의 상관은 무강우 시 희석 효과 감소를, TN–TP 양의 상관은 질소·인의 복합 유출을 시사함
- 수위–TN, 수위–TP, 강수–TP는 유의하지 않음 (p > 0.05)
- 177건 중 '높음' 등급은 13건(7.3%)이며, 고영양염류 조건은 42.4%(75건)에서 충족됨
- 갈수기인 봄철에 고위험 비율이 가장 높았음

수온 상승과 저수위에 따른 수리학적 정체가 녹조 발생 환경 조성에 가장 지배적인 인자로 나타났습니다.

## Conclusion

클로로필-a 자료 없이도 수위·강수·수온·영양염류 조건으로 탄천5 지점의 녹조 발생 가능성을 점수화할 수 있었습니다. 177건 중 7.3%가 '높음' 등급이었고 봄철 비율이 가장 높았으며, 수온 상승과 저수위에 따른 수리학적 정체가 가장 지배적인 인자로 나타났습니다.

이 점수는 간접 지표이므로, 클로로필-a·조류 세포수 자료로 검증해야 녹조 관리에 활용할 수 있습니다.

## My Contributions

- **연구 설계:** 탄천5 지점 선정과 녹조 발생 가능성 점수(4개 조건, 0–4점) 설계
- **자료 구축:** WEIS 수질·WAMIS 수문 자료 수집, 측정일 기준 매핑과 15일 필터링
- **분석:** 피어슨 상관분석, 점수의 계절·시계열 분석, 랜덤포레스트 변수 기여도 분석
- **해석·정리:** 결과 해석과 한계·후속 연구 방향 정리

## Limitations

- 클로로필-a·남조류 세포수 실측 자료가 없어 녹조 발생을 직접 판정할 수 없음
- 비정기 수질 측정 주기에 의존해 수문 산정 구간의 대표성이 제한됨

## Future Directions

- 클로로필-a·조류 세포수 자료와 연계한 지표 검증
- 자동측정망 등 고해상도 자료 확보
