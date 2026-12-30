"""Educational digital-record audit; no biological sequences or procedures."""
import csv
from pathlib import Path

def review(row):
    n,v,m = (int(row[k]) for k in ("n","v","m"))
    if not (n > 0 and 0 <= m <= v <= n):
        return "DATA_ERROR", None, None
    if any(row[k] != "yes" for k in ("identity_ok","control_ok","authorized")):
        return "HOLD", None, None
    return ("REJECT" if m else "ACCEPT" if v == n else "HOLD",
            100*v/n, 100*m/v if v else None)

if __name__ == "__main__":
    path = Path(__file__).resolve().parents[1] / "data" / "requirements.csv"
    with path.open(newline="", encoding="utf-8") as f:
        rows = list(csv.DictReader(f))
    expected = ["ACCEPT","HOLD","REJECT","HOLD","HOLD","REJECT","HOLD","HOLD","DATA_ERROR"]
    results = [review(row) for row in rows]
    assert [r[0] for r in results] == expected
    assert results[1][1] == 90
    assert results[4][2] is None
    for row,result in zip(rows,results):
        print(row["id"], *result)
