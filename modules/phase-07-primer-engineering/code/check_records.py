"""Audit synthetic documents, not biological validity."""
from pathlib import Path
from collections import Counter
import csv
path = Path(__file__).resolve().parents[1] / "data/records.csv"
counts = Counter()
with path.open(newline="", encoding="utf-8") as handle:
    for row in csv.DictReader(handle):
        a,b = row["table_ref"],row["image_ref"]
        status = "unknown" if not a or not b else ("match" if a==b else "mismatch")
        counts[status] += 1
        print(row["id"],status)
n=sum(counts.values())
comparable=counts["match"]+counts["mismatch"]
print(dict(counts))
print(f"complete/total={counts['match']/n:.4%}" if n else "no records")
print(f"match/comparable={counts['match']/comparable:.4%}" if comparable else "no comparable records")
