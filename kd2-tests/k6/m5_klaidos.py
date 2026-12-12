#!/usr/bin/env python3
"""M5 klaidų priežasties demonstracija (vaizdo įrašui).

Siunčia N lygiagrečių JSON-RPC createTask užklausų be pauzės ir parodo, kiek jų
grąžino klaidą, nors HTTP būsena buvo 200. Prieš ir po paleidimo: Restore-KbSnapshot t200.

Naudojimas: python k6/m5_klaidos.py [lygiagretumas=25] [užklausų=500]
Aplinkos kintamieji: TOKEN (privaloma), BASE (numatyta http://localhost:8080)
"""
import base64
import collections
import json
import os
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor

BASE = os.environ.get("BASE", "http://localhost:8080")
TOKEN = os.environ.get("TOKEN") or sys.exit("Nustatykite $env:TOKEN")
WORKERS = int(sys.argv[1]) if len(sys.argv) > 1 else 25
COUNT = int(sys.argv[2]) if len(sys.argv) > 2 else 500
AUTH = "Basic " + base64.b64encode(f"jsonrpc:{TOKEN}".encode()).decode()


def call(i):
    body = json.dumps({"jsonrpc": "2.0", "id": i, "method": "createTask",
                       "params": {"title": f"m5 demo {i}", "project_id": 1}}).encode()
    req = urllib.request.Request(BASE + "/jsonrpc.php", data=body,
                                 headers={"Content-Type": "application/json", "Authorization": AUTH})
    with urllib.request.urlopen(req) as r:
        return r.status, json.loads(r.read().decode())


with ThreadPoolExecutor(WORKERS) as ex:
    results = list(ex.map(call, range(COUNT)))

statuses = collections.Counter(s for s, _ in results)
errors = collections.Counter(b["error"]["message"] for _, b in results if b.get("error"))
failed = sum(errors.values())
print(f"Užklausų: {COUNT}, lygiagretumas: {WORKERS}")
print(f"HTTP būsenos: {dict(statuses)}")
print(f"JSON-RPC klaidų: {failed} ({failed / COUNT * 100:.1f} %)")
for msg, n in errors.most_common(3):
    print(f"  {n} x {msg}")
