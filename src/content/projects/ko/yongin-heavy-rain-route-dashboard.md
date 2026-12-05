---
order: 4
featured: false
title: Rainfall-Runoff Analysis and Heavy-Rain Hazard Route Dashboard for Yongin City
shortTitle: Yongin Heavy-Rain Hazard Route Dashboard
period: "Nov 2026"
status: completed
statusNote: ""
role: 4인 팀 · 기획, 분석, 개발, 배포 전담
keywords:
  - Rainfall-Runoff (SCS-CN)
  - Hydrology
  - GIS (QGIS/GDAL)
  - KMA Forecast API
  - Flood & Landslide Hazard
  - Web Dashboard
summary: 기상청 단기예보를 매시간 받아 용인시 운전자에게 경로 위 지하차도·산사태 위험 도로를 보여 주고 우회 경로를 비교하게 하는 웹 대시보드. 토지피복 기반 강우유출 분석에서 시작해 시민용 안내 서비스로 발전시킴.
stats:
  - value: "38"
    label: Administrative districts
  - value: "66"
    label: Underpasses & underground sections
  - value: "20"
    label: Landslide-risk roads
  - value: "25"
    label: Historical landslide records
images: []
materials:
  - label: 용인 비 피해 주의 장소 (3D 웹사이트)
    href: https://mimimmimi789.github.io/yongin-rain-alert/
    type: link
  - label: 용인 호우 경로 확인 (우회 경로 지도)
    href: https://mimimmimi789.github.io/yongin-rain-alert/detour.html
    type: link
  - label: GitHub 저장소
    href: https://github.com/mimimmimi789/yongin-rain-alert
    type: code
charts:
  - id: p4-demo
    tab: findings
    type: grouped-bar
    title: 시연 결과 (2026.11.22, 용인시청 → 수지구청역) — 경로상 위험 구간 수
    unit: 곳
    max: 3
    series: ["기상청 예보", "150mm 가상 강우"]
    groups:
      - { label: "지하 구간", values: [2, 2] }
      - { label: "산사태 주의", values: [0, 1] }
    caption: 150mm 시나리오의 산사태 주의 구간은 중부대로 0.6km. 지하차도 강한 비 표시는 기상청 예보에서 없음, 150mm 시나리오에서 시나리오 내내 표시. 판정 기준은 팀 설정 임시 기준.
  - id: p4-inventory
    tab: findings
    type: bar
    title: 대시보드에 정리한 주의 장소
    unit: 곳
    max: 75
    items:
      - { label: "지하차도·지하 구간 (전체)", value: 66, highlight: true }
      - { label: "이름 있는 지하차도", value: 15 }
      - { label: "이름 없는 지하 구간·굴다리", value: 51 }
      - { label: "산사태 위험 도로", value: 20, highlight: true }
      - { label: "과거 산사태 이력 (건)", value: 25 }
---

## Research Background

집중호우 인명 피해는 비가 많이 온 곳보다 지하차도, 하천 둔치주차장, 산지 옆 도로처럼 물이 모이거나 사면이 무너지는 특정 장소에서 주로 발생합니다. 그러나 시민이 보는 기상 정보는 강수량에 그쳐, 내가 지나갈 길이 위험한지 알기 어렵습니다.

- **중간발표:** 용인시 토지피복별 강우유출량 비교를 계획함
- **최종:** 수치보다 행동을 바꿀 수 있는 정보가 필요하다고 보고, 경로 위 위험 장소 안내로 초점을 옮김

## Research Questions

- 토지피복에 따라 행정동별 강우유출량은 어떻게 달라지는가?
- 기상청 예보와 공간자료를 결합해, 운전자가 경로 위 위험 구간을 미리 확인하고 우회 경로를 비교할 수 있는가?
- 자료가 부족한 상황에서 '판정'과 '안내'를 어떻게 구분해야 하는가?

## Research Objectives

- 기상청 예보와 공간자료를 결합한 경로별 위험 구간 안내와 우회 경로 비교
- 지형·배수·수위 자료 없이 개별 지하차도 침수를 판정하지 않고, 강한 비 시간대 표시와 공식 통제 확인 안내로 범위 제한

## Study Area & Dataset

