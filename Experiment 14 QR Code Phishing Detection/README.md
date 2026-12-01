<p align="center">
  ⭐ <b>If you find this work useful, consider starring the repository!</b>
</p>

# Experiment 14 - QR phishing detection and adversarial robustness

**Author: Alphabot42 - Natacha**  
AI Security Research Series

**What should a QR phishing detector learn: the image, the decoded URL, or both? And what happens when the QR changes, the dataset changes, or an earlier model is reused?**

This experiment follows that question through three connected studies. It compares QR-image classifiers with decoded-URL models, investigates successful and unsuccessful defenses, and tests whether measured performance survives adversarial changes and transfer to CIC-Trap4Phish.

The repository includes six notebooks, frozen inference exports, recorded results, attack evidence and reproduction instructions. The studies document both improvements and failures.

<p align="center">
  <a href="14a_quishing_detection_attacks_and_defenses/">14a - Detection, attacks and defenses</a> ·
  <a href="14b_quishing_cic_trap4phish/">14b - CIC-Trap4Phish</a> ·
  <a href="14c_quishing_transfer_and_bert/">14c - Transfer and BERT</a>
</p>

## The research journey

![Overview of Experiment 14: build and defend, change the dataset, then evaluate transfer and BERT](docs/figures/research_journey.svg)

The experiment number stays **14**. The letters identify related studies; notebook numbers **01 to 06** identify their execution and reading sequence.

| Study | Research question | What was investigated |
|---|---|---|
| [**14a - Detection, attacks and defenses**](14a_quishing_detection_attacks_and_defenses/) | Can we distinguish phishing QR codes, understand evasions and correct specific failure mechanisms? | Image and URL models, fusion, adversarial attacks, URL normalization, decoder availability and frozen-model reproduction |
| [**14b - CIC-Trap4Phish**](14b_quishing_cic_trap4phish/) | What happens when the workflow starts from a much larger QR dataset? | Explicit URL-image mapping, a complete source-image audit, grouped partitions, URL/image classification, calibration and payload-checked attacks |
| [**14c - Transfer and BERT**](14c_quishing_transfer_and_bert/) | Does the original model transfer, and what does BERT add to the new comparison? | V1 exposure inventory, unchanged-model transfer, a separate R2 refit, BERT-Tiny, shared-cohort comparisons and robustness evaluation |

## 14a - Build a detector, challenge it, explain its failures

The first study starts with QR-image classification and follows the investigation through decoded-URL features, fusion, pixel attacks, representation attacks and defenses. It retains the experimental paths that did not solve the problem as well as the corrections that worked within their evaluated scope.

The retained R2 URL pipeline combines character TF-IDF, 26 structural features and logistic regression. Hostname-case and unreserved-path normalization addressed two tested representation-attack families. On the previously inspected development-validation cohort, R2 detected **870/972 phishing examples (89.51%)**, with **28/984 legitimate examples flagged (2.85%)**. These are development results, not an untouched independent test estimate.

A second finding concerns availability: under Gaussian blur with sigma 1.0, the full evaluated 1,956-image cohort produced **no accepted decodes**. Abstention correctly reports that the pipeline cannot decide; it does not count as successful phishing detection.

<details>
<summary><b>Explore the detailed 14a research journey</b></summary>

![Detailed original study: models, attacks, corrections and reproduction](14a_quishing_detection_attacks_and_defenses/docs/figures/global_research_journey.png)

This original diagram describes 14a. Its model revisions and evaluated scopes remain specific to that study.

</details>

[Read the study](14a_quishing_detection_attacks_and_defenses/README.md) · [Research report](14a_quishing_detection_attacks_and_defenses/docs/RESEARCH_REPORT.md) · [Verified inference package](14a_quishing_detection_attacks_and_defenses/models/quishing_v1/)

## 14b - Rebuild the workflow on CIC-Trap4Phish

Notebook 05 starts from the QR archives and audits **1,005,738 source images**. It links each URL to its image through the documented CSV path, quarantines unsuitable records and creates partitions that keep defined connected groups together.

On the recorded **121,488-record test**, normalized character TF-IDF with logistic regression reached **96.64% recall at 4.70% observed URL FPR**. The adapted ResNet18 reached **64.90% recall at 5.05% FPR**. Both thresholds were calibrated for a 5% URL false-positive target; the resulting test rates differ.

