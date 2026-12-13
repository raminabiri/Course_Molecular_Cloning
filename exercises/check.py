"""Audit synthetic teaching junctions using only the Python standard library."""
import csv
from pathlib import Path

directory = Path(__file__).resolve().parent
insert_start = {"gibson": 45, "golden_gate": 49, "gateway": 54}

with (directory / "reads.tsv").open() as reads:
    for row in csv.DictReader(reads, delimiter="\t"):
        method = row["method"]
        record = (directory / f"{method}.gb").read_text()
        origin = record.split("ORIGIN\n", 1)[1].split("//", 1)[0]
        reference = "".join(base for base in origin.upper() if base in "ACGT")
        boundary = insert_start[method] + (200 if row["side"] == "right" else 0)
        expected = reference[boundary - 10:boundary + 10]
        observed = row["observed"]
        if row["status"] != "clear" or "N" in observed:
            verdict = "inconclusive"
        elif expected == observed:
            verdict = "match"
        else:
            verdict = "discordant"
        print(method, row["side"], expected, observed, verdict, sep="\t")
