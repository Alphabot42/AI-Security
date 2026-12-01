# Data, model sources and assistance

**Author: Alphabot42 - Natacha**  
AI Security Research Series, Experiment 14c

## CIC-Trap4Phish

F. Nejati, M. Rabbani, M. Eskandarian, M. Mirani, G. Piya, I. Opushnyev, A. A. Ghorbani and S. Dadkhah, *CIC-Trap4Phish: A Unified Multi-Format Dataset for Phishing and Quishing Attachment Detection*, 2026.

- [Official Canadian Institute for Cybersecurity dataset page](https://www.unb.ca/cic/datasets/trap4phish2025.html)
- [Research paper](https://arxiv.org/abs/2602.09015)

Obtain raw QR archives from the dataset authors and follow their terms. This review directory does not redistribute the million raw CIC images or assign a new dataset license. The separate URL-only table is not assumed to be paired with the QR-image CSVs by row position.

## Original V1 dataset and exposure inventory

The earlier QR dataset is by **Fouad Trad and Ali Chehab**, *Detecting Quishing Attacks with Machine Learning Techniques Through QR Code Analysis* (2025).

- [Paper](https://arxiv.org/abs/2505.03451)
- [Authors' dataset repository](https://github.com/fouadtrad/Detecting-Quishing-Attacks-with-Machine-Learning-Techniques-Through-QR-Code-Analysis)
- [Upstream CC BY 4.0 license](https://creativecommons.org/licenses/by/4.0/)

The included V1 exposure inventory is a derived CSV of historical IDs, payload strings, labels and hashes, reconstructed/validated as documented in its provenance. It is not a new source dataset or an original CIC image audit. Retain the original authors' attribution and license for this derived inventory. The original source pickle/images remain obtainable from their authors.

Historical ID 5837 received explicit QR-only recovery because an unrestricted barcode read also returned a non-QR DataBar candidate. The added recovery/reference check is distinct from the 7,828 public reference-hash rows. Complete ID coverage must not be described as independent public-hash verification of all 9,785 URLs.

## Model and implementation sources

- Original frozen V1 R2 model and support files: the author's published seed-42 package at `Alphabot42/AI-Security` commit `46e8b4fa642dd0ffa2331e2325fc5530eb3f697f`. The unchanged model is evaluated at its original threshold. The separately fitted `v1_R2_refit` is not that original model.
- BERT-Tiny: `google/bert_uncased_L-2_H-128_A-2`, pinned Hugging Face revision `30b0a37ccaaa32f332884b96992754e246e48c5f`, with hashed base assets and a newly fitted binary classification head. The provided fine-tuned model retains its base-model attribution and applicable upstream terms.
- ResNet18: torchvision public pretrained weights, with the notebook's declared grayscale/small-stem adapter.
- PyTorch, torchvision, Hugging Face Transformers, scikit-learn, XGBoost, OpenCV, ZXing and tldextract provide established implementations. Architectures, projected-gradient attacks and bootstrap/calibration methods are not novel inventions claimed by this experiment.

## Contribution and assistance

This study documents prior-exposure inventory control, recurrence-group exclusions, fixed-model transfer, a separate pipeline refit, common-cohort BERT/URL/image comparisons, limited representation searches, payload-preserving digital PGD, calibration transfer and traceable exports. It remains exploratory and does not establish a new attack, a new model architecture or production readiness.

The wider quishing lab was inspired by Hamza Kondah. Code and explanations were developed with substantial ChatGPT assistance; candidate ideas were also discussed with Claude and Kimi in the broader research history. Natacha executed the experiments and supplied the executed notebook and laboratory artifacts. Publication preparation preserves the executable code and records integrity/loading checks without retraining or recalibration.

No new license is introduced for the existing repository, pretrained assets or dependencies by this review folder. Their respective attribution and terms remain applicable.
