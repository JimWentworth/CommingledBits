"""Recreate and verify the original Jetson static files and artwork."""
import hashlib
from pathlib import Path
import sys

root = Path(__file__).resolve().parent
archive = root / "import"
original = archive / "original"
target = Path(sys.argv[1])
target.mkdir(parents=True, exist_ok=False)
for row in (original / "SHA256SUMS").read_text().splitlines():
    digest, name = row.split("  ", 1)
    parts = sorted(archive.glob(Path(name).name + ".part??"))
    source = original / name if (original / name).is_file() else root / name
    data = b"".join(p.read_bytes() for p in parts) if parts else source.read_bytes()
    if hashlib.sha256(data).hexdigest() != digest:
        raise ValueError(name)
    out = target / name
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_bytes(data)
print("Verified all original files.")
