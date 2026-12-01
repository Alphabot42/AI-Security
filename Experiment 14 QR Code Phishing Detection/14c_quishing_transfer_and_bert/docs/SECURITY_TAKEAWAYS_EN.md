## Security Takeaways

- **Strong detection does not establish robustness.** ResNet detected 66.95% of malicious test records at an observed 5.27% false-positive rate. Under pixel PGD with epsilon = 0.05, 116 of 123 eligible QR images evaded detection while retaining their original decoded payload.

- **QR appearance alone is insufficient in this experiment.** URL-based classifiers substantially outperformed the image finalist. These results support decoding the QR and examining its payload rather than relying solely on its visual appearance.

- **BERT adds a modest measured gain.** BERT-Tiny reached 97.99% recall with 5.60% false positives, compared with 97.62% recall and 5.53% false positives for the refitted V1 model. This does not establish a decisive advantage over the simpler alternatives.

- **Calibration targets do not guarantee deployment rates.** Thresholds calibrated to target 5% false positives produced different rates on held-out data. Operational thresholds require validation on representative traffic.

- **A frozen model may transfer poorly.** The original V1 model produced 32.89% false positives on the new test cohort at its unchanged exported threshold. Reusing a model requires checking both detection and false positives under the new data distribution.

- **Zero observed evasions has a limited scope.** The URL representation search found no evasions within the tested hostname-case and unreserved-path variants. Other payload transformations and attack strategies remain untested.

- **These findings remain exploratory.** V1 URL and domain recurrences were excluded, but V1 image overlap remains unknown. Dataset folder labels do not independently establish maliciousness, and digital-image results do not establish physical-camera or production performance.