---
order: 1
featured: true
title: Reconstruction of Total Phosphorus (TP) Time Series by Linking Water Quality Monitoring Networks in the Han River Basin
shortTitle: Han River TP Time-Series Reconstruction
period: ""
status: results-obtained
statusNote: ""
role: Research planning · Database construction · Model design & implementation · Validation
keywords:
  - Total Phosphorus (TP)
  - Time-Series Reconstruction
  - Heterogeneous Monitoring Networks
  - SVD
  - River Network (KRF)
  - Masking Validation
summary: Reconstructing gaps in total phosphorus (TP) records of the national water quality monitoring network (WQ) using high-frequency multivariate data from the automatic monitoring network (AUTO) in the Han River basin. AUTO water quality variables were summarized with SVD, and their added value over WQ-only temporal interpolation was tested.
stats:
  - value: "17"
    label: AUTO–WQ station pairs
  - value: "2016–2025"
    label: Observation period
  - value: "26.3%"
    label: RMSE reduction (development period)
  - value: "~19.6%"
    label: RMSE reduction (2024–2025)
images: []
materials: []
charts:
  - id: p1-rmse
    tab: findings
    type: bar
    title: TP reconstruction error by model — common evaluation sample, development period (2019–2023), pooled RMSE
    unit: mg/L
    max: 0.032
    items:
      - { label: "M1 · WQ-only temporal interpolation", value: 0.02648 }
      - { label: "M2 · AUTO-TP single-variable link", value: 0.02862 }
      - { label: "M2-SVD · AUTO multivariate link", value: 0.01952, highlight: true }
    caption: Lower is better. M2-SVD reduced RMSE by 26.3% relative to M1. The equally weighted mean of station-level RMSE for M2-SVD was 0.01891 mg/L, and M2-SVD had the lowest RMSE of the three models at 8 of 17 stations (47.1%).
  - id: p1-improvement
    tab: findings
    type: bar
    title: RMSE reduction of M2-SVD by period and comparison baseline
    unit: "%"
    max: 35
    items:
      - { label: "vs. M1 · 2019–2023 · 17 stations", value: 26.3, highlight: true }
      - { label: "vs. M1 · 2024–2025 · temporal re-check", value: 19.6, highlight: true }
      - { label: "vs. M2 · 2019–2023 · 17 stations", value: 31.8 }
      - { label: "vs. M2 · 2019–2023 · excl. 2 most influential stations", value: 1.1 }
    caption: The improvement over M2 shrinks to 1.1% when the two most influential stations are excluded, so it is sensitive to station composition. The 2024–2025 check used data already examined during the study, and the advantage over M2 was not reproduced in that period.
  - id: p1-availability
    tab: data-methods
    type: grouped-bar
    title: Data availability of AUTO variables — effect of the denominator definition
    unit: "%"
    max: 100
    series: ["Stations measuring the variable", "Entire AUTO network"]
    groups:
      - { label: "Chl-a", values: [76.8, 43.4] }
      - { label: "TN", values: [70.7, 52.3] }
      - { label: "TP", values: [65.7, 48.6] }
    caption: Counted during network database construction. When linking to past observations, the elapsed time of AUTO data had a median of 30 min and a 95th percentile of 55 min; 3.62% exceeded 60 min and 1.45% exceeded 180 min.
  - id: p1-svd
    tab: data-methods
    type: heatmap
    title: Water quality variable loadings by SVD component (PC1–PC3)
    columns: ["PC1", "PC2", "PC3"]
    rows:
      - { label: "WT", values: [0.49, 0.10, -0.03] }
      - { label: "pH", values: [0.16, 0.53, 0.10] }
      - { label: "DO", values: [-0.46, 0.07, 0.12] }
      - { label: "EC", values: [-0.22, 0.39, 0.13] }
      - { label: "TOC", values: [0.26, 0.17, 0.25] }
      - { label: "TN", values: [-0.12, -0.01, 0.33] }
      - { label: "TP", values: [0.15, -0.18, 0.21] }
      - { label: "Chl-a", values: [0.15, 0.37, 0.13] }
    caption: Values are approximations read from the original study figure. Loadings show the relative direction (blue negative, orange positive) and magnitude of each variable in each component.
