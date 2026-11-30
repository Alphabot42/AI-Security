# Experiment 14 - QR phishing detection and adversarial robustness

**Author: Alphabot42 - Natacha**  
AI Security Research Series

This experiment studies QR phishing detection, image and decoded-URL models, adversarial attacks, defenses, calibration and reproducibility.

## Published study

The complete previously published study is in [14a_quishing_detection_attacks_and_defenses/](14a_quishing_detection_attacks_and_defenses/). It includes the four notebooks, their supporting data and historical outputs, documentation, fitted models, verification fixtures and reproduction evidence.

| Notebook | Scope |
|---|---|
| [01 - Research baseline and initial investigation](14a_quishing_detection_attacks_and_defenses/01_quishing_cnn_baseline.ipynb) | Image and URL models, fusion, pixel attacks, transfer and black-box checks, transformations and initial defenses |
| [02 - Extended research](14a_quishing_detection_attacks_and_defenses/02_quishing_robust_detection.ipynb) | Includes the 224-cell notebook 01 history, then further defenses, URL features, domain grouping, calibration, representation attacks and corrections, exports and uncertainty |
| [03 - Technical demonstration](14a_quishing_detection_attacks_and_defenses/03_quishing_technical_demo.ipynb) | Five selected research cases, with fresh decoding and saved classifier evidence |
| [04 - Reproduction and artifact verification](14a_quishing_detection_attacks_and_defenses/04_quishing_reproduction_qa.ipynb) | Frozen R2 export, fresh-process inference and isolated-environment verification |

Start with the [study README](14a_quishing_detection_attacks_and_defenses/README.md), [research report](14a_quishing_detection_attacks_and_defenses/docs/RESEARCH_REPORT.md) and [reproduction guide](14a_quishing_detection_attacks_and_defenses/docs/REPRODUCIBILITY.md). The [frozen model package](14a_quishing_detection_attacks_and_defenses/models/quishing_v1/) and [verification evidence](14a_quishing_detection_attacks_and_defenses/evidence/quishing_v1/README.md) remain part of that study.

## Working directory

Open and run the existing notebooks from `14a_quishing_detection_attacks_and_defenses/`, with its `data/`, `outputs/`, `qa_support/` and other supporting directories alongside them. From the repository root:

```bash
cd 'Experiment 14 QR Code Phishing Detection/14a_quishing_detection_attacks_and_defenses'
```

Follow the study's reproduction guide for dataset inputs and dependencies. Notebook 02 already includes notebook 01's history; running both entire histories consecutively duplicates work.

## Repository organization

The subdirectory groups one complete published investigation rather than splitting its attack, defense, demonstration and verification stages into unrelated experiments. The experiment number remains **14**; the notebook numbers remain **01 to 04**.

This reorganization moves the published study as one unchanged subtree. Learned parameters, exact thresholds, notebook contents, recorded results and existing hash manifests are preserved. Historical machine paths in evidence describe the original lab runs. Links pinned to earlier Git commits continue to identify their original snapshot.

Later study directories will be prepared separately. They are not added by this reorganization.
