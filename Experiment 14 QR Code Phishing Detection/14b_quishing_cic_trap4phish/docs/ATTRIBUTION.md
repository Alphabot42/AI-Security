# Data, methods and assistance

**Author: Alphabot42 - Natacha**

## Dataset

CIC-Trap4Phish is provided by the Canadian Institute for Cybersecurity at the University of New Brunswick.

Reference: F. Nejati, M. Rabbani, M. Eskandarian, M. Mirani, G. Piya, I. Opushnyev, A. A. Ghorbani and S. Dadkhah, *CIC-Trap4Phish: A Unified Multi-Format Dataset for Phishing and Quishing Attachment Detection*, 2026.

- [Official dataset and download information](https://www.unb.ca/cic/datasets/trap4phish2025.html)
- [Research paper](https://arxiv.org/abs/2602.09015)

Obtain raw archives from the dataset authors and follow their terms. This preparation does not redistribute the million source QR images or assign a new dataset license. The separate URL-only table is not assumed to be paired with QR images by row order.

## Established methods

The study uses established character TF-IDF/logistic regression, lexical XGBoost, CNN/ResNet models, group-based data separation, threshold calibration, bootstrap intervals and projected-gradient attacks. ResNet18 pretrained weights come from torchvision. OpenCV and ZXing provide decoding. These architectures and methods are not novel contributions claimed by this experiment.

The contribution is the documented source pairing and audit, recurrence grouping, common-cohort comparison, payload-aware stored-file attack checks, calibration assessment and export of measured research artifacts. The initial wider quishing lab was inspired by Hamza Kondah.

## Assistance and execution

Code and explanations were developed with substantial ChatGPT assistance. Natacha executed the experiments in the lab environment and supplied the executed notebook for review. Publication preparation adds documentation and display-derived evidence without changing the recorded code or fitting models again.

Pretrained weights, dependencies, datasets and existing repository material retain their respective attribution and terms. No new license is introduced by this review folder.
