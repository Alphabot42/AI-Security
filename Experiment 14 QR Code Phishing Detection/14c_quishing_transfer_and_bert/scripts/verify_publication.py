# Author: Alphabot42 (Natacha)
# Verify file integrity without loading or fitting a model.
from pathlib import Path
import hashlib,json,gzip
root=Path(__file__).resolve().parents[1]
for item in json.loads((root/'SHA256SUMS.json').read_text()):
    p=root/item['file'];h=hashlib.sha256()
    with p.open('rb') as f:
        for block in iter(lambda:f.read(8*1024*1024),b''):h.update(block)
    assert p.stat().st_size==item['bytes'] and h.hexdigest()==item['sha256'],item['file']
receipt=json.loads((root/'evidence/artifact_verification.json').read_text())
for item in receipt['compressed_inputs']:
    h=hashlib.sha256()
    with gzip.open(root/'evidence/run'/item['file'],'rb') as f:
        for block in iter(lambda:f.read(8*1024*1024),b''):h.update(block)
    assert h.hexdigest()==item['uncompressed_sha256'],item['file']
print('Publication file hashes and decompressed membership hashes verified. No models were executed.')
