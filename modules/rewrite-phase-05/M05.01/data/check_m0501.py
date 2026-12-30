"""Read-only educational metadata checks (Python 3 standard library)."""
import csv
from pathlib import Path
from math import isclose

ROOT = Path(__file__).resolve().parent
def read(name):
    with (ROOT / name).open(encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))

def positions(a, b, n):
    if not 1 <= a <= b <= n:
        raise ValueError("Invalid closed 1-based interval")
    return set(range(a, b+1))

def pmol(ng, bp):
    if ng < 0 or bp <= 0:
        raise ValueError("Invalid input")
    return ng * 1000 / (660 * bp)

def rotate(i, k, n):
    return (i-k) % n + 1

rows = read("features.csv")
covered = set()
total = 0
for r in rows:
    p = positions(int(r["start_1"]), int(r["end_1"]), 290)
    assert r["strand"] in {"+", "-"}
    covered |= p
    total += len(p)
assert total == len(covered) == 272
assert len(set(range(1,291)) - covered) == 18
assert len(positions(46,245,290)) == 200
try:
    positions(280,310,290)
except ValueError:
    pass
else:
    raise AssertionError("Invalid range accepted")
assert rotate(245,46,290) == 200
assert rotate(1,46,290) == 246
assert isclose(pmol(990,3000),0.5)
assert isclose((282-3150/10.5)/(3150/10.5),-.06)
assert (12-280)%290+1 == 23
r = read("records.csv")
assert len({x["id"] for x in r}) == len(r)
assert all(0 <= int(x["covered_bp"]) <= int(x["length_bp"]) for x in r)
t = read("topology.csv")
assert len(t) == 5
assert abs(int(t[3]["distance_mm"])-int(t[2]["distance_mm"])) == 2
print("PASS: coverage 272/290; missing 18; coordinate, mass, topology and metadata checks")