---

## Research Background

The national water quality monitoring network (WQ) samples at long intervals, which makes it difficult to track temporal changes in total phosphorus (TP) continuously. The automatic monitoring network (AUTO) measures more frequently, but its stations and observation system differ. This study examined whether temporal variation from matched AUTO stations can fill the gaps between WQ measurements.

- Initially explored 8 water quality variables and several ways of linking AUTO stations
- After confirming performance differences across variables, narrowed the scope to TP to compare single-variable and multivariate information

## Research Questions

- How much of the TP observation gap in WQ can be filled with multivariate water quality information from matched AUTO stations?
- How does reconstruction with AUTO-TP alone differ from reconstruction with multivariate information?
- Does the improvement hold in a later period and at individual stations?

## Research Objectives

- Build a database of river-network-based AUTO–WQ station pairs with aligned observation times
- Test the added value of AUTO single-variable (M2) and multivariate (M2-SVD) information over WQ-only temporal interpolation (M1)
- Evaluate the size of the improvement through observation masking, common-sample comparison and later-period validation

## Study Area & Dataset

- **Study area:** 17 AUTO–WQ station pairs in the Han River basin
- **Period:** 2016–2025

| Data | Use |
| --- | --- |
| National water quality monitoring network (WQ) | Measured TP as reconstruction target and validation reference |
| National automatic water quality monitoring network (AUTO) | High-frequency TP and multivariate water quality at matched stations as inputs |
| Korea Reach File river network (KRF) | Station linkage, upstream–downstream direction, river path distance |

**Preprocessing**

Observation times of the two networks were aligned, and the elapsed time of linked AUTO observations and the availability of each variable were checked. Because availability varies greatly with the denominator definition, it was computed under two definitions.

## Methodology

| Model | Inputs and role |
| --- | --- |
| M1 | Temporal interpolation between WQ measurements (baseline) |
| M2 | Link to TP alone at the matched AUTO station |
| M2-SVD | Link to co-variation patterns extracted by SVD from multivariate water quality at the matched AUTO station (main model) |
| M2-SVD-noTP | Diagnostic experiment excluding AUTO-TP |

**Validation**

- Masked part of the measured WQ-TP values and compared them with reconstructed values (observation masking)
- Computed representative performance on a common sample where all three models could be evaluated
- Checked whether the improvement held in a later period with 2024–2025 data

## Research Findings

- M2-SVD had the lowest RMSE of the three models at 8 of 17 stations (47.1%)
- An improvement over M1 remained even after removing AUTO-TP from the inputs, suggesting that co-variation of other water quality variables also carries reconstruction information

Combining AUTO multivariate information reduced the error of WQ-only temporal interpolation. However, the improvement varied by station, so judging where the method applies requires looking at each station's river connectivity and observation conditions.

## Conclusion

Linking multivariate water quality information from matched AUTO stations, summarized with SVD, reduced TP reconstruction error compared with WQ-only temporal interpolation (RMSE reduced by 26.3% in the development period and by about 19.6% in 2024–2025). An improvement remained even without AUTO-TP, confirming that co-variation of other water quality variables also carries information useful for TP reconstruction.

However, the improvement varied by station, so applying the method requires considering each station's river connectivity and observation conditions.

## My Contributions

- **Research planning:** Planned a study linking two networks with different observation frequencies and refocused the scope on TP
- **Database construction:** Reviewed river-network-based station matching, aligned observation times, checked availability and elapsed time
- **Model design & implementation:** Designed the comparison of M1, M2 and M2-SVD and the AUTO-TP removal experiment
- **Validation & interpretation:** Evaluated the improvement through masking, common-sample comparison and later-period validation, and prepared presentation materials

## Limitations

- No measurements exist at truly unobserved times, so performance was evaluated by masking existing measurements
- The 2024–2025 data had been examined during the study, so it is not a fully independent validation
- The causes of performance differences between stations have not yet been identified

## Future Directions

- Analyze how station-level error relates to river path distance, upstream–downstream relations, data availability and TP concentration range
- Validate independently with data collected later
- Extend to a water quality virtual sensor combining river networks and time-series deep learning
