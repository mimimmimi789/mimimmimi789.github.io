---
order: 3
featured: true
title: Water Region Segmentation for Vision-Based Water Level Measurement
shortTitle: Vision-Based Water Region Segmentation
period: ""
status: planning
statusNote: ""
role: Research planning · Technical direction
keywords:
  - Computer Vision
  - Semantic Segmentation
  - Water Level Measurement
  - Few-Label Learning
summary: A computer vision research plan that examines how to segment the water region in images of a transparent cylindrical tank and use it for vision-based water level measurement.
stats:
  - value: "4"
    label: Models considered
images: []
materials: []
---

## Research Background

This study examines how to detect the region occupied by water in images of a transparent cylindrical tank and use it for vision-based water level measurement.

## Research Objectives

- Segment the water body and detect the water surface boundary in images
- Apply models that can be trained with little labeled data
- Examine whether water level can be estimated from segmentation results

## Study Area & Dataset

- **Subject:** Images of a transparent cylindrical tank

> **TODO:** Confirm number of images, imaging conditions and labeling scale

## Methodology

| Model | Status |
| --- | --- |
| SegFormer | Under consideration |
| PSPNet | Under consideration |
| TransUNet | Under consideration |
| SAM2 | Under consideration |

## My Contributions

- **Research planning:** Defined the research purpose and technical requirements
- **Model review:** Compared image segmentation models and set selection criteria
- **Labeling strategy:** Reviewed approaches for training with few labels
- **Framework:** Designed the research workflow from water detection to water level estimation
