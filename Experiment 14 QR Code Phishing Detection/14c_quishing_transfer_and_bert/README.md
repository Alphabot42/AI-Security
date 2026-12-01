<p align="center">
  ⭐ <b>If you find this work useful, consider starring the repository!</b>
</p>

# Experiment 14c - Frozen V1 transfer and BERT on CIC-Trap4Phish

**Author: Alphabot42 - Natacha**  
AI Security Research Series

This study extends the CIC-Trap4Phish investigation with complete prior-study exposure membership, frozen-model transfer, a separate V1-model refit and BERT-Tiny. URL and image candidates share one retained cohort, fitting budget and partition membership. Representation searches and pixel attacks are evaluated under explicit stored-QR and payload constraints.

This directory contains **notebook 06**, including its final Security Takeaways. It follows the original study in `14a_quishing_detection_attacks_and_defenses/` and notebook 05 in `14b_quishing_cic_trap4phish/`. All stages belong to Experiment 14.

## Read and use

- [Executed notebook 06](06_quishing_cic_trap4phish_v1_transfer_bert.ipynb)
- [Reproduction from raw data](docs/REPRODUCIBILITY.md)
- [Results, denominators and limitations](docs/RESULTS.md)
- [Original English security takeaways](docs/SECURITY_TAKEAWAYS_EN.md) and [French explanation](docs/SECURITY_TAKEAWAYS_FR.md)
- [Five frozen inference exports](models/README.md)
- [Data and method attribution](docs/ATTRIBUTION.md)
- [Artifact verification receipt](evidence/artifact_verification.json)

## Recorded comparison

The supplied notebook completed **31/31 code cells without recorded error outputs**. Its test contains **114,305 records**: 71,686 assigned malicious and 42,619 assigned benign. At thresholds calibrated for a 5% URL false-positive target:

| Newly fitted finalist/reference | Recall | Observed URL false-positive rate |
|---|---:|---:|
| BERT-Tiny, seed 42 | **97.99%** | 5.60% |
| V1 R2 model refitted on the new fitting cohort | 97.62% | 5.53% |
| Normalized character logistic regression | 96.83% | 5.02% |
| Adapted ResNet18, seed 242 | 66.95% | 5.27% |

BERT has the highest observed recall, but only a modest gain over the R2 refit and a slightly higher false-positive rate. These are not exactly matched test operating points, and no paired significance test establishes decisive superiority.

The **unchanged original V1 model**, at its original threshold, has **85.28% recall and 32.89% false positives** on the same test. It is a fixed-threshold transfer evaluation, not an equal-FPR comparison with the newly calibrated candidates.

![Recorded comparison of notebook 06 finalists](evidence/final_comparison.png)

## Security findings

- Pixel PGD with epsilon 0.05 evades the image finalist on **116/123 eligible QR images (94.31%)**, retaining the original decoded payload after storage. The denominator excludes 6 resized-baseline payload failures and 71 initial misses among 200 examined selection sources.
- No evasion was found in the bounded hostname-case/unreserved-path searches on 200 eligible sources per URL finalist. These families are explicitly covered by normalization; the result does not establish arbitrary URL robustness.
- Domain-based exclusion uses all **9,785 V1 exposure IDs**. The provenance distinguishes **7,828 public reference-hash rows** from the additional QR-only recovery of historical ID 5837, giving 7,829 available hash checks. Not every inventory string has an independent public reference hash.
- V1 image/pixel overlap remains unknown. Its absence is never represented as a verified zero.

## From scratch and optional reuse

Download the QR archives from the [official CIC-Trap4Phish page](https://www.unb.ca/cic/datasets/trap4phish2025.html), place them under `data/CIC-Trap4Phish/raw/` and run the notebook from this directory. The supplied V1 exposure inventory under `data/quishing_v1/` is source membership data used to avoid prior exposure; it is not a cached CIC image audit.

On a first run, missing CIC extraction, image audit, fitting and evaluation stages are computed. No personal image audit is required. Later runs may reuse only compatible, hash-verified completed stages. The original frozen V1 model and base pretrained weights are pinned inputs, not newly trained models being presented as reproduced.

The recorded run optionally reused the matching notebook 05 audit and preserved its partitions. A new standalone run without those artifacts creates its own grouped partitions and skips historical-model scoring. Its numerical results need not equal this shared-split run. See [reproduction details](docs/REPRODUCIBILITY.md).

## Included models and evidence

The complete original export is included at [models/quishing_transfer_bert/](models/quishing_transfer_bert/): BERT weights and tokenizer, ResNet checkpoint, normalized LR, separate R2 refit and the unchanged original V1 package. Exact thresholds and model hashes are preserved.

The five exports passed separate-process loading and local inference on CPU during preparation. The BERT PyTorch checkpoint and Safetensors export have identical learned tensors. The original V1 support files match the pinned published source hashes. These are loading/integrity checks, not a new full-test or training replay.

[Original aggregate evidence and compressed memberships](evidence/run/), source-marker provenance, the V1 inventory and the verification receipt accompany the executed notebook. Only the received subset of the full laboratory ledger was reverified; omitted million-image audit files, nonselected checkpoints and individual test-prediction files are explicitly listed in the receipt. Public attack-detail tables omit raw payload columns while retaining IDs, scores, budgets and outcomes.

## Interpretation

This is an **exploratory continuation**: notebook 05 test results were already inspected before 06 was proposed. Preserving or regrouping known data does not create blind independent confirmation. Fixed-model bootstrap intervals do not include fitting, selection or alternative-partition uncertainty.

Labels remain dataset folder assignments rather than independent real-world maliciousness verification. Digital transformations and resized-input PGD do not establish camera robustness, arbitrary URL robustness or production readiness. No model fitting or threshold recalibration was performed while preparing this publication directory.
