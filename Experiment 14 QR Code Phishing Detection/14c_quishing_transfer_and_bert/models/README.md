# Frozen inference exports

The complete original export is in [quishing_transfer_bert/](quishing_transfer_bert/).

| Model identifier | Role | Input |
|---|---|---|
| `normalized_character_lr` | Newly fitted normalized URL reference | URL string |
| `v1_R2_refit` | V1 pipeline cloned and refitted on the new fitting cohort | URL string |
| `bert_tiny_seed42` | Selected fine-tuned BERT-Tiny | URL string |
| `resnet18_small_stem_seed242` | Selected adapted image model | Local image |
| `V1_R2_frozen_external` | Original unchanged V1 seed-42 model and threshold | URL string |

Keep the entire directory together: `predict.py`, `finalists.json`, `protocol.json`, checkpoints, the BERT subdirectory and the `v1_frozen/` support modules. The BERT directory contains its tokenizer, configuration and fine-tuned Safetensors weights. Its learned tensors match the companion `.pt` checkpoint. This is the fine-tuned model, not the original base-pretraining checkpoint.

After installing the export requirements in an appropriate Python environment, from the 14c directory:

```bash
python models/quishing_transfer_bert/predict.py --model bert_tiny_seed42 --url 'https://example.org/'
python models/quishing_transfer_bert/predict.py --model normalized_character_lr --url 'https://example.org/'
python models/quishing_transfer_bert/predict.py --model v1_R2_refit --url 'https://example.org/'
python models/quishing_transfer_bert/predict.py --model V1_R2_frozen_external --url 'https://example.org/'
python models/quishing_transfer_bert/predict.py --model resnet18_small_stem_seed242 --image /path/to/local/qr.png
```

The CLI processes local inputs and does not visit the URL. Scores are model outputs, not calibrated maliciousness probabilities. Model names and exact operating points come from the frozen JSON. The original V1 model uses its original exported threshold; newly fitted models default to their calibrated `URL_5pct` cutoff.

All five exports passed separate-process CPU loading and synthetic-input inference. See [the verification receipt](../evidence/artifact_verification.json) for exact hashes, environment and limits. These loading checks are not a new performance evaluation or GPU-equivalence certification. Load serialized checkpoints only from the trusted publication source.
