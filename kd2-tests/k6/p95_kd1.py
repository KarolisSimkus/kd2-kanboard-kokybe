#!/usr/bin/env python3
"""p95 pagal KD1 2.4 taisyklę (ceil(0,95 x n)-asis elementas) iš k6 CSV išvesties.
Naudojimas: python k6/p95_kd1.py evidence/m5_10vu_s1.csv
"""
import csv
import math
import sys

durations = []
with open(sys.argv[1], newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        if row["metric_name"] == "http_req_duration" and row.get("scenario") == "measure":
            durations.append(float(row["metric_value"]))

if not durations:
    sys.exit("Nerasta http_req_duration eilučių su scenario=measure")
durations.sort()
n = len(durations)
p95 = durations[math.ceil(0.95 * n) - 1]
print(f"n={n} vidurkis={sum(durations) / n:.1f} ms mediana={durations[n // 2]:.1f} ms "
      f"p95(KD1)={math.ceil(p95)} ms maks={math.ceil(durations[-1])} ms")
