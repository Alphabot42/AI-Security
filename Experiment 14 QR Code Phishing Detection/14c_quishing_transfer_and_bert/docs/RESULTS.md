# Notebook 06 - Results, denominators and scope

Author: Alphabot42 (Natacha). Experiment 14c.

## Evidence and retained population

The latest supplied notebook contains 31 executed code cells and no recorded error outputs. Its code and Security Takeaways are preserved. The received lab archive supplies the actual exports, original aggregate CSVs, full partition/fitting membership, V1 inventory and completion-marker provenance. Preparation did not fit models or replay the complete test evaluation.

The recorded audit covers 1,005,738 source images. Source processing quarantined 153 records. After connected-group exclusions, the retained cohort has 798,097 records: 290,708 assigned benign and 507,389 assigned malicious. Its final test has 114,305 records, including 71,686 assigned malicious and 42,619 assigned benign.

The V1 inventory has 9,785 exposed IDs. Its provenance separates 7,828 public reference-hash rows from one additional QR-only reference recovery, for 7,829 available hash checks. All IDs and labels match the pinned original membership; that does not independently validate every inventory string against a public reference.

## Newly fitted candidates on the common test

At thresholds calibrated for a 5% URL false-positive target:

| Candidate | TP | FN | FP | TN | Recall | Observed URL FPR |
|---|---:|---:|---:|---:|---:|---:|
| BERT-Tiny, seed 42 | 70,246 | 1,440 | 2,386 | 40,233 | 97.9912% | 5.5984% |
| V1 R2 refit | 69,981 | 1,705 | 2,357 | 40,262 | 97.6216% | 5.5304% |
| Normalized character LR | 69,417 | 2,269 | 2,138 | 40,481 | 96.8348% | 5.0165% |
| Adapted ResNet18, seed 242 | 47,993 | 23,693 | 2,246 | 40,373 | 66.9489% | 5.2700% |

BERT's recall gain over the R2 refit is about 0.37 percentage points. Its observed FPR is also slightly higher. The comparison does not fix exactly equal test FPRs or establish statistical superiority. Selection chose the finalists; calibration chose thresholds; no threshold is selected from these test labels.

| Candidate | Recall 95% interval | URL FPR 95% interval |
|---|---:|---:|
| BERT-Tiny | 97.7792-98.1897% | 4.8160-6.5704% |
| V1 R2 refit | 97.3597-97.8585% | 4.6944-6.5420% |
| Normalized LR | 96.5353-97.1094% | 4.2882-5.8661% |
| ResNet18 | 66.0358-67.8499% | 4.6101-6.0688% |

The 2,000-draw bootstrap resamples connected groups at fixed model and threshold. It does not include uncertainty from fitting, model selection or alternative partitioning. Exact operating points, including 1% URL and 2% domain-average calibration targets, are retained in the original CSV and export JSON. Domain-average and URL-level FPR are different quantities.

## Unchanged V1 transfer

The original seed-42 V1 model retains threshold **0.533642223647152**. It detects 61,132 malicious records, misses 10,554, flags 14,018 benign records and leaves 28,601 benign records unflagged. This gives **85.2775% recall and 32.8914% FPR**.

This is a fixed-model, fixed-threshold transfer observation. Its operating point differs from the newly calibrated candidates. The original model is not silently refitted or recalibrated; `v1_R2_refit` is a different learned model with its own checkpoint and thresholds.

## Historical 05 models on exactly the 06 test subset

| Frozen historical model | Recall | Observed URL FPR |
|---|---:|---:|
| 05 normalized character LR | 96.8529% | 4.5449% |
| 05 adapted ResNet18, seed 42 | 66.3672% | 4.9368% |

These rows use the preserved 05 thresholds calibrated for a 5% target, evaluated on exactly the reduced 114,305-record 06 test. They must not be confused with the original 121,488-record full 05 test. Preserved historical partitions permit a same-record comparison; they do not make this extension blind independent confirmation.

## Representation search

Each of BERT-Tiny, normalized LR and the R2 refit is evaluated on 200 eligible malicious selection sources, with at most 200 score queries/source. The complete result files record zero text evasions and zero valid stored-QR evasions for these bounded hostname-case/unreserved-path searches. Shared normalization explicitly covers those equivalence classes. Other URL changes, parser behavior and live destinations are outside the demonstrated result.

## Payload-preserving stored-image PGD

The 200 examined selection sources include 6 resized-baseline payload failures and 71 examples already missed by the image model. Therefore **123 initially detected, decodable sources** are eligible.

| Normalized-pixel L-infinity epsilon | Valid stored evasions | Eligible sources | Conditional rate | Original payload preserved |
|---:|---:|---:|---:|---:|
| 0.025 | 58 | 123 | 47.15% | 123/123 |
| 0.05 | 116 | 123 | 94.31% | 123/123 |
| 0.10 | 123 | 123 | 100% | 123/123 |
| 0.20 | 123 | 123 | 100% | 123/123 |

The attack uses 40 steps and 3 restarts after the declared 69x69 adapter. The stored PNG must respect the budget, decode to the required original payload and fall below the frozen threshold. These rates are conditional, not percentages of the complete dataset. Payload preservation does not prove visual imperceptibility or physical-camera transfer.

Transformation records cover 200 sources per model and condition. Blur sigma 1.0 preserves the original payload in 190/200 cases; the other recorded conditions preserve it in 200/200. Decoding preservation and classifier detection are separate measures.

## Interpretation limits

- The extension was designed after inspecting 05 test results. New notebook/run names do not create an untouched confirmation set.
- V1 URL/domain recurrences are excluded by the recorded pipeline, but V1 pixel/file overlap remains unknown.
- Publication verification checked supplied memberships and provenance; it did not recompute the full raw-source audit or domain exclusion from the absent full audited manifest.
- Folder labels are provisional. This is not independent maliciousness validation, physical-camera evaluation or production-readiness evidence.
- The full original ledger and completion markers describe a larger run than the received subset. Absent artifacts are explicitly inventoried rather than reported as reverified.
