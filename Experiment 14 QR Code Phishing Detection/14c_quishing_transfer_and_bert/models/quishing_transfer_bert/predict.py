


from urllib.parse import urlsplit
import re
n02_exp13_unreserved = set("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~")
n02_normalization_pattern = re.compile(r"(?P<prefix>https?://|//)?(?P<authority>[^/?#]+)(?P<suffix>[/?#].*)?", flags=re.IGNORECASE)
def n02_hostcase_identity(text):
    parsed = urlsplit(text if '://' in text or text.startswith('//') else '//' + text)
    return (parsed.scheme.lower(), parsed.hostname, parsed.port, parsed.username, parsed.password, parsed.path, parsed.query, parsed.fragment)

def n02_path_equivalence_form(path):

    def replace_triplet(match):
        character = chr(int(match.group(0)[1:], 16))
        return character if character in n02_exp13_unreserved else match.group(0)
    return re.sub('%[0-9A-Fa-f]{2}', replace_triplet, path)

def n02_normalize_host_one(text):
    text = str(text)
    match = n02_normalization_pattern.fullmatch(text)
    if match is None:
        return (text, False)
    prefix = match.group('prefix') or ''
    authority = match.group('authority')
    suffix = match.group('suffix') or ''
    userinfo, separator, hostport = authority.rpartition('@')
    userinfo_prefix = userinfo + separator if separator else ''
    if not re.fullmatch('[A-Za-z0-9.-]+(?::[0-9]+)?', hostport):
        return (text, False)
    host, port_separator, port = hostport.partition(':')
    if not host:
        return (text, False)
    try:
        parsed = urlsplit(text if prefix else '//' + text)
        if parsed.hostname != host.lower():
            return (text, False)
        parsed.port
    except ValueError:
        return (text, False)
    normalized_authority = userinfo_prefix + host.lower() + (port_separator + port if port_separator else '')
    normalized = prefix + normalized_authority + suffix
    assert normalized_authority.lower() == authority.lower()
    assert n02_hostcase_identity(normalized) == n02_hostcase_identity(text)
    return (normalized, True)

def n02_normalize_host_batch(texts):
    return [n02_normalize_host_one(text)[0] for text in texts]

def n02_normalize_host_path_one(text):
    """Normalize hostname case and ASCII unreserved path encodings only."""
    host_normalized, supported = n02_normalize_host_one(text)
    if not supported:
        return (text, False)
    match = n02_normalization_pattern.fullmatch(host_normalized)
    if match is None:
        return (text, False)
    prefix = match.group('prefix') or ''
    authority = match.group('authority')
    suffix = match.group('suffix') or ''
    boundary = re.search('[?#]', suffix)
    path_end = boundary.start() if boundary else len(suffix)
    path = suffix[:path_end]
    remainder = suffix[path_end:]
    if re.search('%(?![0-9A-Fa-f]{2})', path):
        return (text, False)
    normalized_path = n02_path_equivalence_form(path)
    normalized = prefix + authority + normalized_path + remainder
    return (normalized, True)

def n02_normalize_host_path_batch(texts):
    """Return normalized classifier inputs without dropping unsupported URLs."""
    return [n02_normalize_host_path_one(text)[0] for text in texts]
checks = [("EXAMPLE.com/%6Cogin?x=%61#%62", "example.com/login?x=%61#%62"),
          ("https://EXAMPLE.com/a%2Fb/%252F", "https://example.com/a%2Fb/%252F"),
          ("EXAMPLE.com/bad%2", "EXAMPLE.com/bad%2")]
for original, expected in checks:
    actual, supported = n02_normalize_host_path_one(original)
    assert actual == expected
    assert n02_normalize_host_path_one(actual)[0] == actual
print("Copied V1 normalization: boundary and idempotence checks passed.")


