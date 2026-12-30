"""Synthetic educational data only; Python 3 standard library."""
import csv
from pathlib import Path
from math import isclose, sqrt
root = Path(__file__).parent
def read(name):
    with (root/name).open(encoding="utf-8", newline="") as src:
        return list(csv.DictReader(src))
def num(x):
    return None if x == "NA" else float(x)
def product(a,b):
    return None if a is None or b is None else a*b
def mass(row):
    m = product(num(row["concentration_ng_ul"]),num(row["usable_volume_ul"]))
    i, other = num(row["input_ng"]),num(row["other_fraction_ng"])
    r = None if m is None or i is None or i<=0 else 100*m/i
    d = None if m is None or i is None or other is None else i-m-other
    return (m,r,d)
def decision(row, threshold=300):
    if row["reading"] != "valid":
        return "indeterminate"
    m=product(num(row["F_ng_ul"]),num(row["volume_ul"]))
    if (m is not None and m<threshold) or row["integrity"]=="fragmented" or row["function"]=="fail":
        return "reject"
    if m is None or row["integrity"]!="intact" or row["function"]!="pass":
        return "indeterminate"
    return "accept"
mass_result={r["sample"]:mass(r) for r in read("mass.csv")}
assert mass_result == {"A":(1000,62.5,200),"B":(1200,75,100),"C":(1100,110,-150),"D":(600,None,None)}
q = read("quality.csv")
status={r["sample"]:decision(r) for r in q}
assert status == dict(zip(["Q"+str(i) for i in range(1,9)],["accept","reject","indeterminate","reject","indeterminate","accept","reject","indeterminate"]))
assert decision(q[0],500)==decision(q[5],500)=="reject"
assert isclose(1000*sqrt(.05**2+.02**2),53.8516480713)
assert isclose(1000*sqrt(.04**2+.05**2),64.0312423743)
assert isclose(330*1000/(660*500),1)
print(mass_result)
print(status)
print("All assertions passed.")
