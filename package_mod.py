"""Build the installable Folium package without third-party dependencies."""
import argparse
import hashlib
import json
import re
from pathlib import Path
from zipfile import ZIP_STORED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parent
MOD = ROOT / "mod"
FILES = (
    "mod.json", "main.cjs", "layout.cjs", "preload.cjs", "client.mjs",
    "card.html", "card.css", "vinyl.css", "card.js", "deck.js", "art.js",
    "preview.jpg", "LICENSE",
)


def build(tag, out_dir):
    entries = {p.name for p in MOD.iterdir() if p.name != ".DS_Store"}
    if entries != set(FILES):
        raise SystemExit(f"Unexpected or missing mod files: {sorted(entries ^ set(FILES))}")
    for name in FILES:
        path = MOD / name
        if path.is_symlink() or not path.is_file():
            raise SystemExit(f"Expected a regular file: {name}")
    manifest = json.loads((MOD / "mod.json").read_text(encoding="utf-8"))
    package = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))
    name, version = manifest["id"], manifest["version"]
    if name != "folia-sleeve" or package["name"] != name:
        raise SystemExit("Unexpected mod id or package name")
    if not re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+", version) or package["version"] != version:
        raise SystemExit("mod.json and package.json must use the same x.y.z version")
    if tag is not None and tag != f"v{version}":
        raise SystemExit(f"Expected tag v{version}, got {tag!r}")
    for k, file in (("main", "main.cjs"), ("client", "client.mjs"), ("preview", "preview.jpg")):
        if manifest[k] != file:
            raise SystemExit(f"Unexpected {k} entry in mod.json")
    if (MOD / "preview.jpg").stat().st_size > 1_000_000:
        raise SystemExit("Folia preview exceeds 1 MB")
    if (MOD / "LICENSE").read_bytes() != (ROOT / "LICENSE").read_bytes():
        raise SystemExit("The mod and repository licenses must match")

    out_dir.mkdir(parents=True, exist_ok=True)
    out = out_dir / f"{name}-{version}.zip"
    # Most bytes are JPEG. Storing files verbatim makes the hash independent of zlib.
    with ZipFile(out, "w", compression=ZIP_STORED) as archive:
        for entry in FILES:
            item = ZipInfo(f"{name}/{entry}", date_time=(2026, 12, 16, 12, 0, 0))
            item.create_system = 3
            item.external_attr = 0o100644 << 16
            archive.writestr(item, (MOD / entry).read_bytes())
    with ZipFile(out) as archive:
        if archive.testzip() is not None:
            raise SystemExit("Corrupt ZIP")
    digest = hashlib.sha256(out.read_bytes()).hexdigest()
    line = f"{digest}  {out.name}\n"
    out.with_suffix(".zip.sha256").write_bytes(line.encode("ascii"))
    print(line, end="")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--tag", help="Require this Git tag to match the manifest")
    parser.add_argument("--out-dir", type=Path, default=ROOT / "dist")
    args = parser.parse_args()
    build(args.tag, args.out_dir)