- **대상:** 용인시 38개 행정동
- **실시간 자료:** 기상청 단기예보 (매시간 갱신). 나머지는 가공 후 내장한 정적 자료

| 자료 | 출처 | 활용 |
| --- | --- | --- |
| 단기·초단기 예보 | 기상청 API허브 | 행정동별 시간 강수량 |
| 토지피복도 | 환경부 | 피복별 CN, 산림 비율 |
| DEM 90m | 국토지리정보원 | 3D 지형, 도로 경사 |
| 도로·지하 구간 | OpenStreetMap | 경로 탐색, 지하차도 위치 |
| 과거 산사태 이력 25건 | 산림청 | 이력 가중치 |
| 둔치주차장 | 행정안전부 생활안전지도 | 차량 이동 안내 |

## Methodology

1. **강우유출 분석:** SCS-CN으로 행정동별 직접유출고 계산 (토양군 C 일괄 가정), 20/50/100mm 시나리오 비교
2. **지하차도 강한 비 표시:** OSM에서 지하차도 66곳 추출, 시간당 30mm 또는 3시간 60mm 이상이면 해당 시간대 표시
3. **산사태 위험 도로:** 도로 경사·산림 비율 기반 사면 취약도와 과거 이력에 강우 계수를 곱해 점수화. 0.45 이상은 우회 권고, 0.22 이상은 주의
4. **둔치주차장:** 3시간 60mm 또는 12시간 110mm 이상이면 차량 이동 안내

```
Q = (P − 0.2S)² / (P + 0.8S),   S = 25400 / CN − 254
위험 점수 = (S + H) / 100 × R,   R = max(P24h / 200, P3h / 90, P1h / 50)
```

## Research Findings

결과물은 세 단계로 발전했고, 최종본은 GitHub Pages에 공개한 시민용 지도 두 화면입니다.

| 결과물 | 내용 |
| --- | --- |
| 강우유출 3D 대시보드 | 토지피복 3D 지형, 행정동별 유출고·유출체적, 시나리오 비교 |
| 비 피해 주의 장소 (3D) | 지하차도 66곳, 둔치주차장, 산사태 위험 도로 20곳과 동네별 강한 비 시간대 표시 |
| 호우 경로 확인 | 경로 위 위험 구간 표시, 지하차도 회피 경로와 소요시간 비교 |

## Conclusion

토지피복 기반 강우유출 분석에서 출발해, 기상청 예보와 공간자료를 결합하면 운전자가 경로 위 지하차도·산사태 위험 구간을 미리 확인하고 우회 경로를 비교할 수 있음을 시연으로 보였습니다. 자료가 부족한 부분은 침수 여부를 판정하지 않고, 강한 비 시간대 표시와 공식 통제 확인 안내로 범위를 제한했습니다.

판정 기준은 팀이 정한 임시값이라, 관측 유량·수위와 과거 호우 사례로 검증하는 과정이 필요합니다.

## My Contributions

- **문제 재정의:** 토지피복별 유출량 비교를 시민용 위험 장소 안내로 전환
- **데이터 파이프라인:** 기상청 API 매시 자동 수집, 격자–행정동 매핑
- **공간 분석:** QGIS로 DEM 처리, 토지피복 집계, 지하차도 추출, 도로 사면 취약도 계산
- **판정 기준 설계:** 지하차도·산사태·둔치주차장 임시 기준 설정과 근거 명시
- **웹 구현·배포:** 3D 지도와 우회 경로 지도 구현, PR 8건, GitHub Pages 공개
- **발표:** 최종발표 자료 작성과 시연

## Limitations

- 정밀토양도가 없어 토양군을 C로 일괄 가정함
- 유역경계가 아닌 행정동 단위로 분석함
- 관측 유량·수위로 검증하지 않아 유출량 정확도를 말할 수 없음
- 지하차도 배수 정보가 없어 개별 침수 여부는 판정 불가
- 판정 기준이 임시값이라 공식 예·경보 기준과 다를 수 있음

## Future Directions

- 정밀토양도와 소유역 분할을 적용한 준분포형 유출 모형
- 하천 수위·유량 관측자료로 보정·검증
- 지하차도 수위계·공식 통제 정보 연동
- 과거 호우 사례(2020·2022년)로 기준 점검
