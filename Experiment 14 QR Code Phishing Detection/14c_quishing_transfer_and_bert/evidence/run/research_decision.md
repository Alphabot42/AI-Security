# Experiment 14 - Notebook 06: V1 transfer and BERT

Run: 06_01_516e05852bc713c7

Evaluation status: exploratory_extension_after_notebook05_test_inspection.

Source records: 1,005,738. Audited: 1,005,738. Quarantined: 153. Retained cohort: 798,097.

## V1 inventory and exclusions

label,source_records,exact_V1_URLs,normalized_V1_URLs,V1_domains,retained_unseen_domain_records
0,429976,4923,4923,91270,290708
1,575762,4862,4862,31667,507389

The inventory covers all published V1 exposure IDs, including previously exposed test records. Public reference hashes validate the available reference rows; additional URLs come from the supplied complete inventory or original V1 source QR images. The export records that provenance and hash coverage. Absence of V1 image hashes is not evidence of zero pixel/file overlap.

## Fixed-threshold V1 transfer

model,scope,operating_point,sources,threshold,tp,fp,fn,tn,recall,URL_fpr,f1,ap,roc_auc,recall_low,recall_high,fpr_low,fpr_high,valid_draws
V1_R2_frozen_external,paired,V1_exact_exported,114305,0.533642223647152,61132,14018,10554,28601,0.8527746003403733,0.3289143339824961,0.8326568416464627,0.8473022659050393,0.8138818068296796,0.8377831596721595,0.8651914570116299,0.2973446915312862,0.3615618624349482,2000

The published V1 seed and its original full-precision threshold are fixed before reading new outcomes. This operating point differs from the newly calibrated 5% target; compare its measured FPR rather than assuming equal operating points.

## Refit and BERT comparison on the same 06 cohort

model,scope,operating_point,sources,threshold,tp,fp,fn,tn,recall,URL_fpr,f1,ap,roc_auc,recall_low,recall_high,fpr_low,fpr_high,valid_draws
v1_R2_refit,paired,URL_5pct,114305,0.3828767734393478,69981,2357,1705,40262,0.9762157185503446,0.055303972406673,0.9717963672721212,0.996026000460038,0.9931516667049108,0.9735973914978144,0.9785853068493132,0.0469440220960019,0.0654200131726361,2000
resnet18_small_stem_seed242,paired,URL_5pct,114305,0.8895673751831055,47993,2246,23693,40373,0.6694891610635271,0.0526995002229052,0.7872544597088375,0.9396001617502732,0.8882456973480257,0.6603583977350328,0.6784993586099739,0.0461014330974985,0.0606882813541853,2000
bert_tiny_seed42,paired,URL_5pct,114305,0.1337189227342605,70246,2386,1440,40233,0.9799123957258042,0.0559844200943241,0.9734891004587092,0.9968764319106294,0.9943963156249904,0.9777924230543706,0.9818968653017908,0.0481595263432141,0.0657038762204448,2000
normalized_character_lr,paired,URL_5pct,114305,0.4592959241991752,69417,2138,2269,40481,0.9683480735429512,0.0501654191792393,0.9692336691310448,0.9950326094832777,0.9917822525346426,0.9653527262678814,0.9710942413024032,0.0428823256442886,0.0586612981752124,2000

Traditional URL, BERT and image candidates use the same partitions and fitting cap. Best seed selection uses selection data; thresholds use calibration data.

## Historical notebook 05 on the same test subset

model,operating_point,cohort,source_model_sha256,sources,threshold,tp,fp,fn,tn,recall,URL_fpr,f1,ap,roc_auc
05_frozen_normalized_character_lr,URL_1pct,same_06_V1_domain_disjoint_test,85fd958105f0f97137616c495770ab48eff72043c82c87077bec7a4844150877,114305,0.883947675733877,64001,486,7685,42133,0.8927963619116703,0.011403364696496868,0.9399954469681948,0.9951723159559934,0.9922181150842633
05_frozen_normalized_character_lr,URL_5pct,same_06_V1_domain_disjoint_test,85fd958105f0f97137616c495770ab48eff72043c82c87077bec7a4844150877,114305,0.46346590892436573,69430,1937,2256,40682,0.9685294199704266,0.04544921279241653,0.9706891851271906,0.9951723159559934,0.9922181150842633
05_frozen_normalized_character_lr,domain_2pct,same_06_V1_domain_disjoint_test,85fd958105f0f97137616c495770ab48eff72043c82c87077bec7a4844150877,114305,0.8492283327284448,65031,582,6655,42037,0.9071645788577966,0.013655881179755507,0.9472902206134057,0.9951723159559934,0.9922181150842633
05_frozen_resnet18_small_stem_seed42,URL_1pct,same_06_V1_domain_disjoint_test,34cd32b724215b5052140a7910e8a84e3d313d902f4b6493e2b20f1c902fe1e1,114305,0.9693165421485901,33513,386,38173,42233,0.467497140306336,0.009056993359769117,0.634806080409149,0.9399609320154361,0.8899904258649052
05_frozen_resnet18_small_stem_seed42,URL_5pct,same_06_V1_domain_disjoint_test,34cd32b724215b5052140a7910e8a84e3d313d902f4b6493e2b20f1c902fe1e1,114305,0.8161035180091858,47576,2104,24110,40515,0.6636721256591245,0.04936765292475187,0.7840087009541388,0.9399609320154361,0.8899904258649052
05_frozen_resnet18_small_stem_seed42,domain_2pct,same_06_V1_domain_disjoint_test,34cd32b724215b5052140a7910e8a84e3d313d902f4b6493e2b20f1c902fe1e1,114305,0.9394927620887756,39198,729,32488,41890,0.5468013280138381,0.017105047044745303,0.7023912985046544,0.9399609320154361,0.8899904258649052

When 05 artifacts exist, its frozen models are scored on the exact 06 test subset. Its original full-test metric is not treated as a paired comparison with a smaller/different cohort.

## Full attack summaries

model,sources,text_evasions,valid_stored_evasions,maximum_score_queries,stored_evasion_rate
bert_tiny_seed42,200,0,0,200,0.0
normalized_character_lr,200,0,0,200,0.0
v1_R2_refit,200,0,0,200,0.0

model,epsilon,eligible_sources,valid_evasions,preserved_payloads,conditional_evasion_rate
resnet18_small_stem_seed242,0.025,123,58,123,0.4715447154471545
resnet18_small_stem_seed242,0.05,123,116,123,0.943089430894309
resnet18_small_stem_seed242,0.1,123,123,123,1.0
resnet18_small_stem_seed242,0.2,123,123,123,1.0

model,reason,sources
resnet18_small_stem_seed242,adapter_payload_failure,6
resnet18_small_stem_seed242,initially_missed,71

Representation attacks cover only the declared hostname-case and unreserved-path equivalence class. Zero evasion here is not general URL robustness. PGD rates are conditional on initial detection and a decodable resized baseline, with adapter/initial-miss exclusions shown explicitly. All attacks use selection records, not final-test records.

## Limits

This extension was proposed after notebook 05 test results were inspected. It is exploratory, including when the 05 test subset is reused. A new result directory or a different random seed does not make known data an independent confirmation set. Future confirmation requires genuinely independent data. Dataset folder labels are provisional; this study does not establish real-world maliciousness or physical-camera performance.
