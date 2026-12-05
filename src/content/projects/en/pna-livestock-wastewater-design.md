---
order: 6
featured: false
title: Design of a Partial Nitritation/Anammox (PN/A) Process for Nitrogen Removal from Livestock Manure and Economic Comparison with Nitrification–Denitrification
shortTitle: PN/A Process Design for Livestock Wastewater
period: "2026.03–2026.06"
status: completed
statusNote: ""
role: Team of 4 · Shared design calculations, design parameter research, presentation materials and report
keywords:
  - Wastewater Treatment
  - Partial Nitritation/Anammox
  - Livestock Manure Digestate
  - Process Design
  - MBBR
  - Economic Analysis
summary: A design project for high-strength livestock manure digestate liquor, designing a two-stage PN tank – clarifier – Anammox/denitrification MBBR process and comparing its oxygen, aeration air and external carbon requirements with conventional nitrification–denitrification.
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
    title: Savings of the designed PN/A process relative to conventional nitrification–denitrification
    unit: "%"
    max: 100
    items:
      - { label: "Oxygen demand (1,097.7 → 483.6 kgO₂/d)", value: 55.9, highlight: true }
      - { label: "Aeration air (50.0 → 22.1 m³/min)", value: 55.8, highlight: true }
      - { label: "External carbon (791.4 → 66.7 kgCOD/d)", value: 91.6, highlight: true }
    caption: Design calculations. Aeration air assumes an oxygen transfer correction factor CF = 0.364, oxygen transfer efficiency OTE = 15% and 0.279 kgO₂/m³-air. The design aeration rate was set at 24–25 m³/min.
  - id: p6-tn
    tab: findings
    type: bar
    title: Total nitrogen (T-N) — influent vs. effluent (design values)
    unit: mg/L
    max: 3300
    items:
      - { label: "Influent", value: 3000 }
      - { label: "Effluent", value: 496, highlight: true }
      - { label: "Discharge standard", value: 60 }
    caption: Overall nitrogen removal of about 83.5%. The discharge standard for livestock manure treatment facilities (T-N ≤ 60 mg/L) cannot be met by this process alone.
---

## Research Background

Livestock manure is a high-strength wastewater with roughly 150 times the COD, 95 times the T-N and 140 times the T-P of domestic sewage. In particular, the reject liquor from anaerobic digestion and dewatering contains little organic matter but thousands of mg/L of NH₄⁺-N, placing a heavy aeration energy and external carbon burden on conventional nitrification–denitrification.

| Process | Advantages | Disadvantages |
| --- | --- | --- |
| Nitrification–denitrification | Proven process, stable operation | Aeration cost, carbon source, sludge burden |
| PN/A | Saves oxygen, carbon source and sludge | Difficult operational control, slow Anammox growth |

- PN/A technologies such as AMX, ANAMMOX and DEMON are commercialized in Korea and abroad; in Korea, the Hongcheon eco-friendly energy town applies one to livestock manure and food waste wastewater
- A 2-stage process separating the PN tank and the Anammox–denitrification MBBR was therefore proposed

## Research Questions

- How can a PN/A process be designed for nitrogen removal from high-strength livestock manure digestate liquor?
- How much oxygen, aeration air and external carbon does the designed process save compared with nitrification–denitrification?
- What are the treatment efficiency and scope of application of the designed process?

## Research Objectives

- Analyze the water quality of livestock manure anaerobic digestion liquor and select the design influent quality
- Derive design parameters and size the reactors of a 2-stage process consisting of a PN tank (CSTR) and an Anammox–denitrification MBBR
- Compare economics with conventional nitrification–denitrification

## Study Area & Dataset

**Selecting the design influent**

Water quality data from 7 livestock manure treatment facilities (Iksan, Muju, Hongcheon, Gunwi, Gochang, Jincheon, Dangjin) were collected through the Public Data Portal and requests to local governments. Because facilities varied widely (T-N differed by tens of times), a simple average was hard to use as a design value, so the mean anaerobic digestion liquor of the Paju food waste and livestock manure co-treatment facility, which had a detailed characterization, was set as the design basis.

