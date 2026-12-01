# Source inputs

## CIC QR archives

Download `QR_All_benign.zip` and `QR_All_Malicious.zip` from https://www.unb.ca/cic/datasets/trap4phish2025.html and place them in `CIC-Trap4Phish/raw/` relative to this directory. The notebook extracts to `CIC-Trap4Phish/extracted/`. Raw archives and extracted source images are excluded from this review.

## Complete V1 exposure membership

`quishing_v1/complete_payload_inventory.csv` and its `.provenance.json` are included at the default path used by notebook 06. They contain 9,785 historical IDs with payloads, labels and hashes. The inventory is membership input for exclusions, not a cached CIC image audit. It includes historical phishing strings; the notebook processes them offline and does not navigate to them.

The recorded inventory hash is `e170a3f98e6c8d76a0008c0f15f50ec06d47b1a303ffec03a31256074bc1e3ea`. Its IDs/labels match the pinned original split membership. Public reference coverage and original-source recovery are distinguished in the accompanying provenance and in `docs/REPRODUCIBILITY.md`.

See `docs/ATTRIBUTION.md` for the original V1 dataset authors, source and CC BY 4.0 attribution. Rebuilding the inventory from the original V1 QR source is documented in the reproduction guide.
