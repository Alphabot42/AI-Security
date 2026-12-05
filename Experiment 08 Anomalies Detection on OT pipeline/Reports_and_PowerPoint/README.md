# IQA — Reports and Presentations

![Project](https://img.shields.io/badge/Project-Industrial%20Quality%20Assistant-225EA8) ![Documentation](https://img.shields.io/badge/Documentation-13%20files-238636) ![Focus](https://img.shields.io/badge/Focus-AI%20Security%20%26%20SecMLOps-6F42C1)

This directory collects the technical reports, project presentations and security validation evidence produced throughout the **Industrial Quality Assistant (IQA)** project, from February to July 2026.

IQA is an AI-assisted industrial visual quality inspection platform combining good-only anomaly detection, defect localization, human oversight and a governed machine learning lifecycle. The documentation follows the progression from industrial requirements and product design to Data Science experiments, MLOps implementation and AI security controls. The delivered system is an academic, replay-based MVP rather than a deployed factory inspection system.

The IQA platform was developed collaboratively. I actively contributed to all stages of the project, from Data Product Management (DPM) and Data Science to MLOps and SecMLOps. In addition to my contributions across these disciplines, I was responsible for the project's security, integrating security considerations and controls throughout the AI and ML lifecycle.

**Author / portfolio:** Alphabot42 — Natacha B.  
**Project overview:** [Experiment 08 — IQA](../README.md) · **Implementation:** [Alphabot42/iqa-mlops](https://github.com/Alphabot42/iqa-mlops)

## Documentation index

| Workstream | Scope | Documents |
| --- | --- | ---: |
| [01 — Data Product Management](#01--data-product-management) | Industrial requirements, product strategy and MVP design | 1 |
| [02 — Data Science](#02--data-science) | Datasets, preprocessing, anomaly detection and experimental evaluation | 3 |
| [03 — MLOps / SecMLOps](#03--mlops--secmlops) | Architecture, deployment, orchestration, model lifecycle and API gateway | 3 |
| [04 — AI Security](#04--ai-security-reports) | Threat modeling, security implementation, governance, acceptance tests and reproduction | 6 |
| **Total** | | **13** |

## 01 — Data Product Management

*February 2026 · Discovery, design and launch strategy*

The initial project, named Fidémeca Quality Assistant (FQA), addresses the limitations of manual visual inspection in precision manufacturing. This phase establishes the industrial problem, business requirements and product vision that guide the subsequent ML implementation.

| Document | Contents | Format |
| --- | --- | --- |
| [Data Product Management — Final presentation](01-data-product-management/DPM_Presentation_FR.pptx) | Industrial context, Business Model Canvas, stakeholder personas, experience maps, pain points, technology benchmark, weighted prioritization, product vision, business KPIs, ML Canvas, inspector and manager interfaces, MVP scope and launch roadmap. | PPTX · FR · 21 slides |

The business KPIs and pilot roadmap describe the original product targets, not measured factory deployment results.

## 02 — Data Science

*June 2026 · Good-only learning, visual anomaly detection and localization*

This phase translates the product requirements into a computer vision pipeline using MVTec AD and HSS-IAD. The experimental methodology combines quantitative evaluation, qualitative heatmap analysis, category-specific preprocessing and iterative model selection.

| Document | Contents | Format |
| --- | --- | --- |
| [Data Science — Final report V11 (English)](02-data-science/IQA_Report_DataScience_EN_v11.pdf) | Comprehensive technical report covering exploratory data analysis, image resolution and defect distributions, ROI segmentation, tiling, comparative anomaly detection models, image- and pixel-level metrics, AUPIMO, Cable / STEEL / Casting_class1 case studies, limitations and reproducibility. | PDF · EN · 42 pages |
| [Data Science — Final report V11 (French)](02-data-science/IQA_Report_DataScience_FR_v11.pdf) | French counterpart of the detailed V11 report, covering the same experimental methodology, model comparisons, visual evidence and technical conclusions. | PDF · FR · 42 pages |
| [Data Science — Defense presentation](02-data-science/IQA_DataScience_Defense_FR.pptx) | Concise presentation of the EDA findings, adapted preprocessing, experimental loop, AUROC and AUPIMO interpretation, model comparisons and lessons from the Cable, Steel and Casting use cases. | PPTX · FR · 18 slides |

The two V11 reports are language versions of the same work, not independent experiments. The English report is the recommended starting point for a technical audience.

## 03 — MLOps / SecMLOps

*July 2026 · From experimental models to a governed operational lifecycle*

The MLOps phase integrates the Data Science pipeline into a self-hosted platform with replay-based ingestion, traceability, inference, human review, monitoring, controlled retraining, promotion and runtime activation.

| Document | Contents | Format |
| --- | --- | --- |
| [MLOps — Final technical report](03-mlops-secmlops/IQA_MLOps_Report_EN_Final.docx) | End-to-end architecture, service boundaries, DVC/MinIO reproducibility, FastAPI and inference, PostgreSQL metadata, Airflow orchestration, MLflow Registry, Docker and CI/CD, Streamlit, Prometheus/Grafana, security governance, model promotion, drift correction and runtime evidence. | DOCX · EN |
| [MLOps — Final defense presentation](03-mlops-secmlops/IQA_MLOps_Defense_FR.pptx) | Business objectives, architecture, initial learning cycles and established-regime drift scenarios, governed promotion, operational demonstrations, monitoring and project conclusions. | PPTX · FR · 23 slides |
| [Kong vs NGINX — API gateway architecture and security controls](03-mlops-secmlops/IQA_Kong_vs_NGINX_All_Gateways.pptx) | Phase 3 gateway decision, comparison with a reverse-proxy-only approach, implemented routing and entry controls, and complementary responsibilities of Kong (authentication, ACLs, rate limiting, headers) and FastAPI (business and AI governance). | PPTX · FR · 3 slides |

## 04 — AI Security Reports

The security documentation follows the threat-model-driven implementation of IQA controls: identify risks and trust boundaries, implement enforceable contracts, validate controls and preserve reproducible evidence. The Phase 1 and Phase 2 labels below refer to the MLOps security implementation milestones, rather than the overall DPM / Data Science / MLOps project stages.

### Threat modeling and Phase 1 — Security foundations

| Document | Contents | Format |
| --- | --- | --- |
| [AI Security Threat Model Report](04-security-reports/IQA_AI_Security_Threat_Model_Report.docx) | Security baseline for the MVP: protected assets, trust boundaries, attack surfaces, feedback and data poisoning, unauthorized model reload, model lifecycle integrity, threat scenarios, control matrix, planned tests and residual risks. Includes mappings to OWASP Machine Learning Security Top 10, MITRE ATLAS and selected MITRE ATT&CK concepts. | DOCX · EN |
| [Phase 1 — API, Feedback, Schemas, Metrics & AI Security Governance](04-security-reports/IQA_Phase1_API_Feedback_Schemas_Metrics_AI_Security_Governance.docx) | Implementation and reproduction guide for IQA1_NAT01–NAT10: API contracts, strict Pydantic schemas, prediction audit and feedback lifecycle, administrative reload governance, security metrics, governance mapping, automated security tests and Git delivery evidence. | DOCX · EN |
| [Phase 1 — Recipe / Acceptance Report](04-security-reports/IQA_Phase1_Recipe_Report_EN.docx) | Server-side integration and acceptance procedure, environment baseline, validation commands, acceptance matrix, pytest outputs, environmental blocker handling, evidence register and handover checklist. Documents the Phase 1 validation scope, rather than claiming completion of later integrations. | DOCX · EN |

### Phase 2 — AI security governance and runtime validation

| Document | Contents | Format |
| --- | --- | --- |
| [Phase 2 — AI Security Governance Report V3](04-security-reports/IQA_Phase2_AI_Security_Governance_Report_EN.pdf) | Final governance rules, architecture and trust boundaries, threat-to-control mapping, prediction identity and scenario isolation, human/oracle feedback separation, training eligibility, protected reload, audit trail, incidents and metrics. Records validation of JAL02, JAL03 and JAL04, including live PostgreSQL evidence for JAL02. | PDF · EN · 6 pages |
| [Phase 2 — Recipe / Acceptance Report V1](04-security-reports/IQA_Phase2_Recipe_Report_EN.pdf) | Validation environments, reproducible acceptance commands, final JAL02 server-side PostgreSQL validation, JAL03/JAL04 closure, operational handover and evidence register. Records 464 passed / 11 skipped in the local baseline and 9 passed in the live PostgreSQL validation campaign. | PDF · EN · 5 pages |
| [Phase 2 — Tutorial and Reproduction Guide V4](04-security-reports/IQA_Phase2_Tutorial_Report_EN_v4.docx) | Step-by-step rebuild guide for IQA2_NAT01–NAT17: metadata repository, scenario-scoped APIs, feedback safeguards, training eligibility, reload governance, audit trail, history APIs, metrics, strict schemas, standardized errors, incidents and contract tests. Includes code templates, commands, expected checks, JAL02 live validation, JAL03/JAL04 gates and troubleshooting. | DOCX · EN |

**Historical validation status:** the final Phase 2 reports confirm that JAL02, JAL03 and JAL04 were validated. Their remaining notebook-update item reflects the documented handover state at the time of writing, not a pending JAL02 validation. Test counts belong to their respective historical campaigns and must not be added together as unique security tests.

## Recommended reading paths

| Reader | Suggested sequence |
| --- | --- |
| Industrial AI / product | DPM presentation → Data Science defense → MLOps defense |
| Machine Learning / Computer Vision | Data Science report V11 (EN) → MLOps final report |
| AI Security / Adversarial ML | Threat Model → Phase 1 implementation → Phase 2 Governance V3 → Phase 2 Recipe → Kong vs NGINX |
| MLOps / reproducibility | MLOps final report → Phase 1 Recipe → Phase 2 Tutorial V4 → Phase 2 Recipe |

## Source code and project overview

- [IQA — Experiment 08 project overview](../README.md): illustrated overview of the full project and AI security contributions.
- [IQA implementation — Alphabot42/iqa-mlops](https://github.com/Alphabot42/iqa-mlops): source code, tests, configurations and operational documentation.

The reports retain their original project dates, authorship, versioning and classification markings. Historical implementation and validation evidence should be interpreted in the context of each report's scope; it does not establish production certification or regulatory compliance.