def lexical_features(texts):
    rows = []
    for raw in n02_normalize_host_path_batch(texts):
        try:
            parts = urlsplit(raw if "://" in raw or raw.startswith("//") else "//" + raw)
            host, path, query = parts.hostname or "", parts.path, parts.query
        except ValueError:
            host, path, query = "", "", ""
        rows.append([len(raw), len(host), len(path), len(query), raw.count("."), raw.count("-"), raw.count("%"),
                     raw.count("@"), sum(c.isdigit() for c in raw), raw.count("/"), raw.count("="), raw.count("?")])
    return np.asarray(rows, dtype=np.float32)


from pathlib import Path
import argparse, json
import numpy as np
import joblib
from PIL import Image, ImageOps

import torch
from torch import nn

class CourseCNN(nn.Module):
    def __init__(self):
        super().__init__()
        self.conv = nn.Sequential(nn.Conv2d(1, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
            nn.Conv2d(32, 64, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2))
        self.head = nn.Sequential(nn.Flatten(), nn.Linear(64 * 17 * 17, 128), nn.ReLU(), nn.Linear(128, 2))
    def forward(self, x):
        return self.head(self.conv(x))

def main():
    parser = argparse.ArgumentParser(description="Experiment 14 / notebook 06 offline inference")
    parser.add_argument("--model", required=True)
    parser.add_argument("--url")
    parser.add_argument("--image")
    args = parser.parse_args()
    root = Path(__file__).resolve().parent
    import sys, hashlib
    sys.path.insert(0, str(root / "v1_frozen"))
    frozen = json.loads((root / "finalists.json").read_text())
    info = frozen["models"][args.model]
    path = root / info["path"]
    assert hashlib.sha256(path.read_bytes()).hexdigest() == info["sha256"], "Model hash mismatch"
    if info["kind"] == "URL":
        assert args.url, "Supply --url"
        score = float(joblib.load(path).predict_proba([args.url])[0, 1])
    elif info["kind"] == "transformer_URL":
        assert args.url, "Supply --url"
        from transformers import AutoTokenizer, AutoModelForSequenceClassification
        directory = root / info["hf_directory"]
        for name, digest in info["hf_sha256"].items():
            assert hashlib.sha256((directory / name).read_bytes()).hexdigest() == digest
        tok = AutoTokenizer.from_pretrained(directory, local_files_only=True, trust_remote_code=False)
        net = AutoModelForSequenceClassification.from_pretrained(directory, local_files_only=True, use_safetensors=True, trust_remote_code=False)
        net.eval()
        with torch.inference_mode():
            tokens = tok(n02_normalize_host_path_one(args.url)[0], return_tensors="pt", truncation=True, max_length=info["max_length"])
            score = float(net(**tokens).logits.softmax(1)[0, 1])
    else:
        assert args.image, "Supply --image"
        if args.model.startswith("course_cnn"):
            net = CourseCNN()
        else:
            from torchvision.models import resnet18
            net = resnet18(weights=None)
            net.conv1 = nn.Conv2d(1, 64, 3, stride=1, padding=1, bias=False)
            net.maxpool = nn.Identity()
            net.fc = nn.Linear(net.fc.in_features, 2)
        net.load_state_dict(torch.load(path, map_location="cpu", weights_only=True))
        net.eval()
        with Image.open(args.image) as image:
            pixels = np.asarray(ImageOps.exif_transpose(image).convert("L").resize((69, 69), Image.Resampling.NEAREST)).copy()
        with torch.inference_mode():
            score = float(net(torch.from_numpy(pixels.astype(np.float32) / 255)[None, None]).softmax(1)[0, 1])
    point = info.get("default_operating_point", "URL_5pct")
    cutoff = frozen["thresholds"][args.model][point]
    print(json.dumps({"model": args.model, "score": score, "threshold": cutoff, "operating_point": point,
                      "prediction": int(score >= cutoff), "labels": "dataset folder assignment"}))

if __name__ == "__main__":
    main()

