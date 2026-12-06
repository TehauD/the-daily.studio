"""Command-line tools: the retired skill check forwards to the validation kit with its options translated."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "scripts"))


def test_skill_check_translates_to_validate():
    import skill_check
    t = skill_check.translate(["--teacher", "t", "--student", "s", "--profile", "smoke", "--seeds", "0", "1"])
    assert t[t.index("--profile") + 1] == "quick" and t[t.index("--seeds") + 1] == "2" and "--no-seal" in t
    t2 = skill_check.translate(["--teacher", "t", "--student", "s", "--profile", "pilot", "--seal", "--yes-seal"])
    assert "--yes-seal" in t2 and "--no-seal" not in t2
    assert skill_check.translate(["--list-models"]) == ["--list-models"]


def test_validate_parses_new_options():
    import validate  # noqa: F401  (imports the shared client, not the skill check)
    src = (Path(validate.__file__)).read_text(encoding="utf-8")
    assert "from forge_client import" in src and '"quick", "pilot", "research"' in src and "--no-seal" in src
