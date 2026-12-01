# Notebook 05 - Measured results and scope

Author: Alphabot42 (Natacha). Experiment 14b.

## Evidence source

These results are taken from the executed notebook supplied by Natacha. All 26 code cells have execution counts and no recorded error output. Preparation preserved the source code and recorded outputs; it did not rerun training or certify an isolated full replay. `evidence/notebook_provenance.json` binds the source and publication copies by SHA-256.

The full source mapping contains 1,005,738 URL/image records. The test table contains 121,488 retained records: 75,365 assigned malicious and 46,123 assigned benign. Folder assignments supply labels; maliciousness is not independently verified here.

## Finalists on the same test cohort

| Candidate | Calibration operating point | Recall | Observed URL FPR | True positives | False positives |
|---|---|---:|---:|---:|---:|
| Normalized character LR | 1% URL target | 88.71% | 1.10% | 66,856 | 507 |
| Normalized character LR | 5% URL target | 96.64% | 4.70% | 72,836 | 2,167 |
| Normalized character LR | 2% domain-average target | 90.16% | 1.32% | 67,947 | 610 |
| Adapted ResNet18, seed 42 | 1% URL target | 45.22% | 0.93% | 34,081 | 429 |
| Adapted ResNet18, seed 42 | 5% URL target | 64.90% | 5.05% | 48,909 | 2,327 |
| Adapted ResNet18, seed 42 | 2% domain-average target | 53.00% | 1.76% | 39,942 | 813 |

A domain-average calibration target is not the same quantity as a URL-level test FPR. Calibration targets and measured test rates must also remain distinct. All comparisons use the same test membership, but observed FPRs are not exactly equal.

## Fixed-model uncertainty at the 5% calibration target

| Candidate | Recall 95% interval | URL FPR 95% interval |
|---|---:|---:|
| Normalized character LR | 96.27-96.97% | 4.10-5.43% |
| Adapted ResNet18 | 64.05-65.81% | 4.42-5.72% |

Intervals use 2,000 connected-group bootstrap draws with fitted model and threshold fixed. They do not measure variation from new fits, recalibration, model selection or alternative partitions. The displayed average precision is 0.994884 for normalized LR and 0.934240 for ResNet; ROC AUC is 0.991920 and 0.882736 respectively.

## Attack and transformation evidence

The complete saved attack results were verified from the received laboratory archive and aggregated, rather than inferred from the notebook's first displayed rows.

### Normalization-covered representation search

On 200 eligible sources for normalized character LR, the bounded search found zero text evasions and zero valid stored-QR evasions, with at most 200 score queries/source. The tested hostname-case and unreserved-path families are covered by explicit normalization. This is not arbitrary URL robustness.

### ResNet pixel PGD

Among 200 examined sources, 7 failed the resized baseline payload check and 77 were already missed by the model. The conditional eligible cohort is therefore 116 sources.

| Normalized-pixel epsilon | Valid stored evasions | Eligible sources | Conditional rate | Original payload preserved |
|---|---:|---:|---:|---:|
| 0.025 | 53 | 116 | 45.69% | 116/116 |
| 0.05 | 114 | 116 | 98.28% | 116/116 |
| 0.10 | 116 | 116 | 100% | 116/116 |
| 0.20 | 116 | 116 | 100% | 116/116 |

The attack used 40 steps and 3 restarts. Stored-file budget, score and exact decoded payload checks determine validity. These rates are not percentages of the complete test dataset. No visual imperceptibility or physical-camera transfer is established.

The transformation records use 200 sources per model and condition. Blur sigma 1.0 preserves the original payload in 192/200 cases; the other recorded conditions preserve it in 200/200. Decoding preservation and classifier detection are distinct measures.

## Boundaries

- BERT was disabled in the recorded execution. Its optional source code is not an evaluated result.
- Complete previous-study exposure membership was not required. Domain grouping within this study does not establish independence from the earlier dataset.
- The source dataset differs from the earlier V1 study. Directly comparing their percentages does not isolate a model improvement.
- No physical-camera or deployment performance is established.
- `evidence/*_display.csv` contains rounded rendered tables. Full-precision thresholds belong to the actual model export, not these CSVs.
