"""Validate synthetic M00.01 classroom datasets. Python 3 standard library."""
from csv import DictReader
from pathlib import Path
from math import isclose

root = Path(__file__).parent / "data"
def read(name):
    with (root / name).open(encoding="utf-8") as f:
        return list(DictReader(f))

def classify(row):
    if row["critical"] == "1" or "NA" in (row["P"], row["S"]):
        return "HOLD"
    result = int(row["P"]) * int(row["S"])
    return "HOLD" if result >= 8 else "review" if result >= 4 else "low"

risk = read("risk-cases.csv")
assert all(classify(row) == row["expected"] for row in risk)
assert sum(classify(row) == "HOLD" for row in risk) == 4
waste = read("waste-cards.csv")
assert sum(int(row["mass_g"]) for row in waste) == 1000
assert sum(int(row["mass_g"]) for row in waste if row["expected"] == "HOLD") == 300
assert isclose(6/40, .15)
assert isclose(3/20, .15)
assert isclose(6/80, .075)
assert isclose(4/200*100, 2)
assert isclose(6/600*100, 1)
assert isclose((8+5-3)/50, .2)
assert isclose(23/25, .92)
assert isclose(24/25, .96)
assert isclose((2.4-2.1)/2.4, .125)
assert isclose((.3-.2)/.3, 1/3)
assert 2*4+3*7 == 29
print("M00.01 synthetic data and numeric checks passed")
