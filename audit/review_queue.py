"""Group identical reference URLs and optionally refresh their network status.

From the repository root:
    python3 audit/review_queue.py
    python3 audit/review_queue.py --live
The CSV goes to stdout. Redirect it to a new file to keep a snapshot.
"""
import argparse
import csv
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from check_urls import probe


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--live", action="store_true", help="Refresh each unique URL once")
    args = parser.parse_args()
    source = Path(__file__).with_name("REFERENCE_AUDIT.csv")
    references = {}
    with source.open(encoding="utf-8-sig", newline="") as stream:
        for row in csv.DictReader(stream):
            references.setdefault(row["url"], []).append(row)

    refreshed = {}
    if args.live:
        with ThreadPoolExecutor(max_workers=5) as pool:
            refreshed = dict(pool.map(probe, references))

    writer = csv.writer(sys.stdout, lineterminator="\n")
    writer.writerow([
        "url", "kinds", "lessons", "labels", "occurrences",
        "status", "metadata_title", "check_source", "review_needed",
    ])
    ordered = sorted(
        references,
        key=lambda url: str(refreshed.get(url, [references[url][0]["status"]])[0]) == "200",
    )
    for url in ordered:
        rows = references[url]
        status, title = refreshed.get(url, (rows[0]["status"], rows[0]["metadata_title"]))
        kinds = {row["kind"] for row in rows}
        review = []
        if str(status) != "200":
            review.append("check_access")
        if "video" in kinds:
            review.append("check_playback")
        review.append("check_relevance_per_lesson")
        writer.writerow([
            url, " | ".join(sorted(kinds)),
            " | ".join(dict.fromkeys(row["lesson"] for row in rows)),
            " | ".join(dict.fromkeys(row["label"] for row in rows)),
            len(rows), status, title, "live" if args.live else "cached", " | ".join(review),
        ])


if __name__ == "__main__":
    main()
