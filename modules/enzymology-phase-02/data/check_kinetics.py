"""Synthetic numerical checks; no biological experimental data."""
import csv
import math
from pathlib import Path

def velocity(s, vmax, km):
    if s < 0 or vmax < 0 or km <= 0:
        raise ValueError("invalid model parameters")
    return vmax * s / (km + s)

rows = list(csv.DictReader(Path(__file__).with_name("kinetics.csv").open()))
assert len(rows) == 12
for row in rows:
    km = {"A": 4, "B": 8}[row["model"]]
    assert math.isclose(float(row["v_uM_per_min"]), velocity(float(row["S_uM"]), 12, km), abs_tol=1e-8)
assert math.isclose(velocity(4,12,4), 6)
assert math.isclose(velocity(4,12,8), 4)
assert math.isclose(velocity(3,24,6),8)
assert math.isclose(math.exp(5700/(8.314*298)),9.97,rel_tol=.01)
assert math.isclose((1/6-1/8)/(1/4-1/8),1/3)
print("12 synthetic rows and 5 examples checked")
