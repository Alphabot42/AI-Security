# Reproduce notebook 06

Author: Alphabot42 (Natacha). Experiment 14c.

## Working directory and source inputs

Open and run `06_quishing_cic_trap4phish_v1_transfer_bert.ipynb` from `14c_quishing_transfer_and_bert/`. Its `PROJECT_ROOT` is the kernel's current directory. Obtain `QR_All_benign.zip` and `QR_All_Malicious.zip` from the [official CIC-Trap4Phish page](https://www.unb.ca/cic/datasets/trap4phish2025.html) and place them in `data/CIC-Trap4Phish/raw/`.

The first run extracts images, matches documented CSV paths, audits all source QR files, builds groups, excludes prior exposure, freezes partitions, fits candidates, selects/calibrates finalists, runs attacks and evaluates the final test. Use **Restart Kernel and Run All**. An absent CIC image audit is computed; another researcher's personal audit is not required.

The source archives and dependencies/pretrained base assets require initial access to their official sources. Dataset URLs are treated as offline strings and are never visited.

## V1 exposure inventory: an input, not a CIC audit

The complete 9,785-ID inventory and its recorded provenance are supplied at:

- `data/quishing_v1/complete_payload_inventory.csv`
- `data/quishing_v1/complete_payload_inventory.provenance.json`

The notebook's default `V1_MEMBERSHIP_CSV` points to that CSV. It validates ID coverage, nonempty payloads, labels and available historical reference hashes. Publication verification additionally checked the inventory's IDs and labels against the pinned original split membership, self-consistent payload hashes and its recorded inventory hash.

The provenance records 7,828 public reference-hash rows. The explicitly recorded QR-only recovery for historical ID 5837 adds one available reference check, giving 7,829 validated hashes. Complete ID coverage is not equivalent to independent public-hash validation of every supplied URL.

To reconstruct the inventory from the original V1 QR source instead, provide the original `data/qr_codes_29.pickle` and remove the supplied inventory CSV/provenance from a separate fresh working copy. The notebook matches available historical hashes to raw CIC payloads and decodes unresolved IDs from the original V1 image array. It stops on unresolved/conflicting payloads rather than guessing matches. The QR-only recovery policy avoids accepting a spurious non-QR barcode at ID 5837. Use the original dataset and published ID convention; do not map arrays by a newly sorted image order.

That alternative requires the original V1 dataset, available from its authors as documented in [attribution](ATTRIBUTION.md). It does not rely on the author's CIC audit. Never delete or overwrite a completed lab run to experiment with another inventory route; use a separate working copy.

## Frozen V1 and pretrained assets

The original V1 seed-42 model, exact threshold and feature/decoder modules are pinned to repository commit `46e8b4fa642dd0ffa2331e2325fc5530eb3f697f`. That historical commit retains its original paths even after the current repository moved V1 under 14a. The notebook verifies the recorded SHA-256 values before using these inputs. The separate `v1_R2_refit` is trained on the new fitting data and never overwrites the original V1 model.

BERT-Tiny uses `google/bert_uncased_L-2_H-128_A-2` at revision `30b0a37ccaaa32f332884b96992754e246e48c5f`, with hashed configuration, vocabulary and base Safetensors weights. A new binary classification head is fitted. The fine-tuned exported directory is distinct from the original pretrained base checkpoint.

## Recorded protocol

- 1,005,738 source images audited; 153 records quarantined in the recorded source processing.
- 798,097 retained records: 290,708 assigned benign and 507,389 assigned malicious, after connected-group exclusions.
- Fitting capped at 100,000 records, shared across candidate comparisons; model seeds 42, 142 and 242.
- Declared connected-group partition targets: fitting 60%, selection 15%, calibration 10%, test 15%. Group fractions need not equal exact row fractions.
- BERT: maximum sequence length 256, logical batch 16, learning rate 3e-5, at most 4 epochs, selection-only early stopping.
- Images: full grayscale, nearest-neighbor 69x69 adapter, logical batch 64, at most 20 epochs, selection-only early stopping.
- Up to 200 attack sources/model and 200 representation score queries/source; pixel PGD uses 40 steps and 3 restarts.
- Thresholds calibrated before final test access. Connected-group bootstrap uses 2,000 draws at fixed model and threshold.

## Optional notebook 05 reuse and historical comparison

The recorded run `06_01_516e05852bc713c7` reused a matching complete 05 source audit and preserved 05 partition membership on the reduced cohort. All retained sample-to-partition assignments were checked against the received original 05 split file during publication verification.

The source notebook discovers prior 05 results under its own `PROJECT_ROOT/outputs/v2_cic_trap4phish/reproducible/`. In the separated repository layout, a sibling 14b result folder is not automatically inside that root. To request its reuse, explicitly set `SAVED_AUDIT_DIR` in configuration to the completed sibling 14b run directory, keeping `PRESERVE_05_SPLITS = True`. The notebook then verifies compatibility; failed checks must not be bypassed.

Without a compatible prior audit, 06 computes its own. Without prior 05 memberships/models, it creates grouped partitions and skips historical-model scoring. This standalone route is supported, but need not reproduce the recorded shared-split memberships or metrics. The frozen membership files published under `evidence/run/` document this particular run; their presence there does not silently inject a precomputed audit into Run All.

## Environment and memory behavior

The original lab used Python 3.11.15, PyTorch 2.5.1+cu121, torchvision 0.20.1+cu121, Transformers 5.15.0 and an RTX 2070 8 GB. See `evidence/run/environment.json` for recorded versions and `models/quishing_transfer_bert/requirements.txt` for export inference pins. `requirements-research.in` adds research tools but is not a complete archived environment lock. Cell 001 installs missing dependencies and enforces the V1-compatible scikit-learn version; preinstalled packages can differ from its fallback defaults.

Completed neural models stay on CPU, with one active model on CUDA. Weighted microbatch accumulation preserves one optimizer update per original logical batch. Initial physical batches are 16 images and 4 BERT examples; scoring starts at 8. CUDA failure can restart an unfinished operation with a smaller physical batch and eventually on CPU. Device diagnostics are nonfatal. The execution policy is recorded separately from scientific cache identity.

Floating-point accumulation, device changes and BERT dropout RNG ordering can affect numerical results; bitwise equivalence is not claimed. A failed unfinished fit restarts from its declared seed with a fresh optimizer; no failed minibatch is silently skipped. Full runs take hours and CPU recovery can be substantially slower.

## What was verified for this directory

Archive/source-ledger and received marker bindings, checkpoint/BERT hashes, exact thresholds, split/protocol/test-opening hashes, fitting membership, original 05 partition preservation and inventory IDs/labels were checked. Five exported models passed separate-process local CPU inference in Python 3.12. BERT's `.pt` and Safetensors learned states match exactly, and the original V1 files match pinned source hashes.

The selected archive omits the full audited source manifest, million-image audit and individual test-prediction CSVs. Their absence is inventoried in `evidence/artifact_verification.json`; raw-domain exclusion and test performance were not independently recomputed from all raw inputs here. The original completion markers/ledger describe the larger lab run, while `SHA256SUMS.json` describes this review directory.
