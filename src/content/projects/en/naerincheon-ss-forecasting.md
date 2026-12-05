---
order: 2
featured: true
title: Short-Term Suspended Solids (SS) Forecasting Dashboard for the Naerincheon River Based on Hydrologic Pre-Forecasting and Transfer Learning
shortTitle: Naerincheon Suspended Solids Forecasting
period: "Fall 2026"
status: completed
statusNote: ""
role: Team of 3 · Led data collection, modeling, dashboard and report
keywords:
  - Suspended Solids (SS)
  - Short-Term Forecasting
  - Transfer Learning
  - XGBoost
  - Hydrologic Pre-Forecasting
  - Automated Dashboard
summary: Suspended solids (SS) in the Naerincheon River are measured only about once a week. This project estimates SS daily from rainfall and water level data, forecasts 1 and 3 days ahead, and delivers the results in an automatically updated dashboard for water intake plant operators.
stats:
  - value: "0.36 → 0.82"
    label: 1-day forecast R² (257 days)
  - value: "0.86"
    label: R² on locked test set (2024–2026, n=106)
  - value: "493"
    label: SS observations (2014–2026)
  - value: "07:30"
    label: Daily auto-update
images: []
materials:
  - label: Naerincheon SS short-term forecasting dashboard
    href: https://mimimmimi789.github.io/naerincheon-ss-dashboard/
    type: link
  - label: GitHub repository
    href: https://github.com/mimimmimi789/naerincheon-ss-dashboard
    type: code
charts:
  - id: p2-r2-all
    tab: findings
    type: bar
    title: R² by evaluation type
    max: 1
    items:
      - { label: "1-day forecast · final (257 days)", value: 0.823, highlight: true }
      - { label: "1-day forecast · initial model (257 days)", value: 0.355 }
      - { label: "Daily estimate · walk-forward (295 cases)", value: 0.77, highlight: true }
      - { label: "Daily estimate · locked test 2024–2026 (106 cases)", value: 0.86, highlight: true }
    caption: In hydrologic and water quality model evaluation guidelines (Moriasi et al. 2015; Pandit et al. 2025), the daily "very good" threshold is R² and NSE of 0.65 or higher. The 3-day forecast does not yet reach this level.
  - id: p2-mae
    tab: findings
    type: bar
    title: MAE by evaluation type
    unit: mg/L
    max: 3.2
    items:
      - { label: "1-day forecast · final (257 days)", value: 2.36, highlight: true }
      - { label: "1-day forecast · initial model (257 days)", value: 2.86 }
      - { label: "Daily estimate · walk-forward (295 cases)", value: 2.53, highlight: true }
      - { label: "Daily estimate · locked test 2024–2026 (106 cases)", value: 1.55, highlight: true }
    caption: Lower is better.
---

## Research Background

Heavy rain causes suspended solids (SS) in rivers to rise sharply, and downstream water intake plants must adjust chemical dosing and filtration right away. However, the Naerincheon2 total maximum daily load monitoring station measures SS only about once a week, so values on rainy days, when high concentrations mostly occur, are unknown.

## Research Questions

- Can SS measured once a week be estimated from rainfall and water level data that are available every day?
- When high-concentration measurements are scarce (18 cases), does transfer learning that borrows cases from other stations help?
- Does the main error in tomorrow's SS forecast come from forecast rainfall or from tomorrow's unknown flow and water level?

## Research Objectives

- Develop models that estimate today's SS from rainfall and water level data and forecast 1 and 3 days ahead
- Build an automatically updated dashboard that intake plant operators can check every morning

## Study Area & Dataset

- **Site:** Naerincheon2 total maximum daily load monitoring station (upstream of the Gosa water intake plant)
- **Period:** 2014–2026, five types of public data integrated into a daily table

| Data | Source | Size |
| --- | --- | --- |
| Measured SS (Naerincheon2) | Water Environment Information System | 493 records |
| Rainfall (3 stations) | KMA API Hub | 4,591 days |
| Water level & discharge (Wondae Bridge) | WAMIS | ~110,000 hours |
| Precipitation forecast | Korea Meteorological Administration | Daily |
| SS at 12 nearby stations | Water Environment Information System | 4,656 records (for transfer learning) |

**Preprocessing**

Rainfall outliers and zero values during freezing periods were cleaned, and water level from 4 hours before sampling was used to match sampling times. Discharge at Wondae Bridge was scaled to the monitoring site by the watershed area ratio.

## Methodology

A two-stage structure: tomorrow's discharge and water level are forecast first (hydrologic pre-forecasting), and those values are fed into the SS model (transfer model) to forecast tomorrow's SS.

1. **Transfer model:** Pre-trained on data from nearby stations, then fine-tuned on Naerincheon2 data. 40 variables, combining XGBoost and Ridge
2. **Hydrologic pre-forecasting:** Forecasts 25 discharge and water level variables for tomorrow from the KMA precipitation forecast and early-morning water level and rainfall
3. **3-day forecast:** Average of a direct forecast model and a chained 1-day forecast model

**Validation**

- Walk-forward validation, training each year only on earlier data (2019–2026)
- A single final evaluation on 106 records from 2024–2026 not used for model selection (locked test)

## Research Findings

On the same 257 days (days with actual KMA forecasts), the R² of tomorrow's SS forecast improved from 0.36 to 0.82, and the log R² from 0.762 to 0.794.

- All three performance metrics exceed the daily "very good" threshold (R² ≥ 0.65, Moriasi et al. 2015)
- Error decomposition showed that not knowing tomorrow's discharge and water level was a larger bottleneck than forecast rainfall
- Transfer learning became effective after the pre-training source was switched to nearby stations
- 7-day and 5-day forecasts, PINN and similar approaches did not improve results and were excluded from the final model

**Dashboard**

Every day at 07:30 it retrieves KMA and WAMIS data, updates the forecasts and publishes them on GitHub Pages. It shows SS for today, tomorrow and the day after with an 80% range, a two-level caution indicator, sudden-rise alerts, a turbidity conversion and a chemical dosing reference table.

## Conclusion

SS measured only once a week could be estimated from rainfall and water level data available every day, and a two-stage structure that first forecasts tomorrow's discharge and water level raised the R² of tomorrow's SS forecast from 0.36 to 0.82. Error decomposition showed that the main bottleneck was tomorrow's discharge and water level rather than forecast rainfall.

The results were delivered as a dashboard updated automatically every day, in a form intake plant operators can check. The 3-day forecast and high-concentration peaks remain open challenges.

## My Contributions

- **Data:** Collected data from three agencies, integrated them into a daily table and handled outliers and missing values
- **Modeling:** Built the 40 input variables, designed the two-stage transfer model and hydrologic pre-forecasting structure, and designed walk-forward and locked-test evaluation
- **Dashboard:** Designed the interface and built and operated the daily automatic updates
- **Report & presentation:** Wrote the research report, user guide and presentation materials

> **TODO:** Add the parts handled by teammates (주재영, 윤채민)

## Limitations

- Evaluation is based on weekly sampling days; days without sampling cannot be checked against measurements
- The 3-day forecast does not yet reach the level of the 1-day forecast
- Dashboard alert levels are provisional because the intake plant's own criteria could not be obtained
- Raw water at the Gosa intake plant is assumed to match water quality at Naerincheon2

## Future Directions

- Better forecasting of high-concentration peaks
- SS forecasting from irregularly observed data
- Explainable-AI analysis of key hydrologic factors