This establishes the motivation for the next study: URL classification performed better in this comparison, but how much does a larger text model add, and can the earlier V1 pipeline transfer without being fitted again?

[Read the study](14b_quishing_cic_trap4phish/README.md) · [Results and denominators](14b_quishing_cic_trap4phish/docs/RESULTS.md) · [Reproduce from raw archives](14b_quishing_cic_trap4phish/docs/REPRODUCIBILITY.md)

## 14c - Separate transfer from refitting, then add BERT

Notebook 06 adds the complete **9,785-ID V1 exposure inventory** for URL/domain exclusion and compares five exported models on one retained test cohort:

- The **unchanged original V1 R2 model**, keeping its original learned parameters and threshold.
- A **separate R2 refit** on the new fitting cohort.
- **Normalized character logistic regression**, **BERT-Tiny** and **adapted ResNet18**.

![14c recall and false-positive rates, with fixed-model group-bootstrap confidence intervals](docs/figures/14c_detection_comparison_v3.svg)

All five models in this figure are evaluated on the same **114,305 test records**. The four newly fitted candidates use thresholds calibrated for a 5% URL FPR target. The unchanged original V1 model keeps its original threshold, so it is a transfer reference with a different operating policy.

**What the comparison shows:** BERT-Tiny has the highest observed recall, **97.99%**, with **5.60% FPR**. The R2 refit is close at **97.62% recall and 5.53% FPR**. The unchanged V1 model produces **32.89% false positives** on this cohort, illustrating the cost of applying the earlier model and threshold to the new distribution. This transfer result alone does not isolate whether the main cause is ranking, calibration or both.

BERT's observed gain over the R2 refit is modest. The test operating points are not exactly matched, and no paired significance test establishes decisive superiority. The thin horizontal lines below each bar show the **95% confidence interval**, obtained by resampling complete data groups while keeping the fitted model and threshold fixed. They summarize uncertainty in the measured rate; they exclude fitting, model-selection and alternative-partition uncertainty.

The cohorts and evaluation histories differ across 14a, 14b and 14c. Their headline scores must not be interpreted as a single like-for-like progression. In particular, 14c is an **exploratory continuation** proposed after the notebook 05 test results had been inspected.

[Read the study](14c_quishing_transfer_and_bert/README.md) · [Full results](14c_quishing_transfer_and_bert/docs/RESULTS.md) · [Five frozen model exports](14c_quishing_transfer_and_bert/models/README.md)

## Robustness - A readable QR can still fool an image model

A changed prediction is only part of an attack result. For payload-preserving pixel attacks, the stored QR must still decode to the **exact original payload**. An unreadable QR is a decoder/availability failure, not a valid payload-preserving evasion.

![14c conditional PGD evasion rates and exact decoded-payload preservation](docs/figures/14c_payload_preserving_pgd.svg)

For the 14c ResNet finalist, **116/123 eligible sources (94.31%)** evade detection at epsilon 0.05 while preserving the original decoded payload after storage. The denominator comes from **200 examined selection sources**, excluding 6 resized-baseline payload failures and 71 initial misses. All 123 attack outputs retain their original payload at each displayed budget.

These are conditional attack results on selection data and resized digital inputs. They do not measure physical-camera robustness or the attack success rate across the full dataset.

The URL representation searches ask a different question: can bounded hostname-case and unreserved-path changes evade the normalized URL classifiers? No evasion was found in the tested normalization-covered searches. This is evidence about those specific families, not a guarantee of arbitrary-URL robustness. Likewise, an unchanged URL under a pixel attack gives a deterministic URL classifier the same input.

## Read, replay or reproduce

| Goal | Start here |
|---|---|
| Understand the original investigation | [14a research report](14a_quishing_detection_attacks_and_defenses/docs/RESEARCH_REPORT.md) |
| Follow the five-case demonstration | [Notebook 03](14a_quishing_detection_attacks_and_defenses/03_quishing_technical_demo.ipynb) |
| Replay the verified V1 export | [Notebook 04](14a_quishing_detection_attacks_and_defenses/04_quishing_reproduction_qa.ipynb) and [reproduction guide](14a_quishing_detection_attacks_and_defenses/docs/REPRODUCIBILITY.md) |
| Run the CIC study from raw data | [Notebook 05](14b_quishing_cic_trap4phish/05_quishing_v3_cic_trap4phish.ipynb) and [reproduction guide](14b_quishing_cic_trap4phish/docs/REPRODUCIBILITY.md) |
| Explore transfer and BERT | [Notebook 06](14c_quishing_transfer_and_bert/06_quishing_cic_trap4phish_v1_transfer_bert.ipynb) and [reproduction guide](14c_quishing_transfer_and_bert/docs/REPRODUCIBILITY.md) |

