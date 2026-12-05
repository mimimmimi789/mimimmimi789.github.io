---
order: 7
featured: false
title: Design of an Electrostatic Precipitator for Fly Ash Control at Yeongheung Coal-Fired Power Plant Unit 6
shortTitle: Electrostatic Precipitator Design for a Coal Power Plant
period: "2026"
status: completed
statusNote: ""
role: Team of 5 (Air Pollution Control Engineering design) · Contributed to the electrostatic precipitator design
keywords:
  - Air Pollution Control
  - Electrostatic Precipitator (ESP)
  - Fly Ash
  - Combustion Calculation
  - Process Design
  - Cost Estimation
summary: A design project for flue gas from bituminous coal combustion at Yeongheung Power Plant Unit 6 — calculating the required overall collection efficiency, designing the collection area, casing structure and power of a dry electrostatic precipitator (ESP), and estimating capital and operating costs.
stats:
  - value: "99.95%"
    label: Required overall collection efficiency
  - value: "99.953%"
    label: Designed collection efficiency
  - value: "81,600 m²"
    label: Total collection area (3 ESPs)
  - value: "KRW 36.47 bn"
    label: Total installed cost (estimate)
images: []
materials: []
charts:
  - id: p7-capex
    tab: findings
    type: bar
    title: Breakdown of total installed cost (TIC)
    unit: billion KRW
    max: 18
    items:
      - { label: "Delivered equipment cost (DEC)", value: 16.43, highlight: true }
      - { label: "Structures & steelwork", value: 8.21 }
      - { label: "Engineering supervision", value: 3.29 }
      - { label: "Construction & field expenses", value: 3.29 }
      - { label: "Construction", value: 1.64 }
      - { label: "Electrical work", value: 1.31 }
      - { label: "Piping, insulation & painting", value: 0.82 }
      - { label: "Foundations & supports", value: 0.66 }
      - { label: "Contingency", value: 0.49 }
      - { label: "Start-up & performance test", value: 0.33 }
    caption: Total KRW 36.47 billion. Rough estimate based on average cost factors for dry ESPs (Neveril et al., 1978) and an assumed exchange rate of KRW 1,500/USD.
  - id: p7-opex
    tab: findings
    type: bar
    title: Breakdown of annual operating cost (OPEX)
    unit: billion KRW/yr
    max: 1.8
    items:
      - { label: "Labor (20 staff assumed)", value: 1.6 }
      - { label: "Electricity (1,795 kW, KRW 100/kWh assumed)", value: 1.436, highlight: true }
      - { label: "Maintenance (2% of TIC)", value: 0.73 }
    caption: Total KRW 3.766 billion/yr. Based on assumed values at the preliminary cost-evaluation stage.
---

## Research Background

Collection equipment is needed to reduce fly ash from bituminous coal combustion at coal-fired power plants below emission limits. This project calculated the flue gas volume and inlet dust concentration for Yeongheung Power Plant Unit 6 and selected and designed a collection process to treat it.

## Research Questions

- What overall collection efficiency is needed to meet the target emission concentration?
- Which collection process is suitable for treating a large flue gas volume?
- Does the designed electrostatic precipitator satisfy the design parameter ranges in the literature?

## Research Objectives

- Calculate flue gas flow and inlet dust concentration by combustion calculation
- Determine the required overall collection efficiency and select a collection process
- Design the ESP collection area, casing structure and power consumption
- Roughly estimate total installed cost (TIC) and operating cost (OPEX)

## Study Area & Dataset

- **Target:** Yeongheung Power Plant Unit 6, bituminous coal use of 210,243 ton/month (4,709.74 kg/min)
- **Target emission:** Dust 5 mg/Sm³ (Korea South-East Power Yeongheung Units 5–6 emission standard)

| Coal ultimate analysis (dry basis) | C | H | O | N | S | Ash |
| --- | --- | --- | --- | --- | --- | --- |
| Share (%) | 70.98 | 5.58 | 8.0 | 1.6 | 0.88 | 12.96 |

**Flue gas and dust concentration**

- From molar flows of each element, theoretical oxygen of 324.07 kmol/min; with an excess air ratio of 1.2, actual air of 1,851.85 kmol/min
- Flue gas of 43,307.99 Nm³/min at standard conditions; actual flow of 67,090.52 m³/min at a flue gas temperature of 150℃
- With an 85% fly ash fraction, fly ash of 437.96 kg/min and an inlet dust concentration of 6,527.88 mg/m³
- Accounting for 6.42% moisture and 3.58% dry oxygen, converted to 9,306.32 mg/Sm³ corrected to 6% O₂

## Methodology

**Required collection efficiency:** (9,306.32 − 5) / 9,306.32 → 99.95%

**Selecting the collection process**

| Alternative | Result |
| --- | --- |
| Multicyclone | Trial-and-error review showed about 9,000 units would be needed with standard tube diameters, so it was unsuitable |
| Dry electrostatic precipitator (ESP) | Suitable for large volumes, removes fine particles with high efficiency and recovers fly ash in hoppers. The usual primary treatment at coal-fired power plants |

**ESP design**

| Step | Content |
| --- | --- |
| Effective migration velocity | Fly ash resistivity of 3×10¹⁰ Ω·cm at 0.88% sulfur; effective migration velocity of 6.3 m/min determined from a literature chart |
| Required collection area | 80,913.4 m² by the Deutsch–Anderson equation, SCA 1.206 m²/(m³/min) |
| Casing structure | Height 12.5 m, plate length 4 m, channel width 0.3 m, 4 mechanical fields. Three ESPs in parallel, the fewest units satisfying the design parameter ranges |
| Per-unit design | Flow 22,363.51 m³/min, 68 channels, 69 plates, collection area 27,200 m² |
| Overall dimensions | Length 18.5 m, total height 25 m, aspect ratio 1.48, gas velocity 1.46 m/s |
| Power | Power density of 22 W/m² based on resistivity, power consumption of about 1,795 kW |

**Economic analysis:** TIC was estimated with a collection-area-based equipment cost equation (P = aAᵇ) and average cost factors for dry ESPs (Neveril et al., 1978), and OPEX was calculated from electricity, maintenance and labor costs.

## Research Findings

- Against a required collection area of 80,913 m², three parallel ESPs provide 81,600 m², meeting the required overall collection efficiency of 99.95%
- Most design parameters, including SCA, gas velocity, aspect ratio and number of mechanical fields, fall within recommended literature ranges
- Only the corona power ratio exceeds the recommended range (see Limitations)

## Conclusion

The required overall collection efficiency of 99.95% was calculated for flue gas from Yeongheung Power Plant Unit 6, and a design meeting it was derived with three dry electrostatic precipitators in parallel (total collection area 81,600 m²). Total installed cost was roughly estimated at KRW 36.47 billion.

Most design parameters fell within recommended literature ranges, but the corona power ratio exceeded its range, so adjusting the collection area or number of units, or optimizing electrode conditions, is still needed.

## My Contributions

- **ESP design:** Took part in determining the effective migration velocity, calculating the required collection area and SCA, and designing the ESP casing, number of units and power

## Limitations

- The corona power ratio exceeds the recommended range. Power per unit flow should be lowered by increasing the collection area or number of ESPs, or by optimizing electrode spacing, discharge electrode shape and applied voltage
- Economics are a rough estimate based on literature cost factors and assumed values (electricity price, staffing, etc.)

## Future Directions

- Compare alternative designs that bring the corona power ratio within range
- Economic evaluation reflecting detailed items and actual unit prices
