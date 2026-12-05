
# AI Security Research Projects
### Adversarial Machine Learning | LLM Security | AI for Cybersecurity

This repository contains a collection of practical AI security research projects exploring adversarial machine learning, large language model security, and the application of AI techniques to cybersecurity domains such as cyber threat intelligence, malware analysis, and digital forensics.

The objective of these experiments is to understand how machine learning systems can be attacked, manipulated, and defended in real-world scenarios. The research roadmap maps experiments to relevant OWASP machine learning and LLM risks, MITRE ATLAS techniques, and AI risk governance references.

This repository is structured as a progressive research roadmap, starting from adversarial ML fundamentals and advancing toward applied AI security use cases.

---

<p align="center">
  ⭐ If you find this work useful, consider starring the repository!
</p>

---

# Research Phases

The projects are organized into five progressive research phases and a final capstone:

1. Adversarial ML Foundations
2. Modern Models & Reinforcement Learning — LLM Security, Red/Blue Teaming and Autonomous Cyber Defense
3. Training Pipeline Attacks
4. Defense Systems, SecMLOps and Real-World Use Cases
5. Applied AI for Cybersecurity — Malware, CTI and Digital Forensics
6. Capstone — AI-Powered Malware Detection

---

## Research Roadmap

| Phase                          | Experiment                                                                                                       | Notebook / Material                                                                                                    | OWASP ML Security Top 10                                                                                                                                                                    | OWASP LLM Top 10 (2026)                                                                                                                                               | MITRE ATLAS                                                                                     | AI Risk Governance                                              | Skills                                                          | Progress                                                                         |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Phase 1 – Adversarial ML       | Practical Adversarial Attacks on Vision Models                                                                   | adversarial_samples_cifar10_demo                                                                                       | `ML01` Input Manipulation Attack                                                                                                                                                            | N/A                                                                                                                                                                   | `AML.T0015` Evade AI Model                                                                      | —                                                               | Offensive AI Security                                           | ██████████ 100%                                                                  |
| Phase 1 – Adversarial ML       | Detecting and Defending Against Adversarial Attacks                                                              | 02 LLM security series                                                                                                 | `ML01` Input Manipulation Attack                                                                                                                                                            | N/A                                                                                                                                                                   | `AML.T0015` Evade AI Model                                                                      | —                                                               | Offensive / Defensive AI Security                               | ██████████ 100%                                                                  |
| Phase 1 – Adversarial ML       | Detecting and Defending Against Adversarial Attacks                                                              | 02b pretrained variant                                                                                                 | `ML01` Input Manipulation Attack                                                                                                                                                            | N/A                                                                                                                                                                   | `AML.T0015` Evade AI Model                                                                      | —                                                               | Offensive / Defensive AI Security                               | ██████████ 100%                                                                  |
| Phase 1 – Adversarial ML       | Detecting and Defending Against Adversarial Attacks                                                              | 02c HF optimized                                                                                                       | `ML01` Input Manipulation Attack                                                                                                                                                            | N/A                                                                                                                                                                   | `AML.T0015` Evade AI Model                                                                      | —                                                               | Offensive / Defensive AI Security                               | ██████████ 100%                                                                  |
| Phase 1 – Adversarial ML       | Detecting and Defending Against Adversarial Attacks                                                              | 02d HF detector 16 threads                                                                                             | `ML01` Input Manipulation Attack                                                                                                                                                            | N/A                                                                                                                                                                   | `AML.T0015` Evade AI Model                                                                      | —                                                               | Offensive / Defensive AI Security                               | ██████████ 100%                                                                  |
| Phase 1 – Adversarial ML       | Detecting and Defending Against Adversarial Attacks                                                              | 02e train detector MNIST                                                                                               | `ML01` Input Manipulation Attack                                                                                                                                                            | N/A                                                                                                                                                                   | `AML.T0015` Evade AI Model                                                                      | —                                                               | Offensive / Defensive AI Security                               | ██████████ 100%                                                                  |
| Phase 1 – Adversarial ML       | Detecting and Defending Against Adversarial Attacks                                                              | 02f input transform defense                                                                                            | `ML01` Input Manipulation Attack                                                                                                                                                            | N/A                                                                                                                                                                   | `AML.T0015` Evade AI Model                                                                      | —                                                               | Offensive / Defensive AI Security                               | ██████████ 100%                                                                  |
| Phase 2 – Modern Models (LLM)  | Evasion Attack on Sentiment Analysis                                                                             | 03a HFexplore evasion attack                                                                                           | `ML01` Input Manipulation Attack                                                                                                                                                            | N/A                                                                                                                                                                   | `AML.T0015` Evade AI Model                                                                      | —                                                               | Offensive / Defensive AI Security                               | ██████████ 100%                                                                  |
| Phase 2 – Modern Models (LLM)  | Evasion Attack on Sentiment Analysis                                                                             | 03b Llama evasion attack                                                                                               | `ML01` Input Manipulation Attack (semantic evasion of a classification task)                                                                                                                | —                                                                                                                                                                     | `AML.T0015` Evade AI Model (classification scenario)                                            | —                                                               | Offensive / Defensive AI Security                               | ██████████ 100%                                                                  |
| Phase 2 – Modern Models (LLM)  | Securing LLMs Against Prompt Injection                                                                           | 04a Attack_Defense_RAG_Hijacking                                                                                       | N/A                                                                                                                                                                                         | `LLM01` Prompt Injection, `LLM02` Sensitive Information Disclosure (impact scenario)                                                                                  | `AML.T0051` LLM Prompt Injection                                                                | —                                                               | Defensive AI Security                                           | ██████████ 100%                                                                  |
| Phase 2 – Modern Models (LLM)  | Securing LLMs Against Prompt Injection                                                                           | 04b Mistral prompt injection defenses                                                                                  | N/A                                                                                                                                                                                         | `LLM01` Prompt Injection, `LLM02` Sensitive Information Disclosure                                                                                                    | `AML.T0051` LLM Prompt Injection                                                                | —                                                               | Defensive AI Security                                           | ██████████ 100%                                                                  |
| Phase 2 – Modern Models (LLM)  | Securing LLMs Against Prompt Injection                                                                           | 04c Prompt Injection Detection Engine                                                                                  | —                                                                                                                                                                                           | `LLM01` Prompt Injection (detection)                                                                                                                                  | `AML.T0051` LLM Prompt Injection (detection)                                                    | —                                                               | Detection Engineering                                           | ██████████ 100%                                                                  |
| Phase 2 – Modern Models (LLM)  | Securing LLMs Against Prompt Injection                                                                           | 04d SOC/IR Prompt Injection Response System                                                                            | N/A                                                                                                                                                                                         | `LLM01` Prompt Injection (response simulation), `LLM02` Sensitive Information Disclosure (impact triage)                                                              | `AML.T0051` LLM Prompt Injection (response simulation)                                          | —                                                               | Defensive AI Security / SOC / Incident Response                 | ██████████ 100%                                                                  |
| Phase 2 – Modern Models (LLM)  | Adversarial LLM Red/Blue Team                                                                                    | 04e LLM Security Evaluation                                                                                            | —                                                                                                                                                                                           | `LLM01` Prompt Injection, `LLM02` Sensitive Information Disclosure (planned)                                                                                          | `AML.T0051` LLM Prompt Injection (planned)                                                      | —                                                               | Offensive / Defensive AI Security                               | ░░░░░░░░░░ 0%                                                                    |
| Phase 2 – Modern Models & RL   | Autonomous Cyber Defense with Reinforcement Learning                                                             | 04f Cybersecurity RL                                                                                                   | —                                                                                                                                                                                           | —                                                                                                                                                                     | —                                                                                               | —                                                               | Reinforcement Learning / AI Security / Autonomous Cyber Defense | █░░░░░░░░░ 10%                                                                   |
| Phase 3 – Training Pipeline    | Membership Inference (Blackbox)                                                                                  | ART membership inference                                                                                               | `ML04` Membership Inference Attack (planned)                                                                                                                                                | N/A                                                                                                                                                                   | `AML.T0137.000` Infer Membership (planned)                                                      | —                                                               | Offensive AI Security                                           | ██░░░░░░░░ 25%                                                                   |
| Phase 3 – Training Pipeline    | Model Stealing (Copycat)                                                                                         | model extraction attack                                                                                                | `ML05` Model Theft (planned)                                                                                                                                                                | N/A                                                                                                                                                                   | `AML.T0005.001` Replicate Behavior from Model Outputs (planned)                                 | —                                                               | Offensive AI Security                                           | █░░░░░░░░░ 10%                                                                   |
| Phase 3 – Training Pipeline    | Training Data Poisoning (Backdoor)                                                                               | ART poisoning attack                                                                                                   | `ML02` Data Poisoning Attack (planned)                                                                                                                                                      | N/A                                                                                                                                                                   | `AML.T0020` Training Data Poisoning (planned)                                                   | —                                                               | Offensive AI Security                                           | █░░░░░░░░░ 10%                                                                   |
| Phase 4 – Defense Systems      | Anomaly Detection on OT Pipeline                                                                                 | OT anomaly detection                                                                                                   | `ML01` Input Manipulation Attack, `ML02` Data Poisoning Attack, `ML06` AI Supply Chain Attacks, `ML08` Model Skewing, `ML09` Output Integrity Attack, `ML10` Model Poisoning (threat model) | N/A                                                                                                                                                                   | `AML.T0020` Training Data Poisoning (proposed technique mapping for feedback and training data) | NIST AI RMF — Govern, Map, Measure, Manage (proposed alignment) | DPM / DS / ML / MLOps                                           | ██████████ 100%                                                                  |
| Phase 4 – Defense Systems      | SecMLOps                                                                                                         | Airflow Weather Pipeline                                                                                               | `ML02` Data Poisoning Attack (threat model)                                                                                                                                                 | N/A                                                                                                                                                                   | `AML.T0020` Training Data Poisoning (threat model)                                              | —                                                               | SecMLOps                                                        | ██████████ 100%                                                                  |
| Phase 5 – AI for Cybersecurity | AI Assisted Cyber Threat Intelligence                                                                            | 09a Secure AI CTI Assistant                                                                                            | N/A                                                                                                                                                                                         | `LLM01` Prompt Injection, `LLM02` Sensitive Information Disclosure (evaluated)                                                                                        | `AML.T0051` LLM Prompt Injection                                                                | —                                                               | Defensive AI Security                                           | ██████████ 100%                                                                  |
| Phase 5 – AI for Cybersecurity | AI Assisted Cyber Threat Intelligence                                                                            | 09b AI CTI Assistant on AWS                                                                                            | N/A                                                                                                                                                                                         | `LLM01` Prompt Injection (backend test), `LLM02` Sensitive Information Disclosure (documented controls)                                                               | `AML.T0051` LLM Prompt Injection (backend test)                                                 | —                                                               | Defensive AI Security                                           | ██████████ 100%                                                                  |
| Phase 5 – AI for Cybersecurity | AI Assisted Cyber Threat Intelligence                                                                            | 09c malware adversary tracking                                                                                         | —                                                                                                                                                                                           | `LLM01` Prompt Injection (conditional on ingesting untrusted CTI), `LLM02` Sensitive Information Disclosure (planned)                                                 | `AML.T0051` LLM Prompt Injection (conditional)                                                  | —                                                               | Defensive AI Security                                           | █░░░░░░░░░ 10%                                                                   |
| Phase 5 – AI for Cybersecurity | AI Assisted Malware Reverse Engineering                                                                          | 09d AI malware deobfuscation                                                                                           | —                                                                                                                                                                                           | `LLM02` Sensitive Information Disclosure (planned), `LLM01` Prompt Injection (conditional on passing untrusted artifact content to an LLM)                            | `AML.T0051` LLM Prompt Injection (conditional)                                                  | —                                                               | Defensive AI Security                                           | ████░░░░░░ 40%                                                                   |
| Phase 5 – AI for Cybersecurity | AI Assisted Forensics                                                                                            | 09e AI forensic investigation                                                                                          | —                                                                                                                                                                                           | `LLM02` Sensitive Information Disclosure (planned), `LLM10` Improper Output Handling and `LLM03` Excessive Agency (conditional on downstream actions and permissions) | —                                                                                               | —                                                               | Defensive AI Security                                           | ░░░░░░░░░░ 0%                                                                    |
| Phase 1 – Adversarial ML       | [QR Phishing Detection and Representation Attacks](Experiment%2014%20QR%20Code%20Phishing%20Detection/README.md) | 14a - Detection, attacks, defenses and reproduction                                                                    | `ML01` Input Manipulation Attack                                                                                                                                                            | N/A                                                                                                                                                                   | `AML.T0015` Evade AI Model                                                                      | —                                                               | Adversarial ML / URL Security / Reproducibility                 | ██████████ 100% · V1 published, reproduction verified                            |
| Phase 1 – Adversarial ML       | [QR Phishing Detection and Representation Attacks](Experiment%2014%20QR%20Code%20Phishing%20Detection/README.md) | [14b - CIC-Trap4Phish](Experiment%2014%20QR%20Code%20Phishing%20Detection/14b_quishing_cic_trap4phish/README.md)       | `ML01` Input Manipulation Attack                                                                                                                                                            | N/A                                                                                                                                                                   | `AML.T0015` Evade AI Model                                                                      | —                                                               | Adversarial ML / Dataset Auditing / Robustness Evaluation       | ██████████ 100% · Published, CPU loading and inference checked                   |
| Phase 1 – Adversarial ML       | [QR Phishing Detection and Representation Attacks](Experiment%2014%20QR%20Code%20Phishing%20Detection/README.md) | [14c - Transfer and BERT](Experiment%2014%20QR%20Code%20Phishing%20Detection/14c_quishing_transfer_and_bert/README.md) | `ML01` Input Manipulation Attack                                                                                                                                                            | N/A                                                                                                                                                                   | `AML.T0015` Evade AI Model                                                                      | —                                                               | Transfer Evaluation / BERT / Adversarial ML                     | ██████████ 100% · Published exploratory study, CPU loading and inference checked |
| Capstone                       | Detecting AI Powered Malware                                                                                     | 10 AI malware detection system                                                                                         | `ML01` Input Manipulation Attack (conditional on a predictive detector)                                                                                                                     | `LLM10` Improper Output Handling (conditional on downstream use of LLM outputs), `LLM03` Excessive Agency (conditional on agent permissions)                          | `AML.T0015` Evade AI Model (conditional on a predictive detector)                               | —                                                               | Defensive AI Security                                           | ░░░░░░░░░░ 0%                                                                    |

