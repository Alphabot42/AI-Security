<p align="center">
  ⭐ <b>If you find this work useful, consider starring the repository!</b>
</p>

# Experiment 14b - QR phishing detection on CIC-Trap4Phish

**Author: Alphabot42 - Natacha**  
AI Security Research Series

This study compares image classifiers with classifiers of the decoded URL on the QR-code portion of CIC-Trap4Phish. It starts from the source archives, checks explicit CSV-to-image mappings, audits QR payload recovery and separates connected data groups before fitting, calibration and final evaluation.

This directory contains **notebook 05**. The previously published study remains in `../14a_quishing_detection_attacks_and_defenses/`. All stages belong to Experiment 14. The historical `v3` in the notebook filename is retained; it is not a new experiment number.

## Read and reproduce

- [Executed notebook 05](05_quishing_v3_cic_trap4phish.ipynb)
- [Reproduction from raw data](docs/REPRODUCIBILITY.md)
- [Full displayed test results and interpretation](docs/RESULTS.md)
- [Security takeaways in French](docs/SECURITY_TAKEAWAYS_FR.md)
- [Data and method attribution](docs/ATTRIBUTION.md)
- [Local frozen-inference instructions](models/README.md)

## Recorded results

The supplied execution completed **26/26 code cells without recorded error outputs**. Some stages can reuse previously verified artifacts. Publication preparation preserved every code cell and did not rerun training or the full test evaluation. Export loading and local inference were checked separately, as recorded below.

The final test has **121,488 records**: 75,365 assigned malicious and 46,123 assigned benign. At thresholds calibrated for a 5% URL false-positive target:

| Finalist | True positives | False negatives | False positives | True negatives | Recall | Observed URL FPR |
|---|---:|---:|---:|---:|---:|---:|
| Normalized character TF-IDF + logistic regression | 72,836 | 2,529 | 2,167 | 43,956 | **96.64%** | **4.70%** |
| Adapted ResNet18, seed 42 | 48,909 | 26,456 | 2,327 | 43,796 | 64.90% | 5.05% |

The two observed test FPRs are not identical, even though their calibration target is the same. URL-based classification performs substantially better in this comparison. Dataset labels are inherited from class folders, not independently established real-world maliciousness.

![Recorded comparison of notebook 05 finalists](evidence/final_comparison.png)

## What the notebook does

1. Inspect both QR archives, verify duplicate/existing entries and extract the source files.
2. Link URLs to images by the documented `qr_path`, including Windows separators, rather than row order.
3. Audit the complete 1,005,738-image source collection, recording decoder failures, disagreements and payload mismatches.
4. Quarantine unsuitable records, connect domains/normalized URLs/image-hash candidates and freeze whole-group partitions.
5. Fit normalized URL logistic regression, lexical XGBoost, the course CNN and an adapted ResNet over the declared seeds; retain modality finalists using selection data.
6. Calibrate exact thresholds, search limited equivalent URL representations, measure stored image transformations and run quantized pixel PGD with payload verification.
7. Evaluate the held-out test after freezing finalists, calculate group-bootstrap intervals and export inference files and measured conclusions.

BERT is an optional code path disabled in the recorded execution. No BERT result is claimed here. A complete V1 exposure inventory is also optional in this notebook, so independence from the earlier study's URLs/domains is not established by default.

## Run from scratch

Obtain the QR archives from the [official CIC-Trap4Phish dataset page](https://www.unb.ca/cic/datasets/trap4phish2025.html). Place `QR_All_benign.zip` and `QR_All_Malicious.zip` in `data/CIC-Trap4Phish/raw/` relative to this directory. Open the notebook with this directory as its working directory and use **Restart Kernel and Run All**.

A first run computes missing audits and results. Later runs may reuse only completed stages whose signatures and artifact hashes match. The author's personal audit is not required. The source archives and pretrained image weights must be obtained separately. See the [reproduction guide](docs/REPRODUCIBILITY.md) for environment and resource boundaries.

## Published models and evidence

The complete inference export is included in [models/quishing_cic/](models/quishing_cic/): the URL logistic-regression checkpoint, ResNet18 checkpoint, local inference code, exact frozen thresholds and inference requirements. Both checkpoint SHA-256 values match the original frozen finalist record.

[Original run aggregates and compressed memberships](evidence/run/) accompany the executed notebook and comparison figure. [Artifact verification](evidence/artifact_verification.json) records archive/ledger checks, split/protocol bindings, membership checks and successful separate-process loading/inference for both exported models on CPU. It does not claim a new full-performance or full-training replay. The original source ledger covers more files than this selected publication subset; absent source-audit files were not reverified.

Display-derived CSVs are explicitly labeled. Original final-test and calibration CSVs and full-precision export JSONs are also included; use those exact exported cutoffs for inference.

On 200 examined selection sources, 116 initially detected, decodable resized images were eligible for pixel PGD. At epsilon 0.05, **114/116 (98.28%)** evaded ResNet while preserving the original decoded payload after storage. Seven adapter payload failures and 77 initial misses are excluded from that conditional denominator. No representation evasion was found on the 200 eligible URL-model sources within the bounded normalization-covered search.

## Security interpretation

Digital prediction flips count as valid evasions only under the experiment's stored-file, decoding and payload constraints. Decoder abstention is an availability outcome, not phishing detection. The limited hostname-case and unreserved-path searches test representations explicitly covered by normalization, not arbitrary URL robustness.

Grouped partitions address defined recurrence mechanisms; they do not prove complete independence from all external datasets. Fixed-model group-bootstrap intervals do not include fitting, model-selection or partition uncertainty. These results do not establish physical-camera robustness or production readiness.

