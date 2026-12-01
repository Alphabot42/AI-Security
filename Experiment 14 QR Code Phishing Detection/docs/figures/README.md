# Experiment 14 overview figures

These SVGs are the source images for the experiment-root README. Text, shapes, bars and error bars remain editable vector elements.

| File | Purpose | Evidence |
|---|---|---|
| `research_journey.svg` | Explain the three studies and their relationships | Published 14a, 14b and 14c READMEs |
| `14c_detection_comparison_v3.svg` | Compare five models on the same recorded test | [Final-test CSV](../../14c_quishing_transfer_and_bert/evidence/run/final_test_results.csv) |
| `14c_payload_preserving_pgd.svg` | Show valid conditional PGD evasions and payload checks | [Pixel-attack aggregates](../../14c_quishing_transfer_and_bert/evidence/run/pixel_attack_summary.csv) |

## Regenerate

With Node.js installed, run:

```bash
node docs/figures/build_figures.mjs
```

Run from the Experiment 14 directory, or pass the absolute script path from another working directory. Only Node built-in modules are used. The script reads the published aggregate CSVs, checks cohort counts and attack denominators, and writes these three SVGs. It does not execute models, retrain or recalibrate.

The detection figure selects `URL_5pct` for newly fitted candidates and `V1_exact_exported` for the unchanged V1 model. Recall uses a 0-100% axis; FPR uses a 0-40% axis. Thin lines below each bar show 95% confidence intervals and use the source `recall_low/high` and `fpr_low/high` fields: fixed-model group-bootstrap 95% intervals. The original model's threshold policy is labeled separately.

The PGD figure uses 123 eligible selection sources. Six resized-baseline payload failures and 71 initial misses are excluded from 200 examined sources. Rates are conditional on this eligibility; they are not full-dataset or camera-attack success estimates.

The original 14a journey graphic is linked from its existing location and has not been modified. [Source provenance](overview_sources.json) pins the numerical inputs used for this overview.
