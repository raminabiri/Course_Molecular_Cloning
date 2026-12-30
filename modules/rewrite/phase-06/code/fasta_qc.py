"""Read-only quality summary for the nonfunctional classroom FASTA fixtures."""
import sys
import csv
from pathlib import Path
from collections import Counter

BASES = dict(zip("ACGTRYSWKMBDHVN", [
    "A","C","G","T","AG","CT","GC","AT","GT","AC","CGT","AGT","ACT","ACG","ACGT"
]))
HEADER = ("id", "length", "A", "C", "G", "T", "ambiguous",
          "gc_all_pct","gc_known_pct","gc_min_pct","gc_max_pct")

def parse_fasta(path):
    records, seen = [], set()
    name, chunks = None, []
    def finish():
        if name is None:
            return
        s = "".join(chunks).upper()
        if not s:
            raise ValueError(f"{name}: empty sequence")
        invalid = set(s) - BASES.keys()
        if invalid:
            raise ValueError(f"{name}: invalid symbols {sorted(invalid)}")
        records.append((name, s))
    for raw in Path(path).read_text(encoding="utf-8").splitlines():
        if not raw.strip():
            continue
        if raw.startswith(">"):
            finish()
            title = raw[1:].split()
            if not title or title[0] in seen:
                raise ValueError("empty or duplicated identifier")
            name = title[0]
            seen.add(name)
            chunks = []
        elif name is None:
            raise ValueError("sequence before header")
        else:
            chunks.append(raw.strip())
    finish()
    if not records:
        raise ValueError("no records")
    return records

def percent(n, d):
    return f"{100*n/d:.2f}" if d else "NA"

def summarize(name, s):
    c = Counter(s)
    n = len(s)
    known = sum(c[b] for b in "ACGT")
    gc = c["G"] + c["C"]
    minimum = sum(set(BASES[b]) <= set("GC") for b in s)
    maximum = sum(bool(set(BASES[b]) & set("GC")) for b in s)
    return (name,n,*[c[b] for b in "ACGT"],n-known,percent(gc,n),
            percent(gc,known),percent(minimum,n),percent(maximum,n))

if __name__ == "__main__":
    try:
        records = parse_fasta(sys.argv[1])
        writer = csv.writer(sys.stdout, delimiter="\t", lineterminator="\n")
        writer.writerow(HEADER)
        writer.writerows(summarize(name,s) for name,s in records)
    except (ValueError, OSError, IndexError) as exc:
        sys.exit(f"ERROR: {exc}")
