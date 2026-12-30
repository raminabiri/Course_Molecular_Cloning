from pathlib import Path
import csv, math
ROOT = Path(__file__).parent
def rc(s):
    if not s or set(s) - set("ACGT"):
        raise ValueError("invalid alphabet")
    return s.translate(str.maketrans("ACGT","TGCA"))[::-1]
def concentration(row):
    if not row["path_cm"] or not row["epsilon_L_mol_cm"]:
        return None
    a = float(row["abs_raw"])-float(row["blank"])
    if a < 0:
        return None
    return 1e6*a/(float(row["path_cm"])*float(row["epsilon_L_mol_cm"]))
with (ROOT / "data-L01.01.01.csv").open() as fp:
    for row in csv.DictReader(fp):
        actual = concentration(row)
        exp = row["expected_uM"]
        assert (actual is None if not exp else math.isclose(actual,float(exp),rel_tol=1e-9)), row
with (ROOT / "data-L01.01.02.csv").open() as fp:
    for row in csv.DictReader(fp):
        s = row["sequence"]
        try:
            actual = rc(s)
        except ValueError:
            assert row["status"] == "invalid", row
        else:
            assert row["status"] == "valid" and actual == row["expected_rc"] and rc(actual)==s, row
with (ROOT / "data-L01.01.03.csv").open() as fp:
    for row in csv.DictReader(fp):
        dg = float(row["deltaH_kJ_mol"])-float(row["T_K"])*float(row["deltaS_kJ_mol_K"])
        assert math.isclose(dg,float(row["expected_deltaG_kJ_mol"]),abs_tol=1e-9), row
for lesson in ("L01.01.01","L01.01.02","L01.01.03"):
    for kind in ("exercises","solutions"):
        content=(ROOT / f"{lesson}-{kind}.md").read_text(encoding="utf-8")
        assert [x for x in content.splitlines() if x.startswith("### E")] == [f"### E{i:02}" for i in range(1,21)]
print("PASS: 12 data rows and 6 exercise/solution numbering checks")
