# Published evidence

- `notebook_provenance.json`: source/publication notebook hashes; code and recorded execution preservation.
- `final_test_display.csv`, `final_comparison_display.csv`, `display_provenance.json`: rounded notebook-rendered tables with extraction provenance.
- `final_comparison.png`: original embedded comparison figure.
- `artifact_verification.json`: received-archive hash, matched source-ledger files, checkpoint identities, exact-threshold equality, membership checks and separate-process inference loading checks.
- `run/`: original final-test/calibration CSVs, protocol, frozen finalist record, environment, measured costs and test-opening record; compressed full partition/fitting memberships; payload-redacted attack details and full aggregates.

The original source ledger refers to the full lab run and includes files absent from this selected publication. The verification receipt explicitly limits its ledger coverage to the files received. `SHA256SUMS.json` at the study root describes the actual publication tree.

Raw payload columns are removed from public attack-detail CSVs; provenance binds source and derived hashes. Decompressed membership CSVs recover the original bytes. Exact thresholds come from `models/quishing_cic/finalists.json`, never rounded displays. No training or full performance replay was performed for publication verification.
