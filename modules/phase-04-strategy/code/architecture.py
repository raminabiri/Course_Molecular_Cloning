"""Symbolic coordinate exercises; no sequence data."""
from pathlib import Path
import csv

def positions(row):
    n,s,e = (int(row[k]) for k in ("length","start","end"))
    if n < 1 or not(1 <= s <= n and 1 <= e <= n):
        raise ValueError("Invalid 1-based inclusive coordinates")
    if s <= e:
        return set(range(s,e+1))
    if row["topology"] != "circular":
        raise ValueError("Reversed linear interval")
    return set(range(s,n+1)) | set(range(1,e+1))

if __name__ == "__main__":
    with (Path(__file__).resolve().parents[1]/"data"/"architecture.csv").open(newline="",encoding="utf-8") as f:
        rows=list(csv.DictReader(f))
    x=[positions(r) for r in rows if r["version"]=="X1"]
    assert [len(v) for v in x]==[20,30,31,20]
    assert len(set.union(*x))==90
    z,q=[positions(r) for r in rows if r["version"] in ("Z","Z1")]
    assert len(z)==21 and len(z&q)==6 and len(z|q)==36
    try:
        positions(next(r for r in rows if r["version"]=="X5"))
    except ValueError:
        pass
    else:
        raise AssertionError("Invalid coordinate accepted")
    print("X1",sum(map(len,x)),len(set.union(*x)))
    print("Z",len(z),len(z&q),len(z|q))
    print("Invalid coordinate rejected")
