> ⭐ **If you find this work useful, consider [starring the repository](https://github.com/Alphabot42/AI-Security)!**

# Experiment 08 — IQA | AI Security for Industrial Anomaly Detection

**Author: Alphabot42 — Natacha B.**  
AI Security Research Series · Collaborative Machine Learning Engineer project · February–July 2026

![Status](https://img.shields.io/badge/Project-completed-238636) ![Domain](https://img.shields.io/badge/Domain-Industrial%20AI-225EA8) ![Security](https://img.shields.io/badge/Focus-AI%20Security%20%26%20SecMLOps-6F42C1) ![Python](https://img.shields.io/badge/Python-3.12-3776AB) ![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C) ![FastAPI](https://img.shields.io/badge/FastAPI-009688) ![Kong](https://img.shields.io/badge/Kong-003459) ![MLflow](https://img.shields.io/badge/MLflow-0194E2)

## What is IQA?

**Industrial Quality Assistant (IQA)**, originally named Fidémeca Quality Assistant (FQA), is an AI-powered visual inspection and quality control platform designed to help industrial quality inspectors identify, localize and assess manufacturing defects on precision-machined components. It turns a manual visual inspection process into an explainable, traceable and governed AI-assisted workflow, while retaining human responsibility for quality review.

![Actual IQA Streamlit inspector interface from the MLOps defense](assets/streamlit-inspector-replay.png)

*Actual Streamlit replay capture from the MLOps report (Figure 12), cropped to the application; partial navigation chrome removed. The original interface uses French labels: raw image, heatmap overlay, context and predicted conformity. In this example, a part recorded as defective in the ground truth is predicted conforming, illustrating why inspection review and false-negative monitoring matter. The screenshot is runtime evidence, not an English mock-up.*

### Industrial context and business challenges — Data Product Management

The project originated in a Data Product Management case study focused on Fidémeca, a French precision-machining SME producing small and medium series for aerospace, space, defense, medical, robotics and railway industries. In such sectors, non-conforming components can affect safety, delivery commitments, costs, customer trust and certification requirements (ISO 9001 and EN 9100). Dimensional inspection already benefits from objective instruments; visual inspection, however, still depends heavily on the inspector's eye, experience, lighting and fatigue.

The Discovery phase identified five connected problems:

| Field problem | Industrial consequence |
| --- | --- |
| Subjective visual inspection | Different inspectors may reach different decisions on scratches, burrs, marks or borderline defects. |
| Inspection bottleneck | Time-consuming review delays the release of production batches. |
| Limited defect/process correlation | Repeated defects are difficult to link to manufacturing parameters. |
| Fragmented quality data | Excel, PDF and paper records constrain traceability, analysis and data security. |
| Delayed quality signals | A quality problem may be discovered only after a batch has been produced. |

Five candidate improvements were prioritized through a weighted product scoring exercise. Automated visual anomaly detection with human validation ranked first (4.70/5); centralizing and protecting quality data was identified as a parallel foundation. The initial product vision combined a standardized HD camera and lighting station, a deep-learning anomaly detector, an inspector interface and centralized quality data; a management dashboard, process correlation and industrial IoT monitoring were staged in the roadmap.

![DPM concept of inspector and production manager interfaces](assets/dpm-interface-concept-en.png)

*Original DPM design, reproduced with English labels from the Data Science report (page 7). The percentages and timings are illustrative interface values, not measured production outcomes.*

### What the assistant does

1. **Acquire and identify a part:** the target industrial workflow captures a high-resolution image under standardized lighting, associates it with a part reference and production lot, and passes it into a validated ingestion chain. The delivered MVP uses versioned replay data rather than a live factory camera or MES integration.
2. **Inspect the relevant surface:** region-of-interest (ROI) segmentation identifies the functional, inspectable area. Preprocessing preserves fine defects and excludes normal structures such as holes, cavities, rough cast surfaces and background where appropriate.
3. **Detect and localize anomalies:** models trained on conforming parts learn normal appearance. At inference, they score departures from normality and produce a spatial anomaly heatmap. The objective is binary normal/defective classification and precise localization, not supervised classification of each defect type.
4. **Support the quality decision:** calibrated scores produce Green / Orange / Red verdicts (conforming / review / defective). The inspector sees the raw image, heatmap, verdict and part/lot context and can confirm or challenge the AI result. Human review remains central; an operator opinion does not directly authorize model training in the secured MVP.
5. **Track production quality:** a separate manager interface aggregates part and batch activity, conformity rates, alerts, drift, model status and lifecycle history. Streamlit serves the business users; Grafana serves technical observability.
6. **Preserve evidence and improve under control:** images, hashes, part events, predictions, feedback, dataset versions, model versions and incidents are linked. The lifecycle can train new candidates from eligible evidence or correct confirmed drift, but independent gates determine whether a candidate may replace the active model.

| Stakeholder identified in DPM | Need | IQA response |
| --- | --- | --- |
| Quality inspector (Sophie) | Reduce subjectivity and fatigue without losing decision responsibility | Part image, heatmap, score/verdict, contextual review and feedback |
| Production manager (Marc) | Avoid rejects and delays; follow quality and stability by lot | Batch indicators, trends, alerts and active-model/lifecycle visibility |
| Process engineer (Thomas) | Understand recurring defects and manufacturing context | Structured, reusable quality history; process-parameter correlation remains a future extension |
| Security manager / CISO (Laurent) | Protect sensitive industrial data and demonstrate accountability | Controlled hosting, access boundaries, lineage, audit and security governance |

### Business success criteria

The DPM phase established these targets, based on the initial business analysis and benchmarks; they are **not measured factory deployment results**.

| KPI | Initial estimate | Target |
| --- | --- | --- |
| Defect detection rate | 80–85% | ≥ 95% |
| False rejects | 15–35% | < 10% |
| Inspection time per part | 2–10 minutes | < 2 minutes |
| Customer complaints for delivered non-conforming parts | Initial baseline | −30% |
| On-time delivery (OTD) | Degraded by the quality bottleneck | +5–10 percentage points |

The delivered project is an academic, self-hosted, replay-based MVP demonstrating an end-to-end operating model, not an installed or certified production-line solution. Camera/MES adapters, physical pilot validation and advanced process correlation remain future work.

## My role and contributions

The IQA platform was developed collaboratively. I actively contributed to all stages of the project, from Data Product Management (DPM) and Data Science to MLOps and SecMLOps. In addition to my contributions across these disciplines, I was responsible for the project's security, integrating security considerations and controls throughout the AI and ML lifecycle.

This portfolio entry specifically highlights my AI Security and SecMLOps contributions, while the complete project documentation reflects the broader scope of our collaborative work. The security focus includes **AI threat modeling, poisoning prevention, model integrity, secure model promotion and reload, API security, incident detection and auditable AI governance**.

**Full project, source code and reproducibility instructions:** [Alphabot42/iqa-mlops](https://github.com/Alphabot42/iqa-mlops).  

[Data Science](#data-science-foundation) · [MLOps](#mlops-from-prototype-to-governed-operation) · [Security contributions](#my-ai-security-contributions) · [Threat model](#ai-threat-modeling) · [Poisoning defenses](#feedback-and-training-data-poisoning) · [Model security](#model-integrity-and-secure-lifecycle) · [Tests](#security-testing-and-validation) · [Reports](#reports-and-presentations)

## Explore the project by phase

| Phase | What to explore | Folder |
| --- | --- | --- |
| Data Product Management | Industrial problem, stakeholders, product vision, initial MVP and success criteria | [01 — Data Product Management](Reports_and_PowerPoint/01-data-product-management/) |
| Data Science | Datasets, EDA, model experiments, heatmaps, metrics and failure analysis | [02 — Data Science](Reports_and_PowerPoint/02-data-science/) |
| MLOps / SecMLOps | End-to-end architecture, deployment, replay, drift and secure model lifecycle | [03 — MLOps / SecMLOps](Reports_and_PowerPoint/03-mlops-secmlops/) |
| Security reports | Threat modeling, security controls, governance, test and acceptance evidence | [04 — Security reports](Reports_and_PowerPoint/04-security-reports/) |

## Project at a glance

![DPM, Data Science and MLOps project phases](assets/iqa-project-phases-en.png)

*The three phases build on one another. Security was a cross-cutting responsibility, from product framing through Data Science to the MLOps/SecMLOps implementation.*


| Data Product Management | Data Science | MLOps / SecMLOps |
| --- | --- | --- |
| Industrial quality risks, stakeholder needs, product framing and human oversight | MVTec AD and HSS-IAD, good-only learning, ROI, heatmaps and evaluation | Versioned datasets and models, security gates, governed feedback, drift correction and deployment |
| February 2026 | June 2026 | July 2026 |
| [Presentation](Reports_and_PowerPoint/01-data-product-management/DPM_Presentation_FR.pptx) | [Final report EN](Reports_and_PowerPoint/02-data-science/IQA_Report_DataScience_EN_v11.pdf) | [Final report EN](Reports_and_PowerPoint/03-mlops-secmlops/IQA_MLOps_Report_EN_Final.docx) |

![Representative industrial image datasets, defects and ground truth](assets/industrial-dataset-examples.png)

*Original visual examples from the Data Science defense: industrial parts, normal and abnormal images, and ground-truth defect masks.*

## Data Science foundation

The June 2026 Data Science phase translated the DPM product vision into an experimental computer vision pipeline. Three objectives were assessed together: learning normality from good-only training data, distinguishing conforming from defective parts, and producing pixel-level defect localization that a quality inspector can actually use. Rare, heterogeneous and potentially unseen defects make a large supervised defect-classification dataset impractical at the start of the project.

### Datasets, EDA and preprocessing

| Dataset | Images | Categories | Purpose |
| --- | ---: | ---: | --- |
| MVTec AD | 5,354 | 15 | Reference benchmark with diverse objects/textures and pixel-level masks |
| HSS-IAD | 8,580 | 7 | More difficult industrial-like benchmark with subtle defects and heterogeneous image formats |

The training partitions contain normal images; test partitions include normal and defective images, with ground-truth masks for localization evaluation. EDA identified variations in image resolution, aspect ratio, texture, defect size and spatial distribution. In particular, uniform square resizing can erase micro-defects in panoramic steel images, while full-image scoring on castings can activate normal holes, edges or rough surfaces.

Preprocessing was therefore treated as part of the detection pipeline, not merely a generic normalization step: category-specific resize/crop, overlapping tiling, ROI/foreground masks, landmarks and exclusions, controlled augmentations, normalization and stratification. The choice of ROI must preserve the complete inspectable surface rather than remove evidence of a true defect.

### Experimental method and evaluation

![Five-step continuous improvement experimental loop](assets/experimental-loop-en.png)

*English version of the five-step experimental loop in the Data Science report (Figure 2): test, evaluate, diagnose, iterate and decide. [Editable SVG](assets/experimental-loop-en.svg).*


The experiments followed a reproducible loop: **test → evaluate → diagnose heatmaps and errors → adjust preprocessing, model or thresholds → decide**. Several approaches were compared, including simple autoencoders, PaDiM, PatchCore, Dinomaly (DINOv2), SuperSimpleNet and reverse-distillation/Feature-AE approaches. Negative experiments were retained: simple reconstruction produced diffuse maps, simplified DRAEM generated unrealistic synthetic anomalies on Cable, and some augmentations or masks removed relevant structure.

| Metric | What it evaluates | Industrial interpretation |
| --- | --- | --- |
| Image AUROC / AP | Image-level ranking or separation | Can the model distinguish normal from abnormal parts? |
| Pixel AUROC / AP | Pixel-level ranking or separation | Does the spatial signal correspond to the defect? |
| AUPIMO | Per-image localization quality at very low false-positive rates | Is the heatmap reliably useful without excessive spurious activation? |
| F1 and calibrated thresholds | Thresholded predictions | Can the score support operational triage? |
| Qualitative heatmaps | Visual consistency and failure modes | Can the inspector identify the suspicious area? |

A high image-level score does not guarantee precise localization; even a strong pixel-level average can conceal difficult individual images. AUPIMO and visual inspection of heatmaps were central to selecting a useful solution.

### Case study 1 — Cable (MVTec AD)

![Original Cable image, ground truth and three experimental heatmaps](assets/cable-heatmap-comparison-en.png)

*Original model outputs and scores from the Data Science report (Figure 16), with English labels. The ensemble combines the global structure learned by Dinomaly with PatchCore’s local sensitivity.*


Cable combines local damage with structural anomalies such as misplaced or missing elements. PatchCore provides local memory of normal patches; Dinomaly with DINOv2 provides a more global structural representation. Category-specific ROI and postprocessing progressively reduced background noise, before normalized mean fusion exploited the complementarity of both models.

| Representative experiment | Image AUROC | Pixel AUROC | AUPIMO |
| --- | ---: | ---: | ---: |
| PatchCore baseline | 0.762 | 0.847 | 0.075 |
| Dinomaly DINOv2 | 0.960 | 0.922 | 0.380 |
| Cable-specific ROI | 0.955 | 0.924 | 0.424 |
| Advanced postprocessing | 0.940 | 0.927 | 0.443 |
| Optimized three-category strategy | 0.991 | 0.923 | 0.576 |
| MVTec validation | 0.998 | 0.976 | 0.783 |
| Final Dinomaly + PatchCore Ensemble Mean | **0.999** | **0.986** | **0.861** |

These are experimental stages reported in the Data Science defense and V11 report, not independent factory acceptance tests. The final improvement reflects model complementarity, preprocessing and postprocessing rather than simply increasing model size.

### Case study 2 — STEEL (HSS-IAD)

STEEL images are panoramic (256 × 1600 pixels), with strong normal variability and fine, low-contrast surface defects. The project used overlapping tiling and a light ROI to preserve local information instead of compressing images into squares. Dinomaly struggled; SuperSimpleNet with `tail_mean` aggregation reached Image AUROC 0.638 and Pixel AUROC 0.760, but AUPIMO remained around 0.070. This is a meaningful negative/partial result: localization is not yet sufficiently reliable for a production pilot.

### Case study 3 — Casting_class1 (HSS-IAD)

Casting_class1 contains small scattered defects, complex geometry, normal rough surfaces, holes and four view patterns (P1–P4). Only the machined functional surfaces should be inspected. Full-image approaches produced false positives on normal geometry and lost small defects when resolution was reduced.

![Evolution of casting ROI masks](assets/casting-roi-mask-progression.png)

*Original ROI mask examples from the Data Science report (page 23): separating inspectable functional surfaces from normal geometric structures.*

![Casting ROI segmentation and anomaly localization pipeline](assets/casting-roi-anomaly-pipeline.png)

The team developed a specialized pipeline with two stages: U-Net/ResNet18 dual-context ROI segmentation to identify the functional surface, followed by a dual-context Feature-AE/reverse-distillation detector with a ResNet18 teacher and layer2/layer3 features. Local context preserves localization detail, while global context helps capture the topology of the part. Calibration uses soft ROI weighting, median smoothing and a top-k anomaly score; the business output supports Good / Review / Defective triage.

| Calibration evidence (V11 report, p. 23) | Reported value |
| --- | ---: |
| Image AUROC | 0.8684 |
| Pixel AUROC | 0.9814 |
| Pixel AP | 0.3775 |
| AUPIMO — strict recalculation | 0.1415 |
| AUPIMO — optimized study artifact | 0.4770 |

The two AUPIMO values reflect different evaluation conditions; they are not interchangeable. The defense reports improved useful localization and reduced compute cost against generic baselines, but independent-batch validation and threshold calibration are still required.

![Casting benchmark from the Data Science defense](assets/casting-benchmark.png)

### Cross-dataset results and lessons

| Reported dataset summary (V11, p. 26) | Mean Image AUROC | Mean Pixel AUROC | Mean AUPIMO |
| --- | ---: | ---: | ---: |
| MVTec AD | 0.995 | 0.984 | 0.843 |
| HSS-IAD | 0.754 | 0.767 | 0.148 |

The dataset summaries are reported experimental aggregates, not a claim that one identical configuration achieved every result. The gap demonstrates why academic benchmark performance must not be extrapolated to all industrial part families. Good-only learning, tailored preprocessing, business ROI, localized heatmaps and calibrated decisions form the foundation of the MLOps phase. The specialized Casting pipeline was carried forward into the governed replay lifecycle.

The Data Science deliverables include comparative EDA and project Streamlit applications, inference and benchmark pages, Casting inspection views, notebooks, experiment artifacts and reproducibility instructions. See the [Data Science report (EN)](Reports_and_PowerPoint/02-data-science/IQA_Report_DataScience_EN_v11.pdf) and [defense slides (FR)](Reports_and_PowerPoint/02-data-science/IQA_DataScience_Defense_FR.pptx) for the complete experimental trajectory.

## MLOps: from prototype to governed operation

The July 2026 MLOps phase transformed the Data Science prototype into a self-hosted, containerized operating chain. It does not merely expose a trained model through an API: it connects industrial events, data lineage, inference, user review, monitoring, retraining, candidate evaluation, promotion and auditable runtime activation. The primary replay dataset is HSS-IAD Casting.

### End-to-end implementation

| Component | Role in the delivered MVP |
| --- | --- |
| Ingestion and `piece_event` | Validate input contracts and materialize identifiable part events with image integrity, scenario and lot context |
| DVC and MinIO | Version source data and heavy artifacts; preserve reproducibility and segregate source and ingested images |
| Kong and FastAPI | Entry policy and business/AI contracts, prediction, feedback and authorized reload |
| Separate inference service | Frozen business ROI, Feature-AE anomaly scoring, localization, calibrated verdict and runtime model identity |
| PostgreSQL | Structured metadata, predictions, feedback, incidents, reloads and lifecycle evidence |
| Airflow | Containerized ingestion, replay, lifecycle, monitoring and DVC reproducibility DAGs; GPU resource coordination |
| MLflow | Experiment tracking, registered models, candidate evaluation and authoritative production model state |
| Streamlit | Inspector review and production-manager dashboard |
| Prometheus and Grafana | Service, quality, security, drift and model-lifecycle observability |
| GitHub Actions / Docker Hub / Compose | Automated contract tests, role-specific builds, immutable image tags, reproducible deployment and smoke tests |

The stores have distinct responsibilities: MLflow Registry determines the approved model state, MinIO stores artifacts, PostgreSQL records runtime facts and DVC preserves dataset lineage. The production overlay pulls immutable published images instead of rebuilding them on the server. Application rollback and model rollback are distinct operations. A single shared GPU is protected by a single-slot lock; high availability is not implemented.

### Two operating scenarios

**Scenario 1 — Initial production ramp-up.** The system starts from a deliberately weak bootstrap, representing a setting with limited validated data. It replays 372 events across 11 lots of Piece A over five short-day learning cycles. Once enough oracle-validated conforming pieces are accumulated, a candidate is trained and compared against the active model. Classification and localization evolve independently; acceptable progress in one does not force a regression in the other. Rejected candidates remain traceable and the active model is preserved. The actual promotion decisions are detailed in [Governed promotion and drift correction](#governed-promotion-and-drift-correction).

**Scenario 2 — Stable operation and domain drift.** Once Piece A is stable, the system monitors rather than continuously retrains. The progressive arrival of a new piece family/view (Piece B / P4 in the defense scenario) creates ROI novelty. Drift is confirmed over four observation windows before a corrective Airflow DAG runs. The documented replay contains 40 drift events and 22 correction-context events, with a four-epoch corrective training run and promotion at epoch four. The correction retains some old-domain context and avoids replaying the entire history; the defense acknowledges a small old-domain regression, rather than claiming universal improvement.

### Human oversight and runtime evidence

![Traceability chain linking image, event, dataset, model and prediction](assets/iqa-traceability-chain.png)

*Traceability diagram reproduced from the MLOps report (Figure 4), with corrected margins and all original chain elements preserved. [Editable SVG](assets/iqa-traceability-chain.svg).*


The final Streamlit inspector interface displays raw images, heatmaps, Green/Orange/Red verdicts, part and lot identifiers, and divergence review. The manager view exposes volumes, conformity, Orange/Red rates, drift alerts, active models and lifecycle history. In contrast with the original DPM concept of direct learning from operator corrections, the secured implementation deliberately makes `human_sophie` feedback display-only. `oracle_gt` (dataset ground truth in the replay) alone can close feedback and authorize eligible conforming samples, subject to further rules.

The defense used reproducible replay because training could not fit within the presentation time. Runtime evidence included Airflow DAG runs, MLflow Registry versions, MinIO artifacts and checksums, Grafana lifecycle/drift views and Streamlit review. These demonstrate the implemented chain, not live industrial deployment. See the [MLOps report (EN)](Reports_and_PowerPoint/03-mlops-secmlops/IQA_MLOps_Report_EN_Final.docx) and [defense slides (FR)](Reports_and_PowerPoint/03-mlops-secmlops/IQA_MLOps_Defense_FR.pptx).

## AI Security and SecMLOps challenges

**How can an industrial anomaly detection system learn and adapt to changing production conditions without allowing corrupted feedback, unsafe training data or compromised or unapproved models to undermine the integrity of quality control decisions?**

In a good-only learning system, poisoning the evidence used to define normality can make genuine manufacturing defects appear normal. An unsafe promotion or unauthorized reload can similarly invalidate the quality decision chain even when the underlying model is accurate. Security therefore has to govern not just the application entry point but also training eligibility, dataset isolation, model provenance and integrity, candidate gates, runtime activation and the evidence required to audit decisions. The following sections describe my additional security responsibilities and the controls implemented across the collaborative platform.


## My AI security contributions

In addition to my contributions across DPM, Data Science and MLOps, my security responsibilities span threat analysis, application and ML governance, security testing, architecture hardening and end-to-end integration. The following table highlights security-related contributions traceable to my GitHub pull requests; it is not an exhaustive list of my contributions to the collaborative IQA platform.

<details>
<summary>Detailed contribution matrix and original pull requests</summary>

| Workstream | Contribution | Evidence |
| --- | --- | --- |
| Threat modeling and governance | Threat register, security control mapping, governance documentation and acceptance tests | `PR #2`, `PR #23`, `PR #24` |
| Feedback and data integrity | Prediction identity, scenario scope, anti-replay, human/oracle separation and unsafe-training exclusions | `PR #12`, `PR #13`, `PR #14`, `PR #15`, `PR #16` |
| Application security and observability | Audit trail, security metrics, strict schemas, standardized errors, incidents and contract hardening | `PR #17`, `PR #18`, `PR #19`, `PR #20`, `PR #21`, `PR #22` |
| Defense in depth | Kong gateway, route-level policies and routing corrections | `PR #46`, `PR #64` |
| Secure inference and persistence | Real ROI/Feature-AE inference, input and model integrity, isolated CPU/CUDA validation, transactional metadata flow | `PR #68`, `PR #69`, `PR #70` |
| Secure model lifecycle | Persistent, idempotent lifecycle triggers and protected MLflow runtime reload | `PR #71`, `PR #72` |

</details>

## Security architecture and trust boundaries

![IQA end-to-end architecture](assets/iqa-architecture.png)

*Original architecture from the July 2026 MLOps defense. Some original figures retain French labels.*

The architecture separates entry policy, AI business governance, inference, lifecycle orchestration and evidence stores. A gateway key alone does not grant training eligibility or permission to replace a model.

| Boundary | Security responsibility |
| --- | --- |
| Kong | Authentication, ACLs, rate and payload limits, security headers |
| FastAPI | Strict request schemas, scenario scope, identity checks, feedback rules, service/admin authorization, incidents and audit |
| Inference | ROI and Feature-AE execution, image/checkpoint integrity, protected runtime reload |
| Airflow | Containerized orchestration, qualified lifecycle signals, reproducibility checks and resource coordination |
| MLflow Registry | Authoritative registered model identity, promotion and active version |
| PostgreSQL | Structured prediction, feedback and runtime metadata; transactional safeguards |
| DVC / MinIO | Dataset reproducibility, versioned manifests and passive object/artifact storage |
| Prometheus / Grafana | Security, quality, drift and lifecycle observability |

## AI threat modeling

![Threat model trust boundaries and attack surface](assets/threat-model-trust-boundaries.png)

The original [AI Security Threat Model Report](Reports_and_PowerPoint/04-security-reports/IQA_AI_Security_Threat_Model_Report.docx) identifies assets, attack surfaces, trust boundaries, threat priorities, attack scenarios, control ownership, planned security tests and residual risks. It maps risks to the **OWASP Machine Learning Security Top 10, MITRE ATLAS and MITRE ATT&CK** as analytical references.

The following IDs follow the detailed report (the lightweight repository threat-model index uses a different, API-focused numbering). The mapping describes threat analysis, not a claim that every framework technique was experimentally reproduced.

| ID | Threat analyzed | Defensive approach |
| --- | --- | --- |
| T1 | Feedback poisoning | Oracle-governed training eligibility; prediction-linked feedback |
| T2 | Abusive model reload | Admin authorization, approved registry target and reload audit |
| T3 | Invalid prediction request | Schema validation, scenario scope, controlled input resolution and optional input hash verification |
| T4 | Candidate dataset contamination | Good-only, ROI-safe, non-defective samples; holdout exclusion |
| T5 | MLflow / MinIO source-of-truth confusion | Registry decides model state; object storage stores artifacts |
| T6 | Scenario collision | Scenario-scoped registered model identities and request contracts |
| T7 | False negatives during promotion | Defect-miss incidents, evaluation and promotion rejection rules |
| T8 | ROI warning or failure ignored | Review and unsafe-training exclusion |
| T9 | Human / oracle conflict | Separate display decisions from training authority |
| T10 | Secret exposure | Environment-based application tokens and secret-handling policy; further hardening remains necessary |

**Framework mapping from the report:** OWASP ML01 Input Manipulation, ML02 Data Poisoning, ML06 AI Supply Chain, ML08 Model Skewing, ML09 Output Integrity and ML10 Model Poisoning. MITRE ATLAS provides the adversarial-ML lens; ATT&CK provides complementary credential-access and impact context. No claim is made of an exhaustive red-team evaluation.

[Detailed threat model](Reports_and_PowerPoint/04-security-reports/IQA_AI_Security_Threat_Model_Report.docx) · [Repository threat model](https://github.com/Alphabot42/iqa-mlops/blob/main/docs/security/threat-model-mvp.md) · [Governance matrix](https://github.com/Alphabot42/iqa-mlops/blob/main/docs/governance/iqa-phase1-governance-matrix.md)

## Feedback and training data poisoning

![Feedback poisoning attack path and MVP defenses](assets/feedback-poisoning-defense.png)

A good-only anomaly detector is vulnerable to contamination: if defective parts become accepted training samples, future defects may be reconstructed as normal. IQA therefore separates human review from the authority to close feedback and authorize training.

| Attempt or unsafe condition | Implemented response |
| --- | --- |
| Unknown prediction ID | Reject with HTTP 404 before feedback state changes |
| Mismatched piece event or scenario | Reject with HTTP 409; create structured conflict evidence |
| Replay against a closed prediction | Reject with HTTP 409 |
| Invalid source or payload | Reject through API/source validation |
| Human review (`human_sophie`) | Display-only; cannot close feedback or confer training eligibility |
| Oracle identifies a defect | Exclude from training |
| False negative: green prediction, defective oracle | High-severity incident and training exclusion |
| ROI warning / ROI failure | Exclude from training; ROI failure creates a high-severity incident |
| Non-normal labels, defective samples, validation samples | Exclude from candidate data; good-only training validation rejects unsafe samples |

The MVP's `oracle_gt` is derived from ground-truth annotations in the replay dataset. This establishes a controlled experimental trust boundary; it is not proof that a future physical inspection oracle cannot be compromised.

**Defense in depth for training:** feedback validation → eligibility policy → candidate dataset filtering → good-only training validation → independent evaluation and promotion gates.

Code: [API](https://github.com/Alphabot42/iqa-mlops/blob/main/src/iqa/api/main.py), [candidate builder](https://github.com/Alphabot42/iqa-mlops/blob/main/src/iqa/datasets/candidate_builder.py), [feedback rules](https://github.com/Alphabot42/iqa-mlops/blob/main/docs/feedback_rules.md).

### Data leakage and reproducibility

The project uses the physical `piece_event` as the atomic partition and lineage unit. Bootstrap, calibration, replay and frozen validation sets are kept disjoint. The validation reference cannot be silently incorporated into training; DVC and versioned manifests support reproducibility. This addresses train/evaluation leakage, rather than claiming protection against every possible data-exfiltration attack.

## Model integrity and secure lifecycle

![Secure reload governance and refusal paths](assets/secure-reload-governance.png)

- Checkpoint manifests and SHA-256 integrity verification; reject mismatches and unverifiable checksums in strict mode.
- Input image integrity verification when an expected SHA-256 is supplied.
- Model version, scoring contract, calibrated decision thresholds and checkpoint bundled for runtime activation.
- Scenario-specific MLflow Registry identity; `prod` alias used for approved runtime reload.
- Admin authorization at the API and inference reload boundaries; missing or invalid reload credentials are refused and audited.
- Load and validate the replacement before atomically swapping the runtime; failed reload preserves the previous model; each prediction uses a consistent runtime snapshot.
- Configured promotion gates and rollback workflows; the deployed model is not silently selected by object storage.

Checksums establish integrity relative to a trusted manifest; they do not establish cryptographic publisher authenticity or eliminate unsafe model deserialization risks.

### Governed promotion and drift correction

IQA evaluates classification and localization independently in the replay lifecycle. It compares candidates with active models on reference data, records gate decisions and rejects unacceptable regressions. Configured and auxiliary gates include defect recall, false negatives, AP regression, uncertainty rate, latency, ROI failure and defect coverage. Not every auxiliary gate is fully wired into every orchestration path; see the [gate documentation](https://github.com/Alphabot42/iqa-mlops/blob/main/docs/gates.md) and [replay lifecycle implementation](https://github.com/Alphabot42/iqa-mlops/blob/main/scripts/run_replay_lifecycle_cycle.py).

The final defense demonstrates five learning cycles over 372 events and 11 lots:

| Cycle | Classification | Localization |
| --- | --- | --- |
| 1 | Promoted | Promoted |
| 2 | Rejected | Promoted |
| 3 | Rejected | Rejected |
| 4 | Rejected | Rejected |
| 5 | Rejected | Promoted |

![Targeted drift correction workflow](assets/targeted-drift-correction.png)

The established-regime scenario confirms drift over four windows before launching targeted correction. The reported run used 40 drift events, 22 correction-context events and four epochs. A separate PostgreSQL-backed lifecycle trigger was validated to fire after 50 new eligible oracle-conforming feedbacks or confirmed drift and not repeat the same event after restart. Drift is a change signal, not by itself proof of a cyberattack.

## API security and defense in depth

![Complementary Kong and FastAPI security responsibilities](assets/gateway-defense-in-depth.png)

Kong was selected over a reverse-proxy-only approach for explicit, versioned, route-specific security policy. FastAPI retains business and AI governance. NGINX remains documented as a reverse-proxy fallback in the wider deployment.

| Protected surface | Kong policy |
| --- | --- |
| General API | Service/admin ACL, key authentication, 60 requests/minute, 10 MB limit |
| Administrative model reload | Admin ACL, key authentication, 3 requests/minute, 1 MB limit |
| Metrics | Monitoring/admin ACL, key authentication, 30 requests/minute |
| MLflow, MinIO, Airflow | Admin ACL |
| Grafana | Admin/monitoring ACL |
| Browser-facing headers | `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `X-Frame-Options: DENY` |

The application validates schemas with Pydantic (`extra="forbid"`), mandatory identifiers and structured errors. The service-token check is configuration-dependent; full enterprise OAuth/RBAC and hardened secret management remain out of scope. The seven dedicated Kong contract tests inspect declarative policy; they are not a full network penetration test.

[Gateway comparison presentation](Reports_and_PowerPoint/03-mlops-secmlops/IQA_Kong_vs_NGINX_All_Gateways.pptx) · [Kong policy](https://github.com/Alphabot42/iqa-mlops/blob/main/deploy/kong/kong.yml) · [API schemas](https://github.com/Alphabot42/iqa-mlops/blob/main/src/iqa/api/schemas.py)

## Auditability, monitoring and incident management

```mermaid
flowchart LR
    A[Image SHA256] --> B[Piece event / scenario / lot]
    B --> C[Dataset version]
    C --> D[Model and ROI versions]
    D --> E[Prediction ID]
    E --> F[Human review / Oracle feedback]
    F --> G[Eligibility / Divergence]
    G --> H[Incidents / Metrics]
```

Structured incident types cover feedback conflicts, false negatives, ROI failures, refused reloads and unsafe training candidates. Security counters make unsafe behavior visible through the API metrics endpoint and observability stack.

| Metric | Meaning |
| --- | --- |
| `iqa_feedback_conflict_total` | Feedback identity or context conflicts |
| `iqa_ai_security_incident_total` | AI security event counter |
| `iqa_unsafe_train_blocked_total` | Unsafe training eligibility blocked |
| `iqa_invalid_feedback_total` | Invalid feedback requests |
| `iqa_reload_refused_total` | Refused model reloads |
| `iqa_roi_fail_total` | Failed ROI segmentation |
| `iqa_divergence_filtered_total` | Filtered prediction/oracle divergence |

Filtered metrics and audit context include scenario, lot, class, dataset, model, decision and divergence. PostgreSQL write-through and durable lifecycle signals extend earlier in-memory contracts; the MVP does not claim that every security log is durable or tamper-evident.

[Audit trail](https://github.com/Alphabot42/iqa-mlops/blob/main/docs/audit_trail.md) · [AI security governance](https://github.com/Alphabot42/iqa-mlops/blob/main/docs/ai_security_governance.md)

## Security testing and validation

The test inventory includes negative cases, positive controls, state-preservation assertions, API error contracts, security telemetry, model checksums and runtime failure handling.

<details>
<summary>Detailed security test inventory and evidence links</summary>

| Test suite | Test functions | Verified behavior in test code |
| --- | ---: | --- |
| [API security contracts](https://github.com/Alphabot42/iqa-mlops/blob/main/tests/security/test_api_security_contracts.py) | 10 | Invalid fields, replay, human feedback isolation, reload refusal/acceptance |
| [AI security governance](https://github.com/Alphabot42/iqa-mlops/blob/main/tests/security/test_ai_security_governance_contracts.py) | 6 | No mutation on unknown prediction; poisoning and false-negative controls |
| [Kong gateway contracts](https://github.com/Alphabot42/iqa-mlops/blob/main/tests/security/test_kong_gateway_contracts.py) | 7 | Static authentication, ACL, quotas and header policy |
| [ML security](https://github.com/Alphabot42/iqa-mlops/blob/main/tests/ml/test_ml_security.py) | 6 | Unsafe data exclusions, rejected candidates and rollback signal |
| [Feedback poisoning](https://github.com/Alphabot42/iqa-mlops/blob/main/tests/api/test_feedback_poisoning_controls_contract.py) | 6 | Unknown/mismatched IDs, replay, invalid source/status |
| [Training eligibility](https://github.com/Alphabot42/iqa-mlops/blob/main/tests/api/test_train_eligibility_blocks_contract.py) | 4 | Safe feedback accepted, unsafe samples excluded |
| [API hardening](https://github.com/Alphabot42/iqa-mlops/blob/main/tests/api/test_api_contract_hardening.py) | 6 | Error and incident contracts, service token, accepted reload |
| [Standardized errors](https://github.com/Alphabot42/iqa-mlops/blob/main/tests/api/test_api_error_standardization_contract.py) | 7 | HTTP rejection and structured error schemas |
| [Incidents](https://github.com/Alphabot42/iqa-mlops/blob/main/tests/api/test_incidents_contract.py) | 5 | Structured security incident categories |
| [Audit trail](https://github.com/Alphabot42/iqa-mlops/blob/main/tests/api/test_audit_trail_contract.py) / [divergence](https://github.com/Alphabot42/iqa-mlops/blob/main/tests/api/test_human_sophie_oracle_divergence_contract.py) | 3 | Linked evidence and human/oracle divergence |
| [Runtime reload](https://github.com/Alphabot42/iqa-mlops/blob/main/tests/inference/test_runtime_reload_service.py) | 3 | Atomic swap, failure preserves model, consistent snapshot |
| [Artifact resolver](https://github.com/Alphabot42/iqa-mlops/blob/main/tests/storage/test_model_artifact_resolver.py) | 10 | Hash mismatch, strict mode, cache, manifest contract |
| [Inference pipeline](https://github.com/Alphabot42/iqa-mlops/blob/main/tests/inference/test_runtime_pipeline.py) / [service](https://github.com/Alphabot42/iqa-mlops/blob/main/tests/inference/test_inference_service.py) | 9 | Real delegation, missing images, hash mismatch, failure status |
| [Candidate builder](https://github.com/Alphabot42/iqa-mlops/blob/main/tests/datasets/test_candidate_builder.py) | 21 | Dataset filtering, manifests, oracle eligibility |
| [Promotion gates](https://github.com/Alphabot42/iqa-mlops/blob/main/tests/promotion/test_promotion_gates.py) / [defect coverage](https://github.com/Alphabot42/iqa-mlops/blob/main/tests/promotion/test_defect_coverage_gate.py) | 32 | Threshold boundaries, gate rejection and rollback signal |
| [Data partition contracts](https://github.com/Alphabot42/iqa-mlops/blob/main/tests/data/test_phase1_data_contract.py) | 10 | Disjoint datasets and piece-level traceability |

Counts are test function definitions in the inspected repository, not unique attacks or a fresh execution result. Some suites overlap in control coverage.

</details>

### Historical execution evidence

| Validation campaign | Recorded result | Evidence |
| --- | --- | --- |
| Phase 1 server acceptance | 10 security, 21 API skeleton, 92 full-suite tests passed | [Recipe report](Reports_and_PowerPoint/04-security-reports/IQA_Phase1_Recipe_Report_EN.docx) |
| Phase 2 governance and PostgreSQL | 95 targeted tests; later 464 passed, 11 skipped; 9 PostgreSQL tests passed | [Governance report](Reports_and_PowerPoint/04-security-reports/IQA_Phase2_AI_Security_Governance_Report_EN.pdf), [Recipe](Reports_and_PowerPoint/04-security-reports/IQA_Phase2_Recipe_Report_EN.pdf) |
| Phase 3 NAT12 | 684 passed; real CUDA inference and integrity evidence | [CUDA validation](https://github.com/Alphabot42/iqa-mlops/blob/main/docs/nat12-cuda-validation-evidence.md) |
| Phase 3 NAT14 | 686 passed; 7 PostgreSQL contract tests passed | [Transactional validation](https://github.com/Alphabot42/iqa-mlops/tree/main/reports/phase3/nat14_validation) |
| Phase 3 NAT16 | 701 passed, 11 skipped; 2 persistent-signal tests and real Airflow DagBag import | [Lifecycle evidence](https://github.com/Alphabot42/iqa-mlops/tree/main/reports/phase3/nat16_validation) |
| Phase 3 NAT17 | Ruff passed; 700 passed, 20 skipped, 5 warnings | [Runtime reload evidence](https://github.com/Alphabot42/iqa-mlops/tree/main/reports/phase3/nat17_validation) |

These are different historical campaigns, not additive totals and not all security-exclusive tests. To reproduce the dedicated security suite from the full project, use its documented environment and `uv run --extra cpu pytest -q tests/security`. Do not point integration tests at a shared runtime database.

### Real model reload: a concrete runtime proof

The protected Kong reload route returned HTTP 200 after a promoted MLflow version was loaded by the running inference service. On the **same real defective image**, the evidence records:

| | Before reload | After reload |
| --- | ---: | ---: |
| Feature-AE model | `rd_feature_ae_gated_v001_bootstrap` | `rd_feature_ae_gated_natural_cycle_004` |
| Anomaly score | 0.793396 | 1.187240 |
| Decision | Green (false negative) | Red (defect detected) |

This proves that the promoted runtime actually served the new model without restarting the container. It is an individual runtime demonstration, not a population-wide improvement estimate.

## AI governance by design and residual risks

The governance matrix connects controls to risk management, data governance, human oversight, record keeping, technical documentation, robustness and cybersecurity by design. GDPR and the EU AI Act are used as governance references, not as evidence of legal certification or a formal regulatory classification.

The delivered system is an academic replay-based MVP on a single GPU server. Further production hardening includes credential rotation and a dedicated secrets manager, TLS/mTLS, granular IAM/RBAC, limiting Airflow access to the Docker socket, network segmentation and minimal container privileges, independent backup/restore validation, resilient multi-node infrastructure with redundant critical services, stronger provenance and authenticated model artifacts, and an external validated ground-truth process. Future industrial integration includes camera/MES adapters and a representative pilot with quality inspectors; Kubernetes is a possible multi-node industrialization path, not an existing deployment. These are future controls or residual risks, not completed security claims.

## Reports and presentations

[Complete document catalog — reports and presentations](Reports_and_PowerPoint/README.md).

The reports and presentations below are collected locally in this experiment to document all project phases and the security implementation. The original reports retain their original classification labels and must be cleared for public redistribution before publishing.

| Phase | Deliverable | Local document |
| --- | --- | --- |
| DPM | Product framing and initial design | [PPTX — FR](Reports_and_PowerPoint/01-data-product-management/DPM_Presentation_FR.pptx) |
| Data Science | Final report V11 | [PDF — EN](Reports_and_PowerPoint/02-data-science/IQA_Report_DataScience_EN_v11.pdf) · [PDF — FR](Reports_and_PowerPoint/02-data-science/IQA_Report_DataScience_FR_v11.pdf) |
| Data Science | Final defense | [PPTX — FR](Reports_and_PowerPoint/02-data-science/IQA_DataScience_Defense_FR.pptx) |
| MLOps | Final report | [DOCX — EN](Reports_and_PowerPoint/03-mlops-secmlops/IQA_MLOps_Report_EN_Final.docx) |
| MLOps | Final defense | [PPTX — FR](Reports_and_PowerPoint/03-mlops-secmlops/IQA_MLOps_Defense_FR.pptx) |
| SecMLOps | Gateway comparison and defense in depth | [PPTX — FR](Reports_and_PowerPoint/03-mlops-secmlops/IQA_Kong_vs_NGINX_All_Gateways.pptx) |
| Security Phase 1 | AI Security Threat Model | [DOCX](Reports_and_PowerPoint/04-security-reports/IQA_AI_Security_Threat_Model_Report.docx) |
| Security Phase 1 | API, Feedback, Schemas, Metrics & AI Security Governance | [DOCX](Reports_and_PowerPoint/04-security-reports/IQA_Phase1_API_Feedback_Schemas_Metrics_AI_Security_Governance.docx) |
| Security Phase 1 | Recipe / acceptance report | [DOCX — EN](Reports_and_PowerPoint/04-security-reports/IQA_Phase1_Recipe_Report_EN.docx) |
| Security Phase 2 | AI Security Governance, final V3 | [PDF — EN](Reports_and_PowerPoint/04-security-reports/IQA_Phase2_AI_Security_Governance_Report_EN.pdf) |
| Security Phase 2 | Recipe / validation report | [PDF — EN](Reports_and_PowerPoint/04-security-reports/IQA_Phase2_Recipe_Report_EN.pdf) |
| Security Phase 2 | Tutorial and reproduction guide V4 | [DOCX — EN](Reports_and_PowerPoint/04-security-reports/IQA_Phase2_Tutorial_Report_EN_v4.docx) |

## Full IQA project repository

For the implementation, tests, configuration, CI, operational runbooks and reproducibility instructions, visit **[Alphabot42/iqa-mlops](https://github.com/Alphabot42/iqa-mlops)**. Historical pull request numbers are retained as contribution references. The source inventory for this entry was originally reviewed at commit `0ffb1e51`.
