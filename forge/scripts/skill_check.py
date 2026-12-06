"""Skill check — now part of the validation kit (scripts/validate.py). Kept so existing commands keep working.

This forwards the old options to validate.py:
  --profile smoke  → --profile quick          --seal (with --yes-seal) → --yes-seal
  no --seal        → --no-seal                 --seeds 0 1 2 → --seeds 3      --out → --out-dir (its folder)
Use validate.py directly from now on: python scripts/validate.py --help
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from forge_client import Api, pick  # noqa: E402,F401  (re-exported for older imports)


def translate(argv: list[str]) -> list[str]:
    ap = argparse.ArgumentParser(add_help=False)
    for f in ("--url", "--template", "--teacher", "--student", "--tasks-from", "--profile", "--device", "--base-4bit", "--name", "--out", "--resume"):
        ap.add_argument(f)
    for f in ("--per-skill", "--max-steps", "--max-seq-len"):
        ap.add_argument(f, type=int)
    ap.add_argument("--epochs", type=float)
    ap.add_argument("--seeds", type=int, nargs="*")
    for f in ("--list-models", "--seal", "--yes-seal"):
        ap.add_argument(f, action="store_true")
    a, rest = ap.parse_known_args(argv)
    out: list[str] = []
    for k in ("url", "template", "teacher", "student", "tasks_from", "device", "base_4bit", "name", "resume", "per_skill", "max_steps", "max_seq_len", "epochs"):
        v = getattr(a, k)
        if v is not None:
            out += [f"--{k.replace('_', '-')}", str(v)]
    if a.profile:
        out += ["--profile", "quick" if a.profile == "smoke" else a.profile]
    if a.seeds:
        out += ["--seeds", str(len(a.seeds))]
    if a.out:
        out += ["--out-dir", str(Path(a.out).parent if Path(a.out).suffix else Path(a.out))]
    if a.list_models:
        out.append("--list-models")
    elif a.seal:
        out += ["--yes-seal"] if a.yes_seal else []
    else:
        out.append("--no-seal")
    return out + rest


if __name__ == "__main__":
    args = translate(sys.argv[1:])
    print("Note: the skill check is now the validation kit (scripts/validate.py); running: validate.py " + " ".join(args), file=sys.stderr)
    import validate
    sys.argv = ["validate.py", *args]
    try:
        validate.main()
    except KeyboardInterrupt:
        sys.exit("\nStopped. Running jobs continue in FORGE; see the job dock.")
