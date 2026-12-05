---
order: 5
featured: false
title: Analysis of Algal Bloom Potential under Changing Hydrological and Water Quality Conditions at Tancheon 5 Station
shortTitle: Tancheon Algal Bloom Potential Analysis
period: ""
status: completed
statusNote: ""
role: Team study (Myongji University Waternet, Team C) · Led the overall research
keywords:
  - Algal Bloom Potential
  - Urban River (Tancheon)
  - Hydrology–Water Quality Coupling
  - Correlation Analysis
  - Random Forest
  - Condition-Based Index
summary: A study that scores conditions favorable to algal blooms at Tancheon 5 station on a 0–4 scale from water level, precipitation, water temperature and nutrient conditions, and analyzes the key factors with correlation analysis and random forest.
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
    title: Random forest variable importance (predicting the algal bloom potential score)
    unit: "%"
    max: 45
    items:
      - { label: "Water temperature", value: 38.2, highlight: true }
      - { label: "Mean water level", value: 29.5, highlight: true }
      - { label: "Total nitrogen (TN)", value: 18.1 }
      - { label: "Total phosphorus (TP)", value: 8.4 }
      - { label: "Mean daily precipitation", value: 5.8 }
    caption: Importance reflects contribution to model predictions and does not mean that a variable alone determines a biological causal relationship.
  - id: p5-season
    tab: findings
    type: bar
    title: Share of "high" grade (score 3–4) by season
    unit: "%"
    max: 15
    items:
      - { label: "Spring (Mar–May)", value: 12.9, highlight: true }
      - { label: "Summer", value: 8.2, highlight: true }
    caption: 8 cases in spring and 4 in summer. In autumn and winter, the "high" grade was very rare or absent because of lower water temperature. 13 of all 177 cases (7.3%) were graded "high".
---

## Research Background

Tancheon is an urban river that rises in Yongin and flows through Seongnam and Seoul into the Han River (35.6 km, watershed area 302 km²). Its large impervious area causes water levels to drop sharply in the dry season, and when high water temperature and nutrient accumulation coincide with reduced flow and longer residence time, algal blooms become more likely.

## Research Questions

- When and how often do low water level, low precipitation, high water temperature and high nutrient conditions coincide?
- What correlations exist between hydrological and water quality factors?
- Which factors contribute most to the algal bloom potential score?

## Research Objectives

- Develop an indirect index that scores conditions favorable to algal blooms where chlorophyll-a data are unavailable
- Analyze key factors with correlation analysis and random forest

## Study Area & Dataset

- **Site:** Tancheon 5, the most downstream station on Tancheon
- **Period:** Jan 2021 – Dec 2025

| Data | Source | Variables |
| --- | --- | --- |
| Water quality (about every 10 days) | Water Environment Information System (WEIS) | Water temperature, DO, BOD, TN, TP |
| Hydrology | Water Resources Management Information System (WAMIS) | Daily mean water level, daily precipitation |

**Preprocessing**

For each water quality sampling date, water level was averaged and precipitation was summed since the previous sampling. Intervals longer than 15 days were excluded, leaving 177 records (191 originally).

## Methodology

**Algal bloom potential score (0–4)** — One point is given for each of four conditions met: 0–1 low, 2 moderate, 3–4 high.

| Condition | Criterion |
| --- | --- |
| Low water level | Mean water level ≤ 1.801 m (bottom 25%) |
| Low precipitation | Mean daily precipitation ≤ 0.125 mm/day (bottom 25%) |
| High water temperature | Water temperature ≥ 25.2 °C (top 25%) |
| High nutrients | TN ≥ 6.654 mg/L or TP ≥ 0.120 mg/L (top 25%) |

**Analysis**

- Pearson correlation analysis with significance tests
- Seasonal and time-series analysis of the score
- Random Forest Regressor variable importance analysis

## Research Findings

| Variable pair | r | p-value |
| --- | --- | --- |
| TN ↔ TP | 0.583 | < 0.001 |
| Water temperature ↔ DO | -0.516 | < 0.001 |
| Daily precipitation ↔ TN | -0.303 | < 0.001 |
| Mean water level ↔ Water temperature | 0.202 | 0.007 |

- The negative precipitation–TN correlation suggests reduced dilution in dry weather; the positive TN–TP correlation suggests combined runoff of nitrogen and phosphorus
- Water level–TN, water level–TP and precipitation–TP were not significant (p > 0.05)
- 13 of 177 cases (7.3%) were graded "high", and the high-nutrient condition was met in 42.4% (75 cases)
- The high-risk share was highest in spring, the dry season

Rising water temperature and hydraulic stagnation from low water levels emerged as the most dominant factors in creating conditions for algal blooms.

## Conclusion

Even without chlorophyll-a data, algal bloom potential at Tancheon 5 could be scored from water level, precipitation, water temperature and nutrient conditions. Of 177 cases, 7.3% were graded "high", the share was highest in spring, and rising water temperature and hydraulic stagnation from low water levels emerged as the most dominant factors.

Because the score is an indirect index, it must be validated against chlorophyll-a and algal cell count data before it can support algal bloom management.

## My Contributions

- **Study design:** Selected the Tancheon 5 station and designed the algal bloom potential score (4 conditions, 0–4 points)
- **Data:** Collected WEIS water quality and WAMIS hydrological data, mapped them to sampling dates and applied the 15-day filter
- **Analysis:** Pearson correlation, seasonal and time-series analysis of the score, random forest variable importance
- **Interpretation:** Interpreted results and summarized limitations and future research directions

## Limitations

- Without measured chlorophyll-a or cyanobacteria cell counts, algal bloom occurrence cannot be determined directly
- Relying on irregular water quality sampling limits how representative the hydrological aggregation periods are

## Future Directions

- Validate the index against chlorophyll-a and algal cell count data
- Obtain higher-resolution data such as automatic monitoring network records
