"""Validate selected synthetic numerical cases (Python 3 standard library)."""
import csv
import math
from pathlib import Path

OPS = {
    "pctdiff": lambda a,b,c: a/b*100,
    "mul": lambda a,b,c: a*b,
    "div": lambda a,b,c: a/b,
    "diffmg": lambda a,b,c: (a-b)*1000,
    "molar": lambda a,b,c: a/b/c,
    "shortfall": lambda a,b,c: (1-a/b/c)*100,
}

with Path(__file__).with_name("data.csv").open(encoding="utf-8", newline="") as stream:
    rows = list(csv.DictReader(stream))
for row in rows:
    a,b,c = (float(row[k]) for k in ("a","b","c"))
    actual = OPS[row["operation"]](a,b,c)
    assert math.isclose(actual,float(row["expected"]),rel_tol=1e-8,abs_tol=1e-8), row
print(f"{len(rows)} numerical cases passed")
