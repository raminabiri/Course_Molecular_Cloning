"""Numerical interval audit only; no sequence data."""
from pathlib import Path
import csv

def interval_length(n, a, b, topology):
    if n < 1 or not (1 <= a <= n and 1 <= b <= n):
        raise ValueError("invalid bounds")
    if a <= b:
        return b-a+1
    if topology == "circular":
        return n-a+1+b
    raise ValueError("reversed linear interval")

path = Path(__file__).resolve().parents[1] / "data/coordinates.csv"
with path.open(newline="", encoding="utf-8") as handle:
    for row in csv.DictReader(handle):
        try:
            result = str(interval_length(int(row["N"]),int(row["start"]),int(row["end"]),row["topology"]))
        except ValueError:
            result = "INVALID"
        assert result == row["expected_length"], row["id"]
        print(row["id"], result)
