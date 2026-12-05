---
order: 4
featured: false
title: Rainfall-Runoff Analysis and Heavy-Rain Hazard Route Dashboard for Yongin City
shortTitle: Yongin Heavy-Rain Hazard Route Dashboard
period: "Nov 2026"
status: completed
statusNote: ""
role: Team of 4 · Responsible for planning, analysis, development and deployment
keywords:
  - Rainfall-Runoff (SCS-CN)
  - Hydrology
  - GIS (QGIS/GDAL)
  - KMA Forecast API
  - Flood & Landslide Hazard
  - Web Dashboard
summary: A web dashboard that receives Korea Meteorological Administration short-range forecasts every hour, shows Yongin drivers the underpasses and landslide-prone roads on their route, and lets them compare detours. It began as a land-cover-based rainfall-runoff analysis and grew into a public information service.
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
  - label: Yongin heavy-rain caution sites (3D website)
    href: https://mimimmimi789.github.io/yongin-rain-alert/
    type: link
  - label: Yongin heavy-rain route check (detour map)
    href: https://mimimmimi789.github.io/yongin-rain-alert/detour.html
    type: link
  - label: GitHub repository
    href: https://github.com/mimimmimi789/yongin-rain-alert
    type: code
charts:
  - id: p4-demo
    tab: findings
    type: grouped-bar
    title: Demonstration (2026-11-22, Yongin City Hall → Suji-gu Office Station) — hazard sections on route
    unit: sites
    max: 3
    series: ["KMA forecast", "150 mm hypothetical rainfall"]
    groups:
      - { label: "Underground sections", values: [2, 2] }
      - { label: "Landslide caution", values: [0, 1] }
    caption: The landslide caution section in the 150 mm scenario was 0.6 km of Jungbu-daero. The heavy-rain flag for underpasses did not appear with the KMA forecast and appeared throughout the 150 mm scenario. Criteria are provisional values set by the team.
  - id: p4-inventory
    tab: findings
    type: bar
    title: Caution sites compiled in the dashboard
    unit: sites
    max: 75
    items:
      - { label: "Underpasses & underground sections (total)", value: 66, highlight: true }
      - { label: "Named underpasses", value: 15 }
      - { label: "Unnamed underground sections & overpass tunnels", value: 51 }
      - { label: "Landslide-risk roads", value: 20, highlight: true }
      - { label: "Historical landslides (records)", value: 25 }
---

## Research Background

Casualties from torrential rain occur mostly at specific places where water collects or slopes fail, such as underpasses, riverside parking lots and roads next to hillsides, rather than where the most rain falls. However, the weather information citizens see stops at rainfall amounts, so it is hard to know whether the road they will take is dangerous.

- **Midterm presentation:** Planned to compare rainfall-runoff by land cover in Yongin
- **Final:** Judged that information able to change behavior mattered more than numbers, and shifted the focus to guiding users about hazard sites on their route

## Research Questions

- How does rainfall-runoff vary across administrative districts by land cover?
- By combining KMA forecasts with spatial data, can drivers check hazard sections on their route in advance and compare detours?
- With limited data, how should "judgment" be distinguished from "guidance"?

## Research Objectives

- Route-specific hazard guidance and detour comparison combining KMA forecasts and spatial data
- Limit the scope to flagging heavy-rain hours and directing users to official closure information, rather than judging flooding of individual underpasses without terrain, drainage or water level data

## Study Area & Dataset

- **Area:** 38 administrative districts of Yongin
- **Real-time data:** KMA short-range forecasts (updated hourly). All other data are processed and bundled as static data

| Data | Source | Use |
| --- | --- | --- |
| Short-range & ultra-short-range forecasts | KMA API Hub | Hourly rainfall by district |
| Land cover map | Ministry of Environment | CN by land cover, forest ratio |
| DEM 90 m | National Geographic Information Institute | 3D terrain, road slope |
| Roads & underground sections | OpenStreetMap | Route search, underpass locations |
| 25 historical landslide records | Korea Forest Service | History weighting |
| Riverside parking lots | Ministry of the Interior and Safety, Safety Map | Vehicle relocation guidance |

## Methodology

1. **Rainfall-runoff analysis:** Direct runoff depth by district with SCS-CN (hydrologic soil group C assumed throughout), comparing 20/50/100 mm scenarios
2. **Heavy-rain flag for underpasses:** Extracted 66 underpasses from OSM; flags the hour when rainfall is 30 mm/h or more, or 60 mm in 3 hours or more
3. **Landslide-risk roads:** Score = slope vulnerability (from road slope and forest ratio) plus landslide history, multiplied by a rainfall factor. 0.45 or higher → detour recommended; 0.22 or higher → caution
4. **Riverside parking lots:** Vehicle relocation guidance at 60 mm in 3 hours or 110 mm in 12 hours or more

```
Q = (P − 0.2S)² / (P + 0.8S),   S = 25400 / CN − 254
Risk score = (S + H) / 100 × R,   R = max(P24h / 200, P3h / 90, P1h / 50)
```

## Research Findings

The outputs evolved in three stages; the final version is two public map screens for citizens, published on GitHub Pages.

| Output | Content |
| --- | --- |
| Rainfall-runoff 3D dashboard | 3D land-cover terrain, runoff depth and volume by district, scenario comparison |
| Heavy-rain caution sites (3D) | 66 underpasses, riverside parking lots, 20 landslide-risk roads and heavy-rain hours by neighborhood |
| Heavy-rain route check | Hazard sections on route, underpass-avoiding route and travel time comparison |

## Conclusion

Starting from a land-cover-based rainfall-runoff analysis, the demonstration showed that combining KMA forecasts with spatial data lets drivers check underpass and landslide hazard sections on their route in advance and compare detours. Where data were insufficient, the service does not judge flooding but limits itself to flagging heavy-rain hours and directing users to official closure information.

The criteria are provisional values set by the team, so they need validation against observed discharge and water level and past heavy-rain events.

## My Contributions

- **Problem redefinition:** Turned a land-cover runoff comparison into a public hazard-site guidance service
- **Data pipeline:** Hourly automatic collection from the KMA API, grid-to-district mapping
- **Spatial analysis:** DEM processing, land cover aggregation, underpass extraction and road slope vulnerability with QGIS
- **Criteria design:** Set provisional criteria for underpasses, landslides and riverside parking lots and documented their basis
- **Web implementation & deployment:** Built the 3D map and detour map, 8 pull requests, published on GitHub Pages
- **Presentation:** Prepared the final presentation and live demo

## Limitations

- Without a detailed soil map, hydrologic soil group C was assumed throughout
- Analysis was done by administrative district, not by watershed boundary
- Runoff accuracy cannot be stated because it was not validated against observed discharge or water level
- Without underpass drainage information, flooding of individual underpasses cannot be judged
- Criteria are provisional and may differ from official warning thresholds

## Future Directions

- Semi-distributed runoff model with a detailed soil map and sub-watershed division
- Calibration and validation with river water level and discharge observations
- Integration with underpass water level gauges and official closure information
- Checking criteria against past heavy-rain events (2020, 2022)