Use each study directory as the working directory for its notebooks. Notebook 02 already includes notebook 01's research history; running both entire histories duplicates work.

For a new CIC run, obtain the source archives from the [official CIC-Trap4Phish dataset page](https://www.unb.ca/cic/datasets/trap4phish2025.html) and follow the study-specific input instructions. Missing audits and computational stages are calculated on the first run. Compatible completed artifacts may be verified and reused on later runs; the author's personal CIC audit is not a prerequisite.

Notebook 06 includes the V1 exposure inventory as source membership data. The recorded 06 run reused matching 05 preparation and preserved its partitions. A standalone run without those artifacts creates its own grouped partitions; its numerical results need not reproduce the historical shared-split comparison exactly. See its reproduction guide for pinned inputs and reuse behavior.

The published exports support shorter inference routes. **Loading a frozen model, replaying recorded evaluation fixtures and training from scratch are different reproduction tasks.** The 14a package passed extensive separate-process and isolated-environment replay. The 14b and 14c exports passed separate-process CPU loading and local inference checks during publication preparation; those checks did not rerun full training or the complete tests.

## Security takeaways

1. **The representation matters.** Decoded-URL models outperform the image finalists in the recorded CIC comparisons; pixel changes can fool an image classifier while preserving the QR payload.
2. **Transfer needs evaluation.** The original V1 model and threshold produce many more false alarms on the retained CIC cohort. Refitting and recalibrating are separate interventions from unchanged-model transfer.
3. **Targeted corrections have a scope.** Normalization addresses the tested equivalent representations; zero observed evasions do not establish universal robustness.
4. **Availability is part of security.** Decoder failure or disagreement must remain visible as abstention rather than being counted as benign classification or phishing detection.
5. **Evidence needs provenance.** Grouped partitions, explicit denominators, exact thresholds, model hashes and verified exports make the claims inspectable.

CIC labels remain dataset folder assignments, not independently established real-world maliciousness. V1 image/pixel overlap remains unknown. The studies do not establish camera robustness or production readiness.

[14a limitations](14a_quishing_detection_attacks_and_defenses/README.md#attack-definitions-and-limits) · [14b takeaways in French](14b_quishing_cic_trap4phish/docs/SECURITY_TAKEAWAYS_FR.md) · [14c original takeaways](14c_quishing_transfer_and_bert/docs/SECURITY_TAKEAWAYS_EN.md) · [14c explanation in French](14c_quishing_transfer_and_bert/docs/SECURITY_TAKEAWAYS_FR.md)

## Sources and attribution

This overview summarizes the published study evidence. The two new numerical figures are generated directly from [14c final-test results](14c_quishing_transfer_and_bert/evidence/run/final_test_results.csv) and [14c pixel-attack aggregates](14c_quishing_transfer_and_bert/evidence/run/pixel_attack_summary.csv). [Figure source and regeneration instructions](docs/figures/README.md) accompany the editable SVGs.

The original study uses the dataset by **Fouad Trad and Ali Chehab** and was inspired by an idea from **Hamza Kondah**. The later studies use the QR portion of **CIC-Trap4Phish**. Dataset licensing, method references, adaptations and assistance disclosures are documented in the study attribution pages: [14a](14a_quishing_detection_attacks_and_defenses/docs/ATTRIBUTION.md), [14b](14b_quishing_cic_trap4phish/docs/ATTRIBUTION.md), [14c](14c_quishing_transfer_and_bert/docs/ATTRIBUTION.md).

Code and explanations were developed with substantial assistance from ChatGPT; candidate ideas were also discussed using Claude and Kimi. Natacha executed the experiments and supplied the executed notebooks and laboratory artifacts. This overview introduces no new model training or performance measurements.