---

## Risk Mapping References

- [OWASP Machine Learning Security Top 10](https://owasp.github.io/www-project-machine-learning-security-top-10/) (2023 draft)
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/top-10-for-llm-applications-2026/) (2026 edition)
- [MITRE ATLAS](https://atlas.mitre.org/) ([v2026.10 technique definitions](https://github.com/mitre-atlas/atlas-data/commit/f56c146))
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)

**N/A** means outside the experiment’s scope. **—** means no mapping was established. **Planned** indicates a roadmap target. **Conditional** indicates an architecture-dependent risk. A threat model entry identifies a scenario for assessment.

---

## Repository Structure

```text
AI-Security
│
├── 0-Practical Adversarial Attacks on Vision Models FGSM Attack on CIFAR 10 using ART
│
├── Experiment 01 Adversarial Examples in Practice Breaking a Vision Model with FGSM
│   ├── env/
│   ├── 01_LLM_Security_series_adversarial...
│   └── README_Experiment_01.md
│
├── Experiment 02 Detecting and Defending Against Adversarial Attacks on Machine Learning Models
│   ├── 02_LLM_security_series-Attack_Defense_...
│   ├── 02_Requirements_files/
│   ├── 02b_Pretrained_model_variant/
│   ├── 02c_Defending_Against_Adversarial_...
│   ├── 02d_Defending_Against_Adversarial_...
│   ├── 02e_Train_a_detector_on_MNIST_...
│   ├── 02f_Input_Transform/
│   ├── data/MNIST/raw/
│   ├── README.md
│   ├── cover_experiment_02.png
│   ├── adv_training_improvement.png
│   ├── detector_performance.png
│   └── robustness_curve.png
│
├── Experiment 03 Evasion Attack on Sentiment Analysis_HFexplore_Llama
│   ├── Evasion Attack on huggingface Models
│   ├── Evasion Attack on llama LLM
│   ├── README.md
│   └── cover_experiment_03.png
│
├── Experiment 04 Securing Large Language Models Against Prompt Injection and Data Exfiltration
│   ├── RAG_Prompt_Injection_Attack_Defense_Demo_Bank/
│   │   └── 04A — RAG hijacking attack scenario in a banking context
│   ├── RAG_Prompt_Injection_Attack_Defense_Demo_Mistral/
│   │   └── 04B — Vulnerable and hardened Mistral banking assistant
│   ├── Prompt_Injection_Detection_Engine/
│   │   └── 04C — Prompt-injection detection engine
│   ├── Prompt_Injection_Response_System/
│   │   └── 04D — Public SOC/IR response showcase
│   ├── 04E — Adversarial LLM Red/Blue Team
│   ├── 04F — Autonomous Cyber Defense with Reinforcement Learning
│   ├── Cat_inject.png
│   └── README.md
│
├── Experiment 08 Anomalies Detection on OT pipeline
│
├── Experiment 09 AI Assisted Cyber Threat Intelligence
│   ├── 09A — Secure AI CTI Assistant
│   ├── 09B — AI CTI Assistant on AWS
│   ├── 09C — Malware adversary tracking
│   ├── 09D — AI malware deobfuscation
│   └── 09E — AI forensic investigation
│
├── Experiment 13 SecMLOps Airflow Weather Pipeline
│   ├── dags/
│   ├── docs/
│   ├── sample_data/
│   ├── screenshots/
│   ├── .gitignore
│   ├── README.md
│   ├── README_SCREENSHOTS.md
│   ├── SECURITY.md
│   ├── docker-compose.yaml
│   └── variables.example.json
│
├── Experiment 14 QR Code Phishing Detection
│   ├── 14a_quishing_detection_attacks_and_defenses/
│   │   ├── 01_quishing_cnn_baseline.ipynb
│   │   ├── 02_quishing_robust_detection.ipynb
│   │   ├── 03_quishing_technical_demo.ipynb
│   │   ├── 04_quishing_reproduction_qa.ipynb
│   │   ├── qa_support/
│   │   ├── models/
│   │   ├── data/
│   │   ├── outputs/
│   │   ├── docs/
│   │   ├── evidence/
│   │   ├── scripts/
│   │   └── README.md
│   └── README.md
│
├── .gitattributes
├── AI-Tools.csv
├── AI_security_baseline_checklist.docx
├── AI_security_baseline_checklist.md
├── Claude_Guide.jpg
├── open-source for pentest ML-AI.txt
└── README.md
```

---
# Author

AlphaBot42

AI Security Research  
Adversarial Machine Learning  
LLM Security  
AI for Cybersecurity

