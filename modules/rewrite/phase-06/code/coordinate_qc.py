"""Check coordinate arithmetic on an explicitly simple classroom TSV, not a GenBank parser."""
import csv
from pathlib import Path

def span(a,b,L,circular=False):
    if not (1 <= a <= L and 1 <= b <= L):
        raise ValueError("outside record")
    if a <= b:
        return set(range(a,b+1))
    if not circular:
        raise ValueError("linear start > end")
    return set(range(a,L+1)) | set(range(1,b+1))

def shift(p,k,L):
    if not (1 <= p <= L and 1 <= k <= L):
        raise ValueError("invalid origin or position")
    return (p-k)%L+1

def main():
    directory = Path(__file__).resolve().parent.parent
    used = set()
    with (directory/"data/training_features.tsv").open() as source:
        for row in csv.DictReader(source, delimiter="\t"):
            a,b = int(row["start1"]), int(row["end1"])
            covered = span(a,b,290)
            assert len(covered) == int(row["length"])
            assert row["strand"] in ("+","-")
            assert not (used & covered)
            used |= covered
    assert len(used) == 272
    assert len(span(285,12,290,True)) == 18
    assert len(span(285,12,290,True) | span(12,31,290)) == 37
    assert [shift(p,46,290) for p in (46,245,45,31,43)] == [1,200,290,276,288]
    try:
        span(285,12,290)
    except ValueError:
        pass
    else:
        raise AssertionError("linear wrap accepted")
    print("PASS: feature intervals, coverage, origin rotation, linear rejection")

if __name__ == "__main__":
    main()
