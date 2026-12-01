# Frozen notebook 05 inference export

The [quishing_cic/](quishing_cic/) directory includes both recorded finalists:

| Model | Checkpoint | Input |
|---|---|---|
| `normalized_character_lr` | `normalized_character_lr.joblib` | URL string |
| `resnet18_small_stem_seed42` | `resnet18_small_stem_seed42.pt` | Local image |

Keep `predict.py`, `protocol.json`, `finalists.json`, both checkpoints and `requirements.txt` together. The original bytes and exact thresholds are preserved. Install the export requirements in an appropriate Python environment, using a compatible PyTorch/torchvision build for the target machine.

From the 14b directory:

```bash
python models/quishing_cic/predict.py --model normalized_character_lr --url 'https://example.org/'
python models/quishing_cic/predict.py --model resnet18_small_stem_seed42 --image /path/to/local/qr.png
```

The CLI does not visit the URL. Its score is model output, not a calibrated probability. Only load these serialized checkpoints from the trusted publication source. [Verification receipt](../evidence/artifact_verification.json) records checkpoint hashes and separate-process loading/inference checks on synthetic inputs. Those checks do not constitute a new performance evaluation.
