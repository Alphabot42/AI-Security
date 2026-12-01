# Evidence and verification

- `notebook_provenance.json`: source/publication notebook hashes; preservation of all 31 code cells, recorded execution and original Security Takeaways.
- `artifact_verification.json`: received-archive hash, matched original ledger files and received completion-marker bindings, checkpoint/BERT identities, exact thresholds, membership checks and five CPU loading checks.
- `final_comparison.png`: figure extracted directly from the latest executed notebook.
- `run/`: original final-test/calibration CSVs, environment, measured costs, protocol, frozen finalist record, test-opening marker, V1 overlap/provenance, historical same-cohort comparison and execution policy.
- `run/completion_markers/`: received original stage markers, retained as provenance for the larger original lab run.
- `run/frozen_splits.csv.gz` and `run/budgeted_fitting_membership.csv.gz`: compressed full memberships; decompression recovers the original bytes.
- `run/*attack*`: complete payload-redacted attack details, derived full aggregates and explicit exclusions.

The full source ledger and markers mention files not received in this selected archive, including the million-image audit, full audited source manifest, nonselected checkpoints and individual test-prediction files. Their names are inventoried in the receipt. They are not represented as independently reverified. The original source ledger is not a ledger for this reduced review directory.

Raw payload columns are omitted from public attack-detail CSVs. Source and derived hashes document this transformation. The V1 exposure inventory is separately retained as required input membership data under `data/quishing_v1/`, with its original provenance and attribution.

`SHA256SUMS.json` at the study root describes the actual delivered files. Run `python scripts/verify_publication.py` to check file hashes and decompressed membership hashes without deserializing a model. No full-training, raw-image audit or test-performance replay was performed while preparing this directory.