| Parameter | Design value | Parameter | Design value |
| --- | --- | --- | --- |
| Flow | 100 m³/d | NH₄⁺-N | 2,300 mg/L |
| Temperature | 25℃ | NO₃⁻-N | 20 mg/L |
| pH | 8.25 | T-P | 150 mg/L |
| TCOD | 3,500 mg/L | PO₄³⁻-P | 40 mg/L |
| sCOD | 3,400 mg/L | TSS | 700 mg/L |
| T-N | 3,000 mg/L | VSS | 500 mg/L |

**Adjusting the design basis**

- **COD fraction:** Applying literature COD fractions for anaerobic digestion supernatant, biodegradable COD was estimated at 14.1% (about 493.5 mg/L). Internal COD alone is insufficient for denitrification, so external carbon is needed
- **Effective ammonium nitrogen:** Assuming 30% of organic N (680 mg/L) is ammonified, effective NH₄⁺-N was set at 2,504 mg/L (250.4 kgN/d)

## Methodology

**Process train:** Reject liquor → flow equalization & pH adjustment → PN tank (CSTR with recycle) → PN clarifier → Anammox–denitrification MBBR → external-carbon denitrification → connection to sewage treatment plant

| Unit process | Key design |
| --- | --- |
| PN tank (CSTR with recycle) | Representative organism Nitrosomonas spp. (AOB). Volume 240 m³ at NLR 1.0 kgN/m³·d, HRT 2.4 d, MLSS 5,000 mg/L, 100% recycle. Target oxidation 56.9% to form NO₂⁻-N/NH₄⁺-N of 1.32 |
| NOB suppression | Instead of washing out NOB with a short SRT, suppressed with DO 0.3–0.5 mg/L, pH 7.2–7.6 and FA/FNA monitoring |
| PN clarifier | Circular, area 20 m², diameter 5.1 m, volume 60 m³. Returns AOB sludge and protects the downstream MBBR |
| Oxygen & alkalinity | SOTR 57.6 kgO₂/h, design aeration 24–25 m³/min, alkalinity 1,017.5 kg as CaCO₃/d |
| Anammox–denitrification MBBR | Representative organism Candidatus Brocadia. HDPE carriers (800 m²/m³) at 30% fill. Volume 1,100 m³ at NRR 0.22 kgN/m³·d, HRT 11 d |
| External-carbon denitrification | Removes about 300.6 mg/L of NO₃⁻-N produced by Anammox. Sodium acetate (about 90.6 kg/d, anhydrous basis) selected for safety and handling; methanol compared as an alternative |

## Research Findings

- T-N reduced from about 3,000 mg/L to 496 mg/L, an overall nitrogen removal of about 83.5%
- Because Anammox is autotrophic, excess sludge is expected to be lower than in heterotrophic-denitrification-based processes
- Suitable as a sidestream pretreatment that reduces the nitrogen load of high-strength reject liquor

## Conclusion

Applying a two-stage PN tank – clarifier – Anammox/denitrification MBBR process to high-strength livestock manure reject liquor removed about 83.5% of total nitrogen in the design calculations, while reducing oxygen demand by 55.9%, aeration air by 55.8% and external carbon by 91.6% compared with conventional nitrification–denitrification.

However, the process alone cannot meet the discharge standard (T-N ≤ 60 mg/L), so it was judged best suited as a sidestream pretreatment that reduces the nitrogen load of high-strength reject liquor.

## My Contributions

The four team members shared design calculations, design parameter research, and preparation of the presentation and report.

- **Design calculations:** Sized the PN tank, clarifier and MBBR, and calculated oxygen, aeration air and external carbon requirements
- **Design parameter research:** Surveyed operating parameters and kinetic coefficients from the literature
- **Presentation & report:** Prepared presentation materials and the final report
- **Presentation:** Presented the design plan on 2026-04-03

## Limitations

- The discharge standard (T-N ≤ 60 mg/L) cannot be met by this process alone
- The design focused on nitrogen removal; T-P and SS were not calculated, and dissolved phosphorus is hard to remove
- Without measured alkalinity and sulfate in the reject liquor, alkali dosing and possible Anammox inhibition could not be confirmed
- Economics compare oxygen, aeration air and carbon requirements only; no unit-cost-based LCC analysis was done
- Anammox bacteria grow slowly, so an initial stabilization period is needed

## Future Directions

- Detailed design review including measured alkalinity and sulfate
- Review phosphorus removal, advanced treatment or connection to a sewage treatment plant
- LCC-based economic evaluation including equipment, chemical and electricity costs
